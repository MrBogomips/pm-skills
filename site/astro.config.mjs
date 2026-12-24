// The pm-skills site on the MrBogomips site harness. The URL, base path, languages, colour, repository
// and edit links come from the site's entry ("pm-skills") in the governed-site registry of
// @mrbogomips/seo; the site adds its title, navigation and sidebar. The skill pages and the start page are written
// by scripts/prepare.mjs from the repository's READMEs, and the sidebar groups the skills by the
// domains of README.md's components table, so a new skill shows up without touching the site.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { defineSiteConfig } from "@mrbogomips/theme";
import { groupByDomain, parseComponents } from "./src/lib/catalog.mjs";

const readme = readFileSync(fileURLToPath(new URL("../README.md", import.meta.url)), "utf8");

const AGENTS = ["project-activity-scout", "pm-critical-reviewer", "flow-data-scout", "register-reviewer"];

const skillGroups = groupByDomain(parseComponents(readme)).map((g) => ({
  label: g.en,
  translations: { it: g.it },
  collapsed: true,
  items: g.skills.map((name) => ({ label: name, slug: `skills/${name}` })),
}));

export default defineSiteConfig("pm-skills", {
  zoomImages: true,
  valueProposition: {
    en: "project governance, from decisions to reports",
    it: "governo del progetto, dalle decisioni ai report",
  },
  navigation: {
    en: [{ label: "Skills", path: "skills/" }, { label: "Install", path: "start/" }],
    it: [{ label: "Skill", path: "skills/" }, { label: "Installazione", path: "start/" }],
  },
  starlight: {
    title: "pm-skills",
    sidebar: [
      { label: "Overview", translations: { it: "Panoramica" }, slug: "" },
      { label: "Install and get started", translations: { it: "Installazione e primi passi" }, slug: "start" },
      {
        label: "Skills by domain",
        translations: { it: "Skill per dominio" },
        items: [{ label: "Every skill", translations: { it: "Tutte le skill" }, slug: "skills" }, ...skillGroups],
      },
      {
        label: "Agents",
        translations: { it: "Agenti" },
        items: AGENTS.map((name) => ({ label: name, slug: `agents/${name}` })),
      },
    ],
  },
});
