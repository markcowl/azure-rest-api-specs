import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import type {
  Manifest,
  TargetRuleDiagnostic,
} from "../../../../eng/tools/typespec-arm-resource-data/src/types.ts";

interface BaselineOperation {
  verb: string;
  path: string;
  name: string;
  sourceUrl: string;
}

interface BaselineResource {
  resourceType: string;
  sourceSha: string;
  projectRoot: string;
  operations: BaselineOperation[];
}

interface ProjectEvidence {
  projectRoot: string;
  targetDiagnostics: Pick<TargetRuleDiagnostic, "findingId" | "sourceUrl" | "operation">[];
}

interface FindingEvidence {
  findingId: string;
  sourceUrl: string;
}

export function parseBaseline(text: string): BaselineResource[] {
  const section =
    /## Rule gap: unregistered resources PORO does not flag \((\d+)\)\r?\n([\s\S]*?)(?=\r?\n## |$)/.exec(
      text,
    );
  if (!section) throw new Error("The baseline resource-gap section was not found.");
  const resources: BaselineResource[] = [];
  for (const line of section[2].split(/\r?\n/)) {
    const resource =
      /^- \[`([^`]+)`\].*https:\/\/github.com\/Azure\/azure-rest-api-specs\/tree\/([a-f0-9]{40})\/(specification\/[^)]+)/.exec(
        line,
      );
    if (resource) {
      resources.push({
        resourceType: resource[1],
        sourceSha: resource[2],
        projectRoot: resource[3],
        operations: [],
      });
      continue;
    }
    const operation = /^ {2}- (GET|PUT|PATCH|DELETE) `([^`]+)` .*?`([^`]+)`/.exec(line);
    if (!operation) continue;
    const source =
      /https:\/\/github.com\/Azure\/azure-rest-api-specs\/blob\/[a-f0-9]{40}\/[^)]+/.exec(line);
    if (!resources.length || !source)
      throw new Error("A baseline operation has no resource or source link.");
    resources[resources.length - 1].operations.push({
      verb: operation[1],
      path: operation[2],
      name: operation[3],
      sourceUrl: source[0],
    });
  }
  if (
    resources.length !== Number(section[1]) ||
    resources.some((item) => !item.operations.length)
  ) {
    throw new Error("Baseline resource count or operation coverage does not match the section.");
  }
  return resources;
}

const routeKey = (verb: string, path: string) =>
  `${verb.toUpperCase()} ${path
    .split("/")
    .map((segment) => (/^\{[^}]+\}$/.test(segment) ? "{}" : segment.toLowerCase()))
    .join("/")}`;

export function compareBaseline(resources: BaselineResource[], projects: ProjectEvidence[]) {
  const index = new Map<string, FindingEvidence[]>();
  for (const project of projects) {
    for (const finding of project.targetDiagnostics) {
      if (!finding.operation?.verb || !finding.operation.path) continue;
      const key = `${project.projectRoot}|${routeKey(finding.operation.verb, finding.operation.path)}`;
      const matches = index.get(key) ?? [];
      matches.push({ findingId: finding.findingId, sourceUrl: finding.sourceUrl });
      index.set(key, matches);
    }
  }
  return resources.map((resource) => ({
    ...resource,
    operations: resource.operations.map((operation) => ({
      ...operation,
      findings:
        index.get(`${resource.projectRoot}|${routeKey(operation.verb, operation.path)}`) ?? [],
    })),
  }));
}

async function main() {
  const [rootArgument, manifestArgument, baselineArgument, outputArgument] = process.argv.slice(2);
  if (!outputArgument)
    throw new Error(
      "Usage: compare-bicep-gaps.ts <root> <manifest.json> <baseline.md> <output.md>",
    );
  const root = resolve(rootArgument);
  const manifest = JSON.parse(await readFile(resolve(manifestArgument), "utf8")) as Manifest;
  if (
    manifest.analysis.ruleCode !== "@azure-tools/typespec-azure-resource-manager/model-as-resource"
  ) {
    throw new Error("A model-as-resource manifest is required.");
  }
  const baseline = await readFile(resolve(baselineArgument), "utf8");
  const resources = compareBaseline(parseBaseline(baseline), manifest.projects);
  const output = resolve(outputArgument);
  const detailLink = (resource: BaselineResource, finding: FindingEvidence) =>
    `${relative(dirname(output), join(root, resource.projectRoot, manifest.reportDirectory, "README.md")).replaceAll("\\", "/")}#${finding.findingId.toLowerCase()}`;
  const operations = resources.flatMap((resource) => resource.operations);
  const found = operations.filter((operation) => operation.findings.length);
  const lines = [
    "# Comparison with the original Bicep-parity rule gaps",
    "",
    `Current specs: \`${manifest.sourceSha}\`. Original specs: \`${resources[0].sourceSha}\`.`,
    `Baseline Markdown SHA-256: \`${createHash("sha256").update(baseline).digest("hex")}\`.`,
    "",
    `${found.length} of ${operations.length} baseline operation routes have current rule diagnostics; ${resources.filter((resource) => resource.operations.some((operation) => operation.findings.length)).length} of ${resources.length} resource groups have at least one match.`,
    "",
    "This is a historical comparison by project, HTTP verb, and normalized route, not semantic resource correlation or an additional violation detector. Parameter names are ignored and static segments are case-insensitive. Absence of a current finding does not prove a fix: snapshots differ, response shape and registration matter, and literal singleton paths are outside this rule's alternating type/parameter scope. Review the current source and primary coverage before interpreting unmatched baseline operations.",
    "",
    "| Baseline resource | Routes with current findings |",
    "| --- | ---: |",
    ...resources.map(
      (resource, index) =>
        `| [\`${resource.resourceType}\`](#baseline-${index + 1}) | ${resource.operations.filter((operation) => operation.findings.length).length}/${resource.operations.length} |`,
    ),
    "",
  ];
  for (const [index, resource] of resources.entries()) {
    lines.push(
      `<a id="baseline-${index + 1}"></a>`,
      `## ${resource.resourceType}`,
      "",
      `Project: \`${resource.projectRoot}\`.`,
      "",
    );
    for (const operation of resource.operations) {
      lines.push(
        `- [\`${operation.name}\`](${operation.sourceUrl}): \`${operation.verb} ${operation.path}\`.`,
        operation.findings.length
          ? `  Current findings: ${operation.findings.map((finding) => `[${finding.findingId}](${detailLink(resource, finding)}) ([current source](${finding.sourceUrl}))`).join(", ")}.`
          : "  No current diagnostic matched this historical verb/path. Review snapshot changes and rule scope; this is not classified as clean.",
      );
    }
    lines.push("");
  }
  await writeFile(output, lines.join("\n"));
  await writeFile(
    `${output}.json`,
    `${JSON.stringify({ sourceSha: manifest.sourceSha, resources }, null, 2)}\n`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href)
  await main();
