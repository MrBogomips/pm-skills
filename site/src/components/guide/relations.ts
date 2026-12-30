// The relations of the plugin's skills, agents and registers, as the pages show them. The one source is
// ../../data/relations.json; tests/test_relations.py compares it with the plugin's own files.
import data from "../../data/relations.json";

export type Lang = "en" | "it";
type Text = Record<Lang, string>;

export interface Tool {
  agent?: boolean;
  reads: string[];
  creates: string[];
  worksWith: string[];
  proposesTo: string[];
  suggests: string[];
  starts: string[];
  /** What it writes besides registers. */
  writes?: Text;
  /** What it reads that no list of registers says. */
  readsNote?: Text;
}

export interface Register extends Text {
  keeper: string;
  group: string;
}

export const tools: Record<string, Tool> = data.tools;
export const registers: Record<string, Register> = data.registers;
export const groups: Record<string, Text> = data.groups;
export const skills = Object.keys(tools).filter((name) => !tools[name]!.agent);
export const agents = Object.keys(tools).filter((name) => tools[name]!.agent);

/** The registers that hold the project's rules: every skill reads the ones it needs. */
export const RULES = "rules";

export const base = (lang: Lang) => `/pm-skills/${lang === "it" ? "it/" : ""}`;
export const pageOf = (lang: Lang, name: string) => `${base(lang)}${tools[name]!.agent ? "agents" : "skills"}/${name}/`;
/** The address of a register or a tool in the view of the relations: `risks` for RISKS.md. */
export const anchorOf = (item: string) => item.replace(/\.md$/, "").toLowerCase();

export const readersOf = (register: string) => skills.filter((name) => tools[name]!.reads.includes(register));
/** The skills that prepare entries for a keeper. */
export const proposersTo = (keeper: string) => skills.filter((name) => tools[name]!.proposesTo.includes(keeper));
export const suggestersOf = (name: string) =>
  skills.filter((other) => tools[other]!.suggests.includes(name) && !tools[other]!.proposesTo.includes(name));
export const startersOf = (name: string) => skills.filter((other) => tools[other]!.starts.includes(name));
