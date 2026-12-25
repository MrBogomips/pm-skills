"""Tests of the helpers shared by the register validators: contacts, table cells and code fences."""
from __future__ import annotations

import unittest

from _support import fixture_text

import actions_register as ar
import changes_register as ch
import decisions_register as dr
import gates_register as ga
import md_register as md
import risks_register as rr
import schedule_register as sr
import tools_register as tr


def replaced(text: str, old: str, new: str) -> str:
    assert old in text, old
    return text.replace(old, new, 1)


def contacts(value: str) -> list[str]:
    errors: list[str] = []
    md.check_contacts(1, "Note", value, errors)
    return errors


class Contacts(unittest.TestCase):
    def test_phone_numbers_are_rejected(self):
        for value in ("call 555.123.4567", "02.1234.5678", "`+39 333 1234567`", "+39 02 1234 5678", "333-123-4567",
                      "(02) 1234 5678", "01.23.45.67.89", "+1 (555) 123-4567", "3331234567", "+39 333 123 000",
                      "TEL 612 345 678", "FAX 021 234 567", "CEO 612 345 678", "call 612 345 678 CET", "800 123 000",
                      "tel 02 123 000", "612.345.678", "333.123.456", "02.12.345678", "+44 20.7946.0958", "+1 555.123.4567", "+39 02 12.34.56.78",
                      "+33 (0)1 23.45.67.89", "+41 44 668.18.00", "+39 347 123.45.67",
                      "+49-30-1234-567", "+49 30-12-3456", "+45 12-34-5678", "+39 02.12.34.5678", "+44.20.7946.0958",
                      "`+39 02 1234567`", "`02 1234 5678`", "(+44) 20-7946-0958",
                      "(+39) 02-1234-5678", "(+41) 44.668.18.00", "(612) 345.678.9012",
                      "`123` call 333 1234567 `456`"):
            self.assertTrue(any("phone number" in e for e in contacts(value)), value)

    def test_amounts_dates_and_versions_are_not_phone_numbers(self):
        for value in ("cost 1 000 000 EUR", "10 000 - 20 000 EUR", "1 234 567 EUR", "€ 1 234 567", "on 01-02-2026",
                      "from 01.02.2026 to 03.04.2026", "1 000 000 requests a day", "45000 - 60000 EUR", "1.250.000",
                      "Windows 10.0.19041", "2.10.3", "`ACME-MM-012-1.0.0.md`", "2026-11-24", "2025 - 2026",
                      "WBS 1.2.3.4.5", "1.2.10.4.1", "Chrome 121.0.6167.185", "2023.11.0.45", "2026.12.01",
                      "192.168.100.200", "ports `8080` and `8443` stay closed", "orders `12345` and `67890`",
                      "`4500012345`", "1 250 000 requests", "250.000.000 EUR", "0.10.20260101",
                      "VLAN 10 192.168.1.10", "on 2026-12-01 192.168.1.10 went down", "Windows 11 10.0.22631",
                      "192.168.1.10 192.168.1.11", "subnet 192.168.100.0 255.255.255.0", "2026 1.250.000 EUR",
                      "at 10:00 UTC+2 2026-12-01 10:30", "+45000 - 60000 EUR", "+1 250 000 EUR", "+8100.00 EUR", "+15 (2024-2026)", "+20 2025-2026", "+10 (1.250.000 EUR)",
                      "+3 (192.168.10.12)", "+1.250.000 users", "+1.250.000,00 €", "1.4.2+2026.11.20", "+10.0.19041",
                      "`49152-65535`", "`8080 8443 9090`", "`20261120-103000`", "`45.464203`"):
            self.assertEqual(contacts(value), [], value)

    def test_email_addresses_are_rejected(self):
        for value in ("ada@acme.example", "`ada@acme.example`", "mailto:a.b@mail.acme.io", "Ada <ada@4acme.com>",
                      "git@acme.example", "react@18.2.0,mario@acme.example", "mario@3.14studio.com", "a@1.2.com",
                      "ops@10.20.example.net"):
            self.assertTrue(any("email" in e for e in contacts(value)), value)

    def test_package_versions_and_git_remotes_are_not_email_addresses(self):
        for value in ("react@18.2.0 is EOL", "`@types/node@20.1.0-beta.next`", "actions/checkout@v4.1.7",
                      "git@github.com:acme/portal.git"):
            self.assertEqual(contacts(value), [], value)

    def test_headings_are_checked(self):
        cases = ((ar, "ACTIONS.md", "## AC-001 "), (ch, "CHANGES.md", "## CR-001 "), (dr, "DECISIONS.md", "## D-001 "),
                 (sr, "SCHEDULE.md", "## Baseline B-01 "))
        for module, name, heading in cases:
            errors = module.validate(replaced(fixture_text(name), heading, heading + "mail ada@acme.example "))
            self.assertTrue(any("email" in e for e in errors), (name, errors))

    def test_tool_access_and_gate_review_are_checked(self):
        tools = tr.validate(replaced(fixture_text("TOOLS.md"), "`cli:gh`", "`cli:mail ada@acme.example`"))
        gates = ga.validate(replaced(fixture_text("GATES.md"), "ACME-GR-001.md", "ask ada@acme.example"))
        for errors in (tools, gates):
            self.assertTrue(any("email" in e for e in errors), errors)


class Cells(unittest.TestCase):
    def test_escaped_pipe_stays_in_its_cell(self):
        self.assertEqual(md.cells(r"| a \| b | c |"), ["a | b", "c"])
        self.assertEqual(md.cells(r"| a | b \|"), ["a", "b |"])
        self.assertEqual(md.cells("| a |  |"), ["a", ""])
        self.assertEqual(md.cells("| a | b"), ["a", "b"])

    def test_register_row_with_an_escaped_pipe(self):
        text = fixture_text("RISKS.md")
        self.assertEqual(rr.validate(replaced(text, "| Tech lead |", r"| Tech lead \| architect |")), [])


class Fences(unittest.TestCase):
    def outside(self, text: str) -> list[str]:
        fence = md.Fence()
        return [line for line in text.splitlines() if not fence.feed(line)]

    def test_a_fence_closes_on_its_own_marker_only(self):
        self.assertEqual(self.outside("a\n````\n```\nb\n```\n````\nc"), ["a", "c"])
        self.assertEqual(self.outside("```\n~~~\nb\n```\nc"), ["c"])
        self.assertEqual(self.outside("```sh\n```sh\nb\n```\nc"), ["c"])

    def test_inline_code_is_not_a_fence(self):
        self.assertEqual(self.outside("```sh echo```\nc"), ["```sh echo```", "c"])


if __name__ == "__main__":
    unittest.main()
