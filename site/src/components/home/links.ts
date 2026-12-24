// The addresses the home leads to, and the commands it gives.
import type { Lang } from "./text";

const BASE = "/pm-skills/";

/** A page of the site, in the page's language. */
export const pageOf = (lang: Lang, path: string): string => `${BASE}${lang === "it" ? "it/" : ""}${path}`;
export const skillPage = (lang: Lang, name: string): string => pageOf(lang, `skills/${name}/`);

export const INSTALL = ["/plugin marketplace add MrBogomips/claude-plugins", "/plugin install pm-skills@mrbogomips"] as const;
export const SETUP = "/pm-skills:project-setup";
