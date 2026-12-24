// Monday: the dot goes along the line to what was just confirmed, or back to its gate.
import { route, type Point } from "@mrbogomips/components/line/drawing";
import { all, one } from "@mrbogomips/components/line/dom";
import { travel } from "@mrbogomips/components/line/travel";
import type { Mark } from "./state";
import type { Said } from "./week.mjs";

const TRAVEL_MS = 900;
const RADIUS = 20;
/** The middle of the line of the meeting, in rem: that of Monday's stop. */
const SPINE = 0.625;

export function initTurns(host: HTMLElement): (name: Said, mark: Mark) => void {
  const { confirmLabel, leaveLabel } = host.dataset;
  const turn = (name: string): HTMLElement => one(`[data-turn="${name}"]`, host)!;
  const way = one<SVGPathElement>("path", one<SVGSVGElement>(".turns__dot", host)!)!;
  const dot = one<SVGCircleElement>("circle", one<SVGSVGElement>(".turns__dot", host)!)!;
  let at = { name: all("[data-turn]", host).find(({ dataset }) => dataset.mark === "wait")!.dataset.turn!, mark: "wait" as Mark };

  const spine = SPINE * parseFloat(getComputedStyle(document.documentElement).fontSize);

  /** Where the line leaves the meeting for a branch, and where the dot stands on it. */
  const places = ({ name, mark }: typeof at): readonly [Point, Point] => {
    const from = host.getBoundingClientRect();
    const gate = one("button", turn(name))!.getBoundingClientRect();
    const on = one(".turn__on", turn(name))!.getBoundingClientRect();
    const y = on.top + on.height / 2 - from.top;
    const entry = one(".turn__entry", turn(name))!.getBoundingClientRect();
    const beside = entry.left > gate.right;
    return [[spine, y], [(mark === "in" ? (beside ? entry.left : gate.right + 28) : gate.left - 14) - from.left, y]];
  };
  const stand = (): void => {
    const [x, y] = places(at)[1];
    dot.setAttribute("cx", String(x));
    dot.setAttribute("cy", String(y));
  };
  stand();
  new ResizeObserver(stand).observe(host);
  host.classList.add("is-live");

  return (name, mark) => {
    const row = turn(name);
    const [, start] = places(at);
    const before = at;
    const [corner] = places(at);
    row.dataset.mark = mark;
    one("button", row)!.textContent = (mark === "in" ? leaveLabel : confirmLabel)!;
    at = { name, mark };
    const [turning, end] = places(at);
    way.setAttribute("d", route(before.name === name ? [start, end] : [start, corner, turning, end], RADIUS));
    travel(dot, way, 0, way.getTotalLength(), TRAVEL_MS, stand);
  };
}
