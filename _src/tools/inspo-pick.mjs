#!/usr/bin/env node
// inspo-pick.mjs: שליפת אתרי השראה שליאב אישר, ומצב הרשימה. קורא קבצים מקומיים בלבד, בלי שום פנייה לרשת.
// בקובץ נפרד מ-22.12.2026: השליפה ישבה ליד הקוד שפותח אתרים, ולכן שומר השרתים של הלקוחות חסם גם אותה.
//   node _src/tools/inspo-pick.mjs --field <תחום> --mood quiet|wow [--level classic|high|premium|jaw] [--style <s>] [--strength <s>] [--n 5]
//   node _src/tools/inspo-pick.mjs status

import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { LEVELS, MOODS, STRENGTHS, STYLES } from "../inspo-pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DATA = join(ROOT, "_src", "inspo", "sites.json");
export const PASSED = join(ROOT, "_src", "inspo", "passed.txt"); // אתרים שהסריקה פסלה בעצמה: "<דומיין> <סיבה>" בכל שורה, כדי לא לבדוק שוב
export const BASE = join(ROOT, "assets", "baseline.js");
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
export const sites = () => JSON.parse(readFileSync(DATA, "utf8"));
export function baseline() {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(BASE, "utf8"), ctx);
  return ctx.window.MV_BASELINE || {};
}
export const stateOf = (b, id) => (b[id] && b[id].s) || "pending";
export const norm = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/[/#?].*$/, "").toLowerCase();

export function pick() {
  const b = baseline(), n = Number(flag("--n") || 5), field = flag("--field"), mood = flag("--mood"), strength = flag("--strength"), level = flag("--level"), style = flag("--style");
  const ok = sites().filter(s => stateOf(b, s.id) === "ok" && (!strength || s.strengths.includes(strength)));
  // קודם התחום, אחריו רמת הגימור, אחריה הסגנון והאווירה. אתר שלא עונה על אף אחד לא נשלף.
  const rank = s => (field && s.field === field ? 8 : 0) + (level && s.level === level ? 4 : 0) + (style && s.style === style ? 2 : 0) + (mood && s.mood === mood ? 1 : 0);
  const out = ok.map(s => ({ s, r: rank(s) })).filter(x => x.r > 0 || (!field && !mood && !level && !style)).sort((x, y) => y.r - x.r).slice(0, n).map(x => x.s);
  if (!out.length) console.log("אין עדיין אתר מאושר שמתאים. ממשיכים בלי השראה מהרשימה, ולא משתמשים במועמד שלא אושר.");
  out.forEach(s => console.log(`MV:${s.id} ${s.name} · ${s.url}\n  תחום: ${s.field} · ${LEVELS[s.level] || "בלי רמת גימור"} · ${STYLES[s.style] || ""} · ${MOODS[s.mood]} · חזק ב: ${s.strengths.map(k => STRENGTHS[k]).join(", ")}\n  למה: ${s.why}\n  מה לוקחים מחליטים בפרויקט. בלי להעתיק קוד, טקסטים ותמונות.`));
}

export function status() {
  const b = baseline(), all = sites();
  const by = s => all.filter(x => stateOf(b, x.id) === s);
  console.log(`מאושרים ${by("ok").length} · ממתינים ${by("pending").length} · לא אושרו ${by("no").length}`);
  by("pending").forEach(s => console.log(`ממתין: ${s.id} ${s.url}`));
  // אתר שליאב דחה לא מוצע שוב: הרשימה כוללת גם אותו
  const passed = existsSync(PASSED) ? readFileSync(PASSED, "utf8").split("\n").map(l => l.split(" ")[0]).filter(Boolean) : [];
  console.log("כבר נבחנו: " + [...all.map(s => norm(s.url)), ...passed].join(" "));
  console.log("המזהה הפנוי הבא: w" + String(Math.max(0, ...all.map(s => Number(s.id.slice(1)))) + 1).padStart(2, "0"));
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) args[0] === "status" ? status() : pick();
