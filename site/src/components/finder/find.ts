// Shows the skills for what is written in the field, or those of an area.
import { all, one } from "@mrbogomips/components/line/dom";
import { find } from "../../lib/needs.mjs";

interface Text {
  readonly found: string;
  readonly one: string;
  readonly none: string;
  readonly area: string;
}

export function initFinder(host: HTMLElement): void {
  const text = JSON.parse(host.dataset.text!) as Text;
  const input = one<HTMLInputElement>("input", host)!;
  const says = one("[data-found]", host)!;
  const areas = all<HTMLInputElement>("[name=area]", host);
  const entries = all("[data-skill]", host).map((item) => ({
    item, said: item.dataset.said!, does: one("[data-does]", item)!.textContent ?? "",
    cases: all("[data-words]", item).map((element) => ({ element, said: element.dataset.words!, does: "" })),
  }));
  let area = areas.find((choice) => choice.checked) ?? areas[0]!;

  const show = (): void => {
    const need = input.value.trim();
    const found = need ? find(need, entries) : entries.filter(({ item }) => item.dataset.areas!.split(" ").includes(area.value));
    host.classList.toggle("is-asking", need !== "");
    area.checked = !need;
    for (const entry of entries) {
      entry.item.classList.toggle("is-found", found.includes(entry));
      const best = (need && find(need, entry.cases, 1)[0]) || entry.cases[0]!;
      for (const one_ of entry.cases) one_.element.classList.toggle("is-best", one_ === best);
    }
    // The order on the page is the order for the keyboard too.
    const list = one(".finder__list", host)!;
    list.append(...[...found, ...entries.filter((entry) => !found.includes(entry))].map(({ item }) => item));
    const words = need ? (found.length > 1 ? text.found : found.length === 1 ? text.one : text.none) : text.area;
    says.textContent = words.replace("{n}", String(found.length)).replace("{need}", () => need).replace("{area}", area.parentElement!.textContent!.trim());
  };
  input.addEventListener("input", show);
  for (const choice of areas) choice.addEventListener("change", () => { area = choice; input.value = ""; show(); });
  // A browser may bring back what was written or chosen in an earlier visit.
  if (input.value || area !== areas[0]) show();
}
