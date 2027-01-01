"""Helpers shared by the register validators: Markdown tables, `- Key: value` entries, dates and personal data.

Errors are strings of the form "line N: <message>". Python 3 standard library only.
"""
from __future__ import annotations

import re
from dataclasses import dataclass
from datetime import date
from pathlib import Path
from typing import Callable, Optional

DATE_RE = re.compile(r"^[0-9]{4}-[0-9]{2}-[0-9]{2}$")
SEPARATOR_CELL_RE = re.compile(r"^:?-+:?$")
EMAIL_RE = re.compile(r"[^\s@]+@[^\s@]+\.[^\W\d_]{2,}")
# A package at a version (react@18.2.0) and a git remote (git@host:path) are not addresses.
NOT_EMAIL_RE = re.compile(r"@v?\d+(?:\.\d+)+(?:[-+][\w.-]+)?(?!\w|\.[A-Za-z])|\bgit@[\w.-]+:\S+")
PHONE_RE = re.compile(r"\+?\d[\d\s().-]{7,}\d")
# What looks like a phone number and is not one. A replaced match leaves a mark that no phone number crosses.
CODE_RE = re.compile(r"`([^`]*)`")
CURRENCY = r"(?:\b(?:EUR|USD|GBP|CHF|JPY|CNY|INR|CAD|AUD|NZD|SEK|NOK|DKK|PLN|CZK|HUF|RON|BRL|MXN|ZAR|TRY)\b|[€$£])"
THOUSANDS = r"\d{1,3}(?:[ .]\d{3})+"
ROUND = r"(?:[1-9]\d?(?:[ .]\d{3})*[ .]000|[1-9]\d\d(?:[ .]000)+)"  # 1 250 000 or 250 000 000, not 800 123 000
NO_COUNTRY = r"(?<![\d+.])(?<!\+\d )(?<!\+\d\d )(?<!\+\d\d\d )"  # not the rest of a number such as +44 20.7946.0958
NO_PREFIX = NO_COUNTRY + r"(?<!\d )"  # nor, for groups separated by spaces, the rest of a longer run
DOTTED_THOUSANDS = r"\d{1,3}(?:\.\d{3})+"
DOTTED_PHONE = r"(?:0\d(?:\.?\d){7}|\d{3}\.\d{3}\.\d{3,4}(?![\d.]*\d))"
DATE_IN_TEXT_RE = re.compile(
    r"\b\d{4}-\d{2}-\d{2}\b|(?<![\d+.-])(?:0?[1-9]|[12]\d|3[01])[-.](?:0?[1-9]|1[0-2])[-.](?:19|20)\d\d\b"
    r"|\b(?:19|20)\d\d\s*[-–]\s*(?:19|20)\d\d\b")  # and ranges of years
# `+` and nine digits or more, close together: a phone number however it is grouped, with short groups in parentheses.
INTERNATIONAL_RE = re.compile(r"(?<!\w)\+(?=(?:[\s().-]{0,2}\d){9})(?:\d{1,3}\)\s?)?\d(?:[\s.-]{0,2}\d|\s?\(\d{1,4}\)\s?){6,}")
NOT_PHONE_RE = re.compile("|".join((
    r"\b[A-Z]+-\d{3,}\b",  # IDs
    rf"{CURRENCY} ?{THOUSANDS}\b|{NO_PREFIX}{THOUSANDS} ?{CURRENCY}|{NO_COUNTRY}{DOTTED_THOUSANDS} ?{CURRENCY}|(?<!\w)\+{THOUSANDS} ?{CURRENCY}|{NO_PREFIX}{ROUND}\b(?![ .]\d)",  # amounts
    rf"{NO_COUNTRY}(?!{DOTTED_PHONE})\d+(?:\.\d+){{2,}}\b",  # versions, outline numbers, IP addresses
    r"\+\d+(?:\.\d+)+\b",  # signed amounts and version suffixes, too short for a phone number
    rf"\b\d{{4,}}\s*[-–]\s*\d{{4,}} ?{CURRENCY}|\b\d{{4}}\s*[-–]\s*\d{{4}}\b",  # ranges of amounts and of years
)))
MARK = " ~ "
FENCE_RE = re.compile(r"^\s*(`{3,}(?=[^`]*$)|~{3,})(.*)$")
UNESCAPED_PIPE_RE = re.compile(r"(?<!\\)\|")
ENTRY_RE = re.compile(r"^-\s+([A-Za-z][A-Za-z ]*?):\s*(.*)$")
PATH_RE = re.compile(r"^`([^`]+)`")
WHOLE_NUMBER_RE = re.compile(r"[0-9]{1,15}")


def count_of(count: int, singular: str, plural: Optional[str] = None) -> str:
    """`count` followed by the noun in the right number: "1 validation error", "2 validation errors"."""
    noun = singular if count == 1 else (plural or f"{singular}s")
    return f"{count} {noun}"


@dataclass(frozen=True)
class Row:
    line: int
    cells: dict[str, str]


@dataclass(frozen=True)
class Entry:
    line: int
    key: str
    value: str


def cells(line: str) -> list[str]:
    """The cells of a Markdown table row, stripped; `\\|` is a pipe inside a cell."""
    parts = UNESCAPED_PIPE_RE.split(line.strip())
    inner = parts[1:-1] if not parts[-1] else parts[1:]
    return [p.strip().replace("\\|", "|") for p in inner]


class Fence:
    """Follows the fenced code blocks of a text: a block closes on a line with only its own marker, at least as long."""

    def __init__(self) -> None:
        self.marker = ""

    def feed(self, line: str) -> bool:
        """Whether the line belongs to a fenced block, its two fences included."""
        match = FENCE_RE.match(line)
        if not self.marker:
            self.marker = match.group(1) if match else ""
            return match is not None
        if match and match.group(1).startswith(self.marker) and not match.group(2).strip():
            self.marker = ""
        return True


def is_separator(values: list[str], width: int) -> bool:
    return len(values) == width and all(SEPARATOR_CELL_RE.match(c) for c in values)


def parse_date(value: str, line: int, what: str, errors: list[str]) -> Optional[date]:
    if not DATE_RE.match(value):
        errors.append(f"line {line}: {what} '{value}' is not a date (YYYY-MM-DD)")
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        errors.append(f"line {line}: {what} '{value}' is not a valid date")
        return None


def is_number(value: str) -> bool:
    """A whole number of at most 15 ASCII digits: str.isdigit() and int() also accept other scripts' digits, and
    an unbounded number of digits can overflow dates and decimal arithmetic."""
    return WHOLE_NUMBER_RE.fullmatch(value) is not None


def whole_number(value: str) -> int:
    """An argparse type: a whole number of ASCII digits, without sign, spaces or underscores (exit 2 otherwise)."""
    import argparse

    if not is_number(value):
        raise argparse.ArgumentTypeError(f"'{value}' must be a whole number of at most 15 ASCII digits")
    return int(value)


def split_list(value: str) -> tuple[str, ...]:
    return tuple(item.strip() for item in value.split(","))


def entry(line: str) -> Optional[tuple[str, str]]:
    """A `- Key: value` line as (key, value), or None."""
    match = ENTRY_RE.match(line.strip())
    return (match.group(1).strip(), match.group(2).strip()) if match else None


def backtick_path(value: str) -> Optional[str]:
    """The path in a value that starts with a backtick-quoted path; text after it is ignored."""
    match = PATH_RE.match(value.strip())
    return match.group(1) if match else None


def _has_phone(value: str) -> bool:
    def code(match: "re.Match[str]") -> str:
        """Code is not a phone number, unless it is written as one: digits and separators after `+`, `(` or `0`."""
        text = match.group(1).strip()
        phone = text[:1] in ("+", "(", "0") and not text.isdigit() and not set(text) - set("+() .-0123456789")
        return f"{MARK}{text}{MARK}" if phone else MARK

    text = DATE_IN_TEXT_RE.sub(MARK, CODE_RE.sub(code, value))
    return bool(INTERNATIONAL_RE.search(text) or PHONE_RE.search(NOT_PHONE_RE.sub(MARK, text)))


def check_contacts(line: int, column: str, value: str, errors: list[str], phone: bool = True) -> None:
    """Reject email addresses and phone numbers: contacts do not belong in project registers."""
    if EMAIL_RE.search(NOT_EMAIL_RE.sub(" ", value)):
        errors.append(f"line {line}: {column} contains an email address: contacts do not belong here")
    elif phone and _has_phone(value):
        errors.append(f"line {line}: {column} contains a phone number: contacts do not belong here")


class Table:
    """Collects the rows of one Markdown table with fixed columns, header and separator first."""

    def __init__(self, columns: tuple[str, ...]) -> None:
        self.columns = columns
        self.state = "header"  # header, separator, rows, closed
        self.rows: list[Row] = []

    def feed(self, number: int, line: str, errors: list[str]) -> None:
        values = cells(line)
        if self.state == "header":
            if tuple(values) != self.columns:
                errors.append(f"line {number}: columns must be exactly: {' | '.join(self.columns)}")
            self.state = "separator"
        elif self.state == "separator":
            if not is_separator(values, len(self.columns)):
                errors.append(f"line {number}: expected the table separator row")
            self.state = "rows"
        elif len(values) != len(self.columns):
            errors.append(f"line {number}: expected {len(self.columns)} cells, found {len(values)}")
        else:
            self.rows.append(Row(number, dict(zip(self.columns, values))))

    def close(self) -> None:
        if self.state == "rows":
            self.state = "closed"

    @property
    def open(self) -> bool:
        return self.state != "closed"


def sort_errors(errors: list[str]) -> list[str]:
    def key(error: str) -> int:
        try:
            return int(error.split(":", 1)[0].split()[1])
        except (IndexError, ValueError):
            return 0
    return sorted(errors, key=key)


def validate_cli(argv: list[str], name: str, validate: Callable[[str], list[str]]) -> int:
    """The `validate FILE` command line shared by the register scripts: exit 0 valid, 1 invalid, 2 usage or I/O."""
    import sys

    if len(argv) != 2 or argv[0] != "validate":
        print(f"usage: {name} validate FILE", file=sys.stderr)
        return 2
    try:
        text = Path(argv[1]).read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError) as exc:
        print(f"cannot read {argv[1]}: {exc}", file=sys.stderr)
        return 2
    errors = validate(text)
    for error in errors:
        print(error)
    return 1 if errors else 0
