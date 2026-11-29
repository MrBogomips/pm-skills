// What the site's scripts need to read Markdown written for GitHub: which lines sit inside a fenced
// code block, so that headings, table rows and links written as examples are left alone.

const OPEN = /^ {0,3}(`{3,}|~{3,})/;

/**
 * For each line of `lines`, whether it belongs to a fenced code block (the fence lines included).
 * A fence opens with three or more backticks or tildes and closes with a line of the same character,
 * at least as long, and nothing else; an unclosed fence runs to the end, as in CommonMark.
 */
export function fencedLines(lines) {
  const mask = [];
  let fence = null;
  for (const line of lines) {
    if (fence) {
      mask.push(true);
      const close = /^ {0,3}(`+|~+)\s*$/.exec(line);
      if (close && close[1][0] === fence[0] && close[1].length >= fence.length) fence = null;
      continue;
    }
    const open = OPEN.exec(line);
    if (open && !(open[1][0] === "`" && line.slice(open[0].length).includes("`"))) {
      fence = open[1];
      mask.push(true);
    } else {
      mask.push(false);
    }
  }
  return mask;
}

/** Splits a Markdown text into runs of lines inside and outside fenced code: `[{ code, text }]`. */
export function fencedRuns(markdown) {
  const lines = markdown.split("\n");
  const mask = fencedLines(lines);
  const runs = [];
  lines.forEach((line, i) => {
    const last = runs[runs.length - 1];
    if (last && last.code === mask[i]) last.lines.push(line);
    else runs.push({ code: mask[i], lines: [line] });
  });
  return runs.map((r) => ({ code: r.code, text: r.lines.join("\n") }));
}
