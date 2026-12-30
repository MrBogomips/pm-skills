// The names of the plugin's skills and agents in a page's text: the first time a section cites one, the name leads to its page.
// The READMEs write names as code and link few of them; the links are added here, once for every page and language.
import { fencedRuns } from "./markdown.mjs";

const BASE = "/pm-skills/";

/** Name → the address of its English page. */
export const pathsOf = (skills, agents) =>
  new Map([...skills.map((name) => [name, `${BASE}skills/${name}/`]), ...agents.map((name) => [name, `${BASE}agents/${name}/`])]);

/** The name a code span shows: `name`, or the command `/pm-skills:name`, with or without words after it. */
function nameIn(code, paths) {
  const command = /^\/pm-skills:([a-z0-9-]+)(?:\s|$)/.exec(code);
  const name = command ? command[1] : code;
  return paths.has(name) ? name : undefined;
}

/** A heading, a link with its target, or a code span: what is read in order, outside code blocks. */
const PIECE = /^(#{1,6}) .*$|\[(?:`[^`]*`|[^[\]`])*\]\(([^)\s]+)\)|(`+)([^\n]*?)(?<!`)\3(?!`)/gm;

/** `markdown` with the first citation of each name in a section (an `h2` or `h3` opens one) linked. `self` is the page's own name. */
export function linkNames(markdown, paths, self) {
  let cited = new Set([self]);
  const link = (piece, heading, target, _ticks, code) => {
    if (heading) {
      if (heading.length === 2 || heading.length === 3) cited = new Set([self]);
      return piece;
    }
    if (target) {
      for (const [name, path] of paths) if (target.split("#")[0] === path) cited.add(name);
      return piece;
    }
    const name = nameIn(code.trim(), paths);
    if (!name || cited.has(name)) return piece;
    cited.add(name);
    return `[${piece}](${paths.get(name)})`;
  };
  return fencedRuns(markdown).map((run) => (run.code ? run.text : run.text.replace(PIECE, link))).join("\n");
}
