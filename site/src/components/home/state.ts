// What the reader has decided along the week. A part of the page that depends on it names its conditions, all of which must
// hold: `data-if="change yes"`. The HTML is the state the page starts from.
import type { Answer, Said } from "./week.mjs";

export type Mark = "in" | "wait" | "out";
export type Tracker = "read" | "unread";

export interface Week {
  readonly said: Readonly<Record<Said, Mark>>;
  readonly answer: Answer;
  readonly tracker: Tracker;
}

export const START: Week = { said: { decision: "in", risk: "wait", change: "in", action: "in" }, answer: "open", tracker: "read" };

/** Whether every condition holds: a thing said that is on record (`risk`) or still waits (`risk-wait`), an answer, a tracker; `!` denies one. */
export function holds(conditions: string, { said, answer, tracker }: Week): boolean {
  const facts = new Set<string>([answer, tracker]);
  for (const [name, mark] of Object.entries(said)) facts.add(mark === "in" ? name : `${name}-${mark}`);
  return conditions.split(" ").every((condition) => (condition.startsWith("!") ? !facts.has(condition.slice(1)) : facts.has(condition)));
}

/** The attributes of a part that shows on some conditions, as the page starts. */
export const when = (conditions: string) => ({ "data-if": conditions, hidden: !holds(conditions, START) });
