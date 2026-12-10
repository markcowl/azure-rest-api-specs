/**
 * Burndown schedules for spec fixes, on a business-day calendar.
 * Encoding fixes: easy specs are fixed in parallel on day 1 and reviewed on days 2–3; moderate specs are
 * implemented one per day starting the day after the easy fixes, each reviewed and merged over the next two days.
 * Zero-resource specs: implemented serially (3 days each) after the last encoding fix completes, each reviewed over 2 days.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";

export type Difficulty = "easy" | "moderate";

export interface PlanItem {
  spec: string;
  namespace: string;
  issues: number;
  difficulty: Difficulty;
}

export interface Scheduled extends PlanItem {
  fixStart: string;
  fixEnd: string;
  reviewStart: string;
  reviewEnd: string;
  complete: string;
  fixDays: string;
  reviewDays: string;
}

export interface PlanOptions {
  /** First working day (yyyy-MM-dd). */
  start: string;
  /** Non-working days as MM-dd (every year). */
  holidays: string[];
}

const iso = (d: Date) => d.toISOString().slice(0, 10);

export class Calendar {
  private days: string[] = [];
  private start: Date;
  private holidays: Set<string>;
  constructor(options: PlanOptions) {
    this.start = new Date(`${options.start}T00:00:00Z`);
    this.holidays = new Set(options.holidays);
  }
  private working(d: Date): boolean {
    const dow = d.getUTCDay();
    return dow !== 0 && dow !== 6 && !this.holidays.has(iso(d).slice(5));
  }
  /** The n-th working day (1-based) on or after the start date. */
  day(n: number): string {
    const d = new Date(this.days.length ? `${this.days.at(-1)}T00:00:00Z` : this.start);
    if (this.days.length) d.setUTCDate(d.getUTCDate() + 1);
    while (this.days.length < n) {
      if (this.working(d)) this.days.push(iso(d));
      d.setUTCDate(d.getUTCDate() + 1);
    }
    return this.days[n - 1];
  }
  /** Working-day index (1-based) of a date on the calendar, or the next working day after it. */
  indexOf(date: string): number {
    let n = 1;
    while (this.day(n) < date) n++;
    return n;
  }
}

const span = (a: string, b: string) => (a === b ? a : `${a} – ${b}`);

/** Easy specs first (parallel), then moderate specs serially, fewest issues first. */
export function scheduleEncoding(items: PlanItem[], cal: Calendar): Scheduled[] {
  const easy = items.filter((i) => i.difficulty === "easy").sort((a, b) => a.issues - b.issues || a.spec.localeCompare(b.spec));
  const moderate = items.filter((i) => i.difficulty === "moderate").sort((a, b) => a.issues - b.issues || a.spec.localeCompare(b.spec));
  const out: Scheduled[] = easy.map((i) => ({
    ...i,
    fixStart: cal.day(1),
    fixEnd: cal.day(1),
    reviewStart: cal.day(2),
    reviewEnd: cal.day(3),
    complete: cal.day(3),
    fixDays: `< 1 day · ${cal.day(1)}`,
    reviewDays: `2 days · ${span(cal.day(2), cal.day(3))}`,
  }));
  moderate.forEach((i, k) => {
    const f = 2 + k;
    out.push({
      ...i,
      fixStart: cal.day(f),
      fixEnd: cal.day(f),
      reviewStart: cal.day(f + 1),
      reviewEnd: cal.day(f + 2),
      complete: cal.day(f + 2),
      fixDays: `1 day · ${cal.day(f)}`,
      reviewDays: `2 days · ${span(cal.day(f + 1), cal.day(f + 2))}`,
    });
  });
  return out;
}

/** Serial 3-day implementations starting the working day after `after`, each with a 2-day review. */
export function scheduleSerial(items: PlanItem[], cal: Calendar, after: string, fix = 3, review = 2): Scheduled[] {
  let start = cal.indexOf(after) + (cal.day(cal.indexOf(after)) === after ? 1 : 0);
  return [...items]
    .sort((a, b) => a.issues - b.issues || a.spec.localeCompare(b.spec))
    .map((i) => {
      const s = start;
      start += fix;
      return {
        ...i,
        fixStart: cal.day(s),
        fixEnd: cal.day(s + fix - 1),
        reviewStart: cal.day(s + fix),
        reviewEnd: cal.day(s + fix + review - 1),
        complete: cal.day(s + fix + review - 1),
        fixDays: `${fix} days · ${span(cal.day(s), cal.day(s + fix - 1))}`,
        reviewDays: `${review} days · ${span(cal.day(s + fix), cal.day(s + fix + review - 1))}`,
      };
    });
}

/** Remaining items at each date from the day before the start through the last completion. */
export function burndownCurve(rows: Scheduled[], start: string): { date: string; remaining: number }[] {
  if (!rows.length) return [];
  const dates = [...new Set(rows.map((r) => r.complete))].sort();
  const curve = [{ date: start, remaining: rows.length }];
  for (const d of dates) curve.push({ date: d, remaining: rows.filter((r) => r.complete > d).length });
  return curve;
}

export interface Baseline {
  created: string;
  start: string;
  holidays: string[];
  curves: Record<string, { date: string; remaining: number }[]>;
}

/** The burndown baseline is fixed at the first snapshot (or when replanning), so later snapshots chart actuals against it. */
export function loadOrCreateBaseline(file: string, created: string, options: PlanOptions, curves: Baseline["curves"], replan: boolean): Baseline {
  if (!replan && existsSync(file)) {
    const existing = JSON.parse(readFileSync(file, "utf8")) as Baseline;
    for (const [k, v] of Object.entries(curves)) existing.curves[k] ??= v;
    return existing;
  }
  const baseline: Baseline = { created, start: options.start, holidays: options.holidays, curves };
  writeFileSync(file, `${JSON.stringify(baseline, null, 2)}\n`);
  return baseline;
}

/** Static SVG step chart: planned remaining (baseline) and actual remaining from snapshots. */
export function burndownSvg(title: string, planned: { date: string; remaining: number }[], actual: { date: string; remaining: number }[]): string {
  const W = 760, H = 260, L = 48, R = 20, T = 34, B = 44;
  const all = [...planned, ...actual];
  if (!all.length) return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="60"><text x="10" y="30" font-family="Segoe UI,sans-serif">${title}: nothing to burn down</text></svg>`;
  const t = (d: string) => Date.parse(`${d}T00:00:00Z`);
  const t0 = Math.min(...all.map((p) => t(p.date))), t1 = Math.max(...all.map((p) => t(p.date)), t0 + 86400000);
  const max = Math.max(1, ...all.map((p) => p.remaining));
  const x = (d: string) => L + ((t(d) - t0) / (t1 - t0)) * (W - L - R);
  const y = (v: number) => T + (1 - v / max) * (H - T - B);
  const step = (pts: { date: string; remaining: number }[]) =>
    pts.map((p, i) => (i === 0 ? `${x(p.date)},${y(p.remaining)}` : `${x(p.date)},${y(pts[i - 1].remaining)} ${x(p.date)},${y(p.remaining)}`)).join(" ");
  const ticks = [...new Set([...planned.map((p) => p.date)])];
  const labelEvery = Math.max(1, Math.ceil(ticks.length / 8));
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" font-family="Segoe UI,sans-serif" font-size="11">`,
    `<rect width="${W}" height="${H}" fill="#fff"/>`,
    `<text x="${L}" y="18" font-size="14" font-weight="600">${esc(title)}</text>`,
    `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="#8c959f"/><line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="#8c959f"/>`,
    `<text x="${L - 6}" y="${y(max) + 4}" text-anchor="end">${max}</text><text x="${L - 6}" y="${y(0) + 4}" text-anchor="end">0</text>`,
    ...ticks.filter((_, i) => i % labelEvery === 0 || i === ticks.length - 1).map((d) => `<text x="${x(d)}" y="${H - B + 16}" text-anchor="middle">${d.slice(5)}</text>`),
    planned.length ? `<polyline fill="none" stroke="#0969da" stroke-width="2" stroke-dasharray="6 3" points="${step(planned)}"/>` : "",
    ...planned.map((p) => `<circle r="2.5" fill="#0969da" cx="${x(p.date)}" cy="${y(p.remaining)}"><title>${p.date} planned: ${p.remaining}</title></circle>`),
    actual.length ? `<polyline fill="none" stroke="#bc4c00" stroke-width="2.5" points="${actual.map((p) => `${x(p.date)},${y(p.remaining)}`).join(" ")}"/>` : "",
    ...actual.map((p) => `<circle r="3.5" fill="#bc4c00" cx="${x(p.date)}" cy="${y(p.remaining)}"><title>${p.date} actual: ${p.remaining}</title></circle>`),
    `<g transform="translate(${W - R - 220},${H - 12})"><line x1="0" y1="-4" x2="20" y2="-4" stroke="#0969da" stroke-width="2" stroke-dasharray="6 3"/><text x="24" y="0">planned (baseline)</text><line x1="120" y1="-4" x2="140" y2="-4" stroke="#bc4c00" stroke-width="2.5"/><text x="144" y="0">actual</text></g>`,
    `</svg>`,
  ].join("\n");
}

/** Monday on or after the day after `date`. */
export function nextMonday(date: string): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  while (d.getUTCDay() !== 1) d.setUTCDate(d.getUTCDate() + 1);
  return iso(d);
}
