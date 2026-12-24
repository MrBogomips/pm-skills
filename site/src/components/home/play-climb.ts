// Wednesday: more items, later dates. The lines are drawn again under the hand.
import { all, one } from "@mrbogomips/components/line/dom";
import { ahead, CHANCES, dateOf, fillIn, FRAMES, goalOf, inWords, verdictOf, xOf, type Verdict } from "./climb";

export function initClimb(host: HTMLElement): void {
  const input = one<HTMLInputElement>("input", host)!;
  const says = one(".climb__says", host)!;
  const lang = host.dataset.lang!;
  const words = JSON.parse(host.dataset.says!) as Record<Verdict, string>;

  const show = (): void => {
    const items = Number(input.value);
    one("[data-items]", host)!.textContent = String(items);
    for (const chance of CHANCES) one(`[data-date="${chance}"]`, host)!.textContent = inWords(lang, dateOf(items, chance));
    const verdict = verdictOf(items);
    const sentence = fillIn(words[verdict], { n: items, date: inWords(lang, dateOf(items, "85")) });
    says.dataset.verdict = verdict;
    says.textContent = sentence;
    input.setAttribute("aria-valuetext", `${items}. ${sentence}`);
    for (const frame of FRAMES) {
      const drawing = one<SVGSVGElement>(`[data-frame="${frame.name}"]`, host)!;
      const goal = String(goalOf(frame, items));
      for (const side of ["y1", "y2"]) one("[data-goal]", drawing)!.setAttribute(side, goal);
      for (const chance of CHANCES) {
        one(`[data-way="${chance}"]`, drawing)!.setAttribute("d", ahead(frame, items, chance));
        const end = one(`[data-end="${chance}"]`, drawing)!;
        end.setAttribute("cx", String(xOf(frame, dateOf(items, chance))));
        end.setAttribute("cy", goal);
      }
    }
    input.style.setProperty("--share", String((items - Number(input.min)) / (Number(input.max) - Number(input.min))));
  };
  input.addEventListener("input", show);
  // A browser may bring back the value of an earlier visit.
  show();
}
