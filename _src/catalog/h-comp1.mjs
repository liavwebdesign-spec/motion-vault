// קומפוזיציות C1-C8. מקור האמת של library/compositions.md בסקיל design-dna:
// הקובץ שם נוצר מכאן בבנייה, ולא נערך ידנית (הכרעה 6.9.2026).
//
// כל דמו ניטרלי בכוונה: הוא מגדיר מבנה בלבד (גריד, יחסים, קריסה).
// צבעים, רדיוסים, גופנים וריווח נלקחים מהעור של הפרויקט שאליו הוא נכנס.
//
// הקריסה למובייל כתובה ב-@container ולא ב-@media, כדי שמתג הרוחב בעמוד
// הדמו יראה קריסה אמיתית בלי לשנות את חלון הדפדפן. העטיפה .cwrap היא
// המכולה הנמדדת, ולכן היא חלק מהקוד המיוצא ולא מהמאגר.
//
// צבעים (30.9.2026): משטח כרטיס הוא var(--card) וטקסט על var(--ink) הוא var(--bg), אף פעם #fff קשיח.
// בעור כהה ink בהיר ו-card כהה, והליטרל הלבן השאיר כרטיסים לבנים עם טקסט בהיר (1.1:1).
// וכרטיס מקבל משטח או מסגרת, לא את שניהם (engine/spacing-and-axes.md סעיף 8).
//
// --pad רשום כאורך (30.9.2026): בלי הרישום הוא עובר לילדים כטקסט, וה-cqi שבתוכו נפתר מול
// מכולה אחרת בכל אלמנט. הפס של C10 יצא 4 פיקסלים קצר מכל קצה, כי השוליים השליליים שלו לא
// היו שווים לריפוד. רשום, הוא מחושב פעם אחת ב-.cstage ועובר בפיקסלים.

export const BASE = `@property --pad{syntax:"<length>";inherits:true;initial-value:20px}
.cwrap{container-type:inline-size}
.cstage{--pad:clamp(20px,4cqi,64px);padding:clamp(36px,5cqi,80px) var(--pad)}
.tx{height:11px;border-radius:6px;background:#dfe0ea;margin:9px 0}
.tx.s{width:38%}.tx.m{width:62%}.tx.l{width:86%}
.ttl{font-size:clamp(22px,2.6cqi,34px);font-weight:700;margin:0 0 10px;line-height:1.2}
.lead{color:var(--muted);margin:0 0 14px;font-size:15px;line-height:1.6}
.btn{display:inline-block;background:var(--ink);color:var(--bg);border-radius:999px;padding:9px 18px;font-size:14px;font-weight:600;margin-top:12px}
.cwrap .ph{font-size:clamp(14px,1.6cqi,20px)}`;

const doc = (o) => ({ cat: "comp", area: "doctrine", status: "מאושר", runway: false, tech: "פריסה · CSS Grid", ...o });

export default [
doc({
  id:"c01", name:"חצי-חצי קלאסי",
  desc:"טקסט מול ויז'ואל, 50/50 או 60/40 (טקסט רחב יותר כשהוא העיקר). המבנה הבסיסי של האינטרנט.",
  when:"הסבר עם המחשה, אודות, פיצ'ר יחיד.",
  mobile:"ערימה: הטקסט (כותרת, גוף, כפתור) ואז הוויז'ואל.",
  note:"הכי נפוץ שווה הכי שקוף. להעדיף וריאציה (C2 או C3) כשהעמוד כבר מכיל אחד.",
  css:`${BASE}
.c1{display:grid;grid-template-columns:1.2fr 1fr;gap:clamp(20px,4cqi,64px);align-items:center}
.c1 .ph{aspect-ratio:4/3;border-radius:var(--r)}
@container (max-width:767px){.c1{grid-template-columns:1fr}}`,
  html:`<div class="cwrap cstage"><div class="c1">
  <div><h3 class="ttl">כותרת הסקשן, שתי שורות לכל היותר</h3><div class="tx l"></div><div class="tx m"></div><div class="tx s"></div><span class="btn">פעולה</span></div>
  <div class="ph ph-a">ויז'ואל</div>
</div></div>`
}),
doc({
  id:"c02", name:"חצי-חצי חופף",
  desc:"כמו C1, אבל שכבה אחת פולשת לשנייה: כרטיס טקסט שרוכב על הרקע של תמונה שממלאת את כל המסגרת שלה, או ויז'ואל שנשפך מתחת לטקסט.",
  when:"אותם תכנים כמו C1, כשרוצים עומק ועניין.",
  mobile:"החפיפה מצטמצמת ל-16 עד 24 פיקסלים או נעלמת. הכרטיס יורד מתחת לתמונה, ולכן הנושא שלה למעלה והתחתית רקע.",
  note:"החפיפה יוצרת עומק בלי אף אפקט. הקומפוזיציה עושה את העבודה. **מה שמתחת לחפיפה חייב להיות ריק**: שוליים של תמונה, לא פנים; קצה של כריכה, לא המילים שעליה. **בתמונה, השוליים הריקים הם חלק מהצילום עצמו**: התמונה ממלאת את כל המסגרת (`object-fit:cover`), הנושא שלה בצד הרחוק מהכרטיס, והכרטיס יושב על הרקע של הצילום (קיר, שמיים, משטח). בוחרים צילום שיש בו רקע כזה בצד החפיפה או מזיזים אותו עם `object-position`, ולעולם לא מוסיפים משטח ריק ליד התמונה כדי שהכרטיס ינחת עליו (iLab ו-BENRAM, 30.9.2026). כשהבלוק שמתחת נושא מילים (כריכה, באנר), מוסיפים לו שוליים ריקים ברוחב החפיפה במקום להזיז את המילים לתוכה (פיצ׳ 24.9.2026: הכרטיס חתך את כותרת המשנה של הכריכה ב-1440 בלבד). נבדק ב-390, 1280, 1440, 1920 ו-2560, ו-project-check (text-covered, text-over-photo) תופס.",
  css:`${BASE}
.c2{display:grid;grid-template-columns:1fr 1fr;align-items:center}
.c2 .card{position:relative;z-index:2;background:var(--card);border-radius:var(--r);padding:clamp(20px,3cqi,36px);margin-inline-end:-64px;box-shadow:0 20px 50px rgba(22,24,43,.08)}
/* התמונה ממלאת את כל המסגרת. הנושא בצד הרחוק מהכרטיס, והכרטיס יושב על הרקע של הצילום */
.c2 .ph{aspect-ratio:4/3;border-radius:var(--r);justify-content:flex-end;padding-inline:clamp(20px,4cqi,48px)}
@container (max-width:767px){.c2{grid-template-columns:1fr}.c2 .card{order:2;margin-inline:16px;margin-top:-24px}.c2 .ph{justify-content:center;align-items:flex-start;padding-block:clamp(20px,6cqi,40px)}}`,
  html:`<div class="cwrap cstage"><div class="c2">
  <div class="card"><h3 class="ttl">הכרטיס רוכב על התמונה</h3><div class="tx l"></div><div class="tx m"></div><span class="btn">פעולה</span></div>
  <div class="ph ph-b">הנושא כאן, ומתחת לכרטיס רק רקע</div>
</div></div>`
}),
doc({
  id:"c03", name:"ציר מדורג (זיגזג)",
  desc:"שורות C1 שמתחלפות כיוון: טקסט מימין וויז'ואל משמאל, ואז הפוך. שתיים עד ארבע שורות.",
  when:"סדרת פיצ'רים או שירותים שכל אחד ראוי לפירוט.",
  mobile:"ערימה אחידה. הזיגזג נעלם, וזה בסדר.",
  note:"מעל ארבע שורות זה מונוטוני. לשבור באמצע עם C10 או C14.",
  css:`${BASE}
.c3 .row{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,4cqi,64px);align-items:center;margin-bottom:clamp(36px,6cqi,96px)}
.c3 .row:last-child{margin-bottom:0}
.c3 .row:nth-child(even) .txt{order:2}
.c3 .ph{aspect-ratio:4/3;border-radius:var(--r)}
@container (max-width:767px){.c3 .row{grid-template-columns:1fr}.c3 .row:nth-child(even) .txt{order:0}}`,
  html:`<div class="cwrap cstage"><div class="c3">
  <div class="row"><div class="txt"><h3 class="ttl">פיצ'ר ראשון</h3><div class="tx l"></div><div class="tx m"></div></div><div class="ph ph-a">01</div></div>
  <div class="row"><div class="txt"><h3 class="ttl">פיצ'ר שני</h3><div class="tx l"></div><div class="tx s"></div></div><div class="ph ph-c">02</div></div>
  <div class="row"><div class="txt"><h3 class="ttl">פיצ'ר שלישי</h3><div class="tx m"></div><div class="tx l"></div></div><div class="ph ph-b">03</div></div>
</div></div>`
}),
doc({
  id:"c04", name:"גריד כרטיסים",
  desc:"שתיים עד ארבע עמודות של פריטים שקולים. ברירת המחדל של האינטרנט, ולכן גם הבנאלית ביותר.",
  when:"פריטים באמת שקולים: מוצרים, מאמרים, חברי צוות.",
  mobile:"שתי עמודות ואז אחת, או קרוסלת peek.",
  note:"לפני שבוחרים בו, לשאול אם התוכן באמת שקול. אם יש פריט חשוב יותר, C5 או C15 מדויקים יותר. **הציר בתוך הכרטיס תלוי במשטח** (library/sections.md S4): כרטיס עם משטח, כמו בדמו, מיושר לצד ההתחלה. כרטיס בלי משטח (התמונה על הקרקע) ממורכז ומרווח כולו: תמונה, שם, מחיר, והכפתור מתחת למחיר. לעולם לא מידע בצד אחד וכפתור לבד בצד השני, כי בלי משטח שמחזיק אותם הם נקראים כשני פריטים (BENRAM, 30.9.2026). ולכרטיס משטח או מסגרת, לא את שניהם.",
  css:`${BASE}
.c4{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,2cqi,28px)}
.c4 .it{background:var(--card);border-radius:var(--r);padding:18px}
.c4 .ph{aspect-ratio:16/10;border-radius:10px;margin-bottom:14px}
@container (max-width:767px){.c4{grid-template-columns:repeat(2,1fr)}}
@container (max-width:479px){.c4{grid-template-columns:1fr}}`,
  html:`<div class="cwrap cstage"><div class="c4">
  <div class="it"><div class="ph ph-a">1</div><div class="tx m"></div><div class="tx l"></div></div>
  <div class="it"><div class="ph ph-b">2</div><div class="tx m"></div><div class="tx l"></div></div>
  <div class="it"><div class="ph ph-c">3</div><div class="tx m"></div><div class="tx l"></div></div>
  <div class="it"><div class="ph ph-d">4</div><div class="tx m"></div><div class="tx l"></div></div>
  <div class="it"><div class="ph ph-e">5</div><div class="tx m"></div><div class="tx l"></div></div>
  <div class="it"><div class="ph ph-f">6</div><div class="tx m"></div><div class="tx l"></div></div>
</div></div>`
}),
doc({
  id:"c05", name:"בנטו",
  desc:"גריד עם תאים בגדלים שונים: תא גיבור 2 על 2, השאר קטנים. כל תא עולם משלו.",
  when:"תוכן מעורב סוגים (מספר, תמונה, טקסט, גרף), פיצ'רים עם היררכיה.",
  mobile:"שתי עמודות, ותא הגיבור ברוחב מלא ובגובה שתי שורות, כדי שההיררכיה לא תישען רק על הרוחב. לאפס grid-column:span של תאים רחבים, אחרת נוצרות עמודות משתמעות, ולסגור את הגריד גם כאן (בדמו: תא ה-CTA ברוחב מלא בסוף).",
  note:"החוזק שלו הוא ההיררכיה: כל התאים שווים זה C4 מחופש. אין תאים ריקים: כשמספר הפריטים לא סוגר את הגריד, משנים גדלי תאים או נותנים לתמונה את המקום, ולא כותבים טקסט כדי למלא. לא משאירים חצי שורה ריקה ולא תולים את הכפתור לבד מתחת לגריד (נתפס בפועל, 8.2026). סופרים תאים בכל רוחב: בדמו 12 יחידות על ארבע עמודות בדסקטופ ו-10 על שתיים בטלפון.",
  css:`${BASE}
.c5{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:clamp(96px,14cqi,150px);gap:clamp(10px,1.6cqi,20px)}
.c5 .cell{border-radius:var(--r);padding:16px;display:flex;flex-direction:column;justify-content:flex-end}
/* המשטח רק לתאים שאינם ויז'ואל. .c5 .cell (שתי מחלקות) גובר על .ph-a (מחלקה אחת),
   ובלי הסייג הזה תא הגיבור יצא לבן עם טקסט לבן, כלומר ריק. נתפס בצילום, 6.9.2026. */
.c5 .cell:not(.ph):not(.cta){background:var(--card)}
.c5 .hero{grid-column:span 2;grid-row:span 2}
.c5 .tall{grid-row:span 2}
.c5 .num{font-size:clamp(30px,5cqi,56px);font-weight:800;line-height:1}
/* ה-CTA סוגר את השורה השלישית ליד התא "7": 1 + 3 = 4 עמודות, 12 יחידות בסך הכל */
.c5 .cta{grid-column:span 3;background:var(--ink);color:var(--bg);justify-content:center;align-items:flex-start}
.c5 .cta .btn{background:var(--bg);color:var(--ink)}
.c5 .ph{border-radius:var(--r)}
@container (max-width:767px){.c5{grid-template-columns:repeat(2,1fr)}.c5 .cell{grid-column:span 1 !important;grid-row:span 1 !important}.c5 .hero{grid-column:span 2 !important;grid-row:span 2 !important}.c5 .cta{grid-column:span 2 !important}}`,
  html:`<div class="cwrap cstage"><div class="c5">
  <div class="cell hero ph ph-a">תא גיבור 2 על 2</div>
  <div class="cell"><span class="num">120</span><div class="tx m"></div></div>
  <div class="cell tall ph ph-c">תא גבוה</div>
  <div class="cell"><div class="tx l"></div><div class="tx s"></div></div>
  <div class="cell"><span class="num">7</span><div class="tx m"></div></div>
  <div class="cell cta"><b>נשאר חור בגריד?</b><span class="btn">תא CTA ממלא אותו</span></div>
</div></div>`
}),
doc({
  id:"c06", name:"ציר אנכי ממוספר",
  desc:"עמוד שדרה אנכי (קו ומספרים 01 עד 04) שהתוכן נתלה עליו לסירוגין או בצד אחד.",
  when:"תהליך, שלבים, טיימליין, \"איך זה עובד\".",
  mobile:"הציר עובר לצד הימני והתוכן נערם משמאלו.",
  note:"המספור עצמו הוא ויז'ואל: ענק ושקוף, בחצי הריק שמעבר לציר, מול הכרטיס שלו. לא מתחת לטקסט, כי שם הוא עולה על הכותרת ונראה כמו לכלוך. בטלפון אין חצי ריק, והוא נעשה תווית קטנה מעל הכותרת. הוא aria-hidden: הכותרת של השלב נושאת את המידע. הרצף הוא רשימה ממוספרת (ol), כדי שקורא מסך ידע כמה שלבים יש.",
  css:`${BASE}
.c6{position:relative;padding-block:8px;list-style:none;margin:0;padding-inline:0}
.c6::before{content:"";position:absolute;inset-block:0;inset-inline-start:50%;width:2px;background:var(--line)}
.c6 .it{position:relative;width:46%;margin-bottom:clamp(28px,5cqi,64px);background:var(--card);border-radius:var(--r);padding:20px 22px 20px}
.c6 .it:nth-child(odd){margin-inline-start:0}
.c6 .it:nth-child(even){margin-inline-start:54%}
.c6 .it::after{content:"";position:absolute;top:26px;width:14px;height:14px;border-radius:50%;background:var(--ink);inset-inline-end:calc(-8.7% - 7px)}
.c6 .it:nth-child(even)::after{inset-inline-end:auto;inset-inline-start:calc(-8.7% - 7px)}
.c6 .n{position:absolute;top:2px;font-size:clamp(56px,9cqi,120px);font-weight:900;line-height:.8;letter-spacing:-.03em;opacity:.12;pointer-events:none}
.c6 .it:nth-child(odd) .n{inset-inline-start:calc(117.4% + 6px)}
.c6 .it:nth-child(even) .n{inset-inline-end:calc(117.4% + 6px)}
@container (max-width:767px){.c6::before{inset-inline-start:14px}.c6 .it{width:auto;margin-inline:0 !important;margin-inline-start:40px !important}.c6 .it::after{inset-inline-end:auto !important;inset-inline-start:-33px !important}
  .c6 .it .n{position:static;display:block;font-size:15px;font-weight:800;letter-spacing:0;line-height:1;opacity:1;color:var(--muted);margin-bottom:8px}}`,
  html:`<div class="cwrap cstage"><ol class="c6" data-order="steps">
  <li class="it"><span class="n" aria-hidden="true">01</span><h3 class="ttl">שלב ראשון</h3><div class="tx l"></div><div class="tx m"></div></li>
  <li class="it"><span class="n" aria-hidden="true">02</span><h3 class="ttl">שלב שני</h3><div class="tx l"></div><div class="tx s"></div></li>
  <li class="it"><span class="n" aria-hidden="true">03</span><h3 class="ttl">שלב שלישי</h3><div class="tx m"></div><div class="tx l"></div></li>
  <li class="it"><span class="n" aria-hidden="true">04</span><h3 class="ttl">שלב רביעי</h3><div class="tx l"></div><div class="tx m"></div></li>
</ol></div>`
}),
doc({
  id:"c07", name:"מילה ענקית ולוויינים",
  desc:"מילה או מספר ענק (8 עד 14vw) כמרכז הקומפוזיציה, ופריטי תוכן קטנים מרחפים סביבו או נערמים לצדו.",
  when:"הצהרת מותג, מספר גיבור (שנות ניסיון, לקוחות), רגע דרמטי.",
  mobile:"המילה נשארת גדולה (6 עד 8vw לפחות), לא לפחד ממנה. הלוויינים יורדים מתחתיה, שניים בשורה.",
  note:"אחת לעמוד מקסימום. זה רגע, לא שיטה. הלוויינים יושבים צמוד למילה, שניים מכל צד, בגריד ולא במיקום מוחלט בפינות: רחוקים וקטנים הם נקראים כמו רעש, וצמודים הם נקראים כחלק מהמשפט. לוויין מתאים לערך עם שורת הסבר שכבר בטקסט. מספר עם סימן (+, %) עטוף ב-`<bdi dir=\"ltr\">`, אחרת הסימן קופץ לצד הלא נכון.",
  css:`${BASE}
.c7{display:grid;grid-template-columns:1fr auto 1fr;grid-template-areas:"a core b" "c core d";column-gap:clamp(20px,3.6cqi,56px);row-gap:14px;align-items:center;padding-block:clamp(24px,6cqi,80px)}
.c7 .core{grid-area:core;text-align:center}
.c7 .big{font-size:clamp(64px,15cqi,220px);font-weight:900;line-height:.92;letter-spacing:-.02em;margin:0}
.c7 .sub{color:var(--muted);margin:10px 0 0;font-size:clamp(15px,1.4cqi,18px)}
.c7 .sats{display:contents}
.c7 .sat{display:flex;flex-direction:column;gap:4px;margin:0;background:var(--card);border-radius:16px;padding:14px 22px;max-width:240px;box-shadow:0 14px 34px rgba(22,24,43,.08)}
.c7 .sat b{font-size:clamp(20px,2.3cqi,30px);line-height:1.1;font-variant-numeric:tabular-nums}
.c7 .sat span{font-size:14px;color:var(--muted)}
.c7 .s1{grid-area:a;justify-self:end;align-self:end;transform:translateY(-10px)}
.c7 .s2{grid-area:b;justify-self:start;align-self:end}
.c7 .s3{grid-area:c;justify-self:end;align-self:start;margin-inline-end:clamp(12px,2.4cqi,36px)}
.c7 .s4{grid-area:d;justify-self:start;align-self:start;transform:translateY(12px)}
@container (max-width:767px){
  .c7{grid-template-columns:1fr 1fr;grid-template-areas:"core core" "a b" "c d";row-gap:10px;column-gap:10px}
  .c7 .core{margin-bottom:14px}
  .c7 .big{font-size:clamp(56px,22cqi,120px)}
  .c7 .sat{justify-self:stretch;max-width:none;margin:0;transform:none}
}`,
  html:`<div class="cwrap cstage"><div class="c7">
  <div class="core"><p class="big"><bdi dir="ltr">340+</bdi></p><p class="sub">אתרים שעלו לאוויר</p></div>
  <div class="sats">
    <p class="sat s1"><b>12</b><span>שנות ניסיון</span></p>
    <p class="sat s2"><b>4.9</b><span>ממוצע ביקורות</span></p>
    <p class="sat s3"><b>יום אחד</b><span>זמן מענה</span></p>
    <p class="sat s4"><b><bdi dir="ltr">100%</bdi></b><span>מותאם אישית</span></p>
  </div>
</div></div>`
}),
doc({
  id:"c08", name:"עריכתי, טקסט עוטף",
  desc:"פריסת מגזין: ויז'ואל נטוע בתוך גוש הטקסט (float) או טור טקסט צר עם הערות שוליים ויזואליות.",
  when:"סיפור, אודות ארוך, מאמר, תוכן שרוצים שירגיש \"כתבה\".",
  mobile:"הוויז'ואל נחלץ מהזרימה לבלוקים.",
  note:"measure צר (הטווח של tokens.json type.measure: 55 עד 72 תווים, ובקומפוזיציה הזו הקצה הצר) חובה. זו כל האלגנטיות.",
  css:`${BASE}
.c8{max-width:62ch;margin-inline:auto}
.c8 .fig{float:inline-start;width:42%;aspect-ratio:1;border-radius:var(--r);margin-block:6px 12px;margin-inline:0 24px}
.c8 p{margin:0 0 14px;line-height:1.75;color:var(--muted)}
.c8 h3{font-size:clamp(22px,2.4cqi,30px);margin:0 0 14px}
@container (max-width:767px){.c8 .fig{float:none;width:100%;aspect-ratio:16/9;margin:0 0 16px}}`,
  html:`<div class="cwrap cstage"><div class="c8">
  <h3>כותרת בגובה כתבה, לא בגובה באנר</h3>
  <div class="fig ph ph-e">ויז'ואל נטוע</div>
  <p>הטקסט זורם סביב הוויז'ואל כמו בעמוד מגזין. הטור צר בכוונה, כי שורה ארוכה מדי מאבדת את הקורא בדרך חזרה לתחילת השורה הבאה, ובעברית זה מורגש עוד יותר.</p>
  <p>הפסקה השנייה ממשיכה לעטוף, ורק כשהוויז'ואל נגמר השורות חוזרות לרוחב המלא של הטור. זה מה שנותן לעמוד תחושה של כתבה שנערכה ולא של תבנית שמולאה.</p>
  <p>במובייל אין מקום לעטיפה, ולכן הוויז'ואל נחלץ מהזרימה והופך לבלוק מלא מעל הטקסט. השינוי הזה מכוון ולא פשרה.</p>
</div></div>`
}),
];
