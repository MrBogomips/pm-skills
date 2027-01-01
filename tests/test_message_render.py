"""Tests of the message Markdown subset parser."""
from __future__ import annotations

import contextlib
import io
import os
import re
import tempfile
import unittest
from unittest import mock

from _support import PLUGIN, SCRIPTS  # noqa: F401  (puts shared/scripts on sys.path)

import message_markdown as mm
import message_render as mr


def _all_spans(block):
    """Yield every span of any block type."""
    if isinstance(block, (mm.Heading, mm.Paragraph)):
        yield from block.spans
    elif isinstance(block, mm.ListBlock):
        for item in block.items:
            yield from item
    else:
        for cell in block.header:
            yield from cell
        for row in block.rows:
            for cell in row:
                yield from cell


class ParseTest(unittest.TestCase):
    def test_blocks(self):
        blocks = mm.parse("# Requests\n\nHi **Ada**, *please* see [PR 42](https://example.com/p/42).\n\n1. one\n2. two\n\n- a\n- b\n")
        self.assertEqual([type(b).__name__ for b in blocks], ["Heading", "Paragraph", "ListBlock", "ListBlock"])
        self.assertEqual(blocks[1].spans[1], mm.Span("Ada", bold=True))
        self.assertEqual(blocks[1].spans[3], mm.Span("please", italic=True))
        self.assertEqual(blocks[1].spans[5], mm.Span("PR 42", href="https://example.com/p/42"))
        self.assertTrue(blocks[2].ordered)
        self.assertFalse(blocks[3].ordered)

    def test_table(self):
        t = mm.parse("| Who | By |\n|---|---|\n| **Ada L.** | 2026-11-30 |\n| a \\| b | x |\n")[0]
        self.assertEqual(len(t.header), 2)
        self.assertEqual(len(t.rows), 2)
        self.assertEqual(t.rows[0][0], (mm.Span("Ada L.", bold=True),))
        self.assertEqual(t.rows[1][0], (mm.Span("a | b"),))

    def test_ragged_table_is_refused(self):
        with self.assertRaises(mm.MessageError) as ctx:
            mm.parse("| Who | By |\n|---|---|\n| Ada |\n")
        self.assertEqual(ctx.exception.line, 3)
        self.assertTrue(str(ctx.exception).startswith("line 3: "))

    def test_disallowed_scheme_is_refused(self):
        for url in ("javascript:alert(1)", "file:///etc/passwd", "JAVASCRIPT:x", "example.com/x"):
            with self.assertRaises(mm.MessageError):
                mm.parse("see [x](%s)" % url)

    def test_allowed_schemes_are_accepted_in_any_case(self):
        for url in ("HTTPS://example.com", "mailto:ada@example.com", "http://example.com"):
            span = mm.parse("[x](%s)" % url)[0].spans[0]
            self.assertEqual(span.href, url)

    def test_outside_subset_is_literal(self):
        text = "```\ncode\n```\n\n![img](https://example.com/a.png)\n\n- a\n  - nested\n\n2 * 3 = 6"
        out = "".join(s.text for b in mm.parse(text) for s in _all_spans(b))
        for piece in ("```", "code", "![img]", "nested", "2 * 3 = 6"):
            self.assertIn(piece, out)
        for block in mm.parse(text):
            for span in _all_spans(block):
                self.assertIsNone(span.href)

    def test_empty_message_is_refused(self):
        with self.assertRaises(mm.MessageError):
            mm.parse("  \n\n")

    def test_paragraph_lines_are_joined_with_a_space(self):
        blocks = mm.parse("one\ntwo\n\nthree")
        self.assertEqual(blocks[0].spans, (mm.Span("one two"),))
        self.assertEqual(len(blocks), 2)

    def test_bold_around_a_link_and_unmatched_markers(self):
        spans = mm.parse("**[x](https://example.com)** and *open")[0].spans
        self.assertEqual(spans[0], mm.Span("x", bold=True, href="https://example.com"))
        self.assertEqual("".join(s.text for s in spans[1:]), " and *open")

    def test_headings_two_levels_only(self):
        blocks = mm.parse("# One\n\n## Two\n\n### Three")
        self.assertEqual([b.level for b in blocks[:2]], [1, 2])
        self.assertIsInstance(blocks[2], mm.Paragraph)


class RobustMarkup(unittest.TestCase):
    """Text that looks like markup keeps its words, numbers and links in every rendering."""

    def plain(self, text: str) -> str:
        return mr.render_plain(mm.parse(text)).rstrip("\n")

    def test_a_year_at_the_start_of_a_line_is_not_a_list(self):
        self.assertEqual(self.plain("The go-live is on 5 December\n2026. Please confirm."),
                         "The go-live is on 5 December 2026. Please confirm.")

    def test_lists_keep_their_numbers(self):
        self.assertEqual(self.plain("1. a\n\n2. b\n\n3. c"), "1. a\n\n2. b\n\n3. c")
        self.assertEqual(self.plain("3. c\n4. d"), "3. c\n4. d")
        self.assertEqual(self.plain("1. a\n   more\n2. b"), "1. a\n\nmore\n\n2. b")
        self.assertEqual(self.plain("1. First\ngoes on\n2. Second\n3. Third"), "1. First\n\ngoes on\n\n2. Second\n3. Third")
        self.assertEqual(self.plain("Do this:\n2. A\n3. B"), "Do this:\n\n2. A\n3. B")
        self.assertIn('<ol start="3" ', mr.render_html(mm.parse("3. c\n4. d")))
        self.assertNotIn("start=", mr.render_html(mm.parse("1. c")))

    def test_bold_ending_with_italic(self):
        self.assertEqual(self.plain("**Review *by Friday***"), "Review by Friday")
        self.assertEqual(mm.parse("***x***")[0].spans, (mm.Span("x", bold=True, italic=True),))

    def test_brackets_in_a_link_text(self):
        span = mm.parse("[ACME-1 · [UI] Fix](https://example.com/1)")[0].spans
        self.assertEqual(span, (mm.Span("ACME-1 · [UI] Fix", href="https://example.com/1"),))
        self.assertEqual(self.plain("[a] [b](https://example.com)"), "[a] b (https://example.com)")

    def test_an_asterisk_never_reaches_into_a_link(self):
        for mark in ("*", "**"):
            text = "2%s3 [x](https://e.com/a%sb)" % (mark, mark)
            self.assertEqual(self.plain(text), "2%s3 x (https://e.com/a%sb)" % (mark, mark))

    def test_a_link_with_emphasis_inside_is_one_link(self):
        blocks = mm.parse("[**A** b](https://e.com)")
        self.assertEqual(mr.render_plain(blocks), "A b (https://e.com)\n")
        self.assertEqual(mr.render_slack(blocks), "<https://e.com|A b>\n")
        self.assertIn('<a href="https://e.com"><b>A</b> b</a>', mr.render_html(blocks))


SAMPLE = ("## Requests\n\n| Who | What | By | References |\n|---|---|---|---|\n"
          "| **Ada L.** | **Review the go-live runbook**; *done when the PR is approved* | **2026-11-30** | [PR 42 · Go-live runbook](https://example.com/acme/pull/42) |\n\n"
          "R&D says a < b.\n\n1. Dry run: **2026-12-09**\n")


class RenderTest(unittest.TestCase):
    def test_html(self):
        html = mr.render_html(mm.parse(SAMPLE))
        self.assertIn('<a href="https://example.com/acme/pull/42">PR 42 · Go-live runbook</a>', html)
        self.assertIn("<b>Ada L.</b>", html)
        self.assertIn("<i>done when the PR is approved</i>", html)
        self.assertIn("R&amp;D says a &lt; b.", html)
        self.assertIn("border-collapse:collapse", html)
        self.assertIn("<ol", html)
        self.assertNotIn("<style", html)
        self.assertNotIn("class=", html)
        self.assertTrue(html.startswith("<html>"))

    def test_html_escapes_href_and_text(self):
        html = mr.render_html(mm.parse('[a "q" <b>](https://example.com/?x=1&y="2")'))
        self.assertIn("&amp;y=", html)
        self.assertNotIn("<b>]", html)
        self.assertNotIn('"2"', html)

    def test_slack(self):
        out = mr.render_slack(mm.parse(SAMPLE))
        self.assertIn("*Requests*", out)
        self.assertIn("• *Ada L.* — What: *Review the go-live runbook*; _done when the PR is approved_ — By: *2026-11-30* — References: <https://example.com/acme/pull/42|PR 42 · Go-live runbook>", out)
        self.assertIn("R&amp;D says a &lt; b.", out)
        self.assertNotIn("|---", out)

    def test_slack_escapes_mentions_and_url_breakers(self):
        out = mr.render_slack(mm.parse("<!channel> and <@U123>\n\n[x](https://example.com/a|b>c)"))
        self.assertIn("&lt;!channel&gt; and &lt;@U123&gt;", out)
        self.assertNotIn("<!channel>", out)
        self.assertIn("<https://example.com/a%7Cb%3Ec|x>", out)

    def test_slack_heading_is_one_bold_pair(self):
        out = mr.render_slack(mm.parse("## **Hi** there\n\n| **What** | B |\n|---|---|\n| a | b |\n"))
        self.assertIn("*Hi there*", out)
        self.assertIn("• a — B: b", out)
        self.assertNotIn("**", out)

    def test_slack_bold_spanning_a_link_is_one_pair(self):
        out = mr.render_slack(mm.parse("**review [ACME-142 · Runbook](https://example.com/i/142) today**"))
        self.assertEqual(out, "*review <https://example.com/i/142|ACME-142 · Runbook> today*\n")

    def test_slack_bold_spanning_an_italic_is_one_pair(self):
        out = mr.render_slack(mm.parse("**done *only* when approved**"))
        self.assertEqual(out, "*done _only_ when approved*\n")

    def test_slack_adjacent_bold_spans_merge(self):
        self.assertEqual(mr.render_slack(mm.parse("**a****b**")), "*ab*\n")

    def test_formats_examples_render(self):
        text = (PLUGIN / "skills" / "actionable-message" / "references" / "formats.md").read_text(encoding="utf-8")
        examples = re.findall(r"^```markdown\n(.*?)^```$", text, flags=re.S | re.M)
        self.assertGreaterEqual(len(examples), 3)
        for example in examples:
            blocks = mm.parse(example)
            for render in (mr.render_html, mr.render_slack, mr.render_plain):
                self.assertTrue(render(blocks))

    def test_empty_cells_and_empty_tables(self):
        text = "| A | B |\n|---|---|\n|  | **x** |\n\n| H |\n|---|\n\ntail"
        for out, bullet in ((mr.render_slack(mm.parse(text)), "•"), (mr.render_plain(mm.parse(text)), "-")):
            self.assertNotIn("\n\n\n", out)
            self.assertIn("%s B: " % bullet, out)
            self.assertNotIn("%s  " % bullet, out)

    def test_plain(self):
        out = mr.render_plain(mm.parse(SAMPLE))
        self.assertIn("- Ada L. — What: Review the go-live runbook; done when the PR is approved — By: 2026-11-30 — References: PR 42 · Go-live runbook (https://example.com/acme/pull/42)", out)
        self.assertNotIn("*", out)
        self.assertIn("1. Dry run: 2026-12-09", out)


def _run(argv, stdin_text=""):
    out, err = io.StringIO(), io.StringIO()
    with mock.patch("sys.stdin", io.StringIO(stdin_text)), \
            contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        code = mr.main(argv)
    return code, out.getvalue(), err.getvalue()


class CliTest(unittest.TestCase):
    def test_main_exit_codes(self):
        self.assertEqual(_run(["--to", "plain"], "Hi **Ada**")[:2], (0, "Hi Ada\n"))
        self.assertEqual(_run(["--to", "html"], "see [x](javascript:1)")[0], 1)
        self.assertEqual(_run(["--to", "pdf"], "x")[0], 2)
        self.assertEqual(_run(["--to", "plain", "--in", "/nonexistent/file"], "")[0], 2)

    def test_main_out_writes_the_file(self):
        with tempfile.TemporaryDirectory() as tmp:
            target = os.path.join(tmp, "m.html")
            code, out, _err = _run(["--to", "html", "--out", target], "Hi **Ada**")
            self.assertEqual(code, 0)
            self.assertEqual(out, "")
            with open(target, encoding="utf-8") as handle:
                self.assertIn("<b>Ada</b>", handle.read())


if __name__ == "__main__":
    unittest.main()
