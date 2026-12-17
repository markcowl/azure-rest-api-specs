import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { isInstancePath, type Findings, type FolderResult, type OpRef } from "./compare.ts";
import { causeInfo, consultTitles, defaultTracking, diagnose, trackingTitles, verdictTitles, verdicts, type Cause, type Consult, type Verdict } from "./diagnose.ts";
import { burndownCurve, burndownSvg, Calendar, loadOrCreateBaseline, nextMonday, scheduleEncoding, scheduleSerial, type PlanItem, type Scheduled } from "./schedule.ts";
import { guides } from "./guide.ts";
import { gapReasonInfo, gapReasons, poroCoverage, type PoroGap } from "./poro-gaps.ts";
import { correlateRules, ruleInfo, zeroResourceCause, type RuleFinding } from "./rule-correlation.ts";
import { diffSnapshots } from "./diff.ts";

const issueLink = (url: string) => `[${url.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/issues\//, "$1#")}](${url})`;
import {
  buckets,
  classify,
  fixTypes,
  type Bucket,
  type Complexity,
  type Issue,
  type PoroAccount,
  type PoroEffect,
  type PoroRelation,
  type Worklist,
} from "./worklist.ts";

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
  /** Tracking-issue URLs by fix type, merged over the built-in defaults. */
  tracking?: Record<string, string>;
  /** First working day of the burndown plan (default: the Monday after the snapshot date). */
  planStart?: string;
  /** Non-working days (MM-dd) for the burndown plan. */
  holidays?: string[];
  /** Label of the ARM library used for the extract, e.g. `0.75.1-dev (release/december-2026 @ d22795788e)`. */
  armLibrary?: string;
  /** typespec-azure commit for rule documentation links. */
  armLibraryCommit?: string;
  /** Previous snapshot's report directory, compared in changes.md. */
  previous?: string;
  /** Report directory generated from the same inputs with the released ARM library, to isolate the library's effect. */
  libraryBaseline?: string;
  /** Recompute the burndown baseline instead of reusing burndown-plan.json next to the history file. */
  replan?: boolean;
}

const historyHeader =
  "date,specsCommit,specsToFix,typespecIssues,poroCovered,needsConsultation,readyFolders,readyPairs,comparedPairs,noTypeSpecFolders,foldersCorrelated,folders,filesMatched,filesEncoding,filesNoResources,filesConsult,filesMissingResources,filesOlderVersions,filesNoOverlap,filesNoTypeSpec,files,encodingResourceIssues,encodingOperationIssues,encodingSpecsRemaining,zeroResourceSpecsRemaining";

async function appendHistory(file: string, row: string[]): Promise<string[][]> {
  let lines: string[];
  try {
    lines = (await readFile(file, "utf8")).split(/\r?\n/).filter(Boolean);
    if (lines[0] !== historyHeader) lines = lines[0]?.split(",").length === historyHeader.split(",").length ? [historyHeader, ...lines.slice(1)] : [historyHeader];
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
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

const bucketTitle: Record<Bucket, string> = {
  typespec: "🔧 TypeSpec encoding changes",
  library: "📚 Library changes",
  emitter: "⚙️ Bicep emitter changes",
  missing: "⏸ Missing APIs (not covered by TypeSpec)",
  "no-bicep-impact": "ℹ️ No Bicep impact",
};
const bucketMeaning: Record<Bucket, string> = {
  typespec: "An existing TypeSpec spec must change (API-neutral) before it can generate the same Bicep types. One PR per spec.",
  library: "The specs are correct; `resolveArmResources` (typespec-azure-resource-manager) must change.",
  emitter: "The metadata is sufficient; a Bicep emitter built on `resolveArmResources` needs a mapping or filter rule. No spec change.",
  missing: "TypeSpec does not describe the API: no TypeSpec project, Bicep api-versions older than the TypeSpec conversion, or a resource still only in hand-written swagger. Bicep keeps generating these from swagger until TypeSpec covers them.",
  "no-bicep-impact": "Operations the resolver drops where Bicep has no resource or function. Listed for completeness only.",
};
const bucketLink: Record<Bucket, string> = {
  typespec: "#typespec-encoding-changes",
  library: "#library-changes",
  emitter: "emitter.md",
  missing: "coverage.md",
  "no-bicep-impact": "emitter.md#no-bicep-impact",
};
const complexityLabel: Record<Complexity, string> = { simple: "🟢 simple", moderate: "🟡 moderate", complex: "🔴 complex", none: "—" };
const complexityRank: Record<Complexity, number> = { none: 0, simple: 1, moderate: 2, complex: 3 };
const poroLabel: Record<PoroRelation, string> = {
  covered: "✅ fixed by resolving a PORO violation",
  related: "❔ related PORO violation, effect unknown",
  "rule-gap": "🕳 PORO pattern, not flagged (rule gap)",
  "bicep-specific": "🅱 Bicep-specific (outside PORO)",
};
const poroMeaning: Record<PoroRelation, string> = {
  covered: "Resolving the linked `provider-or-resource-operation` (PORO) violation the way the rule recommends fixes the Bicep issue. The issue details say whether the default type segment/key match Bicep or must be set.",
  related: "A PORO violation exists on the same resource type, but resolving it may not be sufficient (or the fix is not the registration the rule suggests).",
  "rule-gap": "The issue is the pattern PORO targets (GET/PUT of a resource not attached to a registered resource), but the rule did not flag it, usually because the operation uses an ARM action template with a GET/PUT verb. Fix as an unregistered resource.",
  "bicep-specific": "Outside PORO's scope (names, scopes, versions, models, list functions without a violation). Needed only for Bicep parity.",
};
const effectLabel: Record<PoroEffect, string> = {
  "fixes-issue": "Fixes a Bicep issue",
  "related-issue": "Related to a Bicep issue (effect unknown)",
  "bicep-unaffected": "No change to Bicep types",
  "no-bicep-type": "Type/function not in Bicep",
  "project-not-in-bicep": "Project not in any Bicep folder",
};
const rootCauseText: Record<string, [string, string]> = {
  "discriminated-resource": ["Polymorphic (`@discriminator`) resource body: Bicep emits variants; the comparison used the base model only.", "emitter"],
  "empty-properties-bag": ["TypeSpec declares an empty `properties` bag that Bicep omits.", "emitter"],
  "wrong-model-association": ["The operation is attached to another resource's model, so the resolver reports that model's body.", "typespec"],
  "bicep-uses-handwritten-swagger": ["Bicep for that api-version is generated from a hand-written swagger, not the TypeSpec output.", "missing"],
  "readonly-or-visibility-mapping": ["Read-only / visibility properties that Bicep includes or drops differently.", "emitter"],
  "versioning-drift": ["Property added/removed in a different api-version in TypeSpec than in the swagger Bicep used.", "typespec"],
  "comparison-bug": ["Bicep builds the body from operation request/response bodies (e.g. PUT-only when GET has no body), not the declared resource model.", "emitter"],
  other: ["Library phantom resource entries or one type with different schemas per scope; see each issue.", "library / emitter"],
};

export async function writeReport(findings: Findings, options: ReportOptions): Promise<void> {
  const out = options.out;
  for (const dir of ["specs", "poro"]) await rm(join(out, dir), { recursive: true, force: true });
  for (const dir of ["specs", "poro", "dashboard"]) await mkdir(join(out, dir), { recursive: true });
  await rm(join(out, "generator.md"), { force: true });
  const specsCommit = head(options.specs);
  const bicepCommit = head(options.bicep);
  const manifest = { date: options.date, specsCommit, bicepTypesCommit: bicepCommit, tool: "eng/tools/typespec-bicep-parity", armLibrary: options.armLibrary, lint: options.lint ? "provider-or-resource-operation (Azure/typespec-azure#6221)" : undefined };
  const specUrl = (path: string) => {
    const [file, line] = path.split("#");
    return `https://github.com/Azure/azure-rest-api-specs/blob/${specsCommit}/${file}${line ? `#${line}` : ""}`;
  };
  const srcLink = (path: string) => `[${path.replace(/^specification\/[^/]+\/resource-manager\//, "").replace("#L", ":")}](${specUrl(path)})`;
  const isProject = (dir: string) => dir.startsWith("specification/") && existsSync(join(options.specs, dir, "tspconfig.yaml"));
  const projectUrl = (dir: string) => `https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}/${dir}`;
  /** Primary TypeSpec source for an issue: the first operation, the resource model, or any recorded source. */
  const issueSource = (issue: Issue) => issue.ops.find((op) => op.source)?.source ?? issue.registration?.modelSource ?? issue.sources[0];
  const bicepLink = (file: string) => {
    const md = file.replace(/types\.json$/, "types.md");
    return `[${md.replace(/\/types\.md$/, "")}](https://github.com/Azure/bicep-types-az/blob/${bicepCommit}/generated/${md})`;
  };

  const worklist: Worklist = classify(findings, { specs: options.specs, work: options.work, lint: options.lint });
  diagnose(worklist, findings, { specs: options.specs, tracking: options.tracking });
  const issues = worklist.issues;
  const verdictOf = (issue: Issue): Verdict => issue.diagnosis?.verdict ?? "research";
  const bucketOf = (issue: Issue) => fixTypes[issue.fixType].bucket;
  const complexityOf = (issue: Issue) => fixTypes[issue.fixType].complexity;
  const inBucket = (bucket: Bucket) => issues.filter((issue) => bucketOf(issue) === bucket);
  const tsIssues = inBucket("typespec");
  const bySpec = new Map<string, Issue[]>();
  for (const issue of tsIssues) bySpec.set(issue.spec, [...(bySpec.get(issue.spec) ?? []), issue]);
  const maxComplexity = (list: Issue[]): Complexity =>
    list.reduce<Complexity>((max, issue) => (complexityRank[complexityOf(issue)] > complexityRank[max] ? complexityOf(issue) : max), "none");
  const workIssues = (list: Issue[]) => list.filter((issue) => complexityOf(issue) !== "none");
  const poroCount = (list: Issue[], relation: PoroRelation) => list.filter((issue) => issue.poro === relation).length;
  const specRows = [...bySpec].sort(
    (a, b) => complexityRank[maxComplexity(b[1])] - complexityRank[maxComplexity(a[1])] || workIssues(b[1]).length - workIssues(a[1]).length || a[0].localeCompare(b[0]),
  );
  const foldersBySpec = new Map<string, Set<string>>();
  for (const folder of findings.folders)
    for (const project of folder.projects) foldersBySpec.set(project.dir, (foldersBySpec.get(project.dir) ?? new Set()).add(folder.folder));
  const fixOrder = Object.values(fixTypes).map((fix) => fix.id);
  const consults: Consult[] = ["breaking-change", "library", "service-team"];
  const consultIssues = (c: Consult) => issues.filter((issue) => issue.diagnosis?.consult === c);
  const needsConsultation = issues.filter((issue) => issue.diagnosis?.consult);

  // ---------- ready now ----------
  const allFolders = [...findings.folders].sort((a, b) => a.folder.localeCompare(b.folder));
  const emptyFolders = allFolders.filter((folder) => folder.empty);
  const folders = allFolders.filter((folder) => !folder.empty);
  const none = folders.filter((folder) => folder.projects.length === 0);
  const blocking = (bucketsToCount: Bucket[]) => issues.filter((issue) => bucketsToCount.includes(bucketOf(issue)));
  const hits = (issue: Issue, folder: string, version?: string) =>
    issue.folders.includes(folder) && (!version || !issue.versions.length || issue.versions.includes(version));
  const readiness = (bucketsToCount: Bucket[]) => {
    const list = blocking(bucketsToCount);
    const readyFolders = folders.filter((folder) => folder.projects.length && !list.some((issue) => hits(issue, folder.folder)));
    let pairs = 0;
    let readyPairs = 0;
    for (const folder of folders)
      for (const version of folder.comparedVersions) {
        pairs++;
        if (!list.some((issue) => issue.fixType !== "version-not-in-typespec" && hits(issue, folder.folder, version))) readyPairs++;
      }
    return { readyFolders, pairs, readyPairs };
  };
  const readySpec = readiness(["typespec", "library", "missing"]);
  const readyAll = readiness(["typespec", "library", "emitter", "missing"]);
  const allPairs = folders.reduce((sum, folder) => sum + folder.bicepVersions.length, 0);

  // ---------- types.json breakdown: every Bicep types.json in exactly one category ----------
  // Issue categories apply only to api-versions TypeSpec describes; other api-versions are counted by why they can't be compared.
  const fileCategories = ["matched", "encoding", "no-resources", "consult", "missing-apis", "older-versions", "no-overlap", "no-typespec"] as const;
  type FileCategory = (typeof fileCategories)[number];
  const fileCategoryTitle: Record<FileCategory, string> = {
    "matched": "✅ Matched",
    "encoding": "🔧 TypeSpec encoding issue",
    "no-resources": "🚫 No resources encoded",
    "consult": "🧩 Library, design or breaking issue",
    "missing-apis": "➕ TypeSpec missing resources",
    "older-versions": "🕰️ Older versions missing TypeSpec",
    "no-overlap": "⏳ TypeSpec versions not yet in Bicep",
    "no-typespec": "⛔ No TypeSpec",
  };
  const fileCategoryMeaning: Record<FileCategory, string> = {
    "matched": "TypeSpec has this api-version and its `resolveArmResources` metadata produces the same types (possibly needing a generic [emitter rule](emitter.md)).",
    "encoding": "TypeSpec has this api-version and at least one API-neutral TypeSpec encoding issue touches the file.",
    "no-resources": "TypeSpec has this api-version but registers no ARM resources (`resolveArmResources` returns nothing), so Bicep would fall back to swagger. One fix per folder: register the resources.",
    "consult": "TypeSpec has this api-version; no encoding issue touches the file, but a library bug, design gap, breaking change or open question does ([needs consultation](README.md#needs-consultation)).",
    "missing-apis": "TypeSpec has this api-version but some resources are not in it (defined elsewhere, or only in hand-written swagger), and nothing else applies.",
    "older-versions": "The folder has TypeSpec for later api-versions, but this api-version predates TypeSpec (swagger only). Not compared.",
    "no-overlap": "The folder has TypeSpec, but none of TypeSpec's api-versions is in Bicep yet, so nothing can be compared.",
    "no-typespec": "No TypeSpec project for the folder.",
  };
  const encodingBuckets = new Set<Bucket>(["typespec", "library"]);
  const missingFixes = new Set(["add-resource", "version-not-in-owning-project", "handwritten-swagger"]);
  const typesFiles = new Map<string, { version: string; file: string }[]>();
  for (const folder of folders) {
    const list: { version: string; file: string }[] = [];
    const root = join(options.bicep, "generated", folder.folder);
    for (const namespace of await readdir(root, { withFileTypes: true }).catch(() => []))
      if (namespace.isDirectory())
        for (const version of await readdir(join(root, namespace.name), { withFileTypes: true }).catch(() => []))
          if (version.isDirectory() && existsSync(join(root, namespace.name, version.name, "types.json")))
            list.push({ version: version.name, file: `${folder.folder}/${namespace.name}/${version.name}/types.json` });
    typesFiles.set(folder.folder, list.sort((a, b) => a.file.localeCompare(b.file)));
  }
  const isEncoding = (issue: Issue) => encodingBuckets.has(bucketOf(issue)) || issue.fixType === "swagger-fallback";
  const fileIssues = new Map<string, Issue[]>();
  for (const issue of issues) {
    if (!isEncoding(issue) && !missingFixes.has(issue.fixType)) continue;
    const targets = issue.bicepFiles.length
      ? issue.bicepFiles
      : issue.folders.flatMap((folder) => (typesFiles.get(folder) ?? []).filter((f) => !issue.versions.length || issue.versions.includes(f.version)).map((f) => f.file));
    for (const file of new Set(targets)) fileIssues.set(file, [...(fileIssues.get(file) ?? []), issue]);
  }
  // Distinct issues behind a set of files: one TypeSpec fix usually shows up in every api-version generated from it.
  const operationFixes = new Set(["list-function", "wrong-resource-type", "wrong-model", "function-versioning"]);
  const issueKind = (issue: Issue): "resource" | "operation" | "other" | "missing" | undefined => {
    if (missingFixes.has(issue.fixType) || verdictOf(issue) === "not-in-typespec") return "missing";
    if (!isEncoding(issue) || issue.fixType === "swagger-fallback" || verdictOf(issue) === "no-work") return undefined;
    if (issue.fixType === "fixed-by-registration") return "resource";
    if (verdictOf(issue) !== "encoding") return "other";
    return operationFixes.has(issue.fixType) ? "operation" : "resource";
  };
  const fileCategory = new Map<string, FileCategory>();
  const folderCategory = new Map<string, FileCategory>();
  const fallbackFolders = new Set(issues.filter((issue) => issue.fixType === "swagger-fallback").flatMap((issue) => issue.folders));
  for (const folder of folders) {
    const files = typesFiles.get(folder.folder) ?? [];
    const compared = new Set(folder.comparedVersions);
    const direct = (file: string): FileCategory => {
      const kinds = new Set((fileIssues.get(file) ?? []).map(issueKind));
      return kinds.has("resource") || kinds.has("operation") ? "encoding" : kinds.has("other") ? "consult" : kinds.has("missing") ? "missing-apis" : "matched";
    };
    const anyCompared = files.some((f) => compared.has(f.version));
    for (const f of files)
      fileCategory.set(
        f.file,
        !folder.projects.length
          ? "no-typespec"
          : !anyCompared
            ? "no-overlap"
            : !compared.has(f.version)
              ? "older-versions"
              : fallbackFolders.has(folder.folder)
                ? "no-resources"
                : direct(f.file),
      );
    const cats = new Set(files.map((f) => fileCategory.get(f.file)!));
    folderCategory.set(
      folder.folder,
      (["no-typespec", "no-resources", "encoding", "consult", "missing-apis", "no-overlap", "matched", "older-versions"] as FileCategory[]).find((c) => cats.has(c)) ??
        (folder.projects.length ? "no-overlap" : "no-typespec"),
    );
  }
  const fileCount = (c: FileCategory) => [...fileCategory.values()].filter((v) => v === c).length;
  const foldersWith = (c: FileCategory) => folders.filter((folder) => (typesFiles.get(folder.folder) ?? []).some((f) => fileCategory.get(f.file) === c));
  const folderCount = (c: FileCategory) => foldersWith(c).length;
  const filesIn = (c: FileCategory) => [...fileCategory].filter(([, v]) => v === c).map(([file]) => file);
  const issuesBehind = (files: string[]) => {
    const set = new Set<Issue>();
    for (const file of files) if (["encoding", "consult"].includes(fileCategory.get(file)!)) for (const issue of fileIssues.get(file) ?? []) set.add(issue);
    const list = [...set];
    const n = (kind: string) => list.filter((issue) => issueKind(issue) === kind).length;
    return { resource: n("resource"), operation: n("operation"), other: n("other"), specs: new Set(list.filter((i) => issueKind(i) === "resource" || issueKind(i) === "operation").map((issue) => issue.spec)).size };
  };
  const dash = (n: number) => (n ? String(n) : "—");
  const breakdownRows = fileCategories.map((c) => {
    const behind = issuesBehind(filesIn(c));
    return [`[${fileCategoryTitle[c]}](breakdown.md#${c})`, fileCount(c), folderCount(c), dash(behind.resource), dash(behind.operation), dash(behind.other)];
  });
  const totalBehind = issuesBehind([...fileCategory.keys()]);
  const breakdownTable = table(
    ["Category", "types.json files", "Folders with these files", "Resource encoding issues", "Operation encoding issues", "Other issues"],
    [...breakdownRows, ["**Total**", `**${fileCategory.size}**`, `**${folderCategory.size}**`, `**${totalBehind.resource}**`, `**${totalBehind.operation}**`, `**${totalBehind.other}**`]],
  );
  const encBehind = issuesBehind(filesIn("encoding"));
  const encodingVerdicts = issues.filter((i) => verdictOf(i) === "encoding").length;
  const encodingNote = [
    `Only api-versions that TypeSpec describes are checked for issues; earlier api-versions are counted as [${fileCategoryTitle["older-versions"]}](breakdown.md#older-versions).`,
    `The ${fileCount("encoding")} encoding-issue files trace to **${encBehind.resource} resource and ${encBehind.operation} operation encoding issues** in ${encBehind.specs} TypeSpec projects; each issue is one TypeSpec fix that repeats across every api-version generated from it.`,
    `Resource issues: registration, name, scope, properties, versioning. Operation issues: list functions, operations on the wrong model or resource type, action versioning.`,
    `*Other issues* are library bugs, design gaps, breaking changes and open questions (see [needs consultation](README.md#needs-consultation)); an encoding-issue file can have these too.`,
    `The ${fileCount("no-resources")} [${fileCategoryTitle["no-resources"]}](breakdown.md#no-resources) files are in ${folderCount("no-resources")} folders, one fix each.`,
    encodingVerdicts > totalBehind.resource + totalBehind.operation
      ? `The [verdicts](README.md#verdicts) table counts ${encodingVerdicts} encoding issues: these ${totalBehind.resource + totalBehind.operation} plus ${encodingVerdicts - totalBehind.resource - totalBehind.operation} on TypeSpec-only resources, which touch no Bicep file.`
      : "",
  ]
    .filter(Boolean)
    .join(" ");

  // ---------- per-issue rendering ----------
  const opLine = (op: OpRef) =>
    `${op.verb.toUpperCase()} \`${op.path}\` — \`${op.name}\`${op.source ? ` (${srcLink(op.source)})` : ""}, resolved as ${op.resolvedAs === "provider" ? "provider operation" : op.resolvedAs === "dropped" ? "**not in resolver output**" : `\`${op.resolvedAs.slice(9)}\``}`;
  function issueBlock(issue: Issue, index: number): string[] {
    const lines: string[] = [];
    const fix = fixTypes[issue.fixType];
    const title = issue.bicepType ? `\`${issue.bicepType}\`` : fix.title;
    lines.push(`<a id="${anchor(`${issue.fixType}-${index}`)}"></a>`, `#### ${index}. ${title}`, "");
    lines.push(`- **Fix type:** [${fix.title}](../fix-guide.md#${anchor(issue.fixType)}) · size ${complexityLabel[fix.complexity]}`);
    const src = issueSource(issue);
    lines.push(
      `- **TypeSpec:** [${issue.spec.replace(/^specification\//, "")}](${projectUrl(issue.spec)})${src ? ` · ${srcLink(src)}` : ""}${issue.folders.length ? ` · **Bicep folder:** ${issue.folders.map((f) => `[${f}](https://github.com/Azure/bicep-types-az/tree/${bicepCommit}/generated/${f})`).join(", ")}` : ""}`,
    );
    const d = issue.diagnosis;
    if (d) {
      lines.push(
        `- **Verdict:** ${verdictTitles[d.verdict]} — ${d.reason}${d.cause ? ` · cause: ${causeInfo[d.cause].title} (${causeInfo[d.cause].rule})` : ""}${d.consult ? ` · **needs consultation:** ${consultTitles[d.consult]}` : ""}${d.tracking ? ` · tracked in ${issueLink(d.tracking)}` : ""}`,
      );
      for (const e of d.evidence.filter((e) => e !== issue.problem)) lines.push(`  - ${e}`);
    }
    if (issue.poro) lines.push(`- **PORO:** ${poroLabel[issue.poro]}`);
    if (issue.versions.length) lines.push(`- **Bicep api-versions:** ${issue.versions.join(", ")}`);
    lines.push(`- **Problem:** ${issue.problem}`);
    if (issue.rootCause) lines.push(`- **Root cause:** ${issue.rootCause}`);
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
    if (issue.lint.length || issue.lintNote) {
      const verdict = issue.lintVerdict === "yes" ? "**Yes**" : issue.lintVerdict === "unknown" ? "**Unknown**" : "**Not flagged**";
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
  const specPage = (spec: string) => `specs/${slug(spec)}.md`;
  const pageSpecs = new Map<string, Issue[]>();
  // Every TypeSpec project with an issue that needs work gets a page, so each issue listed elsewhere can link to its detail.
  for (const issue of issues)
    if (bucketOf(issue) === "typespec" || bucketOf(issue) === "library" || (verdictOf(issue) !== "no-work" && isProject(issue.spec)))
      pageSpecs.set(issue.spec, [...(pageSpecs.get(issue.spec) ?? []), issue]);
  const projectRef = (dir: string, base = "") =>
    `[${dir.replace(/^specification\//, "")}](${projectUrl(dir)})${pageSpecs.has(dir) ? ` ([issues](${base}${specPage(dir)}))` : ""}`;
  const specRef = (spec: string) => (isProject(spec) ? projectRef(spec) : specLabel(spec));
  for (const [spec, list] of pageSpecs) {
    const lines = [`# ${specLabel(spec)}`, "", "[← summary](../README.md) · [fix guide](../fix-guide.md)", ""];
    lines.push(`- **TypeSpec project:** [${spec}](${specUrl(spec)})`);
    lines.push(`- **Bicep folders:** ${[...new Set([...(foldersBySpec.get(spec) ?? []), ...list.flatMap((issue) => issue.folders)])].sort().map((folder) => `\`${folder}\``).join(", ")}`);
    const ts = list.filter((issue) => bucketOf(issue) === "typespec");
    lines.push(
      `- **TypeSpec issues:** ${ts.length} (${workIssues(ts).length} needing work) · **complexity:** ${complexityLabel[maxComplexity(ts)]} · **via PORO:** ${poroCount(ts, "covered")} fixed, ${poroCount(ts, "related")} related, ${poroCount(ts, "rule-gap")} rule gap · **Bicep-specific:** ${poroCount(ts, "bicep-specific")}`,
    );
    if (list.length > ts.length) lines.push(`- **Other issues (library, emitter, missing resources; no spec change):** ${list.length - ts.length}`);
    lines.push("");
    const counts = fixOrder.map((id) => [id, list.filter((issue) => issue.fixType === id)] as const).filter(([, l]) => l.length);
    lines.push(table(["Fix type", "Issues", "Complexity"], counts.map(([id, l]) => [`[${fixTypes[id].title}](#${anchor(id)})`, l.length, complexityLabel[fixTypes[id].complexity]])), "");
    let n = 0;
    for (const [id, l] of counts) {
      lines.push(`<a id="${anchor(id)}"></a>`, `## ${fixTypes[id].title} (${l.length})`, "");
      for (const issue of l.sort((a, b) => (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))) {
        issueAnchors.set(issue.key, `${specPage(spec)}#${anchor(`${issue.fixType}-${n + 1}`)}`);
        lines.push(...issueBlock(issue, ++n));
      }
    }
    await writeFile(join(out, specPage(spec)), lines.join("\n"));
  }

  // ---------- fix guide ----------
  const guideLines = ["# Fix guide", "", "[← summary](README.md)", "", "General guidance per fix type. Each spec page gives the specific fix for each issue.", ""];
  for (const bucket of buckets) {
    const ids = fixOrder.filter((id) => fixTypes[id].bucket === bucket && guides[id] && issues.some((issue) => issue.fixType === id));
    if (!ids.length) continue;
    guideLines.push(`## ${bucketTitle[bucket]}`, "", bucketMeaning[bucket], "");
    for (const id of ids) {
      const g = guides[id];
      const count = issues.filter((issue) => issue.fixType === id).length;
      guideLines.push(`<a id="${anchor(id)}"></a>`, `### ${fixTypes[id].title}`, "");
      guideLines.push(`*${plural(count, "issue")} · size ${complexityLabel[fixTypes[id].complexity]}*`, "");
      guideLines.push(`**What it means.** ${g.meaning}`, "", "**How to fix.**", "", ...g.fix.map((step) => `- ${step}`), "");
      guideLines.push(`**provider-or-resource-operation.** ${g.lint}`, "");
      if (g.prevention) guideLines.push(`**Prevention.** ${g.prevention}`, "");
    }
  }
  await writeFile(join(out, "fix-guide.md"), guideLines.join("\n"));

  // ---------- coverage (missing APIs) ----------
  const missingVersions = issues.filter((issue) => issue.fixType === "version-not-in-typespec");
  const status = (folder: FolderResult) =>
    folder.projects.length === 0
      ? "❌ none"
      : readySpec.readyFolders.includes(folder)
      ? "✅ ready"
      : folder.projects.some((p) => bySpec.has(p.dir))
      ? "🔧 TypeSpec fixes"
      : "⏸ missing versions / library";
  const missingIssues = inBucket("missing");
  const coverage = [
    "# Missing APIs: folder correlation and TypeSpec coverage",
    "",
    "[← summary](README.md)",
    "",
    `Each Bicep \`generated/\` folder is correlated to azure-rest-api-specs through the swagger readme(s) in its \`log.out\`, then to the ARM TypeSpec project(s) that emit that swagger. ${folders.length - none.length} of ${folders.length} folders correlate to at least one TypeSpec project.`,
    "",
    "A `_<n>` folder suffix (e.g. `compute_0` … `compute_5`) is only disambiguation: the Bicep generator ([pathData.ts](https://github.com/Azure/bicep-types-az/blob/main/src/generator/src/pathData.ts)) names output after the top-level `specification/<folder>` and, when that folder has several `resource-manager` readmes, appends each readme's index in case-insensitive path order. The folders often share a provider namespace (`compute_0`–`compute_4` are all `Microsoft.Compute`) but not always (`compute_5` is `Microsoft.ContainerService`). The tool re-derives the readme from the index and checks it against `log.out`; a mismatch means the folder is stale (its readme moved or was removed after Bicep last generated it).",
    "",
    "Correlation uses the `log.out` readme(s) first. A folder that still has no TypeSpec project is then matched by provider namespace to TypeSpec projects that no other folder claimed (marked _namespace match_ below and on the spec pages).",
    "",
    ...(() => {
      const stale = allFolders.filter((f) => f.sourceCheck === "stale");
      const byIndex = allFolders.filter((f) => f.sourceCheck === "index");
      const byNamespace = folders.filter((f) => f.projects.some((p) => p.how === "namespace"));
      const src = (s?: string) => (s ? `[${s.replace(/^specification\//, "")}](${specUrl(s)})` : "(none at this specs commit)");
      const out: string[] = [
        `### Empty Bicep folders (${emptyFolders.length}, excluded from all counts)`,
        "",
        "These folders hold only a `log.out`: the generator ran on the readme but produced no `types.json` (typically a second readme in a TypeSpec service folder, or a readme without Bicep-relevant tags). Neither side is missing APIs; there is nothing to compare.",
        "",
        emptyFolders.map((f) => `\`${f.folder}\``).join(", "),
        "",
      ];
      if (stale.length)
        out.push(
          `### Stale \`_<n>\` folders (${stale.length})`,
          "",
          "The readme at this index no longer matches `log.out`: the source readme was moved or removed after Bicep generated the folder. Neither Bicep nor TypeSpec is missing APIs because of this; a Bicep regeneration would rename or drop the folder.",
          "",
          table(["Bicep folder", "log.out readme", "Readme at index now"], stale.map((f) => [`\`${f.folder}\``, f.sources.map(src).join("<br>") || "(none)", src(f.indexedSource)])),
          "",
        );
      if (byIndex.length)
        out.push(`### Sources taken from the folder index (${byIndex.length})`, "", "No `log.out`; the readme was derived from the `_<n>` suffix.", "", table(["Bicep folder", "Readme"], byIndex.map((f) => [`\`${f.folder}\``, src(f.indexedSource)])), "");
      if (byNamespace.length)
        out.push(
          `### Namespace matches (${byNamespace.length})`,
          "",
          "No source-path correlation; matched to otherwise-uncorrelated TypeSpec projects with the same provider namespace. Verify these before fixing specs.",
          "",
          table(["Bicep folder", "TypeSpec project(s)"], byNamespace.map((f) => [`\`${f.folder}\``, f.projects.map((p) => `[${p.dir.replace(/^specification\//, "")}](${specUrl(p.dir)})`).join("<br>")])),
          "",
        );
      return out;
    })(),
    "",
    bucketMeaning.missing,
    "",
    table(
      ["Kind", "Issues", "Folders"],
      fixOrder
        .filter((id) => fixTypes[id].bucket === "missing")
        .map((id) => [id, missingIssues.filter((issue) => issue.fixType === id)] as const)
        .filter(([, list]) => list.length)
        .map(([id, list]) => [`[${fixTypes[id].title}](fix-guide.md#${anchor(id)})`, list.length, new Set(list.flatMap((issue) => issue.folders)).size]),
    ),
    "",
    `<a id="no-typespec"></a>`,
    `## ❌ Folders with no TypeSpec (${none.length})`,
    "",
    table(
      ["Bicep folder", "Spec readme(s)"],
      none.map((folder) => [`\`${folder.folder}\``, folder.sources.map((source) => `[${source.replace(/^specification\//, "")}](${specUrl(source)})`).join("<br>") || "(no log.out source)"]),
    ),
    "",
    `<a id="missing-versions"></a>`,
    `## ⏸ Bicep api-versions not in TypeSpec (${missingVersions.length} folders)`,
    "",
    "The folder has TypeSpec, but Bicep also generates api-versions that TypeSpec doesn't describe (usually versions older than the TypeSpec conversion).",
    "",
    ...missingVersions
      .sort((a, b) => a.folders[0].localeCompare(b.folders[0]))
      .map((issue) => `- \`${issue.folders.join(", ")}\` → ${specRef(issue.spec)}: ${issue.versions.join(", ")}`),
    "",
    ...fixOrder
      .filter((id) => fixTypes[id].bucket === "missing" && !["no-typespec", "version-not-in-typespec"].includes(id))
      .flatMap((id) => {
        const list = missingIssues.filter((issue) => issue.fixType === id);
        if (!list.length) return [];
        return [
          `<a id="${anchor(id)}"></a>`,
          `## ${fixTypes[id].title} (${list.length})`,
          "",
          guides[id]?.meaning ?? "",
          "",
          ...list
            .sort((a, b) => a.spec.localeCompare(b.spec) || (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))
            .map((issue) => {
              const links = [...issue.sources.slice(0, 1).map(srcLink), ...issue.bicepFiles.slice(-1).map(bicepLink)];
              return `- \`${issue.bicepType ?? issue.folders.join(", ")}\` (${specRef(issue.spec)}; ${issue.versions.join(", ")}): ${issue.problem}${links.length ? ` — ${links.join(" · ")}` : ""}`;
            }),
          "",
        ];
      }),
    `## Correlated folders (${folders.length - none.length})`,
    "",
    table(
      ["Bicep folder", "Status", "TypeSpec project(s)"],
      folders
        .filter((folder) => folder.projects.length)
        .map((folder) => [
          `\`${folder.folder}\``,
          status(folder),
          folder.projects.map((project) => projectRef(project.dir)).join("<br>"),
        ]),
    ),
    "",
  ];
  await writeFile(join(out, "coverage.md"), coverage.join("\n"));

  // ---------- breakdown page ----------
  const bicepTree = (folder: string) => `[${folder}](https://github.com/Azure/bicep-types-az/tree/${bicepCommit}/generated/${folder})`;
  const breakdown = [
    `# Bicep types.json breakdown — ${options.date}`,
    "",
    `Every resource \`types.json\` under bicep-types-az [\`generated/\`](https://github.com/Azure/bicep-types-az/tree/${bicepCommit}/generated) (pinned \`${bicepCommit.slice(0, 10)}\`) is in exactly one category. ${emptyFolders.length} folders contain only \`log.out\` (no types) and \`generated/extensions/az/types.json\` is the extension index, so neither is counted. [← summary](README.md)`,
    "",
    breakdownTable,
    "",
    encodingNote,
    "",
    "Each file is in exactly one category; a folder is listed under every category its files fall in, so folder counts overlap (the total is distinct folders).",
    "",
  ];
  for (const c of fileCategories) {
    const list = foldersWith(c);
    breakdown.push(`<a id="${c}"></a>`, `## ${fileCategoryTitle[c]} — ${plural(fileCount(c), "file")}, ${plural(list.length, "folder")}`, "", fileCategoryMeaning[c], "");
    if (!list.length) continue;
    const rows = list.map((folder) => {
      const files = typesFiles.get(folder.folder) ?? [];
      const split = fileCategories
        .map((fc) => [fc, files.filter((f) => fileCategory.get(f.file) === fc).length] as const)
        .filter(([, n]) => n)
        .map(([fc, n]) => `${n} ${fileCategoryTitle[fc].replace(/^\S+ /, "").toLowerCase()}`)
        .join(", ");
      const specs = folder.projects.map((p) => projectRef(p.dir));
      const detail =
        c === "no-typespec"
          ? `[coverage](coverage.md)`
          : c === "no-overlap"
            ? `TypeSpec: ${folder.typespecVersions.join(", ")}; ${specs.join(", ")}`
            : specs.join(", ");
      const behind = issuesBehind(files.map((f) => f.file));
      return c === "encoding" || c === "consult" ? [bicepTree(folder.folder), split, dash(behind.resource), dash(behind.operation), dash(behind.other), detail] : [bicepTree(folder.folder), split, detail];
    });
    const detailHeader = c === "no-typespec" ? "Details" : "TypeSpec projects";
    breakdown.push(
      table(c === "encoding" || c === "consult" ? ["Folder", "types.json files", "Resource encoding", "Operation encoding", "Other", detailHeader] : ["Folder", "types.json files", detailHeader], rows),
      "",
    );
  }
  await writeFile(join(out, "breakdown.md"), breakdown.join("\n"));

  // ---------- emitter changes ----------
  const emitterIssues = inBucket("emitter");
  const emitter = ["# Bicep emitter changes (no spec change)", "", "[← summary](README.md)", "", bucketMeaning.emitter, ""];
  const emitterIds = fixOrder.filter((id) => fixTypes[id].bucket === "emitter" && emitterIssues.some((issue) => issue.fixType === id));
  emitter.push(
    table(
      ["Rule", "Issues", "Specs"],
      emitterIds.map((id) => {
        const list = emitterIssues.filter((issue) => issue.fixType === id);
        return [`[${fixTypes[id].title}](#${anchor(id)})`, list.length, new Set(list.map((issue) => issue.spec)).size];
      }),
    ),
    "",
  );
  for (const id of emitterIds) {
    const list = emitterIssues.filter((issue) => issue.fixType === id);
    emitter.push(`<a id="${anchor(id)}"></a>`, `## ${fixTypes[id].title} (${list.length})`, "", guides[id]?.meaning ?? "", "", ...(guides[id]?.fix ?? []).map((step) => `**Rule:** ${step}`), "");
    for (const issue of list.sort((a, b) => a.spec.localeCompare(b.spec) || (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))) {
      const links = [...issue.sources.slice(0, 1).map(srcLink), ...issue.bicepFiles.slice(-1).map(bicepLink)];
      emitter.push(`- \`${issue.bicepType ?? "?"}\` (${specRef(issue.spec)}; ${issue.versions.join(", ")}): ${issue.problem}${links.length ? ` — ${links.join(" · ")}` : ""}`);
    }
    emitter.push("");
  }
  const noImpact = inBucket("no-bicep-impact");
  const noImpactBySpec = new Map<string, number>();
  for (const issue of noImpact) noImpactBySpec.set(issue.spec, (noImpactBySpec.get(issue.spec) ?? 0) + 1);
  emitter.push(`<a id="no-bicep-impact"></a>`, `## ℹ️ No Bicep impact (${noImpact.length})`, "", guides["no-bicep-impact"]?.meaning ?? bucketMeaning["no-bicep-impact"], "");
  emitter.push(table(["Spec", "Findings"], [...noImpactBySpec].sort((a, b) => b[1] - a[1]).map(([spec, count]) => [specLabel(spec), count])), "");
  await writeFile(join(out, "emitter.md"), emitter.join("\n"));

  // ---------- PORO correlation ----------
  const ls = worklist.lintSummary;
  const acct = worklist.poroAccounting;
  const effects = Object.keys(effectLabel) as PoroEffect[];
  const acctByProject = new Map<string, PoroAccount[]>();
  for (const a of acct) acctByProject.set(a.project, [...(acctByProject.get(a.project) ?? []), a]);
  const poroPage = (project: string) => `poro/${slug(project)}.md`;
  for (const [project, list] of acctByProject) {
    const lines = [`# PORO violations: ${specLabel(project)}`, "", "[← PORO correlation](../lint-correlation.md)", ""];
    if (pageSpecs.has(project)) lines.push(`Bicep issues for this project: [${specLabel(project)}](../${specPage(project)})`, "");
    for (const effect of effects) {
      const l = list.filter((a) => a.effect === effect);
      if (!l.length) continue;
      lines.push(`## ${effectLabel[effect]} (${l.length})`, "");
      for (const a of l.sort((x, y) => x.path.localeCompare(y.path))) {
        lines.push(`- [${a.id}](${a.sourceUrl}) \`${a.category}\` ${a.verb.toUpperCase()} \`${a.path}\` — \`${a.name.split(".").at(-1)}\``);
        lines.push(`  - ${a.reason}`);
        for (const key of a.issueKeys) if (issueAnchors.has(key)) lines.push(`  - Bicep issue: [${key}](../${issueAnchors.get(key)})`);
      }
      lines.push("");
    }
    await writeFile(join(out, poroPage(project)), lines.join("\n"));
  }
  const ruleGaps = tsIssues.filter((issue) => issue.poro === "rule-gap");
  const libraryIssues = inBucket("library");
  const namespaceIssues = tsIssues.filter((issue) => issue.fixType === "library-namespace-drop");
  const relations: PoroRelation[] = ["covered", "related", "rule-gap", "bicep-specific"];
  const lintPage = [
    "# provider-or-resource-operation (PORO) ↔ Bicep issues",
    "",
    "[← summary](README.md)",
    "",
    `The [provider-or-resource-operation](https://github.com/Azure/typespec-azure/pull/6221) rule was run on the same specs commit (${ls.total} findings). Bicep issues are joined to violations on the **same operation** (project, verb, path), or on another operation of the same resource type.`,
    "",
    "## Bicep TypeSpec issues by PORO relation",
    "",
    table(
      ["Relation", "Issues", "Specs"],
      relations.map((r) => {
        const list = tsIssues.filter((issue) => issue.poro === r);
        return [poroLabel[r], list.length, new Set(list.map((issue) => issue.spec)).size];
      }),
    ),
    "",
    ...relations.map((r) => `- ${poroLabel[r]}: ${poroMeaning[r]}`),
    "",
    "## Every PORO violation, by effect on Bicep",
    "",
    "Reverse view: what resolving each violation does to the Bicep types.",
    "",
    table(["Effect", "Violations"], effects.map((e) => [effectLabel[e], acct.filter((a) => a.effect === e).length])),
    "",
    table(
      ["Project", "Violations", "Fix Bicep issues", "Related"],
      [...acctByProject]
        .sort((a, b) => b[1].filter((x) => x.effect === "fixes-issue").length - a[1].filter((x) => x.effect === "fixes-issue").length || a[0].localeCompare(b[0]))
        .map(([project, list]) => [`[${specLabel(project)}](${poroPage(project)})`, list.length, list.filter((a) => a.effect === "fixes-issue").length, list.filter((a) => a.effect === "related-issue").length]),
    ),
    "",
    `<a id="rule-gaps"></a>`,
    `## Rule gap: unregistered resources PORO does not flag (${ruleGaps.length})`,
    "",
    "These GET/PUT operations are declared with ARM *action* templates (resource action on an ancestor or provider action) overridden with a GET/PUT verb, or are on child-instance routes, which PORO exempts. They are fixed exactly like a flagged unregistered resource.",
    "",
    "Per-operation analysis of every encoding issue PORO should report, with the reason the rule is silent: [PORO coverage gaps](poro-gaps.md).",
    "",
    "**Proposed rule extension:** flag ARM action templates (`ArmResourceActionSync/Async`, `ArmProviderActionSync/Async`) used with a non-POST verb, and any GET/PUT/PATCH/DELETE whose route is a resource instance path but which is not attached to a registered resource.",
    "",
    ...ruleGaps
      .sort((a, b) => a.spec.localeCompare(b.spec) || (a.bicepType ?? "").localeCompare(b.bicepType ?? ""))
      .flatMap((issue) => [
        `- [\`${issue.bicepType}\`](${issueAnchors.get(issue.key) ?? specPage(issue.spec)}) — ${projectRef(issue.spec)}${issueSource(issue) ? ` · ${srcLink(issueSource(issue)!)}` : ""}`,
        ...issue.ops.filter((op) => ["get", "put"].includes(op.verb.toLowerCase())).map((op) => `  - ${opLine(op)}`),
      ]),
    "",
    `<a id="library"></a>`,
    `## Not reported by PORO: resource model in a library namespace (${namespaceIssues.length})`,
    "",
    guides["library-namespace-drop"]?.meaning ?? "",
    "",
    ...namespaceIssues.map((issue) => `- [\`${issue.bicepType}\`](${issueAnchors.get(issue.key) ?? specPage(issue.spec)}) — ${projectRef(issue.spec)}${issueSource(issue) ? ` · ${srcLink(issueSource(issue)!)}` : ""}`),
    "",
  ];
  await writeFile(join(out, "lint-correlation.md"), lintPage.join("\n"));

  // ---------- PORO coverage gaps ----------
  let poroGapSummary = "";
  if (options.lint) {
    const cov = poroCoverage(issues, findings, { specs: options.specs, lint: options.lint });
    poroGapSummary = `- **PORO coverage gaps:** ${cov.gaps.length} of ${cov.inScope} operations behind encoding issues are in the rule's scope but not reported, in ${new Set(cov.gaps.map((g) => g.issue.spec)).size} specs; most are operations associated with a registered model whose route or verb does not match it → [PORO coverage gaps](poro-gaps.md).`;
    const gapLine = (g: PoroGap) =>
      `  - ${g.op.verb.toUpperCase()} \`${g.op.path.replace(/^.*\/providers\//, "…/providers/")}\` — \`${g.op.name}\`${g.op.source ? ` (${srcLink(g.op.source)})` : ""}` +
      `${g.decorators.length ? ` · decorated \`@${g.decorators.join(", @")}\`${g.armResource ? ` on \`${g.armResource}\`` : ""}` : " · no ARM operation decorator"}` +
      ` · Bicep issue [\`${g.issue.bicepType ?? g.issue.fixType}\`](${issueAnchors.get(g.issue.key) ?? specPage(g.issue.spec)})` +
      ` · expected PORO: ${g.expected.map((e) => `\`${e}\``).join(" or ")}${g.auditFinds ? " · *found by the supplementary audit, not the rule*" : ""}` +
      `\n    - ${g.detail}`;
    const misLine = (g: PoroGap) => `\n    - PORO reports: ${g.otherFindings.map((f) => `[\`\`](${f.sourceUrl}) (${f.origin})`).join(", ")}`;
    const bySpecGaps = (list: PoroGap[], line = gapLine) => {
      const m = new Map<string, PoroGap[]>();
      for (const g of list) m.set(g.issue.spec, [...(m.get(g.issue.spec) ?? []), g]);
      return [...m].sort((a, b) => a[0].localeCompare(b[0])).flatMap(([spec, l]) => [`- ${projectRef(spec)}`, ...l.map(line)]);
    };
    const reasons = gapReasons.filter((r) => cov.gaps.some((g) => g.reason === r));
    const specsOf = (l: PoroGap[]) => new Set(l.map((g) => g.issue.spec)).size;
    const page = [
      "# PORO coverage gaps",
      "",
      "[← summary](README.md) · [PORO correlation](lint-correlation.md)",
      "",
      `Operations behind Bicep **encoding** issues whose cause is in the scope of [provider-or-resource-operation](https://github.com/Azure/typespec-azure/pull/6221) (PORO), but which the rule does not report. Causes in scope: no ARM operation decorator, unregistered resource, resource registration, wrong resource, action on an ancestor, provider/collection action on an instance route. Each operation is joined to the PORO run (${cov.lintedProjects} projects) by project + verb + path, or by source location.`,
      "",
      `- **${cov.inScope}** in-scope operations; the rule flags **${cov.flaggedByRule}** with a matching category.`,
      `- **${cov.gaps.length} gaps** in ${specsOf(cov.gaps)} specs: the rule is silent (${cov.gaps.filter((g) => g.auditFinds).length} of them are found by the supplementary audit only).`,
      `- **${cov.miscategorized.length}** flagged under a category that does not match the cause → [miscategorized](#miscategorized).`,
      "",
      "## Why the rule is silent",
      "",
      table(
        ["Reason", "Ops", "Specs", ...(cov.gaps.some((g) => g.auditFinds) ? ["Audit finds"] : [])],
        reasons.map((r) => {
          const l = cov.gaps.filter((g) => g.reason === r);
          return [`[${gapReasonInfo[r].title}](#${r})`, l.length, specsOf(l), ...(cov.gaps.some((g) => g.auditFinds) ? [l.filter((g) => g.auditFinds).length || "—"] : [])];
        }),
      ),
      "",
      "Reasons are derived from the rule's early returns: an operation associated with a registered model is accepted without checking its route, provider operations are exempt, and everything else should be reported.",
      "",
      "## Proposed rule changes",
      "",
      ...reasons.map((r) => `- **${gapReasonInfo[r].title}** (${cov.gaps.filter((g) => g.reason === r).length}): ${gapReasonInfo[r].change}`),
      "",
      ...reasons.flatMap((r) => {
        const l = cov.gaps.filter((g) => g.reason === r);
        return [`<a id="${r}"></a>`, `## ${gapReasonInfo[r].title} (${l.length})`, "", `**Why silent:** ${gapReasonInfo[r].why}`, "", `**Proposed change:** ${gapReasonInfo[r].change}`, "", ...bySpecGaps(l), ""];
      }),
      `<a id="miscategorized"></a>`,
      `## Flagged under a non-matching category (${cov.miscategorized.length})`,
      "",
      "The rule reports these operations, but under a category that does not match the cause found here; check whether the rule's classification or this report's cause is right.",
      "",
      ...bySpecGaps(cov.miscategorized, misLine),
      ...cov.miscategorized.length ? [] : ["None."],
      "",
    ];
    await writeFile(join(out, "poro-gaps.md"), page.join("\n"));
    await writeFile(join(out, "poro-gaps.json"), `${JSON.stringify({ manifest, inScope: cov.inScope, flaggedByRule: cov.flaggedByRule, gaps: cov.gaps.map((g) => ({ spec: g.issue.spec, issue: g.issue.key, verb: g.op.verb, path: g.op.path, name: g.op.name, source: g.op.source, cause: g.cause, reason: g.reason, expected: g.expected, auditFinds: g.auditFinds, decorators: g.decorators, armResource: g.armResource, detail: g.detail })), miscategorized: cov.miscategorized.map((g) => ({ spec: g.issue.spec, verb: g.op.verb, path: g.op.path, cause: g.cause, reported: g.otherFindings.map((f) => f.category) })) }, null, 1)}\n`);
  }

  // ---------- ARM rule correlation (extract --rules) ----------
  let rulesSummary = "";
  await rm(join(out, "rules"), { recursive: true, force: true });
  const rc = correlateRules(issues, options.work, (issue) => verdictOf(issue) === "encoding");
  if (rc.rules.length) {
    await mkdir(join(out, "rules"), { recursive: true });
    const prLinks = (prs: number[]) => prs.map((n) => `[#${n}](https://github.com/Azure/typespec-azure/pull/${n})`).join(", ");
    const ruleDoc = (rule: string) => `https://github.com/Azure/typespec-azure/blob/${options.armLibraryCommit ?? "main"}/packages/typespec-azure-resource-manager/src/rules/${rule}.md`;
    const issueRef = (key: string) => {
      const issue = issues.find((i) => i.key === key)!;
      const label = `\`${issue.bicepType ?? issue.fixType}\``;
      const target = issueAnchors.get(key) ?? (pageSpecs.has(issue.spec) ? specPage(issue.spec) : undefined);
      return target ? `[${label}](${target})` : `${label} (${verdictTitles[verdictOf(issue)]})`;
    };
    const issueRefFrom = (base: string, key: string) => issueRef(key).replace(/\]\((?!https?:)/, `](${base}`);
    const flaggedEnc = rc.encoding.filter((i) => rc.flagged.has(i.key));
    const missedEnc = rc.encoding.filter((i) => !rc.flagged.has(i.key));
    const specsOfIssues = (l: Issue[]) => new Set(l.map((i) => i.spec)).size;
    const zeroRows = [...rc.zeroSpecs].sort((a, b) => a[0].localeCompare(b[0]));
    const zeroFindings = (spec: string) => rc.findings.filter((f) => f.project === spec);
    const zeroFlagged = zeroRows.filter(([spec]) => zeroFindings(spec).length);
    const unlinked = rc.findings.filter((f) => !f.issueKeys.length);
    const unlinkedGroups = (l: RuleFinding[]) => {
      const noBicep = l.filter((f) => !foldersBySpec.has(f.project));
      const collection = l.filter((f) => foldersBySpec.has(f.project) && f.verb === "get" && f.path && !isInstancePath(f.path.split("?")[0]));
      const other = l.filter((f) => !noBicep.includes(f) && !collection.includes(f));
      return { noBicep, collection, other };
    };
    const byRule = (rule: string, l = rc.findings) => l.filter((f) => f.rule === rule);
    const findingLine = (f: RuleFinding, base: string) =>
      `- ${f.verb ? `${f.verb.toUpperCase()} \`${f.path}\`` : `${f.targetKind ?? "target"} \`${f.targetName ?? "?"}\``}${f.source ? ` · ${srcLink(f.source).replace(/\]\((?!https?:)/, `](${base}`)}` : ""}` +
      ` · ${f.issueKeys.length ? `parity issue ${[...new Set(f.issueKeys)].map((k) => issueRefFrom(base, k)).join(", ")}` : "no parity issue"}\n  - ${f.message}`;
    const byProjectLines = (list: RuleFinding[], base: string) => {
      const m = new Map<string, RuleFinding[]>();
      for (const f of list) m.set(f.project, [...(m.get(f.project) ?? []), f]);
      return [...m].sort((a, b) => a[0].localeCompare(b[0])).flatMap(([p, l]) => ["", `### ${projectRef(p, base)} (${l.length})`, "", ...l.map((f) => findingLine(f, base))]);
    };
    rulesSummary =
      `- **ARM rules** (${(["new", "corrected"] as const).map((c) => { const l = rc.rules.filter((r) => (ruleInfo[r]?.change ?? "new") === c); return l.length ? `${c}: ${l.map((r) => `\`${r}\``).join(", ")}` : ""; }).filter(Boolean).join("; ")}): flag **${flaggedEnc.length} of ${rc.encoding.length}** encoding issues on the issue's own operation or model (${specsOfIssues(flaggedEnc)} of ${specsOfIssues(rc.encoding)} specs) and **${zeroFlagged.length} of ${zeroRows.length}** zero-resource specs; ` +
      `${missedEnc.length} encoding issues are not flagged; ${unlinked.length} of ${rc.findings.length} findings point at no parity issue → [rule correlation](rules.md).`;
    const causes = [...new Set(rc.encoding.map((i) => i.diagnosis?.cause).filter(Boolean))] as Cause[];
    const page = [
      "# ARM rule correlation",
      "",
      "[← summary](README.md) · [PORO correlation](lint-correlation.md) · [PORO coverage gaps](poro-gaps.md)",
      "",
      `Every TypeSpec project was compiled once with these rules explicitly enabled (all are disabled by default) using \`@azure-tools/typespec-azure-resource-manager\` ${options.armLibrary ?? "(installed version)"}. ` +
        "A finding is **on an issue** when it is in the issue's TypeSpec project and targets one of the issue's operations (same verb and path, or same source line) or its resource model.",
      "",
      "## Rules",
      "",
      table(
        ["Rule", "Change", "Findings", "Projects", "On parity issues"],
        rc.rules.map((rule) => {
          const l = byRule(rule);
          const info = ruleInfo[rule];
          return [
            `[${rule}](rules/${rule}.md) ([doc](${ruleDoc(rule)}))`,
            info ? `${info.change} (${prLinks(info.pr)})` : "—",
            l.length,
            new Set(l.map((f) => f.project)).size,
            l.filter((f) => f.issueKeys.length).length,
          ];
        }),
      ),
      "",
      ...rc.rules.filter((r) => ruleInfo[r]).map((r) => `- **${r}:** ${ruleInfo[r].summary}`),
      "",
      `<a id="encoding"></a>`,
      `## Encoding issues (${flaggedEnc.length} of ${rc.encoding.length} flagged)`,
      "",
      table(
        ["Cause", "Issues", "Flagged", "Not flagged", "Flagging rules"],
        causes
          .map((c) => [c, rc.encoding.filter((i) => i.diagnosis?.cause === c)] as const)
          .sort((a, b) => b[1].length - a[1].length)
          .map(([c, l]) => {
            const hit = l.filter((i) => rc.flagged.has(i.key));
            const counts = new Map<string, number>();
            for (const i of hit) for (const r of rc.flagged.get(i.key)!) counts.set(r, (counts.get(r) ?? 0) + 1);
            return [
              causeInfo[c]?.title ?? c,
              l.length,
              hit.length,
              l.length - hit.length ? `[${l.length - hit.length}](#missed-${c})` : 0,
              [...counts].sort((a, b) => b[1] - a[1]).map(([r, n]) => `${r} (${n})`).join(", ") || "—",
            ];
          }),
      ),
      "",
      `<a id="zero-resources"></a>`,
      `## Zero-resource specs (${zeroFlagged.length} of ${zeroRows.length} flagged)`,
      "",
      "TypeSpec api-versions that register no ARM resources, so Bicep falls back to swagger.",
      "",
      table(
        ["Spec", "Bicep folders", "Findings by rule", "Why no resources"],
        zeroRows.map(([spec, l]) => {
          const fs = zeroFindings(spec);
          const counts = rc.rules.map((r) => [r, byRule(r, fs).length] as const).filter(([, n]) => n);
          const z = zeroResourceCause(options.work, spec);
          return [
            projectRef(spec),
            [...new Set(l.flatMap((i) => i.folders))].sort().join(", "),
            counts.map(([r, n]) => `[${r}](rules/${r}.md) (${n})`).join(", ") || "**none**",
            `${z.detail}${z.cause === "library-namespace-drop" ? ` Library bug: ${issueLink(options.tracking?.["library-namespace-drop"] ?? defaultTracking["library-namespace-drop"])}.` : ""}`,
          ];
        }),
      ),
      "",
      `<a id="missed"></a>`,
      `## Encoding issues no rule flags (${missedEnc.length})`,
      "",
      "Candidates for rule changes or new checks. Each line links to the issue detail and its TypeSpec source.",
      ...causes.flatMap((c) => {
        const l = missedEnc.filter((i) => i.diagnosis?.cause === c);
        if (!l.length) return [];
        return [
          "",
          `<a id="missed-${c}"></a>`,
          `### ${causeInfo[c]?.title ?? c} (${l.length})`,
          "",
          ...l.map((i) => {
            const src = issueSource(i);
            return `- ${issueRef(i.key)} — ${projectRef(i.spec)}${src ? ` · ${srcLink(src)}` : ""} — ${i.diagnosis?.reason ?? i.problem}`;
          }),
        ];
      }),
      "",
      `<a id="unlinked"></a>`,
      `## Findings with no parity issue (${unlinked.length})`,
      "",
      "Findings in projects or on operations where the Bicep comparison found no difference (or the project has no Bicep folder). They may be real encoding problems Bicep doesn't surface, or rule false positives; each rule page lists them.",
      "",
      table(
        ["Rule", "Findings", "Projects", "No Bicep folder", "Collection GET", "Other"],
        rc.rules.map((r) => {
          const l = byRule(r, unlinked);
          const groups = unlinkedGroups(l);
          return [`[${r}](rules/${r}.md#no-parity-issue)`, l.length, new Set(l.map((f) => f.project)).size, groups.noBicep.length, groups.collection.length, groups.other.length];
        }),
      ),
      "",
      "- **No Bicep folder:** the project correlates with no bicep-types-az folder.",
      "- **Collection GET:** a GET on a collection path; Bicep has no list operations, so it can't surface a difference. These still matter for SDKs and resource metadata.",
      "- **Other:** the operation is in Bicep scope but the comparison found no difference; review these first for rule false positives or differences Bicep doesn't see.",
      "",
    ];
    await writeFile(join(out, "rules.md"), page.join("\n"));
    for (const rule of rc.rules) {
      const l = byRule(rule);
      const linked = l.filter((f) => f.issueKeys.length);
      const rest = l.filter((f) => !f.issueKeys.length);
      const rulePage = [
        `# ${rule} findings (${l.length})`,
        "",
        `[← rule correlation](../rules.md) · [rule documentation](${ruleDoc(rule)})`,
        "",
        ...(ruleInfo[rule] ? [`${ruleInfo[rule].summary} ${ruleInfo[rule].change === "new" ? "New" : "Corrected"} in ${prLinks(ruleInfo[rule].pr)}.`, ""] : []),
        `<a id="on-parity-issues"></a>`,
        `## On parity issues (${linked.length})`,
        ...byProjectLines(linked, "../"),
        ...(linked.length ? [] : ["", "None."]),
        "",
        `<a id="no-parity-issue"></a>`,
        `## No parity issue (${rest.length})`,
        ...byProjectLines(rest, "../"),
        ...(rest.length ? [] : ["", "None."]),
        "",
      ];
      await writeFile(join(out, "rules", `${rule}.md`), rulePage.join("\n"));
    }
    await writeFile(
      join(out, "rules.json"),
      `${JSON.stringify({ manifest, rules: rc.rules, armLibrary: options.armLibrary, encodingIssues: rc.encoding.length, flagged: [...rc.flagged].map(([key, rules]) => ({ key, rules })), findings: rc.findings }, null, 1)}\n`,
    );
  }

  // ---------- burndown plan (per bucket) ----------
  const trackingUrls = { ...defaultTracking, ...(options.tracking ?? {}) };
  const planOptions = { start: options.planStart ?? nextMonday(options.date), holidays: options.holidays ?? ["12-21", "12-22", "12-23", "12-24", "12-25", "12-31", "01-01"] };
  const calendar = new Calendar(planOptions);
  const namespaceOf = (spec: string) => (findings.projects[spec]?.providers ?? []).join(", ") || (spec.split("/").find((s) => /^[A-Z][\w]*\.[A-Z]/.test(s)) ?? "—");
  const encodingBySpec = new Map<string, Issue[]>();
  for (const issue of issues.filter((i) => verdictOf(i) === "encoding")) encodingBySpec.set(issue.spec, [...(encodingBySpec.get(issue.spec) ?? []), issue]);
  const encodingPlan = scheduleEncoding(
    [...encodingBySpec].map(([spec, list]): PlanItem => ({
      spec,
      namespace: namespaceOf(spec),
      issues: list.length,
      difficulty: list.some((i) => ["moderate", "complex"].includes(fixTypes[i.fixType].complexity)) ? "moderate" : "easy",
    })),
    calendar,
  );
  const encodingDone = encodingPlan.map((r) => r.complete).sort().at(-1) ?? planOptions.start;
  const zeroBySpec = new Map<string, Issue[]>();
  for (const issue of issues.filter((i) => i.fixType === "swagger-fallback")) zeroBySpec.set(issue.spec, [...(zeroBySpec.get(issue.spec) ?? []), issue]);
  const zeroFolders = (spec: string) => [...new Set((zeroBySpec.get(spec) ?? []).flatMap((i) => i.folders))].sort();
  const zeroPlan = scheduleSerial(
    [...zeroBySpec].map(([spec]): PlanItem => ({ spec, namespace: namespaceOf(spec), issues: zeroFolders(spec).length, difficulty: "moderate" })),
    calendar,
    encodingDone,
  );
  const planFile = join(dirname(options.history ?? join(out, "history.csv")), "burndown-plan.json");
  const baseline = loadOrCreateBaseline(
    planFile,
    options.date,
    planOptions,
    { encoding: burndownCurve(encodingPlan, planOptions.start), zeroResources: burndownCurve(zeroPlan, encodingDone) },
    !!options.replan,
  );
  // ---------- burndown CSV + worklist JSON ----------
  const csv = ["date,spec,fixType,bucket,complexity,issues,poroCovered,poroRelated,poroRuleGap"];
  const groups = new Map<string, Issue[]>();
  for (const issue of issues) groups.set(`${issue.spec}\u0000${issue.fixType}`, [...(groups.get(`${issue.spec}\u0000${issue.fixType}`) ?? []), issue]);
  for (const [key, list] of [...groups].sort()) {
    const [spec, fix] = key.split("\u0000");
    csv.push([options.date, `"${spec}"`, fix, fixTypes[fix].bucket, fixTypes[fix].complexity, list.length, poroCount(list, "covered"), poroCount(list, "related"), poroCount(list, "rule-gap")].join(","));
  }
  await writeFile(join(out, "issues-by-spec.csv"), `${csv.join("\n")}\n`);
  await rm(join(out, "burndown.csv"), { force: true });
  await writeFile(
    join(out, "worklist.json"),
    `${JSON.stringify({ manifest, lintSummary: { ...ls, unregisteredMissed: ls.unregisteredMissed.map((i) => i.key) }, poroAccounting: acct, issues }, null, 1)}\n`,
  );
  await writeFile(join(out, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  // ---------- changes (previous snapshot, released-library baseline) ----------
  const changeSections: string[] = [];
  let librarySummary = "";
  const projectTree = (spec: string) => `https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}/${spec}`;
  if (options.libraryBaseline) {
    const baseManifest = JSON.parse(await readFile(join(options.libraryBaseline, "manifest.json"), "utf8"));
    await writeFile(join(out, "library-baseline-worklist.json"), await readFile(join(options.libraryBaseline, "worklist.json"), "utf8"));
    const baseIssues = (JSON.parse(await readFile(join(options.libraryBaseline, "worklist.json"), "utf8")) as { issues: Issue[] }).issues;
    const baseKeys = new Set(baseIssues.map((i) => i.key));
    const headKeys = new Set(issues.map((i) => i.key));
    const baseTs = baseIssues.filter((i) => fixTypes[i.fixType]?.bucket === "typespec" && fixTypes[i.fixType]?.complexity !== "none");
    const headTs = workIssues(tsIssues);
    librarySummary = `- **ARM library effect** (${options.armLibrary ?? "this run"} vs ${baseManifest.armLibrary ?? "released"} on the same specs): ${baseIssues.filter((i) => !headKeys.has(i.key)).length} issues resolved, ${issues.filter((i) => !baseKeys.has(i.key)).length} introduced; TypeSpec issues ${baseTs.length} → ${headTs.length}, specs to fix ${new Set(baseIssues.filter((i) => fixTypes[i.fixType]?.bucket === "typespec").map((i) => i.spec)).size} → ${bySpec.size}, library bugs ${baseIssues.filter((i) => i.diagnosis?.verdict === "library-bug").length} → ${issues.filter((i) => verdictOf(i) === "library-bug").length} → [changes](changes.md).`;
    changeSections.push(
      diffSnapshots(
        { label: `ARM ${baseManifest.armLibrary ?? "released"}`, worklist: join(out, "library-baseline-worklist.json") },
        { label: `ARM ${options.armLibrary ?? "this run"}`, worklist: join(out, "worklist.json"), link: "README.md" },
        {
          title: "Effect of the ARM library change (same specs)",
          intro: `Both columns use azure-rest-api-specs [\`${specsCommit.slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}), the same bicep-types-az and the same PORO report; only the ARM library differs, so every change below is the library's effect. The baseline worklist is [library-baseline-worklist.json](library-baseline-worklist.json).`,
          specUrl: projectTree,
        },
      ),
    );
  }
  if (options.previous) {
    const prevManifest = JSON.parse(await readFile(join(options.previous, "manifest.json"), "utf8"));
    const prevDir = `../${options.previous.replaceAll("\\", "/").split("/").pop()}`;
    changeSections.push(
      diffSnapshots(
        { label: prevManifest.date, worklist: join(options.previous, "worklist.json"), link: `${prevDir}/README.md` },
        { label: options.date, worklist: join(out, "worklist.json"), link: "README.md" },
        {
          title: `Since the ${prevManifest.date} snapshot`,
          intro: `Specs [\`${String(prevManifest.specsCommit).slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${prevManifest.specsCommit}) → [\`${specsCommit.slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}); ARM library ${prevManifest.armLibrary ?? "as installed"} → ${options.armLibrary ?? "as installed"}; bicep-types-az \`${String(prevManifest.bicepTypesCommit).slice(0, 10)}\` → \`${bicepCommit.slice(0, 10)}\`. Spec, library and Bicep changes are combined${options.libraryBaseline ? "; the section above isolates the library" : ""}.`,
          specUrl: projectTree,
        },
      ),
    );
  }
  await rm(join(out, "changes.md"), { force: true });
  if (changeSections.length)
    await writeFile(join(out, "changes.md"), ["# Changes", "", "[← summary](README.md)", "", ...changeSections].join("\n"));
  await writeFile(join(out, "findings.json"), `${JSON.stringify({ manifest, folders }, null, 1)}\n`);

  const history = await appendHistory(options.history ?? join(out, "history.csv"), [
    options.date,
    specsCommit.slice(0, 10),
    String(bySpec.size),
    String(workIssues(tsIssues).length),
    String(poroCount(tsIssues, "covered")),
    String(needsConsultation.length),
    String(readySpec.readyFolders.length),
    String(readySpec.readyPairs),
    String(readySpec.pairs),
    String(none.length),
    String(folders.length - none.length),
    String(folders.length),
    ...fileCategories.map((c) => String(fileCount(c))),
    String(fileCategory.size),
    String(encBehind.resource),
    String(encBehind.operation),
    String(encodingPlan.length),
    String(zeroPlan.length),
  ]);
  // ---------- burndown page ----------
  const historyCol = (name: string) => historyHeader.split(",").indexOf(name);
  const actual = (name: string) =>
    history.filter((row) => row[historyCol(name)] !== undefined && row[historyCol(name)] !== "").map((row) => ({ date: row[0], remaining: Number(row[historyCol(name)]) }));
  await writeFile(join(out, "burndown-encoding.svg"), burndownSvg(`TypeSpec encoding fixes: specs remaining (${encodingPlan.length})`, baseline.curves.encoding ?? [], actual("encodingSpecsRemaining")));
  await writeFile(join(out, "burndown-zero-resources.svg"), burndownSvg(`Zero-resource specs: specs remaining (${zeroPlan.length})`, baseline.curves.zeroResources ?? [], actual("zeroResourceSpecsRemaining")));
  const difficultyLabel = { easy: "🟢 easy", moderate: "🟡 moderate" } as const;
  const planRow = (r: Scheduled, count: string) => [projectRef(r.spec).replace(/ \(\[issues\]\([^)]*\)\)$/, ""), r.namespace, count, difficultyLabel[r.difficulty], r.fixDays, r.reviewDays, `**${r.complete}**`];
  const issueCount = (spec: string, n: number) => (pageSpecs.has(spec) ? `[${n}](${specPage(spec)})` : String(n));
  const libraryGroups = new Map<string, Issue[]>();
  // Untracked suspected library bugs are investigated under the API-mismatch issue instead.
  for (const issue of issues.filter((i) => ["library-bug", "design", "bicep-discussion"].includes(verdictOf(i)) && i.diagnosis?.tracking)) {
    const url = issue.diagnosis!.tracking!;
    libraryGroups.set(url, [...(libraryGroups.get(url) ?? []), issue]);
  }
  const emitterGroups = new Map<string, Issue[]>();
  for (const issue of issues.filter((i) => verdictOf(i) === "emitter")) emitterGroups.set(issue.fixType, [...(emitterGroups.get(issue.fixType) ?? []), issue]);
  const specCount = (list: Issue[]) => new Set(list.map((i) => i.spec)).size;
  const mismatch = issues.filter((i) => verdictOf(i) === "breaking" || verdictOf(i) === "research" || (verdictOf(i) === "library-bug" && !i.diagnosis?.tracking));
  const issueNo = (url: string) => `[#${url.split("/").at(-1)}](${url})`;
  const scheduleCsv = ["bucket,spec,namespace,issues,difficulty,fixStart,fixEnd,reviewStart,reviewEnd,complete"];
  for (const [bucket, rows] of [["typespec-encoding", encodingPlan], ["zero-resources", zeroPlan]] as const)
    for (const r of rows) scheduleCsv.push([bucket, r.spec, `"${r.namespace}"`, r.issues, r.difficulty, r.fixStart, r.fixEnd, r.reviewStart, r.reviewEnd, r.complete].join(","));
  await writeFile(join(out, "burndown.csv"), `${scheduleCsv.join("\n")}\n`);
  const easyN = encodingPlan.filter((r) => r.difficulty === "easy").length;
  const modN = encodingPlan.length - easyN;
  const zeroDone = zeroPlan.map((r) => r.complete).sort().at(-1);
  const burndownSummary = [
    `- **TypeSpec encoding fixes:** ${encodingPlan.length} specs (${easyN} easy, ${modN} moderate), planned completion **${encodingDone}** → [burndown](burndown.md#encoding).`,
    `- **Zero-resource specs:** ${zeroPlan.length} specs, planned completion **${zeroDone ?? "—"}** → [burndown](burndown.md#zero-resources).`,
    `- **Library fixes:** ${libraryGroups.size} tracked fixes affecting ${specCount([...libraryGroups.values()].flat())} specs; **emitter rules:** ${emitterGroups.size} rules in ${issueNo(trackingUrls.emitter)}; **API mismatches to investigate:** ${mismatch.length} issues in ${issueNo(trackingUrls["api-mismatch"])} → [burndown](burndown.md#library).`,
  ];
  const burndownPage = [
    `# Burndown plan — ${options.date}`,
    "",
    "[← summary](README.md) · [dashboard](dashboard/index.html) · [burndown.csv](burndown.csv)",
    "",
    `Plan assumptions (baseline fixed in \`burndown-plan.json\`, created ${baseline.created}; regenerate with \`--replan\`): work starts **${baseline.start}**; working days skip weekends and ${baseline.holidays.join(", ")} (MM-dd).`,
    "",
    "- **Easy** encoding specs are fixed in parallel in under a day on day 1 and reviewed and merged over days 2–3.",
    "- **Moderate** encoding specs are implemented one per day, serially, starting the day after the easy fixes (fewest issues first); each is reviewed and merged over the next two days.",
    "- **Zero-resource** specs are implemented serially (3 days each) starting the day after the last encoding fix merges; each is reviewed and merged over the next two days.",
    "- Library and emitter fixes are tracked by their GitHub issues, not charted. Missing resources (service team) and api-versions without TypeSpec are not charted.",
    "",
    `<a id="encoding"></a>`,
    `## TypeSpec encoding fixes (${encodingPlan.length} specs, planned completion ${encodingDone})`,
    "",
    "![TypeSpec encoding burndown](burndown-encoding.svg)",
    "",
    table(["Spec", "Namespace", "Issues", "Difficulty", "Fix", "Review", "Est. completion"], encodingPlan.map((r) => planRow(r, issueCount(r.spec, r.issues)))),
    "",
    `<a id="zero-resources"></a>`,
    `## Zero-resource specs (${zeroPlan.length} specs, planned completion ${zeroDone ?? "—"})`,
    "",
    "TypeSpec registers no ARM resources, so Bicep falls back to swagger. Fix: register each resource (the related PORO violations show where).",
    "",
    "![Zero-resource burndown](burndown-zero-resources.svg)",
    "",
    table(
      ["Spec", "Namespace", "Bicep folders", "Difficulty", "Fix", "Review", "Est. completion"],
      zeroPlan.map((r) => planRow(r, zeroFolders(r.spec).map((folder) => `[${folder}](https://github.com/Azure/bicep-types-az/tree/${bicepCommit}/generated/${folder})`).join(", "))),
    ),
    "",
    `<a id="library"></a>`,
    "## Library fixes",
    "",
    table(
      ["Library fix", "Specs", "Issues"],
      [...libraryGroups]
        .sort((a, b) => specCount(b[1]) - specCount(a[1]))
        .map(([url, list]) => [`${issueNo(url)} ${trackingTitles[url] ?? ""}`, specCount(list), list.length]),
    ),
    "",
    `<a id="emitter"></a>`,
    `## Emitter fixes (${issueNo(trackingUrls.emitter)})`,
    "",
    table(
      ["Emitter rule", "Specs", "Issues"],
      [...emitterGroups].sort((a, b) => b[1].length - a[1].length).map(([id, list]) => [`[${fixTypes[id].title}](emitter.md#${anchor(id)})`, specCount(list), list.length]),
    ),
    "",
    `<a id="not-charted"></a>`,
    "## Not charted",
    "",
    `- **API mismatches to investigate** (${mismatch.length} issues in ${specCount(mismatch)} specs: breaking name constraints, scope differences, unclear filters, suspected drops without a repro) → ${issueNo(trackingUrls["api-mismatch"])}.`,
    `- **Resources not in TypeSpec** (${issues.filter((i) => verdictOf(i) === "not-in-typespec").length} issues): service team, usually with the next api-version.`,
    `- **Older api-versions without TypeSpec, TypeSpec versions not yet in Bicep, folders without TypeSpec**: no TypeSpec work → [breakdown](breakdown.md).`,
    `- **No work** (${issues.filter((i) => verdictOf(i) === "no-work").length} issues): fixed by another issue or no Bicep impact.`,
    "",
  ];
  await writeFile(join(out, "burndown.md"), burndownPage.join("\n"));
  const htmlEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const htmlTable = (headers: string[], rows: string[][]) =>
    `<table><thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
  const ghLink = (url: string) => `<a href="${url}">#${url.split("/").at(-1)}</a>`;
  const burndownHtml = [
    `<h3>TypeSpec encoding fixes: ${encodingPlan.length} specs, planned completion ${encodingDone} (<a href="../burndown.md#encoding">plan</a>)</h3><img src="../burndown-encoding.svg" alt="encoding burndown">`,
    `<h3>Zero-resource specs: ${zeroPlan.length} specs, planned completion ${zeroDone ?? "—"} (<a href="../burndown.md#zero-resources">plan</a>)</h3><img src="../burndown-zero-resources.svg" alt="zero-resource burndown">`,
    `<h3>Library fixes</h3>`,
    htmlTable(["Library fix", "Specs", "Issues"], [...libraryGroups].sort((a, b) => specCount(b[1]) - specCount(a[1])).map(([url, list]) => [`${ghLink(url)} ${htmlEsc(trackingTitles[url] ?? "")}`, String(specCount(list)), String(list.length)])),
    `<h3>Emitter fixes (${ghLink(trackingUrls.emitter)})</h3>`,
    htmlTable(["Emitter rule", "Specs", "Issues"], [...emitterGroups].sort((a, b) => b[1].length - a[1].length).map(([id, list]) => [`<a href="../emitter.md#${anchor(id)}">${htmlEsc(fixTypes[id].title)}</a>`, String(specCount(list)), String(list.length)])),
    `<p>API mismatches to investigate: ${mismatch.length} issues → ${ghLink(trackingUrls["api-mismatch"])}</p>`,
  ].join("\n");
  await writeFile(
    join(out, "dashboard", "index.html"),
    dashboard(
      options.date,
      specRows.map(([spec, list]) => ({
        spec,
        page: `../${specPage(spec)}`,
        issues: workIssues(list).length,
        complexity: complexityRank[maxComplexity(list)],
        poro: poroCount(list, "covered") + poroCount(list, "rule-gap"),
        bicep: poroCount(list, "bicep-specific"),
        types: [...new Set(workIssues(list).map((i) => fixTypes[i.fixType].title))].join(", "),
      })),
      {
        specs: bySpec.size,
        issues: workIssues(tsIssues).length,
        poro: poroCount(tsIssues, "covered"),
        readyFolders: `${readySpec.readyFolders.length} / ${folders.length - none.length}`,
        readyPairs: `${readySpec.readyPairs} / ${readySpec.pairs}`,
        consult: needsConsultation.length,
      },
      history,
      fileCategories.map((c) => ({ label: fileCategoryTitle[c], files: fileCount(c), link: `../breakdown.md#${c}` })),
      burndownHtml,
    ),
  );

  // ---------- README ----------
  const bucketRows = buckets.map((bucket) => {
    const list = inBucket(bucket);
    return [`[${bucketTitle[bucket]}](${bucketLink[bucket]})`, new Set(list.map((issue) => issue.spec)).size, list.length];
  });
  const tsByFix = fixOrder
    .filter((id) => fixTypes[id].bucket === "typespec")
    .map((id) => [id, tsIssues.filter((issue) => issue.fixType === id)] as const)
    .filter(([, list]) => list.length);
  const complexitySpecs = (c: Complexity) => specRows.filter(([, list]) => maxComplexity(list) === c).length;
  const propertyFamily = issues.filter((issue) => issue.rootCause || ["properties", "wrong-model", "generator-discriminated", "generator-empty-properties", "handwritten-swagger"].includes(issue.fixType));
  const rootCauses = new Map<string, Issue[]>();
  for (const issue of propertyFamily) {
    const cause = issue.rootCause?.split(":")[0].trim() ?? issue.fixType;
    rootCauses.set(cause, [...(rootCauses.get(cause) ?? []), issue]);
  }
  const readme = [
    `# ARM TypeSpec → Bicep types parity — ${options.date}`,
    "",
    `Inputs: azure-rest-api-specs [\`${specsCommit.slice(0, 10)}\`](https://github.com/Azure/azure-rest-api-specs/tree/${specsCommit}) · bicep-types-az [\`${bicepCommit.slice(0, 10)}\`](https://github.com/Azure/bicep-types-az/tree/${bicepCommit})${options.lint ? " · provider-or-resource-operation ([typespec-azure#6221](https://github.com/Azure/typespec-azure/pull/6221))" : ""}${options.armLibrary ? ` · ARM library ${options.armLibraryCommit ? `[${options.armLibrary}](https://github.com/Azure/typespec-azure/tree/${options.armLibraryCommit})` : options.armLibrary}` : ""}`,
    "",
    "**Question:** what must change so that Bicep types generated from `resolveArmResources` metadata for existing TypeSpec specs are the *same* as today's `generated/` types?",
    "",
    "## Where every Bicep types.json stands",
    "",
    `Each of the ${fileCategory.size} resource \`types.json\` files (${folderCategory.size} folders) is in exactly one category; a folder is listed under every category its files fall in. Definitions and per-folder lists: [breakdown](breakdown.md).`,
    "",
    breakdownTable,
    "",
    encodingNote,
    "",
    "## Summary",
    "",
    `- **${bySpec.size} TypeSpec projects need API-neutral encoding changes** (${plural(workIssues(tsIssues).length, "issue")}; one PR per spec). By complexity: ${complexitySpecs("simple")} simple, ${complexitySpecs("moderate")} moderate, ${complexitySpecs("complex")} complex specs.`,
    `- **${poroCount(tsIssues, "covered")} of these issues are fixed by resolving \`provider-or-resource-operation\` violations**; ${poroCount(tsIssues, "rule-gap")} more are the same pattern but not flagged by the rule (rule gap); ${poroCount(tsIssues, "related")} have a related violation with unknown effect; ${poroCount(tsIssues, "bicep-specific")} are Bicep-specific → [PORO correlation](lint-correlation.md).`,
    ...(poroGapSummary ? [poroGapSummary] : []),
    ...(rulesSummary ? [rulesSummary] : []),
    ...(librarySummary ? [librarySummary] : []),
    `- **${plural(libraryIssues.length + namespaceIssues.length, "library issue")} to file** (${namespaceIssues.length} also need${namespaceIssues.length === 1 ? "s" : ""} a spec fix: resource model in a versioned library namespace) → [below](#library-changes).`,
    `- **${needsConsultation.length} issues need consultation** outside a spec PR (${consults.map((c) => `${consultIssues(c).length} ${c}`).join(", ")}) → [below](#needs-consultation). Verdicts for every issue → [below](#verdicts).`,
    `- **${none.length} of ${folders.length} Bicep folders have no TypeSpec**; ${missingVersions.length} more have Bicep api-versions TypeSpec doesn't describe → [missing APIs](coverage.md).`,
    `- Everything else is a Bicep emitter mapping/filter rule: the metadata is sufficient → [emitter changes](emitter.md).`,
    "",
    "## Burndown plan",
    "",
    ...burndownSummary,
    "",
    "## Ready now",
    "",
    "Folders/api-versions whose Bicep types could be generated from TypeSpec metadata today, with no spec or library change.",
    "",
    table(
      ["", "Folders", "Folder + api-version pairs"],
      [
        ["Ready, given the emitter rules", `**${readySpec.readyFolders.length}** of ${folders.length - none.length} with TypeSpec`, `**${readySpec.readyPairs}** of ${readySpec.pairs} in TypeSpec (${allPairs} in Bicep)`],
        ["Ready with no emitter rules", `${readyAll.readyFolders.length}`, `${readyAll.readyPairs}`],
      ],
    ),
    "",
    "A folder is ready when it has TypeSpec for every Bicep api-version and no TypeSpec, library or missing-API issue. A pair is ready when TypeSpec has that api-version and no TypeSpec or library issue touches it. Per-folder status: [coverage](coverage.md#correlated-folders-" + (folders.length - none.length) + ").",
    "",
    "## Findings by bucket",
    "",
    table(["Bucket", "Specs", "Issues"], bucketRows),
    "",
    ...buckets.map((bucket) => `- ${bucketTitle[bucket]}: ${bucketMeaning[bucket]}`),
    "",
    `<a id="typespec-encoding-changes"></a>`,
    "## 🔧 TypeSpec encoding changes",
    "",
    bucketMeaning.typespec,
    "",
    "### Relation to provider-or-resource-operation (PORO)",
    "",
    table(
      ["Relation", "Issues", "Specs"],
      relations.map((r) => {
        const list = tsIssues.filter((issue) => issue.poro === r);
        return [poroLabel[r], list.length, new Set(list.map((issue) => issue.spec)).size];
      }),
    ),
    "",
    `Fixing the PORO violations (plus the ${poroCount(tsIssues, "rule-gap")} rule-gap cases) leaves ${poroCount(workIssues(tsIssues), "bicep-specific")} Bicep-specific issues needing work. [Every PORO violation and its Bicep effect](lint-correlation.md).`,
    "",
    "### By fix type",
    "",
    table(
      ["Fix type", "Issues", "Specs", "Complexity"],
      tsByFix.map(([id, list]) => [`[${fixTypes[id].title}](fix-guide.md#${anchor(id)})`, list.length, new Set(list.map((i) => i.spec)).size, complexityLabel[fixTypes[id].complexity]]),
    ),
    "",
    `### Specs (${bySpec.size})`,
    "",
    "Hardest first. Each page lists every issue with the specific fix, source links, Bicep links and the related PORO violation.",
    "",
    table(
      ["Spec", "Issues", "Via PORO", "Bicep-specific", "Complexity"],
      specRows.map(([spec, list]) => [
        `[${specLabel(spec)}](${specPage(spec)})`,
        workIssues(list).length,
        poroCount(list, "covered") + poroCount(list, "rule-gap"),
        poroCount(workIssues(list), "bicep-specific"),
        complexityLabel[maxComplexity(list)],
      ]),
    ),
    "",
    "*Issues* excludes resource actions that are fixed automatically by registering their resource. *Via PORO* counts PORO-fixed and rule-gap issues.",
    "",
    `<a id="library-changes"></a>`,
    `## 📚 Library changes (${libraryIssues.length + namespaceIssues.length})`,
    "",
    bucketMeaning.library,
    "",
    ...(namespaceIssues.length
      ? [
          `- **[Versioned resolveArmResources drops resource models in an \`@armLibraryNamespace\`](fix-guide.md#${anchor("library-namespace-drop")})** (also counted as a spec fix) — ${namespaceIssues.map((issue) => `[\`${issue.bicepType}\`](${issueAnchors.get(issue.key) ?? specPage(issue.spec)})`).join(", ")}`,
        ]
      : []),
    ...fixOrder
      .filter((id) => fixTypes[id].bucket === "library")
      .flatMap((id) => {
        const list = libraryIssues.filter((issue) => issue.fixType === id);
        if (!list.length) return [];
        return [
          `- **[${fixTypes[id].title}](fix-guide.md#${anchor(id)})** — ${list.map((issue) => `[\`${issue.bicepType}\`](${issueAnchors.get(issue.key) ?? specPage(issue.spec)})`).join(", ")}`,
        ];
      }),
    "",
    `## ⚙️ Bicep emitter changes (${emitterIssues.length})`,
    "",
    bucketMeaning.emitter,
    "",
    table(
      ["Rule", "Issues"],
      emitterIds.map((id) => [`[${fixTypes[id].title}](emitter.md#${anchor(id)})`, emitterIssues.filter((issue) => issue.fixType === id).length]),
    ),
    "",
    `## ⏸ Missing APIs (${missingIssues.length})`,
    "",
    `${none.length} folders have no TypeSpec; ${missingVersions.length} folders have older api-versions not in TypeSpec. Not actionable as TypeSpec encoding fixes → [coverage](coverage.md).`,
    "",
    `<a id="schema-differences"></a>`,
    "## Schema (body property) differences explained",
    "",
    "If the swagger is generated from TypeSpec, why would body properties differ? The root causes found:",
    "",
    table(
      ["Root cause", "Issues", "Bucket"],
      [...rootCauses]
        .sort((a, b) => b[1].length - a[1].length)
        .map(([cause, list]) => {
          const [text, bucket] = rootCauseText[cause] ?? [fixTypes[cause]?.title ?? cause, fixTypes[cause]?.bucket ?? "typespec"];
          return [text, list.length, bucketTitle[bucket as Bucket]];
        }),
    ),
    "",
    `<a id="verdicts"></a>`,
    "## Verdicts",
    "",
    "Every issue is diagnosed from the operation's ARM decorators, resource registration, interface, the PORO findings and the generated (versioned) swagger. *Encoding* means an API-neutral spec fix; *resolveArmResources bug* means the encoding is correct but the metadata is wrong.",
    "",
    table(
      ["Verdict", "Issues", "Specs", "Fix types"],
      verdicts
        .map((v) => [v, issues.filter((i) => verdictOf(i) === v)] as const)
        .filter(([, list]) => list.length)
        .map(([v, list]) => [
          verdictTitles[v],
          list.length,
          new Set(list.map((i) => i.spec)).size,
          [...new Set(list.map((i) => i.fixType))].map((id) => `[${fixTypes[id].title}](fix-guide.md#${anchor(id)}) (${list.filter((i) => i.fixType === id).length})`).join(", "),
        ]),
    ),
    "",
    "### Encoding causes and the lint that catches them",
    "",
    table(
      ["Cause", "Issues", "Specs", "Rule"],
      (Object.keys(causeInfo) as Cause[])
        .map((c) => [c, issues.filter((i) => i.diagnosis?.cause === c)] as const)
        .filter(([, list]) => list.length)
        .sort((a, b) => b[1].length - a[1].length)
        .map(([c, list]) => [causeInfo[c].title, list.length, new Set(list.map((i) => i.spec)).size, causeInfo[c].rule]),
    ),
    "",
    "Rules marked *proposed* are new checks → [prevention](prevention.md).",
    "",
    `<a id="needs-consultation"></a>`,
    `## Needs consultation (${needsConsultation.length})`,
    "",
    "These cannot be fixed in a spec PR alone. Everything else is an API-neutral encoding fix, an emitter rule or no work.",
    "",
    ...consults.flatMap((c) => {
      const list = consultIssues(c);
      const lines = [`### ${consultTitles[c]} (${list.length})`, ""];
      if (!list.length) return [...lines, "None.", ""];
      if (c === "service-team") {
        const bySpecC = new Map<string, Issue[]>();
        for (const i of list) bySpecC.set(i.spec, [...(bySpecC.get(i.spec) ?? []), i]);
        lines.push(
          `Resources Bicep has (from swagger) that no TypeSpec project describes; resolved by the service team as resources move to TypeSpec, usually with the next api-version. ${plural(bySpecC.size, "spec")}: ` +
            [...bySpecC].map(([spec, l]) => (pageSpecs.has(spec) ? `[${specLabel(spec)}](${specPage(spec)}) (${l.length})` : `${specLabel(spec)} (${l.length})`)).join(", "),
          "",
        );
        return lines;
      }
      for (const i of list) {
        const src = issueSource(i);
        const op = i.ops.find((o) => o.source === src);
        lines.push(
          `- [\`${i.bicepType}\`](${issueAnchors.get(i.key) ?? specPage(i.spec)})${op ? ` \`${op.verb.toUpperCase()} …/${op.path.split("/").slice(-2).join("/")}\`` : ""} — ${projectRef(i.spec)}${src ? ` · ${srcLink(src)}` : ""} — ${i.diagnosis!.reason}${i.diagnosis!.tracking ? ` · ${issueLink(i.diagnosis!.tracking)}` : ""}`,
        );
      }
      return [...lines, ""];
    }),
    "## More",
    "",
    `[Fix guide](fix-guide.md) · [Missing APIs & correlation](coverage.md) · [Emitter changes](emitter.md) · [PORO correlation](lint-correlation.md) · [PORO coverage gaps](poro-gaps.md) · [ARM rule correlation](rules.md) · ${changeSections.length ? "[Changes](changes.md) · " : ""}[Prevention checks](prevention.md) · [Methodology](methodology.md) · [Burndown plan](burndown.md) · [Dashboard](dashboard/index.html) · [burndown.csv](burndown.csv) · [issues-by-spec.csv](issues-by-spec.csv) · [worklist.json](worklist.json)`,
    "",
  ];
  await writeFile(join(out, "README.md"), readme.join("\n"));

  // ---------- prevention ----------
  const prevention = [
    "# Prevention: proposed lint rules and checks",
    "",
    "[← summary](README.md)",
    "",
    "Ranked by the number of TypeSpec/library issues each would have prevented in this snapshot.",
    "",
    ...fixOrder
      .filter((id) => guides[id]?.prevention)
      .map((id) => [id, issues.filter((issue) => issue.fixType === id)] as const)
      .sort((a, b) => b[1].length - a[1].length)
      .map(([id, list]) => `- **${fixTypes[id].title}** (${plural(list.length, "issue")}, ${plural(new Set(list.map((i) => i.spec)).size, "spec")}): ${guides[id].prevention}`),
    "",
    "## By encoding cause",
    "",
    "Several causes are already caught by existing rules that the affected specs suppress; the cheapest prevention is to stop allowing those suppressions.",
    "",
    ...(Object.keys(causeInfo) as Cause[])
      .map((c) => [c, issues.filter((i) => i.diagnosis?.cause === c)] as const)
      .filter(([c, list]) => list.length && causeInfo[c].rule !== "—")
      .sort((a, b) => b[1].length - a[1].length)
      .map(([c, list]) => `- **${causeInfo[c].title}** (${plural(list.length, "issue")}, ${plural(new Set(list.map((i) => i.spec)).size, "spec")}): ${causeInfo[c].rule}`),
    "",
    "Proposed for library bugs and design gaps: a check that a registered resource with actions also has a read operation (until [#6315](https://github.com/Azure/typespec-azure/issues/6315) is fixed).",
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
      "2. **Extract** — compile each TypeSpec project and call `resolveArmResources(program, { serviceVersions })` once per api-version (and once unversioned, to detect resources the versioned call drops). Record resources (type, name literals, scopes from lifecycle operation paths, body properties) and every HTTP operation with its source location and response model.",
      "3. **Compare** — for each Bicep resource-version in an api-version that TypeSpec emits, find the resolved resource of the same type and compare scopes, name, top-level and `properties` bag properties, and `list*` functions. Bicep types that the resolver doesn't return are matched to TypeSpec operations on the same instance path to explain why.",
      "4. **Classify** — each finding gets a fix type and bucket (TypeSpec encoding / library / emitter / missing API / no impact) and a size (simple: mechanical; moderate: needs judgment within one spec; complex: touches many resources).",
      "5. **Diagnose** — each issue gets a verdict from the operation's ARM decorators, resource registration, `@armResourceOperations` interface, PORO findings and the generated versioned swagger (encoding, wire-API/breaking, resolveArmResources bug, design, Bicep discussion, emitter, not in TypeSpec, research), and items needing consultation (breaking-change approval, library fix, service team) are flagged. Registration details compute the TypeSpec default type segment (`pluralize(camelCase(Model))`) and key name (`camelCase(Model)Name`) as `typespec-azure-resource-manager` does.",
      "6. **PORO join** — `provider-or-resource-operation` findings are joined by (project, verb, path ignoring parameter names). Each TypeSpec issue gets a relation: fixed by PORO (the violation is on its own GET/PUT and the issue is an unregistered resource), related (effect unknown), rule gap (unregistered resource with no violation), or Bicep-specific. Every violation is also accounted for in reverse by its effect on Bicep.",
      "7. **Ready now** — folders and folder+api-version pairs with no TypeSpec, library or missing-API issue.",
      "",
      "API-neutral encoding fixes for a spec go in one PR; size indicates review difficulty. Completion dates in the [burndown plan](burndown.md) follow its stated assumptions (easy specs in parallel, moderate and zero-resource specs serially); they are planning estimates, not commitments.",
      "",
      "Regenerate with `node eng/tools/typespec-bicep-parity/cmd/typespec-bicep-parity.js all --specs <specs> --bicep <bicep-types-az> --work <work> --lint <categories.json> --out <report>` (see `.github/prompts/generate-arm-bicep-parity-report.prompt.md`).",
      "",
    ].join("\n"),
  );
  console.log(
    `report written to ${out}: ${bySpec.size} specs, ${workIssues(tsIssues).length} TypeSpec issues (${poroCount(tsIssues, "covered")} via PORO), ready ${readySpec.readyFolders.length} folders / ${readySpec.readyPairs} pairs`,
  );
}

interface DashRow {
  spec: string;
  page: string;
  issues: number;
  complexity: number;
  poro: number;
  bicep: number;
  types: string;
}

function dashboard(
  date: string,
  rows: DashRow[],
  cards: Record<string, string | number>,
  history: string[][],
  breakdown: { label: string; files: number; link: string }[],
  burndownHtml = "",
): string {
  const data = JSON.stringify({ date, rows, cards, history }).replaceAll("<", "\\u003c");
  const total = breakdown.reduce((sum, b) => sum + b.files, 0);
  const colors = ["#1a7f37", "#4ac26b", "#bc4c00", "#9a6700", "#8c959f", "#cf222e"];
  const bar = breakdown
    .map((b, i) => `<a href="${b.link}" title="${b.label}: ${b.files}" style="width:${((b.files / Math.max(1, total)) * 100).toFixed(2)}%;background:${colors[i]}"></a>`)
    .join("");
  const legend = breakdown.map((b, i) => `<span><i style="background:${colors[i]}"></i><a href="${b.link}">${b.label}</a>: ${b.files}</span>`).join("");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>ARM TypeSpec → Bicep parity (${date})</title>
<style>
body{font-family:Segoe UI,system-ui,sans-serif;margin:24px;color:#1f2328}h1{margin:0 0 4px}.sub{color:#59636e;margin-bottom:16px}
.cards{display:flex;gap:12px;flex-wrap:wrap}.card{border:1px solid #d1d9e0;border-radius:8px;padding:12px 16px;min-width:150px}.card b{display:block;font-size:26px}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{border-bottom:1px solid #d1d9e0;padding:4px 8px;text-align:left}th{cursor:pointer;background:#f6f8fa}input{padding:4px 8px;margin:8px 0}
.bar{display:flex;height:22px;border-radius:6px;overflow:hidden;max-width:900px}.bar a{display:block}.legend{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;margin:6px 0}.legend i{display:inline-block;width:10px;height:10px;margin-right:4px}
</style></head><body>
<h1>ARM TypeSpec → Bicep types parity</h1>
<div class="sub">Snapshot ${date} · <a href="../README.md">executive summary</a></div>
<h3>All ${total} Bicep types.json files</h3><div class="bar">${bar}</div><div class="legend">${legend}</div>
<div class="cards" id="cards"></div>
${burndownHtml}
<h3>Specs needing TypeSpec encoding changes</h3><input id="q" placeholder="filter spec">
<table><thead><tr><th data-k="spec">Spec</th><th data-k="issues">Issues</th><th data-k="complexity">Complexity</th><th data-k="poro">Via PORO</th><th data-k="bicep">Bicep-specific</th><th data-k="types">Fix types</th></tr></thead><tbody id="rows"></tbody></table>
<script>
const D=${data};const C=["—","🟢 simple","🟡 moderate","🔴 complex"];
document.getElementById("cards").innerHTML=[["Specs to fix",D.cards.specs],["TypeSpec issues",D.cards.issues],["Fixed via PORO",D.cards.poro],["Ready folders",D.cards.readyFolders],["Ready folder+version pairs",D.cards.readyPairs],["Needs consultation",D.cards.consult]].map(([k,v])=>"<div class=card><b>"+v+"</b>"+k+"</div>").join("");
let sortKey="complexity",dir=-1;
function render(){const q=document.getElementById("q").value.toLowerCase();const rows=D.rows.filter(r=>!q||r.spec.toLowerCase().includes(q)).sort((a,b)=>(a[sortKey]>b[sortKey]?1:a[sortKey]<b[sortKey]?-1:0)*dir);
document.getElementById("rows").innerHTML=rows.map(r=>"<tr><td><a href='"+r.page+"'>"+r.spec.replace(/^specification\\//,"")+"</a></td><td>"+r.issues+"</td><td>"+C[r.complexity]+"</td><td>"+r.poro+"</td><td>"+r.bicep+"</td><td>"+r.types+"</td></tr>").join("")}
document.querySelectorAll("th").forEach(th=>th.onclick=()=>{const k=th.dataset.k;dir=sortKey===k?-dir:-1;sortKey=k;render()});document.getElementById("q").oninput=render;render();

</script></body></html>
`;
}
