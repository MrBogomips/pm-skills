// The invented project of the home page and what its registers hold, in both languages: Acme Portal, in the week from 23 to 27
// November 2026. week.test.mjs writes these entries as registers and gives them to the plugin's own validators and to its
// backlog script, so that the page shows only what the released skills accept and print. Keys are the registers' own, in English;
// values are in the project's language.

export const FRIDAY = "2026-11-27";
/** What is said on Monday, in the order it is said. Each becomes an entry of a register, once it is confirmed. */
export const SAID = /** @type {const} */ (["decision", "risk", "change", "action"]);

/** @typedef {typeof SAID[number]} Said */
/** @typedef {"open" | "yes" | "no"} Answer */

export const WEEK = Object.freeze({
  en: {
    decisions: [
      { id: "D-001", title: "Support stays in the team", Date: "2026-03-05", Status: "superseded", "Decided by": "Sponsor", Context: "Few tickets are expected in the first months.", Decision: "The developers answer the tickets, in turns.", "Superseded by": "D-003" },
      { id: "D-002", title: "Globex Pay for the payments", Date: "2026-06-10", Status: "accepted", "Decided by": "Steering committee", Context: "The client wants cards and bank transfers from one supplier.", Options: "(A) Globex Pay; (B) two suppliers, one for each kind of payment.", Decision: "Globex Pay, for both." },
      { id: "D-003", title: "Support goes to an external help desk", Date: "2026-09-18", Status: "accepted", "Decided by": "Steering committee", Context: "Over the summer the tickets doubled and took two days a week from the developers.", Decision: "An external help desk answers from October.", Supersedes: "D-001" },
    ],
    decision: { id: "D-004", title: "The go-live moves to 15 January", Date: "2026-11-23", Status: "accepted", "Decided by": "Steering committee", Context: "The acceptance tests need more time.", Decision: "Release 2.0 goes live on 15 January 2027 instead of 18 December." },
    approved: { title: "Partners sign in with their own account", Date: "2026-11-26", Status: "accepted", "Decided by": "Steering committee", Context: "CR-002: 12 person-days and one sprint more.", Decision: "The request is approved, and the go-live moves on to 29 January 2027." },
    risks: [["R-001", "threat", "If the help desk is not trained by December, the first tickets come back to the team", "people", 3, 3, "mitigate", "Two training sessions in December", "Tech lead", "open", "2026-10-02", "2026-12-04"]],
    risk: ["R-002", "threat", "If the payment test environment stays unstable, the tests slip and the go-live moves again", "supplier", 4, 4, "mitigate", "Tests against a local copy; weekly check with the supplier", "Tech lead", "open", "2026-11-23", "2026-12-04"],
    changes: [{ id: "CR-001", title: "Invoices in a spreadsheet", Raised: "2026-09-02", "Requested by": "Client", Status: "implemented", Description: "Export the list of invoices to a spreadsheet.", Reason: "The month-end check is done by hand.", "Scope impact": "One button more.", "Schedule impact": "none", "Cost impact": "3 person-days", "Risk impact": "none", "Decided by": "Sponsor", "Decided on": "2026-09-10", "Implemented on": "2026-10-02" }],
    change: { id: "CR-002", title: "Partners sign in with their own account", Raised: "2026-11-23", "Requested by": "Client", Description: "Let the partners into the portal with the account of their own company.", Reason: "Today every partner has one more password.", "Scope impact": "A new sign-in page, connected to the partners’ directory.", "Schedule impact": "One sprint more: the go-live moves from 15 to 29 January.", "Cost impact": "12 person-days at 540 EUR: 6480 EUR", "Risk impact": "The partners’ directory is run by another company." },
    actions: [{ id: "AC-001", title: "User guide to the client", Raised: "2026-11-09", Owner: "Project manager", Status: "open", Due: "2026-11-30", Action: "Send the draft of the user guide to the client", Source: "weekly status call" }],
    action: { id: "AC-002", title: "Date of the stable environment", Raised: "2026-11-23", Owner: "Project manager", Status: "open", Due: "2026-12-01", Action: "Ask the payment supplier when the test environment will be stable", Source: "steering committee of 23 November" },
    gate: "Ready for the go-live",
  },
  it: {
    decisions: [
      { id: "D-001", title: "L’assistenza resta in carico al team", Date: "2026-03-05", Status: "superseded", "Decided by": "Sponsor", Context: "Nei primi mesi sono attesi pochi ticket.", Decision: "Ai ticket rispondono gli sviluppatori, a turno.", "Superseded by": "D-003" },
      { id: "D-002", title: "Globex Pay per i pagamenti", Date: "2026-06-10", Status: "accepted", "Decided by": "Steering committee", Context: "Il cliente vuole carte e bonifici da un solo fornitore.", Options: "(A) Globex Pay; (B) due fornitori, uno per tipo di pagamento.", Decision: "Globex Pay per entrambi." },
      { id: "D-003", title: "L’assistenza passa a un help desk esterno", Date: "2026-09-18", Status: "accepted", "Decided by": "Steering committee", Context: "In estate i ticket sono raddoppiati e hanno tolto agli sviluppatori due giorni a settimana.", Decision: "Da ottobre risponde un help desk esterno.", Supersedes: "D-001" },
    ],
    decision: { id: "D-004", title: "Il go-live passa al 15 gennaio", Date: "2026-11-23", Status: "accepted", "Decided by": "Steering committee", Context: "I test di accettazione richiedono più tempo.", Decision: "Il rilascio 2.0 va in produzione il 15 gennaio 2027 anziché il 18 dicembre." },
    approved: { title: "Accesso dei partner con il proprio account", Date: "2026-11-26", Status: "accepted", "Decided by": "Steering committee", Context: "CR-002: 12 giorni/uomo e uno Sprint in più.", Decision: "La richiesta è approvata e il go-live passa al 29 gennaio 2027." },
    risks: [["R-001", "threat", "Se l’help desk non è formato entro dicembre, i primi ticket tornano al team", "persone", 3, 3, "mitigate", "Due sessioni di formazione a dicembre", "Tech lead", "open", "2026-10-02", "2026-12-04"]],
    risk: ["R-002", "threat", "Se l’ambiente di prova dei pagamenti resta instabile, i test slittano e il go-live si sposta ancora", "fornitore", 4, 4, "mitigate", "Test su una copia locale; verifica settimanale con il fornitore", "Tech lead", "open", "2026-11-23", "2026-12-04"],
    changes: [{ id: "CR-001", title: "Fatture in un foglio di calcolo", Raised: "2026-09-02", "Requested by": "Cliente", Status: "implemented", Description: "Esportare l’elenco delle fatture in un foglio di calcolo.", Reason: "La verifica di fine mese si fa a mano.", "Scope impact": "Un pulsante in più.", "Schedule impact": "none", "Cost impact": "3 giorni/uomo", "Risk impact": "none", "Decided by": "Sponsor", "Decided on": "2026-09-10", "Implemented on": "2026-10-02" }],
    change: { id: "CR-002", title: "Accesso dei partner con il proprio account", Raised: "2026-11-23", "Requested by": "Cliente", Description: "Far entrare i partner nel portale con l’account della loro azienda.", Reason: "Oggi ogni partner ha una password in più.", "Scope impact": "Una nuova pagina di accesso, collegata alla directory dei partner.", "Schedule impact": "Uno Sprint in più: il go-live passa dal 15 al 29 gennaio.", "Cost impact": "12 giorni/uomo a 540 EUR: 6480 EUR", "Risk impact": "La directory dei partner è gestita da un’altra azienda." },
    actions: [{ id: "AC-001", title: "Guida utente al cliente", Raised: "2026-11-09", Owner: "Project manager", Status: "open", Due: "2026-11-30", Action: "Inviare al cliente la bozza della guida utente", Source: "riunione settimanale" }],
    action: { id: "AC-002", title: "Data dell’ambiente stabile", Raised: "2026-11-23", Owner: "Project manager", Status: "open", Due: "2026-12-01", Action: "Chiedere al fornitore dei pagamenti quando sarà stabile l’ambiente di prova", Source: "steering committee del 23 novembre" },
    gate: "Pronti per il go-live",
  },
});

/** The day of the review before the go-live. */
export const GATE = Object.freeze({ id: "G-001", planned: "2027-01-08" });

/** The ID of the decision on the request, after that of Monday or in its place. */
export const approvedId = (after) => (after ? "D-005" : "D-004");

/**
 * The registers on Friday, as files: name → text.
 * @param {"en" | "it"} lang
 * @param {ReadonlySet<Said>} confirmed what was confirmed on Monday
 * @param {Answer} answer what the committee said on Thursday
 */
export function registers(lang, confirmed, answer) {
  const w = WEEK[lang];
  const entry = ({ id, title, ...fields }) => [`## ${id} ${title}`, "", ...Object.entries(fields).map(([key, value]) => `- ${key}: ${value}`), ""].join("\n");
  const list = (title, entries) => [`# ${title}`, "", ...entries.map(entry)].join("\n");
  const moved = confirmed.has("decision");
  const approved = confirmed.has("change") && answer === "yes";
  // An approved request is offered to the decision log too. Its ID is the next one, and it supersedes Monday's date of the go-live.
  const on = approvedId(moved);
  const monday = approved ? { ...w.decision, Status: "superseded", "Superseded by": on } : w.decision;
  const decisions = [
    ...w.decisions, ...(moved ? [monday] : []),
    ...(approved ? [{ id: on, ...w.approved, ...(moved ? { Supersedes: w.decision.id } : {}) }] : []),
  ];
  const status = { open: "assessed", yes: "approved", no: "rejected" }[answer];
  const decided = answer === "open" ? {} : { "Decided by": "Steering committee", "Decided on": "2026-11-26", ...(approved ? { Decision: on } : {}) };
  const row = ([id, type, risk, category, p, i, ...rest]) => `| ${[id, type, risk, category, p, i, p * i, ...rest].join(" | ")} |`;
  return {
    "DECISIONS.md": list("Decisions", decisions),
    "RISKS.md": ["# Risks", "", "Scale: 1-5", "", "| ID | Type | Risk | Category | Probability | Impact | Score | Strategy | Response | Owner | Status | Raised | Review |", `|${"---|".repeat(13)}`,
      ...w.risks.map(row), ...(confirmed.has("risk") ? [row(w.risk)] : []), ""].join("\n"),
    "CHANGES.md": list("Changes", [...w.changes, ...(confirmed.has("change") ? [{ ...w.change, Status: status, ...decided }] : [])]),
    "ACTIONS.md": list("Actions", [...w.actions, ...(confirmed.has("action") ? [w.action] : [])]),
    "GATES.md": `# Gates\n\n## Gates\n\n| ID | Gate | Milestone | Planned | Status |\n|---|---|---|---|---|\n| ${GATE.id} | ${w.gate} | A-001 | ${GATE.planned} | open |\n\n## Criteria\n\n| Gate | # | Criterion |\n|---|---|---|\n| ${GATE.id} | 1 | ${w.gate} |\n\n## Outcomes\n\n| Gate | Date | Outcome | Decided by | Conditions | Review |\n|---|---|---|---|---|---|\n`,
  };
}

/** The project manager's list on Friday: `{ id, due, days, what, from }`, in the order the script prints it. `from` is what was said on Monday. */
export function todo(lang) {
  const w = WEEK[lang];
  const days = (due) => (Date.parse(due) - Date.parse(FRIDAY)) / 86_400_000;
  const dated = [...w.actions.map((a) => ({ id: a.id, due: a.Due, what: a.Action })), { id: w.action.id, due: w.action.Due, what: w.action.Action, from: "action" }, { id: GATE.id, due: GATE.planned, what: w.gate }];
  return [...dated.map((item) => ({ ...item, days: days(item.due) })), { id: w.change.id, what: w.change.title, from: "change" }];
}

/* ---------- Wednesday's forecast ---------- */

/** Items finished in each of the last twelve weeks, the last one ending on Wednesday 25 November. */
export const FINISHED = Object.freeze([2, 4, 1, 3, 0, 5, 3, 2, 4, 1, 3, 2]);
export const WEDNESDAY = "2026-11-25";
export const GO_LIVE = "2027-01-15";
/** What the reader may ask for; the figures start from one item, so that the lines can climb from today. */
export const ITEMS = Object.freeze({ min: 6, max: 26, first: 20 });
export const SEED = 7;

const DAY = 86_400_000;
/** The day so many days after another. */
export const after = (day, days) => new Date(Date.parse(day) + days * DAY).toISOString().slice(0, 10);

/** The work of those weeks as the snapshot the forecast reads. */
export function snapshot() {
  const rows = ["item,type,state,entered_at"];
  let n = 100;
  FINISHED.forEach((count, i) => {
    const end = after(WEDNESDAY, -7 * (FINISHED.length - 1 - i));
    const start = after(end, -6);
    // An item begins with the first week, so that the history covers it whole.
    if (i === 0) rows.push(`ACME-${n},story,In Progress,${start}`, `ACME-${n},story,Done,${end}`);
    for (let k = i === 0 ? 1 : 0; k < count; k += 1) rows.push(`ACME-${n + k},story,In Progress,${start}`, `ACME-${n + k},story,Done,${after(end, -(k % 5))}`);
    n += Math.max(count, 1);
  });
  return `${rows.join("\n")}\n`;
}
