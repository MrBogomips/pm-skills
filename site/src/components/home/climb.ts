// Wednesday's drawing: the work finished week by week, and the three ways it may go on. The same functions draw it when the
// site is built and under the reader's hand.
import { route, type Point } from "@mrbogomips/components/line/drawing";
import figures from "./forecast.json";
import { after, FINISHED, GO_LIVE, WEDNESDAY } from "./week.mjs";

export const CHANCES = ["50", "85", "95"] as const;
export type Chance = (typeof CHANCES)[number];
export type Verdict = "holds" | "bet" | "lost";

const WHEN = figures.when as unknown as Record<string, Record<Chance, string>>;
export const FITS = figures.howMany;
const DAY = 86_400_000;
const DONE = FINISHED.reduce((sum, count) => sum + count, 0);
const FIRST = after(WEDNESDAY, -7 * FINISHED.length);
const LAST = "2027-03-08";
const TALLEST = DONE + 26;

export interface Frame {
  readonly name: "wide" | "middle" | "tall";
  readonly width: number;
  readonly height: number;
  readonly top: number;
  readonly foot: number;
  /** How far to the left the line begins, to come in from the edge of the page. */
  readonly before: number;
  readonly weight: number;
  readonly radius: number;
}
export const FRAMES: readonly Frame[] = [
  { name: "wide", width: 1200, height: 460, top: 54, foot: 44, before: 560, weight: 9, radius: 12 },
  { name: "middle", width: 700, height: 420, top: 46, foot: 38, before: 90, weight: 7.5, radius: 8 },
  { name: "tall", width: 350, height: 400, top: 40, foot: 34, before: 45, weight: 6, radius: 5 },
];

const days = (day: string): number => (Date.parse(day) - Date.parse(FIRST)) / DAY;
export const xOf = (frame: Frame, day: string): number => (days(day) / days(LAST)) * frame.width;
export const yOf = (frame: Frame, items: number): number => frame.height - frame.foot - (items / TALLEST) * (frame.height - frame.top - frame.foot);

export function past(frame: Frame): string {
  let done = 0;
  const points: Point[] = [[-frame.before, yOf(frame, 0)]];
  FINISHED.forEach((count, i) => {
    const x = xOf(frame, after(WEDNESDAY, -7 * (FINISHED.length - 1 - i)));
    if (count === 0) return;
    points.push([x, yOf(frame, done)]);
    done += count;
    points.push([x, yOf(frame, done)]);
  });
  return route(points, frame.radius);
}

export const dateOf = (items: number, chance: Chance): string => WHEN[items]![chance];

/** From today to the last of the items, by the dates met with that chance. */
export function ahead(frame: Frame, items: number, chance: Chance): string {
  const points: Point[] = [[xOf(frame, WEDNESDAY), yOf(frame, DONE)]];
  let done = 0;
  while (done < items) {
    const day = dateOf(done + 1, chance);
    let by = done + 1;
    while (by < items && dateOf(by + 1, chance) === day) by += 1;
    points.push([xOf(frame, day), yOf(frame, DONE + done)], [xOf(frame, day), yOf(frame, DONE + by)]);
    done = by;
  }
  return route(points, frame.radius);
}

export const goalOf = (frame: Frame, items: number): number => yOf(frame, DONE + items);
export const today = (frame: Frame): Point => [xOf(frame, WEDNESDAY), yOf(frame, DONE)];

export function verdictOf(items: number): Verdict {
  if (dateOf(items, "85") <= GO_LIVE) return "holds";
  return dateOf(items, "50") <= GO_LIVE ? "bet" : "lost";
}

/** The first day of each month in the drawing. */
export const MONTHS: readonly string[] = ["2026-10", "2026-11", "2026-12", "2027-01", "2027-02", "2027-03"].map((month) => `${month}-01`);

export const inWords = (lang: string, day: string): string =>
  new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(day));

export const fillIn = (text: string, values: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
