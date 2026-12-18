// Run before every commit:  node tools/validate.mjs
import { readFileSync } from "node:fs";
import { validateBlock, BLOCKS } from "./schema.mjs";
import { STATES, EVENTS, sportsOf } from "./event.mjs";
const read = f => JSON.parse(readFileSync(new URL("../data/" + f, import.meta.url), "utf8"));
const errs = [];
const { content } = read("content.json");
for (const b of Object.keys(BLOCKS)) { const v = validateBlock(b, content[b]); if (!v.ok) errs.push(...v.errors); }
const k = read("kiyg.json"), sports = sportsOf(EVENTS["kiyg-2026"]);
if (isNaN(Date.parse(k.medals.updatedAt))) errs.push("medals.updatedAt is not a date");
const seen = new Set();
for (const r of k.medals.table) {
  if (!STATES.includes(r.team)) errs.push(`unknown team ${r.team}`);
  if (seen.has(r.team)) errs.push(`duplicate team ${r.team}`); seen.add(r.team);
  if (![r.g, r.s, r.b].every(n => Number.isInteger(n) && n >= 0) || r.g + r.s + r.b !== r.t) errs.push(`bad total for ${r.team}`);
}
const keys = new Set();
for (const r of k.results) {
  const id = `${r.date}|${r.sport}|${r.event}`;
  if (!sports.includes(r.sport)) errs.push(`unknown sport ${r.sport}`);
  if (!r.event || !r.winner || !/^\d{1,2} Dec$/.test(r.date)) errs.push(`incomplete result ${id}`);
  if (!/^https:\/\//.test(r.sourceUrl)) errs.push(`no source for ${id}`);
  if (keys.has(id)) errs.push(`duplicate result ${id}`); keys.add(id);
}
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log(`OK: ${k.medals.table.length} teams, ${k.results.length} results, ${content.events.length} events`);
