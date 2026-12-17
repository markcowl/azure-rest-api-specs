/**
 * Compares two snapshots' worklists (`worklist.json`): verdict and tracking-issue totals, and the
 * issues each side has that the other doesn't, so a library or spec change can be attributed.
 */
import { readFileSync } from "node:fs";
import { verdictTitles, verdicts, type Verdict } from "./diagnose.ts";
import type { Issue } from "./worklist.ts";

export interface SnapshotSide {
  label: string;
  worklist: string;
  /** Link to the side's report README (relative or absolute). */
  link?: string;
}

const table = (header: string[], rows: (string | number)[][]) =>
  [`| ${header.join(" | ")} |`, `| ${header.map(() => "---").join(" | ")} |`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
const verdictOf = (issue: Issue): Verdict => issue.diagnosis?.verdict ?? "research";
const trackingOf = (issue: Issue) => issue.diagnosis?.tracking?.replace(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/issues\//, "$1#");

export function diffSnapshots(base: SnapshotSide, head: SnapshotSide, options: { title: string; intro: string; level?: number; specUrl?: (spec: string) => string }): string {
  const load = (side: SnapshotSide) => (JSON.parse(readFileSync(side.worklist, "utf8")) as { issues: Issue[] }).issues;
  const b = load(base);
  const h = load(head);
  const bKeys = new Set(b.map((i) => i.key));
  const hKeys = new Set(h.map((i) => i.key));
  const added = h.filter((i) => !bKeys.has(i.key));
  const removed = b.filter((i) => !hKeys.has(i.key));
  const hd = "#".repeat(options.level ?? 2);
  const label = (side: SnapshotSide) => (side.link ? `[${side.label}](${side.link})` : side.label);
  const group = (list: Issue[]) => {
    const m = new Map<string, Issue[]>();
    for (const i of list) m.set(`${verdictTitles[verdictOf(i)]} / \`${i.fixType}\``, [...(m.get(`${verdictTitles[verdictOf(i)]} / \`${i.fixType}\``) ?? []), i]);
    return [...m].sort((x, y) => y[1].length - x[1].length);
  };
  const tracked = [...new Set([...b, ...h].map(trackingOf).filter(Boolean))].sort() as string[];
  const spec = (s: string) => (options.specUrl ? `[${s.replace(/^specification\//, "")}](${options.specUrl(s)})` : s.replace(/^specification\//, ""));
  const detail = (list: Issue[]) =>
    list
      .filter((i) => !["no-work", "not-in-typespec"].includes(verdictOf(i)))
      .sort((x, y) => x.spec.localeCompare(y.spec) || (x.bicepType ?? "").localeCompare(y.bicepType ?? ""))
      .map((i) => `- ${verdictTitles[verdictOf(i)]} · \`${i.fixType}\` · \`${i.bicepType ?? "—"}\` — ${spec(i.spec)} — ${i.problem}`);
  return [
    `${hd} ${options.title}`,
    "",
    options.intro,
    "",
    table(
      ["Verdict", label(base), label(head), "Change"],
      verdicts
        .map((v) => [v, b.filter((i) => verdictOf(i) === v).length, h.filter((i) => verdictOf(i) === v).length] as const)
        .filter(([, x, y]) => x || y)
        .map(([v, x, y]) => [verdictTitles[v], x, y, y - x > 0 ? `+${y - x}` : y - x || "—"]),
    ),
    "",
    ...(tracked.length
      ? [
          table(
            ["Tracking issue", label(base), label(head)],
            tracked.map((t) => [`[${t}](https://github.com/${t.replace("#", "/issues/")})`, b.filter((i) => trackingOf(i) === t).length, h.filter((i) => trackingOf(i) === t).length]),
          ),
          "",
        ]
      : []),
    `${hd}# Resolved (${removed.length})`,
    "",
    ...(removed.length ? [table(["Verdict / fix type", "Issues"], group(removed).map(([k, l]) => [k, l.length])), "", ...detail(removed)] : ["None."]),
    "",
    `${hd}# Introduced (${added.length})`,
    "",
    ...(added.length ? [table(["Verdict / fix type", "Issues"], group(added).map(([k, l]) => [k, l.length])), "", ...detail(added)] : ["None."]),
    "",
    "Issues are matched by key (spec, fix type, Bicep type and versions); an issue whose classification changed appears as resolved under the old fix type and introduced under the new one. No-work and not-in-TypeSpec issues are counted but not listed.",
    "",
  ].join("\n");
}
