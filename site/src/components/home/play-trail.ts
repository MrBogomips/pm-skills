// Tuesday: the dot goes back along the decisions to the one that answers.
import { all, one } from "@mrbogomips/components/line/dom";

export function initTrail(host: HTMLElement): () => void {
  const questions = all<HTMLInputElement>("[name=question]", host);
  const trail = one("[data-trail]", host)!;
  const dot = one(".trail__dot", trail)!;
  const today = one(".trail__today", trail)!;

  const show = (): void => {
    const asked = questions.find((question) => question.checked)!.value;
    const found = all("[data-one]", trail).find((one_) => one_.dataset.one === asked && !one_.hidden);
    for (const entry of all("[data-one]", trail)) entry.classList.toggle("is-on", entry === found);
    const place = found ?? today;
    dot.style.top = `${place.getBoundingClientRect().top - trail.getBoundingClientRect().top}px`;
  };
  for (const question of questions) question.addEventListener("change", show);
  new ResizeObserver(show).observe(trail);
  return show;
}
