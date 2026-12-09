import { execFileSync } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Findings, FolderResult, OpRef } from "./compare.ts";
import { guides } from "./guide.ts";
import { classify, fixTypes, type Bucket, type Issue, type Worklist } from "./worklist.ts";

export interface ReportOptions {
  out: string;
  date: string;
  specs: string;
  bicep: string;
  work: string;
  /** provider-or-resource-operation categories.json to join against. */
  lint?: string;
  /** CSV appended with one row per snapshot; the dashboard renders it as a burndown. */
  history?: string;
}

const historyHeader = "date,specsCommit,specsToFix,typespecIssues,estHours,hardIssues,noTypeSpecFolders,foldersCorrelated,folders";

async function appendHistory(file: string, row: string[]): Promise<string[][]> {
  let lines: string[];
  try {
    lines = (await readFile(file, "utf8")).split(/\r?\n/).filter(Boolean);
    if (lines[0] !== historyHeader) lines = [historyHeader];
  } catch {
    lines = [historyHeader];
  }
  lines = lines.filter((line, index) => index === 0 || !line.startsWith(`${row[0]},`));
  lines.push(row.join(","));
  await writeFile(file, `${lines.join("\n")}\n`);
  return lines.slice(1).map((line) => line.split(","));
}

function head(repo: string): string {
  try {
    return execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

const esc = (text: string | number) => String(text).replaceAll("|", "\\|").replaceAll("\n", " ");
function table(headers: string[], rows: (string | number)[][]): string {
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map(esc).join(" | ")} |`),
  ].join("\n");
}
const slug = (spec: string) => spec.replace(/^specification\//, "").replace(/^\(bicep\) /, "bicep__").replaceAll("/", "__");
const specLabel = (spec: string) => spec.replace(/^specification\//, "").replace("/resource-manager/", " › ");
const anchor = (id: string) => id.replace(/[^a-z0-9-]/gi, "").toLowerCase();
const hours = (h: number) => (h >= 16 ? `${(h / 8).toFixed(1)} d` : `${h} h`);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const bucketTitle: Record<Bucket, string> = {
  typespec: "🔧 Needs a TypeSpec change",
  "out-of-scope": "⏸ Out of scope for TypeSpec fixes",
  generator: "⚙️ Bicep generator rule (no spec change)",
  "no-bicep-impact": "ℹ️ No Bicep impact",
};
const bucketMeaning: Record<Bucket, string> = {
  typespec: "An existing TypeSpec spec must change before it can generate the same Bicep types.",
  "out-of-scope": "No TypeSpec exists for the folder, or the Bicep api-version predates the TypeSpec conversion. Bicep keeps generating these from swagger.",
  generator: "The metadata is sufficient; the Bicep generator needs a mapping or filter rule.",
  "no-bicep-impact": "Operations the resolver drops where Bicep has no resource or function. Listed for completeness only.",
};

export async function writeReport(findings: Findings, options: ReportOptions): Promise<void> {
  const out = options.out;
  await rm(join(out, "specs"), { recursive: true, force: true });
  await mkdir(join(out, "specs"), { recursive: true });
  await mkdir(join(out, "dashboard"), { recursive: true });
  const specsCommit = head(options.specs);
  const bicepCommit = head(options.bicep);
  const manifest = { date: options.date, specsCommit, bicepTypesCommit: bicepCommit, tool: "eng/tools/typespec-bicep-parity", lint: options.lint ? "provider-or-resource-operation (Azure/typespec-azure#6221)" : undefined };
  const specUrl = (path: string) => {
    const [file, line] = path.split("#");
    return `https://github.com/Azure/azure-rest-api-specs/blob/${specsCommit}/${file}${line ? `#${line}` : ""}`;
  };
  const srcLink = (path: string) => `[${path.replace(/^specification\/[^/]+\/resource-manager\//, "").replace("#L", ":")}](${specUrl(path)})`;
  const bicepLink = (file: string) => {
    const md = file.replace(/types\.json$/, "types.md");
    return `[${md.replace(/\/types\.md$/, "")}](https://github.com/Azure/bicep-types-az/blob/${bicepCommit}/generated/${md})`;
  };

  const worklist: Worklist = classify(findings, { specs: options.specs, work: options.work, lint: options.lint });
  const issues = worklist.issues;
  const bucketOf = (issue: Issue) => fixTypes[issue.fixType].bucket;
  const tsIssues = issues.filter((issue) => bucketOf(issue) === "typespec");
  const bySpec = new Map<string, Issue[]>();
  for (const issue of tsIssues) bySpec.set(issue.spec, [...(bySpec.get(issue.spec) ?? []), issue]);
  const effort = (list: Issue[]) => list.reduce((sum, issue) => sum + fixTypes[issue.fixType].hours, 0);
  const specRows = [...bySpec].sort((a, b) => effort(b[1]) - effort(a[1]) || a[0].localeCompare(b[0]));
  const foldersBySpec = new Map<string, Set<string>>();
  for (const folder of findings.folders)
    for (const project of folder.projects) foldersBySpec.set(project.dir, (foldersBySpec.get(project.dir) ?? new Set()).add(folder.folder));
  const fixOrder = Object.values(fixTypes).map((fix) => fix.id);
  const hard = tsIssues.filter((issue) => fixTypes[issue.fixType].hard);

  // ---------- per-issue rendering ----------
  const opLine = (op: OpRef) =>
    `${op.verb.toUpperCase()} \`${op.path}\` — \`${op.name}\`${op.source ? ` (${srcLink(op.source)})` : ""}, resolved as ${op.resolvedAs === "provider" ? "provider operation" : op.resolvedAs === "dropped" ? "**not in resolver output**" : `\`${op.resolvedAs.slice(9)}\``}`;
  function issueBlock(issue: Issue, index: number): string[] {
    const lines: string[] = [];
    const title = issue.bicepType ? `\`${issue.bicepType}\`` : fixTypes[issue.fixType].title;
    lines.push(`<a id="${anchor(`${issue.fixType}-${index}`)}"></a>`, `#### ${index}. ${title}`, "");
    lines.push(`- **Fix type:** [${fixTypes[issue.fixType].title}](../fix-guide.md#${anchor(issue.fixType)}) · effort ≈ ${hours(fixTypes[issue.fixType].hours)}`);
    if (issue.versions.length) lines.push(`- **Bicep api-versions:** ${issue.versions.join(", ")}`);
    lines.push(`- **Problem:** ${issue.problem}`);
    lines.push(`- **Fix:** ${issue.fix}`);
    const reg = issue.registration;
    if (reg) {
      lines.push("- **Registration details:**");
      if (reg.model) lines.push(`  - Resource model: \`${reg.model}\`${reg.modelSource ? ` (${srcLink(reg.modelSource)})` : ""}`);
      lines.push(`  - Base: ${reg.base}`);
      if (reg.modelRegisteredAs) {
        lines.push(`  - ⚠️ The model is already the registered model of \`${reg.modelRegisteredAs}\` — a separate resource model is needed for this type`);
        lines.push(`  - New model: \`@segment("${reg.requiredSegment}")\`${reg.singleton ? `, \`@singleton("${reg.singleton}")\`` : reg.nameParameter ? `, key \`"${reg.nameParameter}"\`` : ""}`);
      }
      if (reg.flatBody)
        lines.push("  - ⚠️ Bicep's body has no `properties` envelope → use `@Azure.ResourceManager.Legacy.customAzureResource` on the model instead of a resource template");
      if (reg.modelRegisteredAs) {
        // The segment and key lines above describe the new model.
      } else if (reg.existingSegment) {
        lines.push(
          reg.existingSegment === reg.requiredSegment
            ? `  - Type segment: the model already declares \`${reg.existingSegment}\`, which matches Bicep ✓`
            : `  - Type segment: Bicep needs \`${reg.requiredSegment}\`; the model declares \`${reg.existingSegment}\` → change it to \`"${reg.requiredSegment}"\``,
        );
      } else if (reg.defaultSegment) {
        lines.push(
          reg.defaultSegment === reg.requiredSegment
            ? `  - Type segment: default \`${reg.defaultSegment}\` (from the model name) matches Bicep — no \`SegmentName\` needed`
            : `  - Type segment: Bicep needs \`${reg.requiredSegment}\`; the default from the model name is \`${reg.defaultSegment}\` → set \`SegmentName = "${reg.requiredSegment}"\``,
        );
      } else lines.push(`  - Type segment: \`${reg.requiredSegment}\``);
      if (reg.singleton && !reg.modelRegisteredAs) lines.push(`  - Name: literal \`${reg.singleton}\` → \`@singleton("${reg.singleton}")\``);
      else if (reg.nameParameter && !reg.modelRegisteredAs)
        lines.push(
          reg.existingKey
            ? reg.existingKey === reg.nameParameter
              ? `  - Key: the model already declares \`${reg.existingKey}\`, matching the path parameter ✓`
              : `  - Key: the model declares \`${reg.existingKey}\`; set it to \`"${reg.nameParameter}"\` to keep the path parameter`
            : reg.defaultKeyName === reg.nameParameter
            ? `  - Key: path parameter \`${reg.nameParameter}\` matches the default key name`
            : `  - Key: set \`KeyName = "${reg.nameParameter}"\` to keep the path parameter${reg.defaultKeyName ? ` (default would be \`${reg.defaultKeyName}\`)` : ""}`,
        );
      if (reg.parentType)
        lines.push(
          !reg.parentRegistered
            ? `  - Parent: \`${reg.parentType}\` is **not registered** — register it too, then \`@parentResource(...)\``
            : reg.existingParent
            ? `  - Parent: model already declares \`@parentResource(${reg.existingParent})\` (\`${reg.parentType}\`) ✓`
            : `  - Parent: add \`@parentResource(${reg.parentModel?.split(".").at(-1)})\` (\`${reg.parentType}\`, already registered)`,
        );
      lines.push(`  - Bicep scopes: readable ${reg.readable}; writable ${reg.writable}`);
    }
    if (issue.lint.length) {
      const verdict = issue.lintVerdict === "yes" ? "**Yes**" : "**Unknown**";
      lines.push(`- **provider-or-resource-operation:** ${verdict} — ${issue.lintNote ?? "a related violation exists; it is unknown whether resolving it fixes this issue."}`);
      for (const ref of issue.lint)
        lines.push(`  - [${ref.id}](${ref.sourceUrl}) \`${ref.category}\` on ${ref.verb.toUpperCase()} \`${ref.name.split(".").at(-1)}\`${ref.exact ? "" : " (same resource type, different operation)"}`);
    }
    if (issue.ops.length) {
      lines.push("- **TypeSpec operations on this type's paths:**");
      for (const op of issue.ops) lines.push(`  - ${opLine(op)}`);
    }
    const other = issue.sources.filter((source) => !issue.ops.some((op) => op.source === source) && source !== reg?.modelSource);
    if (other.length) lines.push(`- **Sources:** ${other.map(srcLink).join(" · ")}`);
    if (issue.bicepFiles.length) lines.push(`- **Bicep:** ${issue.bicepFiles.map(bicepLink).join(" · ")}`);
    lines.push("");
    return lines;
  }

  // ---------- per-spec pages ----------
  const issueAnchors = new Map<string, string>();
  for (const [spec, list] of specRows) {
    const lines = [`# ${specLabel(spec)}`, "", "[← summary](../README.md) · [fix guide](../fix-guide.md)", ""];
    lines.push(`- **TypeSpec project:** [${spec}](${specUrl(spec)})`);
    lines.push(`- **Bicep folders:** ${[...new Set([...(foldersBySpec.get(spec) ?? []), ...list.flatMap((issue) => issue.folders)])].sort().map((folder) => `\`${folder}\``).join(", ")}`);
    lines.push(`- **Issues:** ${list.length} · **estimated effort:** ${hours(effort(list))}`, "");
    const counts = fixOrder.map((id) => [id, list.filter((issue) => issue.fixType === id)] as const).filter(([, l]) => l.length);
    lines.push(table(["Fix type", "Issues", "Effort"], counts.map(([id, l]) => [`[${fixTypes[id].title}](#${anchor(id)})`, l.length, hours(effort(l))])), "");
    let n = 0;
    for (const [id, l] of counts) {
      lines.push(`<a id="${anchor(id)}"></a>`, `## ${fixTypes[id].title} (${l.length})`, "");
      for (const issue of l.sort((a, b) => (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))) {
        issueAnchors.set(issue.key, `specs/${slug(spec)}.md#${anchor(`${issue.fixType}-${n + 1}`)}`);
        lines.push(...issueBlock(issue, ++n));
      }
    }
    await writeFile(join(out, "specs", `${slug(spec)}.md`), lines.join("\n"));
  }

  // ---------- fix guide ----------
  const guideLines = ["# Fix guide", "", "[← summary](README.md)", "", "General guidance per fix type. Each spec page gives the specific fix for each issue.", ""];
  for (const id of fixOrder) {
    const g = guides[id];
    if (!g) continue;
    const count = issues.filter((issue) => issue.fixType === id).length;
    if (!count) continue;
    guideLines.push(`<a id="${anchor(id)}"></a>`, `## ${fixTypes[id].title}`, "", `*${bucketTitle[fixTypes[id].bucket]} · ${plural(count, "issue")} in this snapshot*`, "");
    guideLines.push(`**What it means.** ${g.meaning}`, "", "**How to fix.**", "", ...g.fix.map((step) => `- ${step}`), "");
    guideLines.push(`**Effort.** ${g.effort}`, "", `**provider-or-resource-operation.** ${g.lint}`, "");
    if (g.prevention) guideLines.push(`**Prevention.** ${g.prevention}`, "");
  }
  await writeFile(join(out, "fix-guide.md"), guideLines.join("\n"));

  // ---------- coverage ----------
  const folders = [...findings.folders].sort((a, b) => a.folder.localeCompare(b.folder));
  const none = folders.filter((folder) => folder.projects.length === 0);
  const missingVersions = issues.filter((issue) => issue.fixType === "version-not-in-typespec");
  const status = (folder: FolderResult) =>
    folder.projects.length === 0 ? "❌ none" : bySpec.has(folder.projects[0].dir) || folder.projects.some((p) => bySpec.has(p.dir)) ? "🔧 fixes needed" : "✅ no TypeSpec fixes";
  const coverage = [
    "# Folder correlation and TypeSpec coverage",
    "",
    "[← summary](README.md)",
    "",
    `Each Bicep \`generated/\` folder is correlated to azure-rest-api-specs through the swagger readme(s) in its \`log.out\`, then to the ARM TypeSpec project(s) that emit that swagger. ${folders.length - none.length} of ${folders.length} folders correlate to at least one TypeSpec project.`,
    "",
    `<a id="no-typespec"></a>`,
    `## ❌ Folders with no TypeSpec (${none.length})`,
    "",
    "These are out of scope for spec fixes; Bicep keeps generating them from swagger.",
    "",
    table(
      ["Bicep folder", "Spec readme(s)"],
      none.map((folder) => [`\`${folder.folder}\``, folder.sources.map((source) => `[${source.replace(/^specification\//, "")}](${specUrl(source)})`).join("<br>") || "(no log.out source)"]),
    ),
    "",
    `<a id="missing-versions"></a>`,
    `## ⏸ Bicep api-versions not in TypeSpec (${missingVersions.length} folders)`,
    "",
    "The folder has TypeSpec, but Bicep also generates older api-versions that TypeSpec doesn't describe.",
    "",
    ...missingVersions
      .sort((a, b) => a.folders[0].localeCompare(b.folders[0]))
      .map((issue) => `- \`${issue.folders.join(", ")}\` → ${specLabel(issue.spec)}: ${issue.versions.join(", ")}`),
    "",
    `## Correlated folders (${folders.length - none.length})`,
    "",
    table(
      ["Bicep folder", "Status", "TypeSpec project(s)"],
      folders
        .filter((folder) => folder.projects.length)
        .map((folder) => [
          `\`${folder.folder}\``,
          status(folder),
          folder.projects
            .map((project) => (bySpec.has(project.dir) ? `[${specLabel(project.dir)}](specs/${slug(project.dir)}.md)` : specLabel(project.dir)))
            .join("<br>"),
        ]),
    ),
    "",
  ];
  await writeFile(join(out, "coverage.md"), coverage.join("\n"));

  // ---------- generator rules ----------
  const genIssues = issues.filter((issue) => bucketOf(issue) === "generator");
  const gen = ["# Bicep generator rules (no spec change)", "", "[← summary](README.md)", "", bucketMeaning.generator, ""];
  for (const id of fixOrder.filter((fid) => fixTypes[fid].bucket === "generator")) {
    const list = genIssues.filter((issue) => issue.fixType === id);
    if (!list.length) continue;
    gen.push(`<a id="${anchor(id)}"></a>`, `## ${fixTypes[id].title} (${list.length})`, "", guides[id].meaning, "");
    for (const issue of list.sort((a, b) => a.spec.localeCompare(b.spec) || (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))) {
      const links = [...issue.sources.slice(0, 1).map(srcLink), ...issue.bicepFiles.slice(-1).map(bicepLink)];
      gen.push(`- \`${issue.bicepType ?? "?"}\` (${specLabel(issue.spec)}; ${issue.versions.join(", ")}): ${issue.problem}${links.length ? ` — ${links.join(" · ")}` : ""}`);
    }
    gen.push("");
  }
  const noImpact = issues.filter((issue) => issue.fixType === "no-bicep-impact");
  const noImpactBySpec = new Map<string, number>();
  for (const issue of noImpact) noImpactBySpec.set(issue.spec, (noImpactBySpec.get(issue.spec) ?? 0) + 1);
  gen.push(`<a id="no-bicep-impact"></a>`, `## ℹ️ No Bicep impact (${noImpact.length})`, "", guides["no-bicep-impact"].meaning, "");
  gen.push(table(["Spec", "Findings"], [...noImpactBySpec].sort((a, b) => b[1] - a[1]).map(([spec, count]) => [specLabel(spec), count])), "");
  await writeFile(join(out, "generator.md"), gen.join("\n"));

  // ---------- lint correlation ----------
  const ls = worklist.lintSummary;
  const lintByFix = fixOrder
    .map((id) => {
      const list = tsIssues.filter((issue) => issue.fixType === id);
      return [id, list.length, list.filter((i) => i.lintVerdict === "yes").length, list.filter((i) => i.lintVerdict === "unknown").length] as const;
    })
    .filter(([, total]) => total > 0);
  const missedOps = (issue: Issue) => issue.ops.filter((op) => op.resolvedAs === "dropped" || op.resolvedAs === "provider");
  const missed = tsIssues.filter((issue) => !issue.lint.length && missedOps(issue).length && issue.fixType !== "parameterized-type");
  const missedNs = missed.filter((issue) => missedOps(issue).some((op) => !op.interface));
  const missedIf = missed.filter((issue) => !missedNs.includes(issue));
  const gapLines = (list: Issue[]) =>
    list
      .sort((a, b) => a.spec.localeCompare(b.spec) || (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))
      .flatMap((issue) => [
        `- \`${issue.bicepType}\` (${fixTypes[issue.fixType].title}) — [${specLabel(issue.spec)}](${issueAnchors.get(issue.key) ?? `specs/${slug(issue.spec)}.md`})`,
        ...missedOps(issue).map((op) => `  - ${opLine(op)}`),
      ]);
  const lintPage = [
    "# provider-or-resource-operation ↔ Bicep issues",
    "",
    "[← summary](README.md)",
    "",
    `The [provider-or-resource-operation](https://github.com/Azure/typespec-azure/pull/6221) rule was run on the same specs commit (${ls.total} findings). Each Bicep issue is joined to lint findings on the **same operation** (project, verb, path), or on another operation of the same resource type.`,
    "",
    "- **Yes** — resolving the violation the way the rule recommends fixes the Bicep issue. The issue's details say whether the default type segment/key match or must be set.",
    "- **Unknown** — a related violation exists but resolving it may not be sufficient.",
    "- Issues with no related violation have no lint line.",
    "",
    table(
      ["Fix type", "Issues", "Yes", "Unknown"],
      lintByFix.map(([id, total, yes, unknown]) => [`[${fixTypes[id].title}](fix-guide.md#${anchor(id)})`, total, yes, unknown]),
    ),
    "",
    `<a id="rule-gaps"></a>`,
    `## Rule gaps: operations with Bicep impact that resolveArmResources drops, not flagged (${missed.length})`,
    "",
    "Each issue below needs a TypeSpec fix because its operations are dropped by resolveArmResources (or reported as provider operations on a resource path), but the rule reported nothing on them. These are candidates for extending the rule.",
    "",
    `### Declared directly in a namespace, not in an interface (${missedNs.length})`,
    "",
    "resolveArmResources only considers operations inside interfaces, so these are invisible to it. Proposed check: flag ARM operations declared outside an interface (or have resolveArmResources include them).",
    "",
    ...gapLines(missedNs),
    "",
    `### Declared in an interface (${missedIf.length})`,
    "",
    ...gapLines(missedIf),
    "",
  ];
  await writeFile(join(out, "lint-correlation.md"), lintPage.join("\n"));

  // ---------- burndown CSV + worklist JSON ----------
  const csv = ["date,spec,fixType,bucket,issues,estHours,lintYes,lintUnknown"];
  const groups = new Map<string, Issue[]>();
  for (const issue of issues) groups.set(`${issue.spec}\u0000${issue.fixType}`, [...(groups.get(`${issue.spec}\u0000${issue.fixType}`) ?? []), issue]);
  for (const [key, list] of [...groups].sort()) {
    const [spec, fix] = key.split("\u0000");
    csv.push([options.date, spec, fix, fixTypes[fix].bucket, list.length, effort(list), list.filter((i) => i.lintVerdict === "yes").length, list.filter((i) => i.lintVerdict === "unknown").length].join(","));
  }
  await writeFile(join(out, "burndown.csv"), `${csv.join("\n")}\n`);
  await writeFile(join(out, "worklist.json"), `${JSON.stringify({ manifest, lintSummary: { ...ls, unregisteredMissed: ls.unregisteredMissed.map((i) => i.key) }, issues }, null, 1)}\n`);
  await writeFile(join(out, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(join(out, "findings.json"), `${JSON.stringify({ manifest, folders }, null, 1)}\n`);

  const totalHours = effort(tsIssues);
  const history = await appendHistory(options.history ?? join(out, "history.csv"), [
    options.date,
    specsCommit.slice(0, 10),
    String(bySpec.size),
    String(tsIssues.length),
    String(totalHours),
    String(hard.length),
    String(none.length),
    String(folders.length - none.length),
    String(folders.length),
  ]);
  await writeFile(join(out, "dashboard", "index.html"), dashboard(options.date, specRows.map(([spec, list]) => ({ spec, page: `../specs/${slug(spec)}.md`, issues: list.length, hours: effort(list), hard: list.filter((i) => fixTypes[i.fixType].hard).length, yes: list.filter((i) => i.lintVerdict === "yes").length, types: [...new Set(list.map((i) => fixTypes[i.fixType].title))].join(", ") })), history));

  // ---------- README ----------
  const bucketRows = (["typespec", "out-of-scope", "generator", "no-bicep-impact"] as Bucket[]).map((bucket) => {
    const list = issues.filter((issue) => bucketOf(issue) === bucket);
    const specs = new Set(list.map((issue) => issue.spec));
    const link = { typespec: "#specs-needing-typespec-fixes", "out-of-scope": "coverage.md", generator: "generator.md", "no-bicep-impact": "generator.md#no-bicep-impact" }[bucket];
    return [`[${bucketTitle[bucket]}](${link})`, specs.size, list.length];
  });
  const readme = [
    `# ARM TypeSpec → Bicep types parity — ${options.date}`,
    "",
    `Inputs: azure-rest-api-specs [\`${specsCommit.slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}) · bicep-types-az [\`${bicepCommit.slice(0, 10)}\`](https://github.com/Azure/bicep-types-az/tree/${bicepCommit})${options.lint ? " · provider-or-resource-operation ([typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221))" : ""}`,
    "",
    "**Question:** what must change in existing TypeSpec specs so that Bicep types generated from `resolveArmResources` metadata are the *same* as today's `generated/` types?",
    "",
    "## Summary",
    "",
    `- **${bySpec.size} TypeSpec projects need changes**, ${plural(tsIssues.length, "issue")}, roughly **${hours(totalHours)}** of spec work (heuristic effort per fix type, see [fix guide](fix-guide.md)).`,
    `- **${tsIssues.filter((i) => i.lintVerdict === "yes").length} of ${tsIssues.length} issues** are fixed by resolving a \`provider-or-resource-operation\` violation (Yes); ${tsIssues.filter((i) => i.lintVerdict === "unknown").length} have a related violation with Unknown effect. [Details](lint-correlation.md).`,
    `- **${hard.length} hard issues** (${[...new Set(hard.map((i) => fixTypes[i.fixType].title))].join("; ")}) — see [below](#hard-items).`,
    `- **${none.length} of ${folders.length} Bicep folders have no TypeSpec** → [list](coverage.md#no-typespec). ${missingVersions.length} more folders have Bicep api-versions older than their TypeSpec → [list](coverage.md#missing-versions).`,
    `- **${issues.filter((i) => i.fixType === "version-not-in-owning-project").length} resource/version pairs** are out of scope because the api-version is not in the TypeSpec project that defines the resource (the folder spans several projects) → [fix guide](fix-guide.md#${anchor("version-not-in-owning-project")}).`,
    `- The metadata is otherwise sufficient: the remaining differences are Bicep generator mapping/filter rules → [generator rules](generator.md).`,
    "",
    "## Findings by bucket",
    "",
    table(["Bucket", "Specs / folders", "Issues"], bucketRows),
    "",
    ...(["typespec", "out-of-scope", "generator", "no-bicep-impact"] as Bucket[]).map((bucket) => `- ${bucketTitle[bucket]}: ${bucketMeaning[bucket]}`),
    "",
    "## TypeSpec fixes by type",
    "",
    table(
      ["Fix type", "Specs", "Issues", "Effort", "Lint: Yes"],
      fixOrder
        .filter((id) => fixTypes[id].bucket === "typespec")
        .map((id) => [id, tsIssues.filter((issue) => issue.fixType === id)] as const)
        .filter(([, list]) => list.length)
        .map(([id, list]) => [`[${fixTypes[id].title}](fix-guide.md#${anchor(id)})`, new Set(list.map((i) => i.spec)).size, list.length, hours(effort(list)), list.filter((i) => i.lintVerdict === "yes").length]),
    ),
    "",
    `<a id="hard-items"></a>`,
    "## Hard items",
    "",
    ...fixOrder
      .filter((id) => fixTypes[id].hard && fixTypes[id].bucket === "typespec")
      .flatMap((id) => {
        const list = hard.filter((i) => i.fixType === id);
        if (!list.length) return [];
        const specs = [...new Set(list.map((i) => i.spec))];
        return [`- **${fixTypes[id].title}** — ${plural(list.length, "issue")} in ${plural(specs.length, "spec")}: ${specs.map((spec) => `[${specLabel(spec)}](specs/${slug(spec)}.md)`).join(", ")}`];
      }),
    "",
    `<a id="specs-needing-typespec-fixes"></a>`,
    `## Specs needing TypeSpec fixes (${bySpec.size})`,
    "",
    "Sorted by estimated effort. Each page lists every issue with the specific fix, source links, Bicep links and the related lint violation.",
    "",
    table(
      ["Spec", "Issues", "Effort"],
      specRows.map(([spec, list]) => [`[${specLabel(spec)}](specs/${slug(spec)}.md)`, list.length, hours(effort(list))]),
    ),
    "",
    "## More",
    "",
    "[Fix guide](fix-guide.md) · [Coverage & correlation](coverage.md) · [Generator rules](generator.md) · [Lint correlation](lint-correlation.md) · [Prevention checks](prevention.md) · [Methodology](methodology.md) · [Dashboard](dashboard/index.html) · [burndown.csv](burndown.csv) · [worklist.json](worklist.json)",
    "",
  ];
  await writeFile(join(out, "README.md"), readme.join("\n"));

  // ---------- prevention ----------
  const prevention = [
    "# Prevention: proposed lint rules and checks",
    "",
    "[← summary](README.md)",
    "",
    "Ranked by the number of issues each would have prevented in this snapshot.",
    "",
    ...fixOrder
      .filter((id) => guides[id]?.prevention)
      .map((id) => [id, tsIssues.filter((issue) => issue.fixType === id)] as const)
      .sort((a, b) => b[1].length - a[1].length)
      .map(([id, list]) => `- **${fixTypes[id].title}** (${plural(list.length, "issue")}, ${plural(new Set(list.map((i) => i.spec)).size, "spec")}): ${guides[id].prevention}`),
    "",
  ];
  await writeFile(join(out, "prevention.md"), prevention.join("\n"));

  await writeFile(
    join(out, "methodology.md"),
    [
      "# Methodology",
      "",
      "[← summary](README.md)",
      "",
      "1. **Inventory** — read every `generated/<folder>/<provider>/<api-version>/types.json` in bicep-types-az and its `log.out` swagger readme sources; correlate each readme to ARM TypeSpec projects (`tspconfig.yaml` whose autorest output lands next to that readme).",
      "2. **Extract** — compile each TypeSpec project and call `resolveArmResources(program, { serviceVersions })` once per api-version. Record resources (type, name literals, scopes from lifecycle operation paths, body properties) and every HTTP operation with its source location and response model.",
      "3. **Compare** — for each Bicep resource-version in an api-version that TypeSpec emits, find the resolved resource of the same type and compare scopes, name, top-level and `properties` bag properties, and `list*` functions. Bicep types that the resolver doesn't return are matched to TypeSpec operations on the same instance path to explain why.",
      "4. **Classify** — each finding is bucketed (TypeSpec change / out of scope / generator rule / no impact) and given a fix type. Missing resources are sub-classified by scanning `resource-manager` swagger for the type's instance path (hand-written vs TypeSpec-generated). Registration details compute the TypeSpec default type segment (`pluralize(camelCase(Model))`) and key name (`camelCase(Model)Name`) exactly as `typespec-azure-resource-manager` does.",
      "5. **Lint join** — `provider-or-resource-operation` findings are joined by (project, verb, path ignoring parameter names). Verdict **Yes** only when the issue is an unregistered resource and the violation is on its own GET/PUT; otherwise **Unknown**.",
      "6. **Effort** — a heuristic per fix type (see fix guide), for burndown sizing only.",
      "",
      "Regenerate with `node eng/tools/typespec-bicep-parity/src/cli.ts all --specs <specs> --bicep <bicep-types-az> --work <work> --lint <categories.json> --out <report>` (see `.github/prompts/generate-arm-bicep-parity-report.prompt.md`).",
      "",
    ].join("\n"),
  );
  console.log(`report written to ${out}: ${bySpec.size} specs, ${tsIssues.length} TypeSpec issues, ${totalHours} h`);
}

interface DashRow {
  spec: string;
  page: string;
  issues: number;
  hours: number;
  hard: number;
  yes: number;
  types: string;
}

function dashboard(date: string, rows: DashRow[], history: string[][]): string {
  const data = JSON.stringify({ date, rows, history }).replaceAll("<", "\\u003c");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>ARM TypeSpec → Bicep parity (${date})</title>
<style>
body{font-family:Segoe UI,system-ui,sans-serif;margin:24px;color:#1f2328}h1{margin:0 0 4px}.sub{color:#59636e;margin-bottom:16px}
.cards{display:flex;gap:12px;flex-wrap:wrap}.card{border:1px solid #d1d9e0;border-radius:8px;padding:12px 16px;min-width:150px}.card b{display:block;font-size:26px}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{border-bottom:1px solid #d1d9e0;padding:4px 8px;text-align:left}th{cursor:pointer;background:#f6f8fa}input{padding:4px 8px;margin:8px 0}
</style></head><body>
<h1>ARM TypeSpec → Bicep types parity</h1>
<div class="sub">Snapshot ${date} · <a href="../README.md">executive summary</a></div>
<div class="cards" id="cards"></div>
<h3>Burndown (TypeSpec issues · specs to fix · hard issues)</h3><svg id="trend" width="720" height="160" style="border:1px solid #d1d9e0;border-radius:6px"></svg>
<h3>Specs needing TypeSpec fixes</h3><input id="q" placeholder="filter spec">
<table><thead><tr><th data-k="spec">Spec</th><th data-k="issues">Issues</th><th data-k="hours">Est. hours</th><th data-k="hard">Hard</th><th data-k="yes">Fixed by lint</th><th data-k="types">Fix types</th></tr></thead><tbody id="rows"></tbody></table>
<script>
const D=${data};const sum=k=>D.rows.reduce((s,r)=>s+r[k],0);
document.getElementById("cards").innerHTML=[["Specs to fix",D.rows.length],["TypeSpec issues",sum("issues")],["Estimated hours",sum("hours")],["Hard issues",sum("hard")],["Fixed by lint rule",sum("yes")]].map(([k,v])=>"<div class=card><b>"+v+"</b>"+k+"</div>").join("");
let sortKey="hours",dir=-1;
function render(){const q=document.getElementById("q").value.toLowerCase();const rows=D.rows.filter(r=>!q||r.spec.toLowerCase().includes(q)).sort((a,b)=>(a[sortKey]>b[sortKey]?1:a[sortKey]<b[sortKey]?-1:0)*dir);
document.getElementById("rows").innerHTML=rows.map(r=>"<tr><td><a href='"+r.page+"'>"+r.spec.replace(/^specification\\//,"")+"</a></td><td>"+r.issues+"</td><td>"+r.hours+"</td><td>"+r.hard+"</td><td>"+r.yes+"</td><td>"+r.types+"</td></tr>").join("")}
document.querySelectorAll("th").forEach(th=>th.onclick=()=>{const k=th.dataset.k;dir=sortKey===k?-dir:-1;sortKey=k;render()});document.getElementById("q").oninput=render;render();
(function(){const h=D.history,svg=document.getElementById("trend");if(!h.length)return;const series=[[3,"#bc4c00","TypeSpec issues"],[2,"#0969da","specs to fix"],[5,"#cf222e","hard"]];
const max=Math.max(1,...h.flatMap(r=>series.map(([i])=>+r[i])));const x=i=>40+(h.length===1?320:i*(660/(h.length-1))),y=v=>140-v/max*120;let s="";
for(const [i,c,label] of series){s+="<polyline fill='none' stroke='"+c+"' stroke-width='2' points='"+h.map((r,j)=>x(j)+","+y(+r[i])).join(" ")+"'/>";h.forEach((r,j)=>s+="<circle r='3' fill='"+c+"' cx='"+x(j)+"' cy='"+y(+r[i])+"'><title>"+r[0]+" "+label+": "+r[i]+"</title></circle>")}
h.forEach((r,j)=>s+="<text x='"+x(j)+"' y='155' font-size='10' text-anchor='middle'>"+r[0]+"</text>");svg.innerHTML=s;})();
</script></body></html>
`;
}
