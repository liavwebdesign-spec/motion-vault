// מייצר את library/compositions.md של הסקיל design-dna מתוך הקטלוג.
//
// ההכרעה (6.9.2026): המאגר הוא מקור האמת של התורה, והסקיל נבנה ממנו.
// עד אז הקומפוזיציות חיו כטקסט בסקיל וכדמואים במאגר, בנפרד, וזה בדיוק
// המתכון לסחיפה: הגדרה אחת בסקיל, אחרת במאגר, ושנינו מסתמכים על
// גרסאות שונות בלי לדעת. עכשיו יש קובץ אחד שמקבל דמו ותדריך, והטקסט
// בסקיל הוא תוצר בנייה.
//
// הקובץ נכתב לשני מקומות: לסקיל (כדי שאני אקרא אותו) ול-export/doctrine
// (כדי שיהיה נייד עם המאגר).
import { writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { homedir } from "node:os";

const LIVE = "https://liavwebdesign-spec.github.io/motion-vault";
const DOT = "·"; // נקודה מוגבהת, המפריד של המותג. אין מקף ארוך בשום מקום.
// התו האסור נבנה מקוד ולא נכתב, כי ה-hook חוסם אותו גם בתוך קוד.
const EM_DASH = String.fromCharCode(8212);

// בארכיטיפים (25.10.2026): לכל קומפוזיציה ומקצב, באילו ארכיטיפים הם ברירת המחדל ובאילו חלופה (alt ב-k-arch.mjs),
// כדי שמי שמגיע לקומפוזיציה ימצא איפה היא יושבת בעמוד, ולא רק ההפך.
function archUses(entries) {
  const m = {};
  const add = (code, kind, s) => { const l = (m[code] = m[code] || { def: [], alt: [] })[kind]; if (!l.includes(s)) l.push(s); };
  entries.filter(e => e.cat === "arch").forEach((e, i) => {
    const r = /^P\d+/.exec(e.rhythm || "");
    if (r) add(r[0], "def", `R${i + 1} ${e.name}`);
    e.sections.forEach(s => {
      const c = /^C\d+/.exec(s.comp || "");
      if (c) add(c[0], "def", `R${i + 1} ${e.name} (${s.role})`);
      const a = /^C\d+/.exec(s.alt || "");
      if (a) add(a[0], "alt", `R${i + 1} ${e.name} (${s.role})`);
    });
  });
  return m;
}

function item(e, uses = {}) {
  const num = e.id.replace(/^[cp]0?/, "").toUpperCase();
  const prefix = e.cat === "comp" ? "C" : "P";
  const L = [];
  L.push(`### ${prefix}${num} ${DOT} ${e.name}`);
  L.push(e.desc);
  const bits = [`**מתאים ל**: ${e.when}`];
  if (e.mobile) bits.push(`**מובייל**: ${e.mobile}`);
  if (e.note) bits.push(`**הערה**: ${e.note}`);
  L.push(bits.join(" "));
  const u = uses[prefix + num];
  if (u) {
    const parts = [];
    if (u.def.length) parts.push(`ברירת מחדל ב: ${u.def.join(", ")}`);
    if (u.alt.length) parts.push(`חלופה ב: ${u.alt.join(", ")}`);
    L.push(`**בארכיטיפים** (library/archetypes.md): ${parts.join(` ${DOT} `)}`);
  }
  L.push(`**דמו חי**: ${LIVE}/${e.cat}/${e.id}.html ${DOT} \`MV:${e.id}\``);
  return L.join("\n");
}

export function compositionsMarkdown(entries) {
  const comps = entries.filter(e => e.cat === "comp");
  const rhythms = entries.filter(e => e.cat === "rhythm");
  const uses = archUses(entries);
  const out = [];
  out.push(`# ספריית קומפוזיציות תוכן ${DOT} פריסות ומקצבים`);
  out.push("");
  out.push(`<!-- נוצר אוטומטית מ-Motion Vault (_src/catalog/h-comp*.mjs, h-rhythm.mjs) על ידי node _src/build.mjs. לא לערוך כאן: עורכים בקטלוג ובונים. -->`);
  out.push("");
  out.push(`**הציר השלישי של ההרכבה: תפקיד התוכן (sections) × קומפוזיציה (כאן) × עור.** אותו תוכן בדיוק, "3 יתרונות", יכול להיות גריד כרטיסים, ציר מדורג, שכבות חופפות או פס רץ. הבחירה כאן היא מה שמפריד עמוד מעניין מעמוד שבלוני.`);
  out.push("");
  out.push("**חוקי השימוש:**");
  out.push(`1. **התוכן קובע, לא הקומפוזיציה.** קודם שואלים "מה טבע התוכן הזה?" (רשימה שקולה? תהליך עוקב? פריט גיבור ולוויינים? הצהרה בודדת?) ורק אז בוחרים פריסה שמכבדת אותו. לדחוף תוכן לקומפוזיציה "מגניבה" שלא מתאימה לו הוא כישלון.`);
  out.push(`2. **חוק הגיוון**: אותה קומפוזיציה לא פעמיים ברצף, וכברירת מחדל לא יותר מפעמיים בעמוד (\`tokens.json\` composition.maxRepeatPerPage). ברירת מחדל ולא חוק: כשהתוכן באמת מאותו סוג מותר לחזור, עם ציר או טיפול אחר, ולא כל הקומפוזיציות מיושרות לימין.`);
  out.push(`3. כל קומפוזיציה כפופה למנוע (גריד, צירים, קריסת מובייל) ומתלבשת בכל עור. הדמו במאגר ניטרלי בכוונה ומגדיר מבנה בלבד.`);
  out.push(`4. ליאב מזין: רפרנס עם פריסה מעניינת נכרה לקטלוג המאגר בפורמט האחיד (דרך \`_intake.md\`), והקובץ הזה נבנה מחדש.`);
  out.push(`5. **כל דמו נפתח עם מתג רוחב** (דסקטופ, טאבלט, מובייל). הקריסה כתובה ב-@container, ולכן בפרויקט אמיתי העטיפה צריכה \`container-type:inline-size\`, או ממירים ל-@media.`);
  out.push(`6. **ציר הראש לכל קומפוזיציה** (החוק ב-\`engine/spacing-and-axes.md\` 5, נאכף ב-\`axis.mjs\` וב-\`project-check\`): הראש הולך אחרי הגוף, והטלפון מכריע מחדש ולא יורש מהדסקטופ.`);
  out.push("");
  out.push("| קומפוזיציה | ראש בדסקטופ | ראש בטלפון |");
  out.push("|---|---|---|");
  out.push(`| C1 חצי-חצי, C2 חופף | התחלה, הכותרת בעמודת הטקסט | ממורכז כשמתחת לראש רק ויז'ואל וכפתור; התחלה כשיש טקסט רץ |`);
  out.push(`| C3 זיגזג | ממורכז מעל השורות | התחלה (שורות של טקסט ותמונה) |`);
  out.push(`| C4 גריד כרטיסים, C5 בנטו | ממורכז, וגם הסינון, המונה והכפתור | ממורכז; פנים כרטיס עם משטח מיושר, כרטיס בלי משטח ממורכז כולו והכפתור מתחת למחיר (library/sections.md S4) |`);
  out.push(`| C6 ציר ממוספר | ממורכז, הציר בלוק ממורכז | ממורכז, הטקסט בצעדים מיושר |`);
  out.push(`| C7 מילה ענקית, C10 פס רץ, C14 מונולוג, C16 שער כפול | ממורכז | ממורכז |`);
  out.push(`| C8 עריכתי, C11 מפוצל דביק | התחלה | התחלה, data-axis="start" |`);
  out.push(`| C9 שכבות צפות | לפי הוויז'ואל: ממורכז כשהוא במרכז, התחלה כשהוא בצד | ממורכז |`);
  out.push(`| C12 מסדרון אופקי | התחלה, בצד שבו המסדרון מתחיל | ממורכז (הגוף הוא החלקה בלי טקסט רץ) |`);
  out.push(`| C13 פסיפס | התחלה מעל פסיפס שנוטה לצד, ממורכז מעל פסיפס מאוזן | ממורכז |`);
  out.push(`| C15 דו-קומה | התחלה, מעל הגיבור | ממורכז כשהגיבור ויז'ואל, התחלה כשהוא טקסט |`);
  out.push(`| C17 המלצה גיבור | התחלה | התחלה |`);
  out.push(`| C18 מדרגות | התחלה, בצד שבו המדרגה הראשונה | התחלה (השלבים נערמים עם הזחה) |`);
  out.push(`| C19 צוות, C20 מחירים, C21 אנחנו מול האחרים | ממורכז | ממורכז; פנים הכרטיסים והטבלה מיושרים |`);
  out.push(`| C22 אינדקס שירותים, C23 מספר וסרגל, C24 כרטיס על מפה | התחלה (בכרטיס עצמו ב-C24) | התחלה |`);
  out.push(`| C25 תמונה ראשית, C28 סגירה עם הוכחות | ממורכז | ממורכז |`);
  out.push("");
  out.push(`בכל פריט: מבנה ${DOT} למה זה מתאים (טבע התוכן) ${DOT} קריסת מובייל ${DOT} הערות ${DOT} דמו חי ומזהה MV.`);
  out.push("");
  out.push("---");
  out.push("");
  out.push(`## רמת סקשן ${DOT} קומפוזיציות (C)`);
  out.push("");
  out.push(comps.map(e => item(e, uses)).join("\n\n"));
  out.push("");
  out.push("---");
  out.push("");
  out.push(`## רמת עמוד ${DOT} מקצבים (P)`);
  out.push("");
  out.push("מקצב הוא איך הקומפוזיציות מתחלפות לאורך הגלילה. בוחרים אחד לעמוד בשלב האפיון.");
  out.push("");
  out.push(rhythms.map(e => item(e, uses)).join("\n\n"));
  out.push("");
  out.push("---");
  out.push("");
  out.push("## שילוב בהצעה (שלב 2 ב-SKILL)");
  out.push(`ההצעה לפרויקט כוללת מקצב עמוד (P) וקומפוזיציה לכל סקשן מרכזי (C), עם נימוק מטבע התוכן ("היתרונות שלכם לא שקולים, אחד חזק ושניים תומכים, לכן C15 ולא גריד"). זה המקום להציע את הלא מובן מאליו: אם ההצעה כולה C1 ו-C4, לחזור ולחשוב. **כל הצעה מצרפת את קישור הדמו**, כדי שליאב יראה את הפריסה ולא רק את שמה.`);
  out.push("");
  const md = out.join("\n");
  if (md.includes(EM_DASH)) throw new Error("em dash in generated skill markdown");
  return md;
}

// ───────── שפות עיצוב: skins/languages.md ─────────
// הפורמט זהה לקובץ הידני שהיה שם עד 6.9.2026 (מהות, כן/לא, מתכון, יישום, חתימה,
// קריקטורה, QA, אילוצי מנוע, לסוכן), בתוספת קישור לדמו החי ומזהה MV.
function styleItem(e, n, hasDetail) {
  const L = [];
  L.push(`### ${n}. ${e.name} (${e.en})`);
  L.push(`**מהות**: ${e.desc}`);
  L.push(`**כן**: ${e.when} **לא**: ${e.no}`);
  if (e.recipe.includes("\n")) { L.push("**מתכון**:"); L.push("```css"); L.push(e.recipe); L.push("```"); }
  else L.push(`**מתכון**: ${e.recipe}`);
  L.push(`**יישום**: ${e.apply}`);
  L.push(`**חתימה**: ${e.sig}`);
  L.push(`**קריקטורה**: ${e.avoid}`);
  L.push(`**QA**: ${(e.qa || []).map(q => "☐ " + q).join(" ")}.`);
  if (e.engine) L.push(`**אילוצי מנוע**: ${e.engine}`);
  if (e.extra) { L.push("**ערכים שנלטשו**:"); L.push("```css"); L.push(e.extra); L.push("```"); }
  L.push(`**לסוכן**: "${e.agent}"`);
  L.push(`**דמו חי** (עמוד הייחוס בשפה הזאת): ${LIVE}/${e.cat}/${e.id}.html ${DOT} \`MV:${e.id}\`` + (e.score ? ` ${DOT} **רף הסטודיו: ${e.score}**` : "") + (hasDetail ? ` ${DOT} פרטים בכל מצב: ${LIVE}/${e.cat}/${e.id}d.html ${DOT} \`MV:${e.id}d\`` : ""));
  return L.join("\n");
}

const MAP_SLOT = "@@map@@";
export function stylesMarkdown(entries) {
  const all = entries.filter(e => e.cat === "style" && !e.sub).sort((a, b) => a.id.localeCompare(b.id));
  // archived languages are not offered in the intake (Liav, 6.10.2026: "שיפוץ רציני לעורות", direction B): one line each at the end
  const styles = all.filter(e => !e.archived), archived = all.filter(e => e.archived);
  const out = [];
  out.push(`# אינדקס שפות העיצוב ${DOT} הספרייה לבחירה והמלצה`);
  out.push("");
  out.push(`<!-- נוצר אוטומטית מ-Motion Vault (_src/catalog/i-style*.mjs) על ידי node _src/build.mjs. לא לערוך כאן: עורכים בקטלוג ובונים. -->`);
  out.push("");
  out.push("**שתי רמות בתיקיית skins/:**");
  out.push(`1. **עורות מלאים**, נכרו מ-ground truth, מוכנים לפרודקשן: \`storeos-quiet\` (מינימליזם עריכתי), \`soft-modern\` (Soft UI מודרני), \`dark-luxury\` (כהה יוקרתי, נכרה מסברדלוב, מגן מצדה ו-/start). השפה נבחרת לפי העסק, ואם יש לה עור מלא הוא הבסיס.`);
  out.push(`2. **שפות (blueprints)**, הקובץ הזה: מתכון התחלה קונקרטי לכל שפה. בפרויקט אמיתי ראשון בשפה, מלטשים אותה לעור מלא דרך \`_skin-crafting.md\` (רצוי עם רפרנס).`);
  out.push("");
  out.push(`בכל שפה: המהות ${DOT} מתי כן/לא ${DOT} **מתכון טוקנים** (ערכי פתיחה אמיתיים) ${DOT} **מפת יישום** (איך השפה מתנהגת בכל אלמנט) ${DOT} **חתימה** (המהלכים שגורמים לה להרגיש אותנטית) ${DOT} **קריקטורה** (הטעויות שהופכות אותה לפלסטיק) ${DOT} **QA** ייעודי ${DOT} אילוצי מנוע ${DOT} המשפט לסוכן (לפרומפטי Lovable) ${DOT} **דמו חי**.`);
  out.push(`**פונטים:** הפונטים שבמתכונים ובדמואים (Suez One, Frank Ruhl Libre, Rubik, Secular One, Varela Round, Karantina, Inter ועוד) הם פונטי גוגל שמשמשים **רק כמחליף ציבורי בדמו**, כי המאגר ציבורי ואסור להטמיע בו פונטים ברישיון. **בפרויקט אמיתי לא משתמשים בהם**: הצימוד מ-\`library/fonts.md\` (ברירת המחדל D1).`);
  out.push(`**הפחתת תנועה:** כשבמתכון כתוב "מכבה", זה תיאור של הדמו. באתר: שתי הרמות של \`engine/motion.md\` 9, ההופעות נשארות והתזוזה הגדולה יורדת.`);
  out.push(`**כלל הדיוק: שפה מדברים, לא לובשים.** מתכון הטוקנים לבד = תחפושת; מפת היישום + מהלכי החתימה = השפה עצמה.`);
  out.push(`**הדמו החי**: כל שפה מרונדרת במאגר על אותו עמוד ייחוס בדיוק (הדר, הירו, שלושה יתרונות, שלוש חבילות, טופס, פוטר), עם מתג רוחב. ההשוואה בין שפות היא תפוחים לתפוחים, וכל הצעה לליאב מצרפת את הקישור. הכפתור "העתק הנחיה מלאה" בעמוד נותן לסוכן את המתכון, החתימה, הקריקטורה, ה-QA וה-CSS של עמוד הייחוס כנקודת פתיחה לעור.`);
  out.push(`מקור הטקסונומיה: המדריך לשפות עיצוב (design-guide-site.vercel.app) + trends שנכרו קודם. המתכונים והדיוקים שלנו.`);
  out.push("");
  out.push(MAP_SLOT);
  let n = 0, group = null;
  for (const e of styles) {
    if (e.group !== group) {
      group = e.group;
      out.push("---"); out.push(""); out.push(`## ${group}`); out.push("");
    }
    out.push(styleItem(e, ++n, entries.some(x => x.id === e.id + "d"))); out.push("");
  }
  if (archived.length) {
    out.push("---"); out.push("");
    out.push("## ארכיון: לא מוצעות בשאלון");
    out.push(`שפות שאוחדו לתוך שפה אחרת או שהדמו שלהן עוד לא הגיע לרף. הן נשארות במאגר כהשראה בלבד. שפה מכאן חוזרת לרשימה רק עם עמוד ייחוס אמיתי ברף הסטודיו.`);
    for (const e of archived) out.push(`- ${e.name} (${e.en}) ${DOT} \`MV:${e.id}\`${e.archiveNote ? " " + DOT + " " + e.archiveNote : ""}`);
    out.push("");
  }
  out.push("---");
  out.push("");
  out.push("## איך זה עובד בשלב ההצעה (חיבור ל-SKILL)");
  out.push(`בכל פרויקט חדש, ההצעה בשלב 2 שולפת מכאן: סוג העסק + קהל + מסר, ומהם 1-2 שפות מומלצות עם נימוק **וקישור לדמו החי**. אם נבחרה שפה בלי עור מלא, המתכון + מפת היישום הם הבסיס, וטובעים עור דרך \`_skin-crafting.md\` (רצוי עם רפרנס). אחרי פרויקט מוצלח ראשון, השפה מקודמת לעור מלא עם הערכים שנלטשו, והדיוקים שנלמדו מהפידבק של ליאב נכתבים חזרה לקטלוג המאגר (לא לכאן) ובונים מחדש.`);
  out.push("");
  // the map (22.12.2026): the file is over 100KB and a build needs two or three languages in full, not fourteen
  const at = out.indexOf(MAP_SLOT);
  const map = [`## מפה: כל השפות בשורה`, "", `**איך קוראים (ליאב, 22.12.2026):** עוברים על כל שורות המפה, ואז קוראים במלואן רק את 2-3 השפות שמתאימות לעסק, לפי טווח השורות, ואת הסעיף האחרון. התלבטות בין שורות: קוראים גם את השפה הנוספת.`, "", `| # | שפה | MV | מתי | שורות בקובץ |`, `|---|---|---|---|---|`, ...styles.map(() => ""), ""];
  out.splice(at, 1, ...map);
  const lines = out.join("\n").split("\n");
  const heads = lines.map((l, i) => (/^### \d+\. /.test(l) ? i + 1 : 0)).filter(Boolean);
  const endOf = i => { let j = i; while (j < lines.length && !/^(### |---$)/.test(lines[j])) j++; return j; };
  styles.forEach((e, i) => { out[at + 6 + i] = `| ${i + 1} | ${e.name} | \`${e.id}\` | ${String(e.when).split(/(?<=\.)\s/)[0]} | ${heads[i]} עד ${endOf(heads[i])} |`; });
  const md = out.join("\n");
  if (md.includes(EM_DASH)) throw new Error("em dash in generated languages markdown");
  return md;
}

export function writeStylesSkill(entries, ROOT) {
  const md = stylesMarkdown(entries);
  const targets = [];
  const skillDir = join(homedir(), ".claude", "skills", "design-dna", "references", "skins");
  if (existsSync(skillDir)) targets.push(join(skillDir, "languages.md"));
  const exp = join(ROOT, "export", "doctrine");
  mkdirSync(exp, { recursive: true });
  targets.push(join(exp, "languages.md"));
  for (const t of targets) writeFileSync(t, md);
  return targets;
}

// ───────── אנטי-פטרנים: library/anti-patterns.md ─────────
function writeDoc(ROOT, sub, name, md) {
  if (md.includes(EM_DASH)) throw new Error("em dash in generated " + name);
  const targets = [];
  const skillDir = join(homedir(), ".claude", "skills", "design-dna", "references", sub);
  if (existsSync(skillDir)) targets.push(join(skillDir, name));
  const exp = join(ROOT, "export", "doctrine");
  mkdirSync(exp, { recursive: true });
  targets.push(join(exp, name));
  for (const t of targets) writeFileSync(t, md);
  return targets;
}

export function antiMarkdown(entries) {
  const items = entries.filter(e => e.cat === "anti");
  const out = [];
  out.push(`# גלריית אנטי-פטרנים ${DOT} ככה לא, ככה כן`);
  out.push("");
  out.push(`<!-- נוצר אוטומטית מ-Motion Vault (_src/catalog/j-anti.mjs) על ידי node _src/build.mjs. לא לערוך כאן: עורכים בקטלוג ובונים. -->`);
  out.push("");
  out.push(`כל פריט כאן הוא לקח שכבר רשום בתורה (צ'קליסט ה-QA, קריקטורות השפות, כללי המנוע), עם דמו חי שמראה את הטעות ואת התיקון על אותו בלוק ניטרלי. **לפני כל מסירה עוברים על הרשימה הזאת** ומחפשים כל תבנית בעמוד. "איך מזהים" הוא המבחן המהיר: איפה להסתכל כדי לתפוס את זה בעין.`);
  out.push("");
  out.push(`כשליאב מדביק \`MV:a05\`, זו הפניה לאנטי-פטרן: לתקן לפי סעיף "התיקון" של אותו פריט.`);
  out.push("");
  out.push(`**A17 עד A26 הם טביעות האצבע של מחוללי AI** (מחקר רשת, 17.11.2026). המקור שלהם הוא המחקר, וליאב אישר שמונה מהם בעין (18.11.2026); A20 (אייקונים) ו-A21 (הוכחה) חזרו עם הערה, נבנו מחדש וממתינים לסבב שני. הם מסננים שלושה דברים בלבד: שאריות של הכלי, זיופים, וצירופי ברירת מחדל שאף אחד לא בחר. הם לא אוסרים שום רכיב, אפקט או סגנון לבדו: מה שקיים במאגר ומאושר נשאר מותר, ורשימת "מותר אצלנו" בצ'קליסט 11ב גוברת עליהם. אין בהם הוראות ניסוח. בסוף כל "איך מזהים" כתוב מה השער כבר תופס לבד ומה נשאר לעין.`);
  out.push("");
  out.push("---");
  out.push("");
  items.forEach((e) => {
    // המספר בכותרת הוא המספר של ה-id (a17 = A17), כדי שהכותרת, הדמו ו-MV:a17 יצביעו על אותו פריט
    out.push(`### A${Number(e.id.slice(1))} ${DOT} ${e.name}`);
    out.push(e.desc);
    out.push(`**איפה**: ${e.when}`);
    out.push(`**החוק**: ${e.rule}`);
    out.push(`**למה זה רע**: ${e.why}`);
    out.push(`**התיקון**: ${e.fix}`);
    out.push(`**איך מזהים**: ${e.spot}`);
    out.push(`**דמו חי**: ${LIVE}/${e.cat}/${e.id}.html ${DOT} \`MV:${e.id}\``);
    out.push("");
  });
  out.push("---");
  out.push("");
  out.push("## הזנה");
  out.push(`לקח חדש מפידבק של ליאב (למשל "זה נראה על הפנים" עם סיבה) נכנס קודם לצ'קליסט \`qa-checklist.md\` כסעיף ממוספר, ואז מקבל דמו כאן: רשומה ב-\`_src/catalog/j-anti.mjs\` עם שני החלונות על בלוק ניטרלי, ובונים. הקובץ הזה נוצר מהבנייה.`);
  out.push("");
  out.push(`סימן AI חדש ממחקר נכנס רק כשיש לו שני מקורות בלתי תלויים או חוק של גלאי, ורק אחרי בדיקה שהוא לא פוסל דבר שליאב כבר אישר (מהלך במאגר, אתר מאושר, רשימת "מותר אצלנו"). הוא נכתב כך שהצירוף המוכן הוא הסימן והגרסה השקולה נשארת מותרת, נרשם ב"החוק" עם המקורות, ולא נכנס ל-baseline עד שליאב רואה אותו.`);
  out.push("");
  return out.join("\n");
}
export function writeAntiSkill(entries, ROOT) { return writeDoc(ROOT, "library", "anti-patterns.md", antiMarkdown(entries)); }

// ───────── ארכיטיפים: library/archetypes.md ─────────
export function archMarkdown(entries) {
  const items = entries.filter(e => e.cat === "arch");
  const out = [];
  out.push(`# ארכיטיפים של עמוד מלא ${DOT} קומפוזיציות ומקצב לפי סוג עמוד`);
  out.push("");
  out.push(`<!-- נוצר אוטומטית מ-Motion Vault (_src/catalog/k-arch.mjs) על ידי node _src/build.mjs. לא לערוך כאן: עורכים בקטלוג ובונים. -->`);
  out.push("");
  out.push(`**הטקסט נכתב קודם, והוא קובע אילו סקשנים יש ובאיזה סדר** (ליאב, 24.12.2026). פותחים את הקובץ הזה רק אחרי שיש טקסט, כדי לבחור לו קומפוזיציות (C) ומקצב (P): מוצאים את הארכיטיפ הקרוב, לוקחים ממנו קומפוזיציה לכל חלק שקיים בטקסט, ומתעלמים מהשאר. ארכיטיפ הוא לא רשימת חלקים למלא: לא כותבים, מקצרים או מסדרים מחדש טקסט כדי להתאים לו.`);
  out.push("");
  out.push(`**הטור "חלופה, ומתי"** נותן לסקשן קומפוזיציה שנייה עם התנאי שבו היא עדיפה. בודקים את התנאי מול התוכן האמיתי של הלקוח: מתקיים, לוקחים את החלופה; לא מתקיים או לא ברור, נשארים בברירת המחדל. החלופה לא משנה את הסדר, וחוק הגיוון חל עליה כמו על ברירת המחדל.`);
  out.push("");
  out.push(`**שורת ההירו (C9) היא מקום בעמוד, לא קומפוזיציה.** ההירו נבנה לפי \`library/heroes.md\` "ההשקעה", משלושה קונספטים, ולא ככותרת ליד תמונה (ליאב, 30.11.2026).`);
  out.push("");
  out.push(`**כל ארכיטיפ הוא שלד חי במאגר** עם מתג רוחב, וכל סקשן בו מתויג במספר, תפקיד וקומפוזיציה. ההצעה לליאב מצרפת את הקישור. כפתור ההעתקה נותן שלד CSS+HTML ניטרלי כנקודת פתיחה למבנה.`);
  out.push("");
  out.push("---");
  out.push("");
  items.forEach((e, i) => {
    out.push(`### R${i + 1} ${DOT} ${e.name} ${DOT} ${e.rhythm}`);
    out.push(e.desc);
    out.push(`**מתאים ל**: ${e.when}`);
    out.push("");
    out.push("| # | סקשן | קומפוזיציה | חלופה, ומתי |");
    out.push("|---|---|---|---|");
    // 24.12.2026: s.why (what the section should say) stays in the demo and out of the doctrine: it read as a brief for the text
    e.sections.forEach((s, j) => out.push(`| ${j + 1} | ${s.role} | ${s.comp || "לפי העור"} | ${s.alt || ""} |`));
    out.push("");
    if (e.mobile) out.push(`**מובייל**: ${e.mobile}`);
    if (e.note) out.push(`**הערה**: ${e.note}`);
    out.push(`**דמו חי**: ${LIVE}/${e.cat}/${e.id}.html ${DOT} \`MV:${e.id}\``);
    out.push("");
  });
  out.push("---");
  out.push("");
  out.push("## שילוב בהצעה (שלב 2 ב-SKILL)");
  out.push(`ההצעה לפרויקט פותחת בארכיטיפ לכל עמוד ("עמוד הבית: R3, עמוד שירות: R4"), ומתוכו נגזרים המקצב והקומפוזיציות. סדר הסקשנים הוא של הטקסט, ולא צריך לנמק סטייה מהארכיטיפ. ארכיטיפ חדש נכנס לקטלוג \`_src/catalog/k-arch.mjs\` ובונים.`);
  out.push("");
  return out.join("\n");
}
export function writeArchSkill(entries, ROOT) { return writeDoc(ROOT, "library", "archetypes.md", archMarkdown(entries)); }

export function writeCompositionsSkill(entries, ROOT) {
  const md = compositionsMarkdown(entries);
  const targets = [];
  const skillDir = join(homedir(), ".claude", "skills", "design-dna", "references", "library");
  if (existsSync(skillDir)) targets.push(join(skillDir, "compositions.md"));
  const exp = join(ROOT, "export", "doctrine");
  mkdirSync(exp, { recursive: true });
  targets.push(join(exp, "compositions.md"));
  for (const t of targets) writeFileSync(t, md);
  return targets;
}
