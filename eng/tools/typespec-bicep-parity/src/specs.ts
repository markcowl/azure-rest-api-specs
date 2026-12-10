import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, posix } from "node:path";

export interface TspProject {
  /** Project dir relative to the specs root (posix). */
  dir: string;
  /** Autorest output roots (posix, relative to specs root) parsed from tspconfig. */
  outputRoots: string[];
  /** ARM provider namespace declared in main.tsp (`@armProviderNamespace`), if found. */
  providerNamespace?: string;
}

export interface SpecInventory {
  projects: TspProject[];
  /** Spec files (posix) containing `x-typespec-generated`. */
  typespecGeneratedSwagger: Set<string>;
  swaggerFiles: string[];
}

function git(specsRoot: string, args: string[]): string {
  return execFileSync("git", ["-C", specsRoot, ...args], {
    encoding: "utf8",
    maxBuffer: 1 << 28,
  });
}

function lines(text: string): string[] {
  return text.split(/\r?\n/).filter((line) => line.length > 0);
}

/**
 * Parse the autorest emitter output dir out of a tspconfig.yaml without a YAML
 * dependency. Only `{project-root}`, `{service-dir}` and `{output-dir}` relative
 * forms used by ARM specs are recognized.
 */
export function parseAutorestOutputRoot(content: string, projectDir: string): string | undefined {
  const block = /"?@azure-tools\/typespec-autorest"?\s*:\s*\n((?:[ \t]+.*\n?)+)/.exec(content);
  if (!block) return undefined;
  const output = /emitter-output-dir\s*:\s*"?([^"\n#]+)"?/.exec(block[1]);
  const outputFile = /output-file\s*:\s*"?([^"\n#]+)"?/.exec(block[1]);
  let root = output?.[1].trim() ?? "{project-root}";
  const azureFolder = /azure-resource-provider-folder\s*:\s*"?([^"\n#]+)"?/.exec(block[1]);
  if (root.includes("{output-dir}")) {
    const topLevel = /^output-dir\s*:\s*"?([^"\n#]+)"?/m.exec(content);
    if (!topLevel) return undefined;
    root = root.replace("{output-dir}", topLevel[1].trim());
  }
  if (!root.includes("{project-root}")) return undefined;
  root = root.replace("{project-root}", projectDir);
  if (outputFile) {
    const file = outputFile[1]
      .trim()
      .replace("{azure-resource-provider-folder}", azureFolder?.[1].trim() ?? "resource-manager");
    const fixed = file.split("/").filter((part) => !part.includes("{"));
    const firstDynamic = file.split("/").findIndex((part) => part.includes("{"));
    if (firstDynamic > 0) root = posix.join(root, ...fixed.slice(0, firstDynamic));
  }
  return posix.normalize(root).replace(/\/$/, "");
}

export function readSpecInventory(specsRoot: string): SpecInventory {
  const configs = lines(git(specsRoot, ["ls-files", "specification/**/tspconfig.yaml"]));
  const projects: TspProject[] = [];
  for (const config of configs) {
    const dir = posix.dirname(config);
    if (!/resource-manager|\.Management(\/|$)/i.test(dir)) continue;
    if (!existsSync(join(specsRoot, dir, "main.tsp"))) continue;
    const content = readFileSync(join(specsRoot, config), "utf8");
    if (!/typespec-azure-resource-manager|resource-manager/i.test(content + dir)) continue;
    const outputRoot = parseAutorestOutputRoot(content, dir);
    projects.push({
      dir,
      outputRoots: outputRoot ? [outputRoot] : [],
      providerNamespace: readProviderNamespace(join(specsRoot, dir, "main.tsp")) ?? dir.split("/").find((part) => /^Microsoft\./i.test(part)),
    });
  }
  // TypeSpec version coverage is derived from compiled projects; scanning swagger
  // for x-typespec-generated is too slow on the full repo.
  const generated: string[] = [];
  const swaggerFiles = lines(git(specsRoot, ["ls-files", "specification/*/stable/*.json", "specification/*/preview/*.json"]))
    .filter((file) => !file.includes("/examples/"));
  return { projects, typespecGeneratedSwagger: new Set(generated), swaggerFiles };
}

export function readProviderNamespace(mainTsp: string): string | undefined {
  const match = /@armProviderNamespace(?:\(\s*"([^"]+)"\s*\))?[\s\S]*?\bnamespace\s+([\w.]+)/.exec(readFileSync(mainTsp, "utf8"));
  return match ? (match[1] ?? match[2]) : undefined;
}

function isWithin(child: string, parent: string): boolean {
  return child === parent || child.startsWith(`${parent}/`);
}

export interface FolderCorrelation {
  sources: string[];
  sourceDirs: string[];
  specService?: string;
  projects: { dir: string; how: "same-dir" | "descendant" | "output-dir" | "tsp-source" | "namespace" }[];
}

/** Correlate the spec sources of one Bicep folder to ARM TypeSpec projects. */
export function correlate(sources: string[], inventory: SpecInventory): FolderCorrelation {
  const sourceDirs = [...new Set(sources.map((source) => posix.dirname(source)))];
  const specService = sourceDirs[0]?.split("/")[1];
  const projects = new Map<string, FolderCorrelation["projects"][number]["how"]>();
  for (const source of sources) {
    if (source.endsWith("tspconfig.yaml")) projects.set(posix.dirname(source), "tsp-source");
  }
  for (const sourceDir of sourceDirs) {
    for (const project of inventory.projects) {
      if (projects.has(project.dir)) continue;
      if (project.dir === sourceDir) projects.set(project.dir, "same-dir");
      else if (isWithin(project.dir, sourceDir)) projects.set(project.dir, "descendant");
      else if (project.outputRoots.some((root) => isWithin(root, sourceDir) || isWithin(sourceDir, root))) {
        projects.set(project.dir, "output-dir");
      }
    }
  }
  return {
    sources,
    sourceDirs,
    specService,
    projects: [...projects].map(([dir, how]) => ({ dir, how })).sort((a, b) => a.dir.localeCompare(b.dir)),
  };
}

/**
 * Collect api-version directory names under a readme directory and whether each
 * contains TypeSpec-generated swagger. Used to explain partial-version coverage.
 */
export function swaggerVersions(
  specsRoot: string,
  sourceDir: string,
  inventory: SpecInventory,
): Map<string, { typespec: boolean }> {
  const versions = new Map<string, { typespec: boolean }>();
  for (const file of inventory.swaggerFiles) {
    if (!file.startsWith(`${sourceDir}/`)) continue;
    const match = /\/(stable|preview)\/([^/]+)\/[^/]+\.json$/.exec(file);
    if (!match || file.includes("/examples/")) continue;
    const entry = versions.get(match[2]) ?? { typespec: false };
    entry.typespec ||= inventory.typespecGeneratedSwagger.has(file);
    versions.set(match[2], entry);
  }
  return versions;
}

export { dirname };
