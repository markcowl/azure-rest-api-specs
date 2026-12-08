import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { categories, category } from "./categories.ts";
import type { Coverage, Finding, FolderResult, Findings } from "./compare.ts";

export interface ReportOptions {
  out: string;
  date: string;
  specs: string;
  bicep: string;
  /** CSV appended with one row per snapshot; the dashboard renders it as a burndown. */
  history?: string;
}

const historyHeader = "date,specsCommit,folders,noTypeSpec,extractFailed,partialResource,partialVersion,complete,compared,matched,exact,blockers,actionable";

async function appendHistory(file: string, row: string[]): Promise<string[][]> {
  let lines: string[] = [];
  try {
    lines = (await readFile(file, "utf8")).split(/\r?\n/).filter(Boolean);
  } catch {
    lines = [historyHeader];
  }
  lines = lines.filter((line, index) => index === 0 || !line.startsWith(`${row[0]},`));
  lines.push(row.join(","));
  await writeFile(file, `${lines.join("\n")}\n`);
  return lines.slice(1).map((line) => line.split(","));
}

const coverageOrder: Coverage[] = ["none", "extract-failed", "partial-resource", "partial-version", "complete"];
const coverageLabel: Record<Coverage, string> = {
  none: "❌ No TypeSpec",
  "extract-failed": "⛔ TypeSpec fails",
  "partial-resource": "🟠 Resource gaps",
  "partial-version": "🟡 Older versions only in swagger",
  complete: "✅ Complete",
};
const severityRank = { blocker: 0, major: 1, minor: 2, info: 3 };

function head(repo: string): string {
  try {
    return execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "unknown";
  }
}

const pageName = (folder: string) => `${folder.replaceAll("/", "__")}.md`;
const esc = (text: string) => text.replaceAll("|", "\\|").replaceAll("\n", " ");
const pct = (a: number, b: number) => (b === 0 ? "n/a" : `${((100 * a) / b).toFixed(1)}%`);

function table(headers: string[], rows: (string | number)[][]): string {
  return [
    `| ${headers.join(" | ")} |`,
    `| ${headers.map(() => "---").join(" | ")} |`,
    ...rows.map((row) => `| ${row.map((cell) => esc(String(cell))).join(" | ")} |`),
  ].join("\n");
}

/** Issues excluding informational/mapping-only categories: what a spec owner must burn down. */
export function actionable(finding: Finding): boolean {
  return finding.severity !== "info" && category(finding.category).owner !== "bicep-generator";
}

export function computeMetrics(findings: Findings) {
  const folders = findings.folders;
  const coverage = Object.fromEntries(coverageOrder.map((state) => [state, folders.filter((f) => f.coverage === state).length]));
  const sum = (key: keyof FolderResult["counts"]) => folders.reduce((total, f) => total + f.counts[key], 0);
  const byCategory: Record<string, { findings: number; folders: number; resourceVersions: number }> = {};
  for (const folder of folders) {
    const seen = new Set<string>();
    for (const finding of folder.findings) {
      const entry = (byCategory[finding.category] ??= { findings: 0, folders: 0, resourceVersions: 0 });
      entry.findings++;
      entry.resourceVersions += finding.versions.length;
      if (!seen.has(finding.category)) {
        entry.folders++;
        seen.add(finding.category);
      }
    }
  }
  const services = new Set(folders.map((f) => f.specService).filter(Boolean));
  const servicesNone = new Set(
    [...services].filter((service) => folders.filter((f) => f.specService === service).every((f) => f.coverage === "none")),
  );
  return {
    folders: folders.length,
    specServices: services.size,
    specServicesWithoutTypeSpec: servicesNone.size,
    correlatedFolders: folders.filter((f) => f.projects.length > 0).length,
    foldersWithoutSources: folders.filter((f) => f.sources.length === 0).length,
    coverage,
    typespecProjects: Object.keys(findings.projects).length,
    projectsFailed: Object.values(findings.projects).filter((p) => p.error).length,
    resources: {
      bicepTotal: sum("bicepResources"),
      compared: sum("comparedResources"),
      matched: sum("matchedResources"),
      exact: sum("exactResources"),
      bicepOnly: sum("bicepOnly"),
      typespecOnly: sum("typespecOnly"),
    },
    actionableIssues: folders.reduce((total, f) => total + f.findings.filter(actionable).length, 0),
    blockerIssues: folders.reduce((total, f) => total + f.findings.filter((x) => x.severity === "blocker").length, 0),
    byCategory,
  };
}

function folderRow(folder: FolderResult, link: string): (string | number)[] {
  const blockers = folder.findings.filter((f) => f.severity === "blocker").length;
  const act = folder.findings.filter(actionable).length;
  return [
    `[${folder.folder}](${link}${pageName(folder.folder)})`,
    folder.specService ?? "",
    coverageLabel[folder.coverage],
    folder.projects.length,
    `${folder.comparedVersions.length}/${folder.bicepVersions.length}`,
    `${folder.counts.exactResources}/${folder.counts.matchedResources}/${folder.counts.comparedResources}`,
    blockers,
    act,
  ];
}

function folderPage(folder: FolderResult): string {
  const lines: string[] = [];
  lines.push(`# ${folder.folder}`, "", `[← summary](../README.md) · [coverage](../coverage.md) · [issues](../issues.md)`, "");
  lines.push(`**Coverage:** ${coverageLabel[folder.coverage]}  `);
  lines.push(`**Spec service:** \`${folder.specService ?? "?"}\`  `);
  lines.push(`**Bicep sources (log.out):** ${folder.sources.map((s) => `\`${s}\``).join(", ") || "_none recorded_"}`, "");
  if (folder.projects.length) {
    lines.push("## Correlated TypeSpec projects", "");
    lines.push(
      table(
        ["Project", "Correlated by", "Versions", "Status"],
        folder.projects.map((p) => [
          `\`${p.dir}\``,
          p.how,
          p.versions.join(", "),
          p.error ? `⛔ ${p.error.slice(0, 160)}` : p.compileErrors ? `${p.compileErrors} errors` : "ok",
        ]),
      ),
      "",
    );
  }
  lines.push("## Versions", "");
  lines.push(`- Bicep api-versions (${folder.bicepVersions.length}): ${folder.bicepVersions.join(", ") || "none"}`);
  lines.push(`- TypeSpec versions (${folder.typespecVersions.length}): ${folder.typespecVersions.join(", ") || "none"}`);
  lines.push(`- Compared: ${folder.comparedVersions.join(", ") || "none"}`, "");
  const c = folder.counts;
  lines.push("## Resource parity (compared versions)", "");
  lines.push(
    table(
      ["Bicep resource-versions", "Matched", "Exact match", "Bicep-only", "TypeSpec-only"],
      [[c.comparedResources, c.matchedResources, c.exactResources, c.bicepOnly, c.typespecOnly]],
    ),
    "",
  );
  const sorted = [...folder.findings].sort(
    (a, b) => severityRank[a.severity] - severityRank[b.severity] || a.category.localeCompare(b.category) || (a.type ?? "").localeCompare(b.type ?? ""),
  );
  if (sorted.length) {
    lines.push("## Findings", "");
    lines.push(
      table(
        ["Severity", "Category", "Resource type", "Versions", "Detail"],
        sorted.map((f) => [
          f.severity,
          `[${category(f.category).title}](../issues.md#${f.category.replaceAll(".", "")})`,
          f.type ?? "",
          f.versions.length > 3 ? `${f.versions.length} versions (${f.versions.at(-1)}…)` : f.versions.join(", "),
          f.detail,
        ]),
      ),
      "",
    );
    const recs = [...new Set(sorted.filter(actionable).map((f) => f.category))];
    if (recs.length) {
      lines.push("## Recommendations", "");
      for (const id of recs) lines.push(`- **${category(id).title}** — ${category(id).fix}`);
      lines.push("");
    }
  } else lines.push("_No findings._", "");
  return lines.join("\n");
}

function dashboard(metrics: ReturnType<typeof computeMetrics>, findings: Findings, date: string, history: string[][]): string {
  const rows = findings.folders.map((f) => ({
    folder: f.folder,
    service: f.specService ?? "",
    coverage: f.coverage,
    projects: f.projects.length,
    versions: `${f.comparedVersions.length}/${f.bicepVersions.length}`,
    exact: f.counts.exactResources,
    matched: f.counts.matchedResources,
    compared: f.counts.comparedResources,
    blockers: f.findings.filter((x) => x.severity === "blocker").length,
    actionable: f.findings.filter(actionable).length,
    page: `../specs/${pageName(f.folder)}`,
  }));
  const data = JSON.stringify({ date, metrics, rows, coverageLabel, history }).replaceAll("<", "\\u003c");
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>ARM TypeSpec → Bicep parity (${date})</title>
<style>
body{font-family:Segoe UI,system-ui,sans-serif;margin:24px;color:#1f2328}
h1{margin:0 0 4px}.sub{color:#59636e;margin-bottom:16px}
.cards{display:flex;gap:12px;flex-wrap:wrap}.card{border:1px solid #d1d9e0;border-radius:8px;padding:12px 16px;min-width:150px}
.card b{display:block;font-size:26px}.bar{display:flex;height:22px;border-radius:6px;overflow:hidden;margin:16px 0}
.bar div{color:#fff;font-size:12px;padding:3px 6px;white-space:nowrap;overflow:hidden}
table{border-collapse:collapse;width:100%;font-size:13px}th,td{border-bottom:1px solid #d1d9e0;padding:4px 8px;text-align:left}
th{cursor:pointer;background:#f6f8fa;position:sticky;top:0}input,select{padding:4px 8px;margin:8px 8px 8px 0}
</style></head><body>
<h1>ARM TypeSpec → Bicep types parity</h1>
<div class="sub">Snapshot ${date} · <a href="../README.md">executive summary</a> · <a href="../issues.md">issues</a></div>
<div class="cards" id="cards"></div><div class="bar" id="bar"></div>
<h3>Burndown (blockers / actionable issues / folders without TypeSpec)</h3><svg id="trend" width="720" height="160" style="border:1px solid #d1d9e0;border-radius:6px"></svg>
<h3>Folders</h3>
<input id="q" placeholder="filter folder/service"><select id="cov"><option value="">all coverage</option></select>
<table><thead><tr><th data-k="folder">Bicep folder</th><th data-k="service">Spec</th><th data-k="coverage">Coverage</th><th data-k="projects">TSP projects</th><th data-k="versions">Versions</th><th data-k="exact">Exact/Matched/Bicep</th><th data-k="blockers">Blockers</th><th data-k="actionable">Actionable</th></tr></thead><tbody id="rows"></tbody></table>
<script>
const D=${data};
const colors={none:"#cf222e","extract-failed":"#8250df","partial-resource":"#bc4c00","partial-version":"#9a6700",complete:"#1a7f37"};
const m=D.metrics;
document.getElementById("cards").innerHTML=[["Bicep folders",m.folders],["Correlated to TypeSpec",m.correlatedFolders],["No TypeSpec",m.coverage.none],["Resources matched",m.resources.matched+" / "+m.resources.compared],["Exact matches",m.resources.exact],["Blocker issues",m.blockerIssues],["Actionable issues",m.actionableIssues]].map(([k,v])=>"<div class=card><b>"+v+"</b>"+k+"</div>").join("");
document.getElementById("bar").innerHTML=Object.entries(m.coverage).filter(([,n])=>n).map(([k,n])=>"<div style='background:"+colors[k]+";flex:"+n+"' title='"+D.coverageLabel[k]+"'>"+D.coverageLabel[k]+" "+n+"</div>").join("");
const sel=document.getElementById("cov");for(const k of Object.keys(m.coverage)){const o=document.createElement("option");o.value=k;o.textContent=D.coverageLabel[k];sel.append(o)}
let sortKey="blockers",dir=-1;
function render(){const q=document.getElementById("q").value.toLowerCase(),c=sel.value;
const rows=D.rows.filter(r=>(!q||(r.folder+r.service).toLowerCase().includes(q))&&(!c||r.coverage===c)).sort((a,b)=>(a[sortKey]>b[sortKey]?1:a[sortKey]<b[sortKey]?-1:0)*dir);
document.getElementById("rows").innerHTML=rows.map(r=>"<tr><td><a href='"+r.page+"'>"+r.folder+"</a></td><td>"+r.service+"</td><td><span style='color:"+colors[r.coverage]+"'>"+D.coverageLabel[r.coverage]+"</span></td><td>"+r.projects+"</td><td>"+r.versions+"</td><td>"+r.exact+"/"+r.matched+"/"+r.compared+"</td><td>"+r.blockers+"</td><td>"+r.actionable+"</td></tr>").join("")}
document.querySelectorAll("th").forEach(th=>th.onclick=()=>{const k=th.dataset.k;dir=sortKey===k?-dir:-1;sortKey=k;render()});
document.getElementById("q").oninput=render;sel.onchange=render;render();
(function(){const h=D.history,svg=document.getElementById("trend");if(!h.length)return;const series=[[11,"#cf222e","blockers"],[12,"#bc4c00","actionable"],[3,"#59636e","no TypeSpec"]];
const max=Math.max(1,...h.flatMap(r=>series.map(([i])=>+r[i])));const x=i=>40+(h.length===1?320:i*(660/(h.length-1))),y=v=>140-v/max*120;let s="";
for(const [i,c,label] of series){s+="<polyline fill='none' stroke='"+c+"' stroke-width='2' points='"+h.map((r,j)=>x(j)+","+y(+r[i])).join(" ")+"'/>";h.forEach((r,j)=>s+="<circle r='3' fill='"+c+"' cx='"+x(j)+"' cy='"+y(+r[i])+"'><title>"+r[0]+" "+label+": "+r[i]+"</title></circle>")}
h.forEach((r,j)=>s+="<text x='"+x(j)+"' y='155' font-size='10' text-anchor='middle'>"+r[0]+"</text>");svg.innerHTML=s;})();
</script></body></html>
`;
}

function metadataContract(metrics: ReturnType<typeof computeMetrics>): string {
  const n = (id: string) => metrics.byCategory[id]?.resourceVersions ?? 0;
  const rows: string[][] = [
    ["`ResourceType.name` (`Type@ver`)", "`resourceType.provider` + `/` + `resourceType.types.join('/')` + `@` + projected version", "✅ derivable", `Case differs in ${n("name.type-casing")} resource-versions (case-insensitive key is algorithmic). Parameterized segments need expansion (${n("resource.extra-parameterized")}).`],
    ["`readableScopes`", "∪ deriveScope(prefix before last `/providers/{ns}` of each `lifecycle.read` path); `{scope}`/nested provider ⇒ All", "✅ derivable", `Missing GET association: ${n("scope.readable-missing")}; differing scope sets: ${n("scope.readable-mismatch")}; underivable prefixes: ${n("scope.underivable")}.`],
    ["`writableScopes`", "∪ deriveScope over `lifecycle.createOrUpdate` **and** `lifecycle.update` paths", "✅ derivable (rule needed)", `PATCH-only writable: ${n("scope.writable-patch-only")}; PUT not associated: ${n("scope.writable-missing")}; mismatched: ${n("scope.writable-mismatch")}.`],
    ["`body` object (GET shape)", "`ResolvedResource.type` model walked with `walkPropertiesInherited` + `resolveEncodedName`", "✅ derivable", `Envelope drift: ${n("model.top-level-properties")}; properties-bag drift: ${n("model.properties-bag")}.`],
    ["`body` (PUT shape, writeOnly flags)", "Union of `createOrUpdate` request body and `read` response model properties (Bicep `getObjectTypeProperties`); WriteOnly = in PUT body but not GET model; ReadOnly = `@visibility(Lifecycle.Read)`", "✅ names / ⚠️ flags need visibility analysis", "Property names compared (top level + `properties` bag); flags not compared in this snapshot."],
    ["`name` property", "`@singleton` keyValue or literal/union type of the model's `name` property / key path param", "⚠️ partial", `Bicep has literal names but TypeSpec doesn't: ${n("name.singleton-missing")} resource-versions.`],
    ["`ResourceFunctionType` (list*)", "POST `actions`/`lists` on the resource, function name = last path segment", "⚠️ partial", `Missing attachments: ${n("function.missing")}; ops dropped entirely by the resolver: ${n("library.operation-dropped")} findings.`],
    ["Provider-level functions", "`providerOperations` POSTs", "❌ incomplete", "Namespace-level ops are dropped by `getResourceOperation` (requires `operation.interface`)."],
    ["Resource set (which types exist)", "`Provider.resources` filtered to those with lifecycle `read` or `createOrUpdate`", "⚠️ filter rule needed", `Synthetic/list-only resources: ${n("resource.extra-no-lifecycle") + n("resource.extra-no-get-put")}; resources Bicep has that the resolver doesn't: ${n("resource.not-recognized") + n("resource.missing-in-typespec")}.`],
    ["api-version", "`resolveArmResources(program, { serviceVersions })` per `Versions` enum member", "✅ derivable", "Multi-service projects need one selection per namespace."],
    ["Discriminated bodies / `kind`", "`@discriminator` on resource model", "⚠️ partial", "Discriminator property is restored to base properties for comparison; variant elements not yet compared."],
  ];
  return [
    "# Metadata contract: resolveArmResources → Bicep types.json / types.md",
    "",
    "[← summary](README.md)",
    "",
    "`types.md` is rendered from `types.json`, so sufficiency for `types.json` implies `types.md`.",
    "",
    table(["Bicep field", "Derivation from resolveArmResources", "Status", "Evidence (this snapshot)"], rows),
    "",
  ].join("\n");
}

export async function writeReport(findings: Findings, options: ReportOptions): Promise<void> {
  const out = options.out;
  await mkdir(join(out, "specs"), { recursive: true });
  await mkdir(join(out, "dashboard"), { recursive: true });
  const metrics = computeMetrics(findings);
  const manifest = {
    date: options.date,
    specsCommit: head(options.specs),
    bicepTypesCommit: head(options.bicep),
    tool: "eng/tools/typespec-bicep-parity",
  };
  const folders = [...findings.folders].sort((a, b) => a.folder.localeCompare(b.folder));
  for (const folder of folders) await writeFile(join(out, "specs", pageName(folder.folder)), folderPage(folder));

  // coverage.md
  await writeFile(
    join(out, "coverage.md"),
    [
      "# Folder correlation and TypeSpec coverage",
      "",
      "[← summary](README.md)",
      "",
      "Columns: versions = compared/bicep api-versions; resources = exact/matched/bicep resource-versions in compared versions.",
      "",
      ...coverageOrder.flatMap((state) => {
        const list = folders.filter((f) => f.coverage === state);
        if (!list.length) return [];
        return [
          `## ${coverageLabel[state]} (${list.length})`,
          "",
          table(["Bicep folder", "Spec", "Coverage", "TSP projects", "Versions", "Resources", "Blockers", "Actionable"], list.map((f) => folderRow(f, "specs/"))),
          "",
        ];
      }),
    ].join("\n"),
  );

  // no-typespec.md
  const none = folders.filter((f) => f.coverage === "none");
  const byService = new Map<string, FolderResult[]>();
  for (const f of none) byService.set(f.specService ?? "(unknown)", [...(byService.get(f.specService ?? "(unknown)") ?? []), f]);
  await writeFile(
    join(out, "no-typespec.md"),
    [
      `# ❌ Bicep folders with no TypeSpec representation (${none.length})`,
      "",
      "[← summary](README.md)",
      "",
      `${none.length} of ${folders.length} Bicep \`generated/\` folders (${byService.size} spec services) have no ARM TypeSpec project whose directory or autorest output contains the swagger readme Bicep generates from.`,
      "",
      table(
        ["Spec service", "Bicep folders", "Bicep resource-versions", "Latest bicep api-version", "Swagger source(s)"],
        [...byService]
          .sort((a, b) => b[1].reduce((s, f) => s + f.counts.bicepResources, 0) - a[1].reduce((s, f) => s + f.counts.bicepResources, 0))
          .map(([service, list]) => [
            service,
            list.map((f) => f.folder).join(", "),
            list.reduce((s, f) => s + f.counts.bicepResources, 0),
            list.flatMap((f) => f.bicepVersions).sort().at(-1) ?? "",
            list.flatMap((f) => f.sources).map((s) => s.replace(/^specification\//, "")).join("<br>"),
          ]),
      ),
      "",
    ].join("\n"),
  );

  // issues.md — category catalog with affected folders.
  const ids = Object.keys(metrics.byCategory).sort(
    (a, b) => Number(category(b).blocker) - Number(category(a).blocker) || metrics.byCategory[b].folders - metrics.byCategory[a].folders,
  );
  const issueLines = ["# Metadata issues by category", "", "[← summary](README.md)", ""];
  issueLines.push(
    table(
      ["Category", "Question", "Owner", "Blocker", "Folders", "Findings", "Resource-versions"],
      ids.map((id) => [
        `[${category(id).title}](#${id.replaceAll(".", "")})`,
        category(id).question,
        category(id).owner,
        category(id).blocker ? "yes" : "",
        metrics.byCategory[id].folders,
        metrics.byCategory[id].findings,
        metrics.byCategory[id].resourceVersions,
      ]),
    ),
    "",
  );
  for (const id of ids) {
    const info = category(id);
    issueLines.push(`<a id="${id.replaceAll(".", "")}"></a>`, `## ${info.title} (\`${id}\`)`, "");
    issueLines.push(`${info.summary}`, "", `**Fix:** ${info.fix}`, "");
    if (info.prevention) issueLines.push(`**Prevention:** ${info.prevention}`, "");
    const affected = folders
      .map((f) => ({ f, list: f.findings.filter((x) => x.category === id) }))
      .filter((x) => x.list.length)
      .sort((a, b) => b.list.length - a.list.length);
    issueLines.push(
      table(
        ["Folder", "Findings", "Example"],
        affected.slice(0, 60).map(({ f, list }) => [
          `[${f.folder}](specs/${pageName(f.folder)})`,
          list.length,
          `${list[0].type ? `${list[0].type}: ` : ""}${list[0].detail}`.slice(0, 220),
        ]),
      ),
    );
    if (affected.length > 60) issueLines.push("", `_…and ${affected.length - 60} more folders (see findings.json)._`);
    issueLines.push("");
  }
  await writeFile(join(out, "issues.md"), issueLines.join("\n"));

  // patterns.md — preventive checks ranked by reach.
  const prevent = ids.filter((id) => category(id).prevention);
  await writeFile(
    join(out, "patterns.md"),
    [
      "# Frequent patterns and proposed checks",
      "",
      "[← summary](README.md)",
      "",
      table(
        ["Pattern", "Folders affected", "Findings", "Proposed check"],
        prevent.map((id) => [category(id).title, metrics.byCategory[id].folders, metrics.byCategory[id].findings, category(id).prevention!]),
      ),
      "",
    ].join("\n"),
  );

  // Burndown-ready CSV: one row per folder × category.
  const csv = ["date,folder,specService,coverage,category,severity,owner,actionable,findings,resourceVersions"];
  for (const f of folders) {
    const groups = new Map<string, Finding[]>();
    for (const x of f.findings) groups.set(x.category, [...(groups.get(x.category) ?? []), x]);
    for (const [id, list] of groups) {
      csv.push(
        [options.date, f.folder, f.specService ?? "", f.coverage, id, list[0].severity, category(id).owner, actionable(list[0]), list.length, list.reduce((s, x) => s + x.versions.length, 0)].join(","),
      );
    }
  }
  await writeFile(join(out, "burndown.csv"), `${csv.join("\n")}\n`);
  await writeFile(join(out, "metadata-contract.md"), metadataContract(metrics));
  await writeFile(join(out, "metrics.json"), `${JSON.stringify({ ...manifest, ...metrics }, null, 2)}\n`);
  await writeFile(join(out, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  await writeFile(
    join(out, "findings.json"),
    `${JSON.stringify({ manifest, folders: folders.map((f) => ({ ...f })) }, null, 1)}\n`,
  );
  const history = await appendHistory(options.history ?? join(out, "history.csv"), [
    options.date,
    manifest.specsCommit.slice(0, 10),
    String(metrics.folders),
    String(metrics.coverage.none),
    String(metrics.coverage["extract-failed"]),
    String(metrics.coverage["partial-resource"]),
    String(metrics.coverage["partial-version"]),
    String(metrics.coverage.complete),
    String(metrics.resources.compared),
    String(metrics.resources.matched),
    String(metrics.resources.exact),
    String(metrics.blockerIssues),
    String(metrics.actionableIssues),
  ]);
  await writeFile(join(out, "dashboard", "index.html"), dashboard(metrics, { ...findings, folders }, options.date, history));

  // README.md — generated executive numbers; narrative lives in analysis.md (curated per snapshot).
  const r = metrics.resources;
  const top = folders
    .filter((f) => f.coverage !== "none")
    .map((f) => ({ f, b: f.findings.filter((x) => x.severity === "blocker").length }))
    .filter((x) => x.b > 0)
    .sort((a, b) => b.b - a.b)
    .slice(0, 25);
  await writeFile(
    join(out, "README.md"),
    [
      `# ARM TypeSpec → Bicep types parity — ${options.date}`,
      "",
      `Specs \`${manifest.specsCommit.slice(0, 10)}\` (the commit bicep-types-az was generated from) · bicep-types-az \`${manifest.bicepTypesCommit.slice(0, 10)}\``,
      "",
      "**Read next:** [analysis & recommendations](analysis.md) · [❌ no-TypeSpec folders](no-typespec.md) · [coverage by folder](coverage.md) · [issues by category](issues.md) · [patterns & lint proposals](patterns.md) · [metadata contract](metadata-contract.md) · [dashboard](dashboard/index.html)",
      "",
      "## Headline numbers",
      "",
      table(
        ["Metric", "Value"],
        [
          ["Bicep `generated/` folders", metrics.folders],
          ["Folders correlated to ≥1 ARM TypeSpec project", `${metrics.correlatedFolders} (${pct(metrics.correlatedFolders, metrics.folders)})`],
          ["❌ Folders with **no TypeSpec**", `**${metrics.coverage.none}** (${metrics.specServicesWithoutTypeSpec} spec services) → [list](no-typespec.md)`],
          ["⛔ Folders whose TypeSpec fails to compile/resolve", metrics.coverage["extract-failed"]],
          ["🟠 Folders with resource gaps", metrics.coverage["partial-resource"]],
          ["🟡 Folders complete for TypeSpec versions, older versions swagger-only", metrics.coverage["partial-version"]],
          ["✅ Folders fully covered", metrics.coverage.complete],
          ["ARM TypeSpec projects compiled", `${metrics.typespecProjects} (${metrics.projectsFailed} failed)`],
          ["Bicep resource-versions in compared versions", r.compared],
          ["…matched by a resolveArmResources resource", `${r.matched} (${pct(r.matched, r.compared)})`],
          ["…exact (scopes, name, envelope, properties bag)", `${r.exact} (${pct(r.exact, r.compared)})`],
          ["Bicep-only resource-versions", r.bicepOnly],
          ["TypeSpec-only resource-versions", r.typespecOnly],
          ["Blocker findings / actionable findings", `${metrics.blockerIssues} / ${metrics.actionableIssues}`],
        ],
      ),
      "",
      "## Issues by category",
      "",
      table(
        ["Category", "Blocker", "Folders", "Resource-versions"],
        ids.map((id) => [`[${category(id).title}](issues.md#${id.replaceAll(".", "")})`, category(id).blocker ? "yes" : "", metrics.byCategory[id].folders, metrics.byCategory[id].resourceVersions]),
      ),
      "",
      "## Folders with the most blockers (TypeSpec present)",
      "",
      table(["Folder", "Spec", "Coverage", "TSP projects", "Versions", "Resources", "Blockers", "Actionable"], top.map(({ f }) => folderRow(f, "specs/"))),
      "",
    ].join("\n"),
  );
  console.log(`report written to ${out}`);
}

export { categories };
