// The reader's hand on the week. A choice is kept in one place, and every day that depends on it follows at once.
import { all, one } from "@mrbogomips/components/line/dom";
import { initClimb } from "./play-climb";
import { initTrail } from "./play-trail";
import { initTurns } from "./play-turns";
import { holds, START, type Tracker, type Week } from "./state";
import type { Answer, Said } from "./week.mjs";

export function initHome(): void {
  const home = one("[data-home]");
  if (!home) return;
  let week: Week = START;
  const status = one("[data-status]", home)!;
  const parts = all("[data-if]", home);
  const live = one("[data-live]", home)!;
  const turns = initTurns(one("[data-turns]", home)!);
  const trail = initTrail(one("[data-why]", home)!);
  initClimb(one("[data-climb]", home)!);

  /** Shows the week as it is now; `within` is where the words that say what happened are. */
  const show = (next: Week, within?: Element | null): void => {
    week = next;
    for (const part of parts) part.hidden = !holds(part.dataset.if!, week);
    for (const button of all("[data-vote]", home)) button.setAttribute("aria-pressed", String(button.dataset.vote === week.answer));
    for (const button of all("[data-tracker]", home)) button.setAttribute("aria-pressed", String(button.dataset.tracker === week.tracker));
    live.dataset.live = week.answer;
    trail();
    if (within) status.textContent = all(":scope > span:not([hidden])", within).map((said) => said.textContent).join(" ");
  };
  const mark = (name: Said, on: boolean): void => {
    show({ ...week, said: { ...week.said, [name]: on ? "in" : "out" } }, one(`[data-turn="${name}"] .turn__says`, home));
    turns(name, on ? "in" : "out");
  };

  for (const button of all<HTMLButtonElement>("[data-toggle]", home)) {
    const name = button.dataset.toggle as Said;
    button.addEventListener("click", () => mark(name, week.said[name] !== "in"));
  }
  for (const button of all<HTMLButtonElement>("[data-confirm]", home)) {
    button.addEventListener("click", () => {
      mark(button.dataset.confirm as Said, true);
      // The button is gone with what it was for: the keyboard goes on from the title of the day.
      const title = one("h2", button.closest("section[id]")!)!;
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    });
  }
  for (const button of all("[data-vote]", home)) button.addEventListener("click", () => show({ ...week, answer: button.dataset.vote as Answer }, one(".price__says", home)));
  for (const button of all("[data-tracker]", home)) button.addEventListener("click", () => show({ ...week, tracker: button.dataset.tracker as Tracker }, one(".tracker__says", home)));
}
