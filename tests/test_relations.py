"""The relations the site shows (site/src/data/relations.json) against the plugin's own files.

The data file says, for every skill and agent, the registers it reads and writes and the tools it works with. These
tests fail when the plugin changes and the file does not: a skill or an agent added or removed, a new keeper, an agent
started by another skill, or a SKILL.md that names a register or a skill the file does not relate to it. A name that is
no relation (a "not for this, use X", for example) goes in the entry's `alsoNames`. A register the file reads but calls
in other words ("the risks") goes in `inOtherWords` too: for those, the plain word is enough.
"""
import json
import re
import unittest

from _support import PLUGIN, REPO

DATA = json.loads((REPO / "site" / "src" / "data" / "relations.json").read_text(encoding="utf-8"))
TOOLS = DATA["tools"]
REGISTERS = DATA["registers"]

# How the plugin's files call each register: the exact names, and the plain word that is enough to back a relation.
NAMES = {
    "PROJECT.md": (r"project register|PROJECT\.md", r"project"),
    "TOOLS.md": (r"tools register|TOOLS\.md", r"tools register|TOOLS\.md|tools by capability"),
    "TAILORING.md": (r"tailoring register|TAILORING\.md|registers/tailoring", r"tailoring"),
    "TEAMS.md": (r"team register|TEAMS\.md", r"team"),
    "CAPACITY.md": (r"capacity register|CAPACITY\.md", r"capacity"),
    "STAKEHOLDERS.md": (r"stakeholder register|STAKEHOLDERS\.md", r"stakeholder"),
    "RACI.md": (r"RACI", r"RACI"),
    "DECISIONS.md": (r"decision (?:log|register)|DECISIONS\.md", r"decision"),
    "ACTIONS.md": (r"action log|ACTIONS\.md", r"action"),
    "RISKS.md": (r"risk register|RISKS\.md", r"risk"),
    "CHANGES.md": (r"change (?:log|register)|CHANGES\.md", r"change"),
    "GATES.md": (r"gate register|GATES\.md", r"gate"),
    "SCHEDULE.md": (r"schedule register|SCHEDULE\.md", r"schedule"),
    "BUDGET.md": (r"budget register|BUDGET\.md", r"budget"),
}
# Nearly every skill sends to project-setup when the project is not set up: said once here, not in every entry.
EVERYWHERE = {"project-setup"}


def product():
    skills = {p.parent.name: p for p in (PLUGIN / "skills").glob("*/SKILL.md")}
    agents = {p.stem: p for p in (PLUGIN / "agents").glob("*.md")}
    return {name: re.sub(r"\s+", " ", path.read_text(encoding="utf-8")) for name, path in {**skills, **agents}.items()}


PRODUCT = product()


def names_tool(text, name):
    return re.search(r"(?<![\w-])" + re.escape(name) + r"(?![\w-])", text) is not None


def related(entry):
    """What an entry relates its tool to: the registers it reads or keeps, and the tools it works with."""
    tools = set(entry["worksWith"])
    registers = set(entry["reads"]) | set(entry["creates"]) | set(entry["updates"])
    return registers, tools


class RelationsMatchThePlugin(unittest.TestCase):
    def test_every_skill_and_agent_has_an_entry(self):
        self.assertEqual(sorted(TOOLS), sorted(PRODUCT))
        agents = {p.stem for p in (PLUGIN / "agents").glob("*.md")}
        self.assertEqual({name for name, entry in TOOLS.items() if entry.get("agent")}, agents)

    def test_registers_and_keepers_are_those_of_the_formats(self):
        rows = re.findall(r"^\| [^|]+ \| `(\w+\.md)` \| `([\w-]+)` \|$", (PLUGIN / "shared" / "handoff.md").read_text(encoding="utf-8"), re.M)
        self.assertEqual({register: r["keeper"] for register, r in REGISTERS.items()}, dict(rows))
        for name, entry in TOOLS.items():
            kept = sorted(register for register, r in REGISTERS.items() if r["keeper"] == name)
            self.assertEqual((sorted(entry["creates"]), sorted(entry["updates"])), (kept, kept), name)

    def test_works_with_is_the_sum_of_the_relations(self):
        for name, entry in TOOLS.items():
            if entry.get("agent"):
                continue
            self.assertEqual(set(entry["worksWith"]), set(entry["proposesTo"] + entry["suggests"] + entry["starts"]), name)

    def test_agents_are_started_by_the_skills_that_name_them(self):
        agents = {name for name, entry in TOOLS.items() if entry.get("agent")}
        for name, entry in TOOLS.items():
            if not entry.get("agent"):
                self.assertEqual(set(entry["starts"]), {a for a in agents if names_tool(PRODUCT[name], a)}, name)

    def test_nothing_named_by_a_tool_is_left_out(self):
        for name, entry in TOOLS.items():
            registers, tools = related(entry)
            also = set(entry.get("alsoNames", []))
            named = {r for r, (exact, _) in NAMES.items() if re.search(exact, PRODUCT[name], 0 if r == "RACI.md" else re.I)}
            named |= {t for t in TOOLS if t != name and names_tool(PRODUCT[name], t)} - EVERYWHERE
            left = named - registers - tools - also
            self.assertFalse(left, f"{name} names {sorted(left)}: add the relation, or put it in alsoNames")
            self.assertFalse(also - named, f"{name}: alsoNames lists {sorted(also - named)}, which it no longer names")

    def test_every_relation_is_in_the_tool_s_file(self):
        for name, entry in TOOLS.items():
            if name == "register-reviewer":  # it reads every register the project declares
                self.assertEqual(set(entry["reads"]), set(REGISTERS))
                continue
            text = PRODUCT[name]
            loose = set(entry.get("inOtherWords", []))
            self.assertFalse(loose - set(entry["reads"]), f"{name}: inOtherWords lists a register it does not read")
            for register in entry["reads"]:
                exact, word = NAMES[register]
                self.assertTrue(re.search(word if register in loose else exact, text, re.I), f"{name} reads {register}, but does not name it")
                self.assertFalse(register in loose and re.search(exact, text, re.I), f"{name}: {register} is named, take it out of inOtherWords")
            for other in entry["worksWith"]:
                kept = [NAMES[r][1] for r, x in REGISTERS.items() if x["keeper"] == other]
                found = names_tool(text, other) or names_tool(PRODUCT[other], name) or any(re.search(k, text, re.I) for k in kept)
                self.assertTrue(found, f"{name} works with {other}, but does not name it")


if __name__ == "__main__":
    unittest.main()
