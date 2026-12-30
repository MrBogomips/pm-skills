// The words of the home page, in both languages. What the registers of the invented project hold is in week.mjs.
import type { Said, Answer } from "./week.mjs";
import { en } from "./text.en";
import { it } from "./text.it";

export type Lang = "en" | "it";

export interface Fact {
  readonly name: string;
  readonly says: string;
}

export interface HomeText {
  /** The days of the week, whole and short. */
  readonly days: readonly (readonly [name: string, short: string])[];
  readonly week: string;
  readonly monday: {
    title: string;
    lead: string;
    install: string;
    needs: string;
    meeting: string;
    written: string;
    said: Record<Said, { at: string; who: string; words: string; entry: string; file: string; more: string }>;
    confirm: string;
    leave: string;
    waits: string;
    absent: string;
    /** Where the four entries come from, and what a yes to one leads to. */
    how: string;
    /** What follows, for what still waits for a yes. */
    wait: string;
    done: Record<Said, string>;
    out: Record<Said, string>;
  };
  /** Where something said on Monday is missing later in the week. */
  readonly now: string;
  readonly tuesday: {
    title: string;
    text: string;
    ask: string;
    log: string;
    today: string;
    questions: readonly { id: string; ask: string; answer: string; from: string }[];
    nothing: string;
    replaced: string;
    /** Followed by the name of the skill. */
    more: string;
  };
  readonly wednesday: {
    title: string;
    text: string;
    items: string;
    scene: string;
    months: readonly string[];
    goLive: string;
    today: string;
    runs: string;
    /** With {n} items left, {date} to promise. */
    says: Record<"holds" | "bet" | "lost", string>;
    fits: string;
    /** Followed by the name of the skill. */
    more: string;
  };
  readonly thursday: {
    title: string;
    text: string;
    request: string;
    asked: string;
    impacts: readonly { name: string; value: string; says: string }[];
    review: string;
    question: string;
    pick: string;
    answers: Record<Answer, string>;
    says: Record<Answer, string>;
    dates: readonly [now: string, then: string];
    goLive: string;
    ifYes: string;
    missing: string;
    /** Followed by the name of the skill. */
    more: string;
  };
  readonly friday: {
    title: string;
    text: string;
    report: string;
    project: string;
    extract: string;
    parts: Record<"outcomes" | "scope" | "risks" | "decisions" | "sources", string>;
    outcomes: Record<"read" | "unread", string>;
    sources: Record<"read" | "unread", string>;
    risk: Record<"known" | "fresh", string>;
    /** The request in the report, by the committee's answer. */
    scope: Record<Answer, string>;
    decision: string;
    /** Once the request is approved. */
    approved: string;
    /** How the two decisions on the go-live are tied: {id} is the other one. */
    replaces: string;
    replacedBy: string;
    missing: Record<"request" | "risk" | "decision" | "action" | "change", string>;
    todo: string;
    /** Followed by the name of the skill that makes the list. */
    listed: string;
    inDays: string;
    undated: string;
    gate: string;
    implement: string;
    tracker: string;
    states: Record<"read" | "unread", string>;
    says: Record<"read" | "unread", string>;
    publish: string;
    /** Followed by the name of the skill. */
    more: string;
  };
  /** {n} is the number of skills. */
  readonly needs: { title: string; text: string; every: string };
  readonly rules: { title: string; text: string; facts: readonly Fact[] };
  readonly start: {
    title: string;
    /** {setup} is the skill that sets up a project. */
    steps: readonly { name: string; says: string }[];
    words: string;
    guide: string;
    /** {version} is the plugin's. */
    note: string;
    invented: string;
  };
}

const MONTHS = "January|February|March|June|September|November|December|gennaio|febbraio|marzo|giugno|settembre|novembre|dicembre";

/** Keeps together what a line must not break: a day and its month, an ID, a short compound such as go-live. */
export const whole = (text: string): string =>
  text.replace(new RegExp(`(\\d|º) (?=${MONTHS})`, "g"), "$1\u00a0").replace(/\b(go|to|e|sign|[A-Z]{1,2})-(?=live|do\b|mail|in\b|\d{3})/g, "$1-\u2060");

/** Every text of a part, kept whole. */
function keep<T>(part: T): T {
  if (typeof part === "string") return whole(part) as T;
  if (Array.isArray(part)) return part.map(keep) as T;
  if (typeof part === "object" && part !== null) return Object.fromEntries(Object.entries(part).map(([name, value]) => [name, name === "id" ? value : keep(value)])) as T;
  return part;
}

export const HOME: Record<Lang, HomeText> = { en: keep(en), it: keep(it) };
