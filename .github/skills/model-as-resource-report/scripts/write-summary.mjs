#!/usr/bin/env node
// Writes a compact SUMMARY.md for a model-as-resource report from its manifest.
// Usage: node write-summary.mjs <aggregate-report-dir> [--tool-commit <sha>] [--gaps <gaps.json>]
// gaps.json (optional): { "source": url, "operations": [{ "verb", "path", "operation", "reason"? }] }.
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
if (findings.length !== summary.findings) throw new Error("Finding count mismatch.");
const unknown = findings.filter((f) => f.diagnosticVariant !== "model-as-resource").length;
const count = (list, d) => list.filter((f) => f.recommendedDecorator === d).length;
const specLink = (p) => `../../../${p.projectRoot}/${reportDirectory}/README.md`;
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
  const { source, operations: gaps } = JSON.parse(await readFile(values.gaps, "utf8"));
  const found = new Map();
  for (const f of findings) {
    if (f.operation?.path) {
      found.set(`${f.operation.verb.toUpperCase()} ${norm(f.operation.path)}`, f);
    }
  }
  const hits = gaps.filter((g) => found.has(`${g.verb} ${norm(g.path)}`));
  lines.push(
    "## Coverage of the Bicep-parity rule gap",
    "",
    `${hits.length} of ${gaps.length} operations listed in the Bicep-parity [rule gap](${source}) are flagged.`,
    "",
    "| Operation | Result |",
    "| --- | --- |",
    ...gaps.map((g) => {
      const f = found.get(`${g.verb} ${norm(g.path)}`);
      const result = f
        ? `[${f.findingId}](../../../${f.projectRoot}/${reportDirectory}/README.md#${f.findingId.toLowerCase()}) \`${f.recommendedDecorator}\``
        : `not flagged: ${g.reason ?? "outside rule scope"}`;
      return `| \`${g.verb}\` \`${g.operation}\` | ${result} |`;
    }),
    "",
  );
}

const affected = manifest.projects
  .filter((p) => p.findingCount > 0)
  .sort((a, b) => b.findingCount - a.findingCount || a.projectRoot.localeCompare(b.projectRoot));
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
