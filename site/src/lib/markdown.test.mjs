import assert from "node:assert/strict";
import { test } from "node:test";
import { fencedLines, fencedRuns } from "./markdown.mjs";

test("fencedLines marks backtick and tilde fences, fence lines included", () => {
  const lines = ["a", "```sh", "## not a heading", "```", "b", "~~~", "x", "~~~", "c"];
  assert.deepEqual(fencedLines(lines), [false, true, true, true, false, true, true, true, false]);
});

test("a fence closes only with the same character, at least as long", () => {
  const lines = ["````md", "```", "still code", "~~~", "````", "out"];
  assert.deepEqual(fencedLines(lines), [true, true, true, true, true, false]);
});

test("an unclosed fence runs to the end, and inline code is not a fence", () => {
  assert.deepEqual(fencedLines(["```", "x"]), [true, true]);
  assert.deepEqual(fencedLines(["```a``` inline", "y"]), [false, false]);
});

test("fencedRuns joins consecutive lines of the same kind", () => {
  assert.deepEqual(fencedRuns("a\nb\n```\nc\n```\nd"), [
    { code: false, text: "a\nb" },
    { code: true, text: "```\nc\n```" },
    { code: false, text: "d" },
  ]);
});
