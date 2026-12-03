#!/usr/bin/env node
// ai-tells.mjs: every move against the two AI-tell scanners (3.12.2026, Liav: "תעבור על הכל מהכל").
//   1. slop-check (the Impeccable detector, same pinned build and ignore list as the client delivery gate)
//   2. small-marks (the dot, the line by a name, the pause button)
// Scans the standalone export of each move at 1440 and 390. Not scanned: the anti-pattern gallery (a01..., bad on purpose),
// the wireframes (ar01...) and the rhythm diagrams (p01...), which are drawings of a layout and not a design.
// ai-tells-ok.json lists the findings a person looked at and kept, each with its reason; only unlisted findings fail.
// usage: node _src/tools/ai-tells.mjs --all | <ids...>   [--par 4]
// report: _src/tools/out/ai-tells.json (unlisted findings) · exit 0 clean · 1 findings · 3 something was not scanned
import { spawn } from "node:child_process";
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import os from "node:os";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const QA = join(os.homedir(), ".claude", "skills", "design-dna", "tools", "site-qa");
const { serve } = await import(pathToFileURL(join(QA, "_serve.mjs")).href);
const { scanMarks } = await import(pathToFileURL(join(QA, "small-marks.mjs")).href);

const args = process.argv.slice(2);
const pi = args.indexOf("--par"), PAR = pi >= 0 ? Number(args[pi + 1]) : 4;
let ids = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--par");
if (args.includes("--all")) ids = readdirSync(join(ROOT, "export")).filter(f => f.endsWith(".html")).map(f => f.slice(0, -5));
ids = ids.filter(id => !/^(a|ar|p)\d/.test(id) && id !== "index" && existsSync(join(ROOT, "export", id + ".html")));
if (!ids.length) { console.log("ai-tells: no moves to scan"); process.exit(0); }

const srv = await serve(ROOT);
const url = id => `${srv.base}export/${id}.html`;
const report = Object.fromEntries(ids.map(id => [id, { slop: [], marks: [], skipped: [] }]));

const slopOne = (id, w) => new Promise(res => {
  const ch = spawn(process.execPath, [join(QA, "slop-check.mjs"), url(id), "--w", String(w), "--h", w < 768 ? "844" : "900"]);
  let out = ""; ch.stdout.on("data", d => out += d);
  ch.on("close", code => {
    if (code === 3 || code === null) report[id].skipped.push(`slop ${w}: ${out.trim().split("\n").pop()}`);
    for (const line of out.split("\n")) if (line.startsWith("✗ ")) {
      const rule = line.slice(2).split(/\s+/)[0];
      report[id].slop.push({ w, rule, detail: line.slice(2 + rule.length).trim() });
    }
    res();
  });
});
const queue = ids.flatMap(id => [1440, 390].map(w => [id, w]));
let done = 0; const total = queue.length;
await Promise.all(Array.from({ length: PAR }, async () => {
  for (let job; (job = queue.shift());) { await slopOne(...job); if (++done % 100 === 0) console.log(`slop ${done}/${total}`); }
}));
// a busy machine can time a page out: one more try, alone, before calling it not scanned
for (const [id, r] of Object.entries(report)) {
  const again = r.skipped.map(x => Number(x.split(/[ :]/)[1]));
  r.skipped = [];
  for (const w of again) { r.slop = r.slop.filter(f => f.w !== w); await slopOne(id, w); }
}

// the report is written as soon as one phase ends: a hang in the second one must not lose the first
const OUTDIR = join(ROOT, "_src", "tools", "out");
mkdirSync(OUTDIR, { recursive: true });
const save = () => writeFileSync(join(OUTDIR, "ai-tells.json"), JSON.stringify(report, null, 1));
save();
let seen = 0;
const marks = await scanMarks(ids.map(url), [1440, 390], PAR, () => { if (++seen % 100 === 0) console.log(`marks ${seen}/${total}`); });
const idOf = r => r.url.split("/").pop().slice(0, -5);
const failed = marks.filter(r => !r.scanned);
const retried = failed.length ? await scanMarks([...new Set(failed.map(r => r.url))], [...new Set(failed.map(r => r.w))], 1) : [];
for (let r of marks) {
  if (!r.scanned) r = retried.find(x => x.url === r.url && x.w === r.w) || r;
  const id = idOf(r);
  if (!r.scanned) report[id].skipped.push(`marks ${r.w}: ${r.error || "empty page"}`);
  for (const f of r.found) report[id].marks.push({ w: r.w, ...f });
}
srv.close();

// drop what ai-tells-ok.json keeps on purpose: "_all" by text of the finding, then per move by rule
const OK = JSON.parse(readFileSync(join(ROOT, "_src", "tools", "ai-tells-ok.json"), "utf8"));
let kept = 0;
const html = id => readFileSync(join(ROOT, "export", id + ".html"), "utf8");
const swallowed = new Set();
const drop = (list, f) => list.filter(x => { const ok = f(x); if (ok) kept++; return !ok; });
for (const [id, r] of Object.entries(report)) {
  r.slop = drop(r.slop, f => (f.detail.includes("Cyan gradient") && swallowed.add(id), 0) || (OK._all || []).some(a => a.rule === f.rule && f.detail.includes(a.detail) && (!a.onlyIf || html(id).includes(a.onlyIf))) || !!OK[id]?.[f.rule]);
  r.marks = drop(r.marks, f => !!OK[id]?.["mark:" + f.kind]);
}
// "_unscannable": a page the detector cannot finish (too heavy). Small marks still run on it, and the line below names it.
const blind = [];
for (const [id, r] of Object.entries(report)) if (OK._unscannable?.[id] && r.skipped.some(x => x.startsWith("slop"))) { blind.push(id); r.skipped = r.skipped.filter(x => !x.startsWith("slop")); }
save();
const hit = Object.entries(report).filter(([, r]) => r.slop.length || r.marks.length);
const skipped = Object.entries(report).filter(([, r]) => r.skipped.length);
const count = {};
for (const [, r] of hit) { for (const k of new Set(r.slop.map(f => f.rule))) count[k] = (count[k] || 0) + 1; for (const k of new Set(r.marks.map(f => "mark:" + f.kind))) count[k] = (count[k] || 0) + 1; }
if (ids.length <= 20) for (const [id, r] of hit) {
  for (const f of r.slop) console.log(`✗ ${id} ${f.w} ${f.rule}  ${f.detail.slice(0, 110)}`);
  for (const f of r.marks) console.log(`✗ ${id} ${f.w} mark:${f.kind}  ${f.selector} "${f.text}"`);
}
console.log(`ai-tells: ${ids.length} moves · ${hit.length} with findings · ${skipped.length} not fully scanned · ${kept} findings kept by ai-tells-ok.json`);
if (swallowed.size) console.log(`  cyan fill seen in: ${[...swallowed].join(" ")}`);
for (const id of blind) console.log(`  slop-check cannot scan ${id}: ${OK._unscannable[id]}`);
for (const [id, r] of skipped) console.log(`  not scanned: ${id} ${r.skipped.join(" | ")}`);
for (const [k, n] of Object.entries(count).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)} ${k}`);
process.exit(skipped.length ? 3 : hit.length ? 1 : 0);
