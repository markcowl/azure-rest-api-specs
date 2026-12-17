import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { readBicepInventory, type BicepFolder } from "./bicep.ts";
import { correlate, readSpecInventory, swaggerVersions, type FolderCorrelation } from "./specs.ts";

export interface InventoryFolder {
  bicep: BicepFolder;
  correlation: FolderCorrelation;
  swaggerVersions: Record<string, { typespec: boolean }>;
}

const here = fileURLToPath(new URL(".", import.meta.url));

async function writeJson(path: string, value: unknown): Promise<void> {
  await writeFile(path, `${JSON.stringify(value, null, 1)}\n`);
}

async function inventory(options: { bicep: string; specs: string; work: string }): Promise<InventoryFolder[]> {
  const bicep = await readBicepInventory(options.bicep, options.specs);
  const specs = readSpecInventory(options.specs);
  const folders: InventoryFolder[] = bicep.map((folder) => {
    const correlation = correlate(folder.sources, specs);
    const versions: Record<string, { typespec: boolean }> = {};
    for (const dir of correlation.sourceDirs) {
      if (dir.endsWith(".yaml")) continue;
      for (const [version, info] of swaggerVersions(options.specs, dir, specs)) {
        versions[version] = { typespec: (versions[version]?.typespec ?? false) || info.typespec };
      }
    }
    return { bicep: folder, correlation, swaggerVersions: versions };
  });
  // Fallback: a folder with no source-path correlation is matched to TypeSpec projects that no
  // other folder claimed and whose provider namespace equals one of the folder's providers.
  const claimed = new Set(folders.flatMap((f) => f.correlation.projects.map((p) => p.dir)));
  for (const folder of folders) {
    if (folder.correlation.projects.length) continue;
    const providers = new Set(folder.bicep.versions.map((v) => v.provider.toLowerCase()));
    folder.correlation.projects = specs.projects
      .filter((p) => !claimed.has(p.dir) && p.providerNamespace && providers.has(p.providerNamespace.toLowerCase()))
      .map((p) => ({ dir: p.dir, how: "namespace" as const }));
  }
  await writeJson(join(options.work, "inventory.json"), {
    projects: specs.projects,
    folders,
  });
  console.log(
    `inventory: ${folders.length} bicep folders, ${specs.projects.length} ARM TypeSpec projects, ` +
      `${folders.filter((f) => f.correlation.projects.length > 0).length} folders correlated to a project`,
  );
  return folders;
}

async function runWorker(specs: string, project: string, outFile: string, timeoutMs: number, rules: string[]): Promise<void> {
  await new Promise<void>((resolvePromise) => {
    const child = spawn(process.execPath, ["--max-old-space-size=8192", join(here, "extract-worker.ts"), specs, project, outFile, rules.join(",")], {
      stdio: ["ignore", "ignore", "pipe"],
    });
    let stderr = "";
    child.stderr.on("data", (chunk) => (stderr = (stderr + chunk).slice(-4000)));
    const timer = setTimeout(() => child.kill(), timeoutMs);
    child.on("exit", async (code, signal) => {
      clearTimeout(timer);
      if (!existsSync(outFile)) {
        await writeJson(outFile, {
          projectDir: project,
          compilerErrors: [],
          warningCount: 0,
          serviceVersions: {},
          providers: [],
          versions: [],
          httpOperations: [],
          error: signal ? `worker killed (${signal}, timeout ${timeoutMs}ms)` : `worker exited ${code}: ${stderr.trim()}`,
          durationMs: timeoutMs,
        });
      }
      resolvePromise();
    });
  });
}

async function extract(options: {
  specs: string;
  work: string;
  concurrency: number;
  timeoutMs: number;
  filter?: string;
  force: boolean;
  rules: string[];
}): Promise<void> {
  const data = JSON.parse(await readFile(join(options.work, "inventory.json"), "utf8")) as {
    folders: InventoryFolder[];
  };
  const projects = [
    ...new Set(data.folders.flatMap((folder) => folder.correlation.projects.map((project) => project.dir))),
  ]
    .filter((project) => !options.filter || project.includes(options.filter))
    .sort();
  const outDir = join(options.work, "extract");
  await mkdir(outDir, { recursive: true });
  let next = 0;
  let done = 0;
  const workers = Array.from({ length: options.concurrency }, async () => {
    while (next < projects.length) {
      const project = projects[next++];
      const outFile = join(outDir, `${project.replaceAll("/", "__")}.json`);
      if (options.force || !existsSync(outFile)) await runWorker(options.specs, project, outFile, options.timeoutMs, options.rules);
      done++;
      if (done % 10 === 0 || done === projects.length) console.log(`extract: ${done}/${projects.length}`);
    }
  });
  await Promise.all(workers);
}

/** Fully-qualified rule codes from a comma list; short names are ARM rules. */
export function ruleCodes(list: string | undefined): string[] {
  return (list ?? "")
    .split(",")
    .map((rule) => rule.trim())
    .filter(Boolean)
    .map((rule) => (rule.includes("/") ? rule : `@azure-tools/typespec-azure-resource-manager/${rule}`));
}

export async function main(argv = process.argv.slice(2)): Promise<void> {
  const { positionals, values } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      bicep: { type: "string" },
      specs: { type: "string" },
      work: { type: "string" },
      out: { type: "string" },
      concurrency: { type: "string", default: "6" },
      timeout: { type: "string", default: "300" },
      filter: { type: "string" },
      force: { type: "boolean", default: false },
      date: { type: "string" },
      history: { type: "string" },
      lint: { type: "string" },
      rules: { type: "string" },
      "arm-library": { type: "string" },
      base: { type: "string" },
      head: { type: "string" },
      "base-label": { type: "string" },
      "head-label": { type: "string" },
      title: { type: "string" },
      intro: { type: "string" },
      append: { type: "boolean", default: false },
      previous: { type: "string" },
      "library-baseline": { type: "string" },
      "arm-library-commit": { type: "string" },
      "plan-start": { type: "string" },
      holidays: { type: "string", default: "12-21,12-22,12-23,12-24,12-25,12-31,01-01" },
      replan: { type: "boolean", default: false },
    },
  });
  const stage = positionals[0] ?? "all";
  const work = resolve(values.work ?? "parity-work");
  await mkdir(work, { recursive: true });
  const specs = resolve(values.specs ?? ".");
  if (stage === "inventory" || stage === "all") {
    await inventory({ bicep: resolve(values.bicep ?? "../bicep-types-az"), specs, work });
  }
  if (stage === "extract" || stage === "all") {
    await extract({
      specs,
      work,
      concurrency: Number(values.concurrency),
      timeoutMs: Number(values.timeout) * 1000,
      filter: values.filter,
      force: values.force,
      rules: ruleCodes(values.rules),
    });
  }
  if (stage === "compare" || stage === "report" || stage === "all") {
    const { compareAll } = await import("./compare.ts");
    const findings = await compareAll(work);
    if (stage !== "compare") {
      const { writeReport } = await import("./report.ts");
      await writeReport(findings, {
        out: resolve(values.out ?? join(work, "report")),
        date: values.date ?? new Date().toISOString().slice(0, 10),
        specs,
        bicep: resolve(values.bicep ?? "../bicep-types-az"),
        history: values.history ? resolve(values.history) : undefined,
        work,
        lint: values.lint ? resolve(values.lint) : undefined,
        planStart: values["plan-start"],
        holidays: values.holidays.split(",").map((h) => h.trim()).filter(Boolean),
        replan: values.replan,
        armLibrary: values["arm-library"],
        armLibraryCommit: values["arm-library-commit"],
        previous: values.previous ? resolve(values.previous) : undefined,
        libraryBaseline: values["library-baseline"] ? resolve(values["library-baseline"]) : undefined,
      });
    }
  }
  if (stage === "diff") {
    // Compare two report directories (worklist.json); write or append markdown to --out.
    const { diffSnapshots } = await import("./diff.ts");
    const { appendFile } = await import("node:fs/promises");
    const { dirname, relative } = await import("node:path");
    if (!values.base || !values.head || !values.out) throw new Error("diff needs --base, --head and --out");
    const out = resolve(values.out);
    const side = (dir: string, label: string | undefined) => ({
      label: label ?? dir,
      worklist: join(resolve(dir), "worklist.json"),
      link: existsSync(join(resolve(dir), "README.md")) ? relative(dirname(out), join(resolve(dir), "README.md")).replaceAll("\\", "/") : undefined,
    });
    const headManifest = JSON.parse(await readFile(join(resolve(values.head), "manifest.json"), "utf8"));
    const markdown = diffSnapshots(side(values.base, values["base-label"]), side(values.head, values["head-label"]), {
      title: values.title ?? "Changes",
      intro: values.intro ?? "",
      specUrl: (spec) => `https://github.com/Azure/azure-rest-api-specs/tree/${headManifest.specsCommit}/${spec}`,
    });
    if (values.append) await appendFile(out, `\n${markdown}`);
    else await writeFile(out, markdown);
    console.log(`diff written to ${out}`);
  }
  if (stage === "check" || stage === "all") {
    const { checkReport } = await import("./check.ts");
    const result = checkReport({
      out: resolve(values.out ?? join(work, "report")),
      work,
      bicep: resolve(values.bicep ?? "../bicep-types-az"),
      lint: values.lint ? resolve(values.lint) : undefined,
      history: values.history ? resolve(values.history) : undefined,
      date: values.date ?? new Date().toISOString().slice(0, 10),
    });
    for (const w of result.warnings) console.warn(`warning: ${w}`);
    for (const e of result.errors) console.error(`error: ${e}`);
    console.log(`check: ${result.errors.length} errors, ${result.warnings.length} warnings`);
    if (result.errors.length) process.exitCode = 1;
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await main();
}
