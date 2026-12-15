#!/usr/bin/env node
// Writes a compact SUMMARY.md for a model-as-resource report from its manifest.
// Usage: node write-summary.mjs <aggregate-report-dir> [--tool-commit <sha>] [--gaps <gaps.json>]
// gaps.json (optional) also writes BICEP-GAP.md:
//   { "source": url, "otherRuleReport"?: url, "otherRuleSourceSha"?: sha,
//     "causes": { <id>: { "title", "verdict", "why", "linterFix", "specFix" } },
//     "operations": [{ "resource", "bicep": url, "verb", "path", "operation", "sourceUrl",
//                      "cause"?: <id>, "otherRule"?: { "rule", "findingId", "variant", "url" } }] }
// Every operation that is not flagged must name a documented cause.
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { parseArgs } from "node:util";

const { positionals, values } = parseArgs({
  allowPositionals: true,
  options: { "tool-commit": { type: "string" }, gaps: { type: "string" } },
});
const dir = positionals[0];
if (!dir) throw new Error("Usage: write-summary.mjs <aggregate-report-dir>");
const manifest = JSON.parse(await readFile(join(dir, "manifest.json"), "utf8"));
const { summary, reportDirectory, sourceSha } = manifest;
const decorators = [
  "@armResourceRead",
  "@armResourceList",
  "@armResourceCreateOrUpdate",
  "@armResourceUpdate",
  "@armResourceDelete",
];
const findings = manifest.projects.flatMap((p) => p.targetDiagnostics);
if (findings.length !== summary.findings)
  throw new Error("Finding count mismatch.");
const unknown = findings.filter(
  (f) => f.diagnosticVariant !== "model-as-resource",
).length;
const count = (list, d) =>
  list.filter((f) => f.recommendedDecorator === d).length;
const specLink = (p) =>
  `../../../${p.projectRoot}/${reportDirectory}/README.md`;
const norm = (path) =>
  path
    .split("/")
    .map((s) => (/^\{.*\}$/.test(s) ? "{}" : s.toLowerCase()))
    .join("/");

const lines = [
  "# model-as-resource: summary",
  "",
  `[Full report](README.md) · [manifest](manifest.json) · rule source ` +
    `[\`${manifest.analysis.ruleSourceCommit.slice(0, 9)}\`](https://github.com/markcowl/typespec-azure/blob/${manifest.analysis.ruleSourceCommit}/packages/typespec-azure-resource-manager/src/rules/model-as-resource.md)` +
    ` · specs [\`${sourceSha.slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${sourceSha})`,
  "",
  `The rule reported **${summary.findings} findings in ${summary.affected} specs**. ` +
    `${summary.attempted} of ${manifest.inventory.discoveredArmProjects} ARM specs were compiled ` +
    `(${summary.failed} failed, ${summary.timedOut} timed out, ${summary.skipped} client-only skipped). ` +
    `${unknown} diagnostics had unexpected wording.`,
  "",
  "## Findings by suggested decorator",
  "",
  "| Decorator | Findings |",
  "| --- | ---: |",
  ...decorators.map((d) => `| \`${d}\` | ${count(findings, d)} |`),
  "",
  "## How to fix",
  "",
  "Each finding is a GET/PUT/PATCH/DELETE operation declared as an action (for example",
  "`ArmResourceActionSync` with a verb override, or `@action`) or as an unregistered operation, whose route",
  "and response look like a resource operation. Fixes are conditional: confirm the intended API first.",
  "",
  "1. **It is a resource.** Model it as one: a model that `is ProxyResource<Props>` (or `TrackedResource`)",
  "   with `...ResourceNameParameter<T>` and the right `@parentResource`, then replace the operation with the",
  "   standard template the diagnostic names (`ArmResourceRead`, `ArmResourceListByParent`,",
  "   `ArmResourceCreateOrReplaceSync/Async`, `ArmCustomPatchSync/Async`, `ArmResourceDeleteSync/...`) or",
  "   decorate it with the named `@armResource*` decorator against that model.",
  "2. **Keep the wire contract.** The route, verb, parameters, status codes and body schemas must not change.",
  "   Use the resource's existing name and type segments; use `Legacy` templates or",
  "   `@@clientName` / `@@Legacy.*` customizations where the standard template would change output.",
  "   Compile and diff the generated OpenAPI before and after.",
  "3. **It is genuinely not a resource.** Keep it, and suppress the diagnostic on the operation with a",
  '   justification (`#suppress "@azure-tools/typespec-azure-resource-manager/model-as-resource" "..."`).',
  "",
  "`Unmatched` correlation means no resolved resource contains the operation (typical for an unregistered",
  "resource); it is not a parsing failure.",
  "",
];

if (values.gaps) {
  const gapData = JSON.parse(await readFile(values.gaps, "utf8"));
  const found = new Map();
  for (const f of findings) {
    if (f.operation?.path) {
      found.set(
        `${f.operation.verb.toUpperCase()} ${norm(f.operation.path)}`,
        f,
      );
    }
  }
  const gaps = gapData.operations.map((g) => ({
    ...g,
    finding: found.get(`${g.verb} ${norm(g.path)}`),
  }));
  for (const g of gaps) {
    if (!g.finding && !gapData.causes?.[g.cause]) {
      throw new Error(
        `Missed gap operation ${g.verb} ${g.path} has no documented cause.`,
      );
    }
  }
  const missed = gaps.filter((g) => !g.finding);
  const covered = gaps.length - missed.length;
  const byCause = Object.entries(gapData.causes ?? {})
    .map(([id, cause]) => ({
      id,
      cause,
      items: missed.filter((g) => g.cause === id),
    }))
    .filter(({ items }) => items.length > 0);
  lines.push(
    "## Coverage of the Bicep-parity rule gap",
    "",
    `${covered} of ${gaps.length} operations listed in the Bicep-parity [rule gap](${gapData.source}) are flagged. ` +
      `[Per-operation details](BICEP-GAP.md) link every operation to its Bicep issue and finding.`,
    "",
    "| Missed: cause | Operations | Verdict |",
    "| --- | ---: | --- |",
    ...byCause.map(
      ({ id, cause, items }) =>
        `| [${cause.title}](BICEP-GAP.md#${id}) | ${items.length} | ${cause.verdict} |`,
    ),
    "",
  );
  await writeFile(
    join(dir, "BICEP-GAP.md"),
    bicepGapPage(gapData, gaps, covered, byCause),
  );
}

function bicepGapPage(gapData, gaps, covered, byCause) {
  const findingLink = (f) =>
    `[${f.findingId}](../../../${f.projectRoot}/${reportDirectory}/README.md#${f.findingId.toLowerCase()})`;
  const op = (g) => `[\`${g.verb} ${g.operation}\`](${g.sourceUrl})`;
  const bicep = (g) => `[\`${g.resource}\`](${g.bicep})`;
  const page = [
    "# model-as-resource: Bicep-parity gap coverage",
    "",
    `[← summary](SUMMARY.md) · [Bicep-parity rule gap](${gapData.source})`,
    "",
    `The Bicep-parity report lists ${gaps.length} operations (${new Set(gaps.map((g) => g.resource)).size} resource types) ` +
      `that encode an unregistered resource but were not flagged by provider-or-resource-operation. ` +
      `model-as-resource flags **${covered}**; ${gaps.length - covered} are not flagged, for the reasons below.`,
    "",
    "Operation links point to the source cited by the Bicep report (specs commit " +
      "`7008c2cc8b`); finding links point to this report " +
      `(specs commit \`${sourceSha.slice(0, 10)}\`).`,
    "",
    "## Missed operations by cause",
    "",
  ];
  for (const { id, cause, items } of byCause) {
    page.push(
      `<a id="${id}"></a>`,
      "",
      `### ${cause.title} (${items.length})`,
      "",
      `**Verdict:** ${cause.verdict}`,
      "",
      `**Why it is not flagged:** ${cause.why}`,
      "",
      `**Linter fix:** ${cause.linterFix}`,
      "",
      `**Spec fix:** ${cause.specFix}`,
      "",
      "| Bicep issue | Operation | Other rule |",
      "| --- | --- | --- |",
      ...items.map(
        (g) =>
          `| ${bicep(g)} | ${op(g)} | ${
            g.otherRule
              ? `[${g.otherRule.rule} ${g.otherRule.findingId}](${g.otherRule.url}) (\`${g.otherRule.variant}\`)`
              : "none"
          } |`,
      ),
      "",
    );
  }
  page.push(
    "## Flagged operations",
    "",
    "| Bicep issue | Operation | Finding |",
    "| --- | --- | --- |",
    ...gaps
      .filter((g) => g.finding)
      .map(
        (g) =>
          `| ${bicep(g)} | ${op(g)} | ${findingLink(g.finding)} \`${g.finding.recommendedDecorator}\` |`,
      ),
    "",
    "## Method",
    "",
    "- Operations are matched to findings by HTTP verb and route, with path parameters normalized.",
    "- Causes were confirmed by compiling each spec and inspecting the operation's resolved route, ARM operation kind, " +
      "and the serialized `id`/`name`/`type` properties of its success response, against the rule source.",
    gapData.otherRuleReport
      ? `- Other-rule links are from the [use-operation-decorator report](${gapData.otherRuleReport}) ` +
          `(specs commit \`${String(gapData.otherRuleSourceSha).slice(0, 10)}\`).`
      : "",
    "",
  );
  return page.join("\n");
}

const affected = manifest.projects
  .filter((p) => p.findingCount > 0)
  .sort(
    (a, b) =>
      b.findingCount - a.findingCount ||
      a.projectRoot.localeCompare(b.projectRoot),
  );
lines.push(
  "## Affected specs",
  "",
  "Each link opens the spec's findings with source links, HTTP route, evidence and recommendation.",
  "",
  "| Spec | Findings | Read | List | Create | Update | Delete |",
  "| --- | ---: | ---: | ---: | ---: | ---: | ---: |",
  ...affected.map(
    (p) =>
      `| [\`${p.projectRoot.replace(/^specification\//, "")}\`](${specLink(p)}) | ${p.findingCount} | ` +
      decorators.map((d) => count(p.targetDiagnostics, d)).join(" | ") +
      " |",
  ),
  "",
  "## Provenance",
  "",
  `- Rule: \`${manifest.targetRule.code}\` at \`${manifest.analysis.ruleSourceCommit}\` ` +
    `(based on Azure/typespec-azure \`release/december-2026\`), local package SHA-256 ` +
    `\`${manifest.armLibraryProvenance?.packageSha256 ?? "unrecorded"}\`.`,
  `- Compiler \`${manifest.compilerVersion}\`, ARM \`${manifest.armLibraryVersion}\`, Node \`${manifest.nodeVersion}\`.`,
  `- Report tool source hash \`${manifest.customTool.sourceHash}\`` +
    (values["tool-commit"]
      ? `, published as [\`${values["tool-commit"].slice(0, 10)}\`](https://github.com/markcowl/azure-rest-api-specs/tree/${values["tool-commit"]}/eng/tools/typespec-arm-resource-data).`
      : "."),
  "",
);
await writeFile(join(dir, "SUMMARY.md"), lines.join("\n"));
console.log(`Wrote ${join(dir, "SUMMARY.md")}`);
