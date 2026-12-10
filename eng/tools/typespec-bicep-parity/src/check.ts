/**
 * `check` stage: validates a generated report before it is published. Errors fail the run; warnings need a look.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

export interface CheckOptions {
  out: string;
  work: string;
  bicep: string;
  lint?: string;
  history?: string;
  date?: string;
}

export interface CheckResult {
  errors: string[];
  warnings: string[];
}

const readJson = (file: string): any => JSON.parse(readFileSync(file, "utf8"));

/** Resource `types.json` files under `generated/` (folders may be nested, e.g. `_tsp/<name>`); the extension index is excluded. */
export function countTypesFiles(bicep: string): number {
  const root = join(bicep, "generated");
  let count = 0;
  const walk = (dir: string, depth: number) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(join(dir, entry.name), depth + 1);
      else if (entry.name === "types.json" && depth >= 3) count++;
    }
  };
  walk(root, 0);
  return count;
}

/** Relative Markdown links (to `.md`, `.csv`, `.json`, `.svg`, `.html`) whose target does not exist. */
export function brokenLinks(out: string): string[] {
  const broken: string[] = [];
  const pages: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (entry.endsWith(".md")) pages.push(full);
    }
  };
  walk(out);
  for (const page of pages) {
    const text = readFileSync(page, "utf8");
    for (const match of text.matchAll(/\]\(((?!https?:|mailto:|#)[^)\s#]+)(#[^)]*)?\)/g)) {
      const target = resolve(dirname(page), decodeURIComponent(match[1]));
      if (!existsSync(target)) broken.push(`${page.slice(out.length + 1)} → ${match[1]}`);
    }
  }
  return broken;
}

export function checkReport(options: CheckOptions): CheckResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const file = (name: string) => join(options.out, name);
  for (const name of ["README.md", "manifest.json", "worklist.json", "breakdown.md", "burndown.md", "burndown.csv"])
    if (!existsSync(file(name))) errors.push(`missing ${name}`);
  if (errors.length) return { errors, warnings };

  const manifest = readJson(file("manifest.json"));
  const total = /\| \*\*Total\*\* \| \*\*(\d+)\*\*/.exec(readFileSync(file("breakdown.md"), "utf8"))?.[1];
  const files = countTypesFiles(options.bicep);
  if (Number(total) !== files) errors.push(`breakdown.md total ${total} ≠ ${files} types.json files in ${options.bicep}`);

  for (const link of brokenLinks(options.out)) errors.push(`broken link: ${link}`);

  const extractDir = join(options.work, "extract");
  if (existsSync(extractDir)) {
    const failed = readdirSync(extractDir)
      .filter((f) => f.endsWith(".json"))
      .filter((f) => readJson(join(extractDir, f)).error)
      .map((f) => f.replace(/\.json$/, "").replaceAll("__", "/"));
    if (failed.length)
      warnings.push(`${failed.length} extract failures; retry each with \`extract --filter <dir> --force --timeout 1200\`, then \`report\`: ${failed.join(", ")}`);
  }

  if (options.lint && existsSync(options.lint)) {
    const lintManifest = join(dirname(options.lint), "manifest.json");
    const lintSha = existsSync(lintManifest) ? readJson(lintManifest).sourceSha : readJson(options.lint).sourceSha;
    if (lintSha && manifest.specsCommit && lintSha !== manifest.specsCommit)
      warnings.push(`PORO lint report is for specs ${String(lintSha).slice(0, 10)}, the report for ${String(manifest.specsCommit).slice(0, 10)}; regenerate the lint report so the PORO join is exact`);
  } else warnings.push("no --lint report: PORO correlation and coverage gaps are omitted");

  if (existsSync(file("poro-gaps.json"))) {
    const unexplained = readJson(file("poro-gaps.json")).gaps.filter((g: any) => g.reason === "unexplained");
    if (unexplained.length)
      warnings.push(`${unexplained.length} unexplained PORO gaps (often a missed ARM decorator in the extract or a failed join); investigate before reporting them as rule gaps`);
  }

  const untracked = readJson(file("worklist.json")).issues.filter(
    (i: any) => ["library-bug", "design", "bicep-discussion"].includes(i.diagnosis?.verdict) && !i.diagnosis?.tracking,
  );
  if (untracked.length) {
    const groups = new Map<string, number>();
    for (const i of untracked) groups.set(`${i.diagnosis.verdict}/${i.fixType}`, (groups.get(`${i.diagnosis.verdict}/${i.fixType}`) ?? 0) + 1);
    warnings.push(
      `${untracked.length} library/design/Bicep issues have no tracking issue (${[...groups].map(([k, n]) => `${k} ×${n}`).join(", ")}); file them (see the skill's issue-filing reference) and add them to \`defaultTracking\` in src/diagnose.ts`,
    );
  }

  if (options.history) {
    if (!existsSync(options.history)) errors.push(`history file ${options.history} not written`);
    else if (options.date && !readFileSync(options.history, "utf8").split(/\r?\n/).some((l) => l.startsWith(`${options.date},`)))
      errors.push(`history file has no row for ${options.date}`);
    const plan = join(dirname(options.history), "burndown-plan.json");
    if (!existsSync(plan)) warnings.push(`no burndown baseline at ${plan}`);
  }
  return { errors, warnings };
}
