// שני הירואים מתוך 17 ההירו שליאב שלח (20.12.2026): "אני מאוד אוהב את הקומפוזיציות היצירתיות שיוצאות מהקופסא ומעבירות את המסר בצורה חדה".
// ליאב: "כן, לבנות". סבב ראשון: "הם חמודים אבל לא מעבר". השורש: לקחנו את הרעיון ולא את העוצמה (שלד של טקסט ליד ויז'ואל,
// צבעי המאגר, פונט הגוף בכותרת, החפץ בגודל כרטיס). סבב שני: החפץ הוא הבמה כולה, הדמות עומדת לפני המילה, ופונט תצוגה עם טווח משקלים.
// נבנה מאפס מהצילומים בלבד, עם קופי בדיוני ומדיה של המאגר. השראה: דמואים של עדן ג'רמון (רצועה, יום רגיל, חותמת טרוול; נגה רביב),
// אבן הגליל וגודאורי. לא לקחנו את סימני התבנית שלהם: גלולה עם חץ בעיגול, תג עגול מסתובב, נקודה בסוף כל כותרת, שורת מספרים.
// פונטים: Karantina ו-Rubik, שניהם OFL מ-Google Fonts, נשמרים מקומית עם קובץ הרישיון (assets/fonts). בפרויקט: פונט התצוגה של הלקוח.
// שניהם: הכותרת והפסקה גלויות מהפריים הראשון (heroes.md, 20.12.2026), כניסה בתזוזה בלבד.

import { E, OPEN_GATE, REVEAL_JS, FRAME_CSS, TOP, NOTE_TAIL } from "./r-heroes.mjs";

// the h1 and the lead enter by movement only: never opacity 0 at load (first-frame gate in hero-fit)
const MOVE_CSS = `
.mv{transition:transform .8s ${E}}
.open-anim .mv{transform:translate(var(--mx,0px),var(--my,16px));animation:mv-fs 0s 2.5s forwards}
.is-in .mv{transform:none;transition-delay:calc(var(--t0,0s) + var(--i,0) * 90ms)}
.rv-on .mv{animation:none}
@keyframes mv-fs{to{transform:none}}
@media (prefers-reduced-motion:reduce){.mv{transition:none!important}}`;

const KARANTINA = `@font-face{font-family:"Karantina";src:url("../assets/fonts/karantina-300.woff2") format("woff2");font-weight:300;font-display:swap}
@font-face{font-family:"Karantina";src:url("../assets/fonts/karantina-700.woff2") format("woff2");font-weight:700;font-display:swap}`;
const RUBIK = `@font-face{font-family:"Rubik";src:url("../assets/fonts/rubik.woff2") format("woff2");font-weight:300 900;font-display:swap}`;

export default [
{
  id:"h39", cat:"hero", name:"הירו החפץ שמחזיק את המידע", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"ההירו כולו הוא החפץ של העסק: מסתכלים מלמעלה על ארגז קרטון של חברת הובלות. הכותרת מודפסת על הקרטון בדיו שחורה כמו סימוני משלוח, סלוטייפ ממותג עובר לכל הגובה, ועל המכסה מודבקת תווית משלוח. בתווית בוחרים גודל דירה, והצוות, המשאית, הזמן והמחיר מתעדכנים במקום.",
  when:"עסק שיש לו חפץ מוכר מהעולם שלו, ותשובה לשאלה הראשונה של הלקוח שאפשר לתת במספר: הובלות (ארגז ותווית), מכבסה (תג כביסה), מאפייה (נייר אפייה ומתכון), צלם (פס פילם), טיולים (כרטיס), נגרות (סרט מדידה). החפץ ממלא את ההירו, הכותרת מודפסת עליו, והמידע עליו אמיתי. מתי לא: כשאין מספר אמיתי להראות, כשהחפץ רק מקשט, או לעסק שמוכר תחושה ולא תשובה; אז h20 או h3.",
  libs:[],
  css:`${FRAME_CSS}${MOVE_CSS}${KARANTINA}
/* the whole hero is the top of a cardboard box: kraft, the corrugation, light from one side, a seam under the tape */
.h39h{--kr:#c4955f;--ik:#1d1611;--tp:#2440e0;position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);align-items:center;gap:clamp(24px,4vw,64px);
  min-height:min(88vh,820px);padding:96px clamp(20px,4vw,56px) 48px;color:var(--ik);
  background:linear-gradient(200deg,rgba(255,238,206,.34),transparent 46%),linear-gradient(20deg,rgba(88,50,14,.3),transparent 42%),
    repeating-linear-gradient(90deg,rgba(70,40,10,.055) 0 2px,transparent 2px 7px),var(--kr)}

/* the branded tape: the one colour of the page, run the full height down the seam */
.h39-tape{position:absolute;inset-block:-8px;inset-inline-start:56%;width:clamp(64px,7vw,104px);z-index:1;overflow:hidden;
  background:linear-gradient(90deg,rgba(255,255,255,.22),transparent 26%,transparent 72%,rgba(0,0,0,.16)),var(--tp);box-shadow:0 0 0 1px rgba(0,0,0,.06),0 2px 10px -4px rgba(0,0,0,.4);
  transform-origin:top;display:flex;justify-content:center}
.h39-tape span{writing-mode:vertical-rl;font:700 clamp(22px,2vw,30px)/1.3 "Karantina",sans-serif;letter-spacing:.06em;color:rgba(255,255,255,.9);white-space:nowrap;padding-top:24px}

/* the printed marks: black ink, multiplied into the kraft like a real print, cropped by the edge */
.h39-marks{position:absolute;inset-inline-end:clamp(16px,3vw,48px);bottom:-20px;z-index:1;display:flex;gap:16px;align-items:flex-end;color:var(--ik);mix-blend-mode:multiply;opacity:.85}
.h39-marks div{display:grid;justify-items:center;gap:4px;padding:10px 12px 28px;box-shadow:inset 0 0 0 3px currentColor}
.h39-marks svg{width:clamp(44px,4vw,64px);height:auto}
.h39-marks small{font:700 20px/1 "Karantina",sans-serif;letter-spacing:.04em}

.h39-tx{position:relative;z-index:2;display:grid;gap:clamp(16px,2.4vh,24px);align-content:center}
/* the company stamp, inked once and slightly off square */
.h39-stamp{justify-self:start;padding:4px 12px 2px;box-shadow:inset 0 0 0 2.5px currentColor;font:700 clamp(20px,1.6vw,26px)/1.1 "Karantina",sans-serif;letter-spacing:.03em;transform:rotate(-1.5deg);mix-blend-mode:multiply}
/* the headline is printed on the box: one condensed family, a light first line, a heavy second line */
.h39-tx h1{margin:0;font-family:"Karantina",sans-serif;font-size:clamp(60px,min(8.6vw,15.6vh),156px);line-height:.86;letter-spacing:-.005em;mix-blend-mode:multiply}
.h39-tx h1 span{display:block;font-weight:300}
.h39-tx h1 b{display:block;font-weight:700}
.h39-tx h1 em{font-style:normal;color:#1d30b0}
.h39-tx .hlead{max-width:34ch;opacity:1;color:#2b2017;font-size:clamp(17px,1.25vw,20px)}
.h39h .hbtn{background:var(--ik);color:#f6e7cd}
.h39h .hbtn.ghost{background:none;color:var(--ik)}

/* ---- the shipping label: the information lives here ---- */
.h39-lab{--paper:#fffdf7;position:relative;z-index:3;justify-self:center;margin-inline-start:-56px;width:min(100%,470px);padding:20px 24px 16px;border-radius:4px;background:var(--paper);color:#1d1a16;
  box-shadow:0 1px 0 rgba(0,0,0,.05),0 22px 40px -18px rgba(50,26,4,.6),0 4px 10px -4px rgba(50,26,4,.3);transform:rotate(-3deg)}
/* a strip of clear tape over the top corner, holding the label down */
.h39-lab::before{content:"";position:absolute;top:-16px;inset-inline-end:28px;width:120px;height:34px;background:rgba(255,255,255,.38);box-shadow:inset 0 0 0 1px rgba(255,255,255,.3);transform:rotate(7deg)}
.h39-lab header{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:10px;border-bottom:3px solid #1d1a16}
.h39-lab header b{font:700 40px/1 "Karantina",sans-serif}
.h39-lab header span{font-size:12px;font-weight:700;color:#5f574c}
.h39-route{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:12px 0;border-bottom:1px dashed #b3a896;font-size:15px;font-weight:600}
.h39-route small{display:block;font-size:11px;color:#5f574c;font-weight:700}
.h39-route svg{width:30px;height:12px;color:#5f574c}
.h39-lab fieldset{margin:0;padding:12px 0 4px;border:0}
.h39-lab legend{padding:0;font-size:12px;font-weight:700;color:#5f574c}
.h39-sz{display:flex;gap:6px;margin-top:8px}
.h39-sz label{position:relative;flex:1}
.h39-sz input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.h39-sz span{display:grid;place-items:center;min-height:44px;border-radius:4px;box-shadow:inset 0 0 0 2px #1d1a16;font-size:16px;font-weight:700;transition:background .18s ${E},color .18s ${E}}
.h39-sz input:checked+span{background:#1d1a16;color:var(--paper)}
.h39-sz input:focus-visible+span{outline:3px solid var(--tp);outline-offset:2px}
@media (hover:hover) and (pointer:fine){.h39-sz input:not(:checked):hover+span{background:#efe7d8}}
.h39-out{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr);gap:4px 12px;margin:12px 0 0;padding:12px 0;border-top:1px dashed #b3a896}
.h39-out div{min-width:0}
.h39-out dt{font-size:11px;font-weight:700;color:#5f574c}
.h39-out dd{margin:0;font-size:17px;font-weight:700;overflow:hidden}
.h39-price{display:flex;justify-content:space-between;align-items:end;gap:12px;padding-top:10px;border-top:3px solid #1d1a16}
.h39-price small{font-size:12px;font-weight:700;color:#5f574c;padding-bottom:8px}
.h39-price b{font:700 clamp(52px,4.6vw,68px)/.9 "Karantina",sans-serif;font-variant-numeric:tabular-nums}
/* a value that changed slides in from below, like a new line printed on the label */
.h39-v{display:inline-block}
.h39-v.swap{animation:h39-sw .42s ${E}}
@keyframes h39-sw{from{transform:translateY(60%);opacity:.2}}
.h39-bar{height:30px;margin-top:10px;background:repeating-linear-gradient(90deg,#1d1a16 0 2px,transparent 2px 4px,#1d1a16 4px 5px,transparent 5px 9px,#1d1a16 9px 12px,transparent 12px 13px);opacity:.9}

/* ---- the opening: the tape is pulled down the seam, the label is pressed on ---- */
.h39-tape{transition:transform .8s ${E}}
.open-anim .h39-tape{transform:scaleY(0);animation:mv-fs 0s 2.5s forwards}
.open-anim .h39-lab{transform:rotate(-7deg) translateY(-18px) scale(1.05);opacity:0;animation:h39-lab-fs 0s 2.5s forwards}
.is-in .h39-tape{transform:none}
.is-in .h39-lab{transform:rotate(-3deg);opacity:1;transition:transform .6s ${E} .5s,opacity .2s linear .5s}
.rv-on .h39-tape,.rv-on .h39-lab{animation:none}
@keyframes h39-lab-fs{to{transform:rotate(-3deg);opacity:1}}
@media (prefers-reduced-motion:reduce){.h39-tape,.h39-lab,.h39-v.swap{transition:none!important;animation:none!important}}

/* phone: the box is still the whole screen; the tape runs down the side, the label takes the width under the headline */
@media (max-width:860px){.h39h{grid-template-columns:1fr;gap:16px;min-height:0;padding:72px 16px 24px}
  .h39-tape{inset-inline-start:auto;inset-inline-end:4%;width:34px}
  .h39-tape span{font-size:16px;padding-top:12px}
  .h39-marks{display:none}
  .h39-tx{gap:12px;padding-inline-end:40px}
  .h39-stamp{font-size:18px}
  .h39-tx h1{font-size:clamp(44px,12.4vw,56px)}
  .h39-tx .hlead{font-size:16px}
  .h39-tx .hlead .h39-more{display:none}
  .h39-tx .hcta{flex-wrap:nowrap}.h39-tx .hbtn{flex:1;padding:0 12px;min-height:48px}
  .h39-lab{width:auto;margin:0;padding:12px 14px 10px;transform:rotate(-1.5deg)}
  .is-in .h39-lab{transform:rotate(-1.5deg)}
  .h39-route,.h39-bar{display:none}
  .h39-lab header{padding-bottom:6px}.h39-lab header b{font-size:28px}
  .h39-lab fieldset{padding-top:8px}
  .h39-sz span{min-height:38px;font-size:15px}
  .h39-out{margin-top:6px;padding:6px 0}
  .h39-out dd{font-size:14px}
  .h39-price b{font-size:40px}}`,
  html:`${OPEN_GATE}
<div class="hf">${TOP(true)}
  <section class="h39h" id="h39">
    <div class="h39-tape" aria-hidden="true"><span>ארגז הובלות&nbsp;&nbsp;&nbsp;המחיר ידוע מראש&nbsp;&nbsp;&nbsp;ארגז הובלות&nbsp;&nbsp;&nbsp;המחיר ידוע מראש</span></div>
    <div class="h39-marks" aria-hidden="true">
      <div><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="square"><path d="M15 44V8M6 17l9-9 9 9M33 44V8M24 17l9-9 9 9"/></svg><small>צד זה למעלה</small></div>
      <div><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="square"><path d="M14 4h20l-2 14a8 8 0 0 1-16 0zM24 26v16M15 44h18"/></svg><small>שביר</small></div>
    </div>
    <div class="h39-tx">
      <span class="h39-stamp rv">ארגז הובלות, מרכז והשרון</span>
      <h1 class="mv"><span>יודעים כמה זה עולה</span><b>עוד <em>לפני</em> הארגז הראשון</b></h1>
      <p class="hlead mv" style="--i:1">מסמנים על התווית את גודל הדירה, ורואים מי מגיע, באיזו משאית, לכמה זמן ובכמה. <span class="h39-more">אותו מחיר נכתב בהצעה, בלי תוספות ביום ההובלה.</span></p>
      <div class="hcta rv" style="--i:2"><a class="hbtn" href="#h39">לתיאום הובלה</a><a class="hbtn ghost" href="#h39">מה כלול במחיר</a></div>
    </div>
    <form class="h39-lab" onsubmit="return false" aria-label="תווית הובלה: בחירת גודל דירה ומחיר">
      <header><b>ארגז</b><span>תווית הובלה 0417</span></header>
      <div class="h39-route"><div><small>מ</small>רמת גן, קומה 3</div><svg viewBox="0 0 28 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M27 6H2M7 1 2 6l5 5"/></svg><div><small>אל</small>מודיעין, קומה 1</div></div>
      <fieldset>
        <legend>גודל הדירה</legend>
        <div class="h39-sz">
          <label><input type="radio" name="h39r" value="2"><span>2 חד'</span></label>
          <label><input type="radio" name="h39r" value="3" checked><span>3 חד'</span></label>
          <label><input type="radio" name="h39r" value="4"><span>4 חד'</span></label>
          <label><input type="radio" name="h39r" value="5"><span>5+ חד'</span></label>
        </div>
      </fieldset>
      <dl class="h39-out" aria-live="polite">
        <div><dt>צוות</dt><dd><span class="h39-v" data-k="crew">3 מובילים</span></dd></div>
        <div><dt>משאית</dt><dd><span class="h39-v" data-k="truck">6 מטר</span></dd></div>
        <div><dt>זמן משוער</dt><dd><span class="h39-v" data-k="time">4 עד 5 שעות</span></dd></div>
      </dl>
      <div class="h39-price"><small>מחיר סופי, כולל מע"מ</small><b><span class="h39-v" data-k="price">2,300 ₪</span></b></div>
      <div class="h39-bar" aria-hidden="true"></div>
    </form>
  </section>
</div>`,
  js:`${REVEAL_JS}
enter(document.getElementById("h39"));
(function(){
  var root=document.getElementById("h39");
  var T={"2":{crew:"2 מובילים",truck:"4 מטר",time:"3 עד 4 שעות",price:"1,600 ₪"},
         "3":{crew:"3 מובילים",truck:"6 מטר",time:"4 עד 5 שעות",price:"2,300 ₪"},
         "4":{crew:"4 מובילים",truck:"6 מטר",time:"5 עד 6 שעות",price:"3,100 ₪"},
         "5":{crew:"4 מובילים",truck:"8 מטר",time:"6 עד 8 שעות",price:"3,900 ₪"}};
  var reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
  root.querySelectorAll('input[name="h39r"]').forEach(function(r){
    r.addEventListener("change",function(){
      var row=T[r.value];
      root.querySelectorAll(".h39-v").forEach(function(v){
        var nv=row[v.dataset.k]; if(v.textContent===nv)return;
        v.textContent=nv;
        if(!reduce){v.classList.remove("swap");void v.offsetWidth;v.classList.add("swap");}
      });
    });
  });
})();`,
  note:"**שחזור.** השראה: הדמואים של עדן ג'רמון שליאב שלח (20.12.2026): סרט המדידה של רצועה, פס הפילם של יום רגיל, כרטיס הטיסה של חותמת טרוול. נבנה מאפס, עם עסק אחר (הובלות, תחום שעוד לא היה לו רפרנס במאגר). **סבב שני (20.12):** הגרסה הראשונה הייתה ארגז בגודל כרטיס ליד טקסט, וליאב: \"חמודים אבל לא מעבר\". מה שעושה את הרפרנסים חזקים הוא שהחפץ הוא הבמה, ולכן כאן ההירו כולו הוא מכסה הארגז. **מה הרעיון:** ההבטחה (מחיר ידוע מראש) הופכת לחפץ מהעולם של העסק, והמידע האמיתי כתוב עליו: הכותרת מודפסת על הקרטון בדיו (mix-blend multiply, כמו סימוני משלוח), הסלוטייפ הממותג הוא הצבע היחיד בעמוד ועובר לכל הגובה, סימוני \"שביר\" ו\"צד זה למעלה\" נחתכים בקצה, והתווית היא הממשק. **במה זה שונה ממה שיש:** h7 שואל שאלה ומחליף טקסט, h16 הוא טופס, h25 מחליף צילום של מוצר. **פונט:** תצוגה צר עם טווח משקלים (Karantina 300 ו-700, OFL), שורה דקה ושורה כבדה ומילה אחת בצבע הסלוטייפ. בפרויקט: פונט התצוגה של הלקוח, רק אם יש לו משקל דק ומשקל כבד. **מה לא לקחנו מהרפרנסים:** גלולה עם חץ בעיגול, תג עגול מסתובב, נקודה בסוף הכותרת, שורת מספרים. **הכותרת והפסקה גלויות מהפריים הראשון** ונכנסות בתזוזה בלבד; הסלוטייפ נמשך מלמעלה והתווית נלחצת למקום. **הבחירה בתווית** היא כפתורי רדיו אמיתיים, נגישים במקלדת, והתשובה ב-aria-live. **בפרויקט:** המספרים מהמחירון של הלקוח, אחרי שהוא אישר אותם בכתב; בלי מחירון אמיתי לא בונים את ההירו הזה. **בטלפון** הקרטון עדיין ממלא את המסך, הסלוטייפ עובר בצד, והתווית ברוחב מלא מתחת לכותרת, עם הבחירה והתשובה בלבד." + NOTE_TAIL
},
{
  id:"h40", cat:"hero", name:"הירו הדמות שעומדת לפני המילה", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"מילה ענקית אחת ממלאת את רוחב ההירו, ובעל העסק עומד לפניה: הראש שלו מסתיר את החלק התחתון של האותיות באמצע, כך שהוא נמצא בתוך הכותרת ולא לידה. המילה השנייה עוברת לפני הגוף, בצבע. בגלילה שלוש השכבות זזות במהירויות שונות, והעומק מורגש.",
  when:"עסק שהוא אדם אחד, והכותרת קצרה: מאמן כושר, עורכת דין, מטפלת, יועץ, שף פרטי, מדריכת טיולים. דורש צילום של האדם שאפשר לחתוך מהרקע בניקיון (רקע אחיד, או חיתוך מקצועי), ומילה ראשונה של חמש עד שש אותיות. מתי לא: צוות, צילום עם רקע עמוס שאי אפשר לחתוך, מילה ראשונה ארוכה, או כשאותיות שמוסתרות באמצע משנות את המשמעות; אז h27 או h20.",
  libs:[],
  css:`${FRAME_CSS}${MOVE_CSS}${RUBIK}
/* a dark stage with one warm light behind the figure */
.h40h{--p:0;--hot:#ff5b37;--top:clamp(84px,11vh,112px);--big:clamp(120px,min(25vw,38vh),340px);position:relative;isolation:isolate;overflow:hidden;min-height:min(90vh,840px);
  padding:96px clamp(20px,4vw,56px) 40px;color:#f2eee6;display:grid;align-content:end;
  background:radial-gradient(42% 60% at 50% 46%,#34302d 0,#1b1b1e 62%,#121215 100%)}
.hf-h40 .hf-top{color:#f2eee6}
/* the lower body dissolves into the stage, so the figure has no bottom edge */
.h40h::after{content:"";position:absolute;inset:auto 0 0;height:34%;z-index:3;background:linear-gradient(to bottom,rgba(18,18,21,0),rgba(18,18,21,.92) 78%);pointer-events:none}
/* the h1 covers the stage; its two words sit on different layers around the figure (the h1 itself makes no layer) */
.h40h h1{position:absolute;inset:0;margin:0;font-family:"Rubik",sans-serif;pointer-events:none}
/* word one: as wide as the stage, behind the figure; the head hides only the bottom of the middle letters */
.h40-w1{position:absolute;inset-inline:0;top:var(--top);z-index:1;text-align:center;font-weight:900;font-size:var(--big);line-height:.8;letter-spacing:-.035em;color:#f2eee6;
  --my:24px;translate:0 calc(var(--p) * 70px)}
/* word two: in front of the body, low, where the photo has already faded into the dark */
.h40-w2{position:absolute;inset-inline-end:clamp(20px,4vw,56px);bottom:clamp(120px,19vh,168px);z-index:4;font-weight:800;font-size:clamp(56px,min(8.4vw,13vh),124px);line-height:.9;letter-spacing:-.02em;color:var(--hot);
  --mx:-32px;--my:0px;translate:0 calc(var(--p) * -60px)}
/* the figure: cut out from its backdrop, bottom dissolved, standing on the bottom edge; its head starts in the lower part of word one */
.h40-ph{position:absolute;bottom:0;inset-inline-start:50%;z-index:2;height:calc(100% - var(--top) - var(--big) * .36);aspect-ratio:3/4;
  translate:50% 0;transform:scale(calc(1 + var(--p) * .04));transform-origin:50% 100%}
.h40-ph img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block}
.h40-ph{transition:opacity .9s ${E},translate .9s ${E}}
.open-anim .h40-ph{opacity:0;translate:50% 28px;animation:h40-fs 0s 2.5s forwards}
.is-in .h40-ph{opacity:1;translate:50% 0}
.rv-on .h40-ph{animation:none}
@keyframes h40-fs{to{opacity:1;translate:50% 0}}
.h40-side{position:relative;z-index:5;display:grid;gap:18px;max-width:22rem;justify-self:start}
.h40-k{font-size:15px;font-weight:700;color:var(--hot)}
.h40-side .hlead{opacity:.88}
.h40h .hbtn{background:var(--hot);color:#16120f}
.h40h .hbtn.ghost{background:none;color:#f2eee6}
@media (prefers-reduced-motion:reduce){.h40-ph{transition:none!important;transform:none!important}.h40-w1,.h40-w2{translate:none!important}}

/* phone: the word across the top, the head under its letters, the second word and the line over the darkened lower body */
@media (max-width:860px){.h40h{--top:76px;--big:clamp(84px,25vw,120px);min-height:min(100svh,860px);padding:72px 18px 24px}
  .h40h::after{height:48%;background:linear-gradient(to bottom,rgba(18,18,21,0),rgba(18,18,21,.9) 52%)}
  .h40-ph{height:calc(100% - var(--top) - var(--big) * .3)}
  .h40-w2{inset-inline:18px auto;bottom:calc(24px + 48px + 18px + 52px + 22px);font-size:clamp(46px,13.6vw,62px)}
  .h40-side{max-width:none;justify-self:stretch}
  .h40-k{display:none}
  .h40-side .hlead .h40-more{display:none}
  .h40-side .hcta{flex-wrap:nowrap}.h40-side .hbtn{flex:1;padding:0 12px;min-height:48px}}`,
  html:`${OPEN_GATE}
<div class="hf hf-h40">${TOP(true)}
  <section class="h40h" id="h40">
    <div class="h40-ph"><img src="../assets/media/team/p1-cut.webp" alt="עידו לוי, מאמן כושר אישי, עם ידיים שלובות" fetchpriority="high" decoding="async"></div>
    <h1><span class="h40-w1 mv">האימון</span> <span class="h40-w2 mv">מגיע אליך</span></h1>
    <div class="h40-side">
      <span class="h40-k rv">עידו לוי, מאמן כושר אישי, השרון</span>
      <p class="hlead mv" style="--i:1">שלושה אימונים בשבוע בסלון שלך, עם ציוד שאני מביא. <span class="h40-more">תוכנית לפי בדיקה ראשונה, ומעקב בין האימונים.</span></p>
      <div class="hcta rv" style="--i:2"><a class="hbtn" href="#h40">לאימון ניסיון</a><a class="hbtn ghost" href="#h40">מחירים</a></div>
    </div>
  </section>
</div>`,
  js:`${REVEAL_JS}
enter(document.getElementById("h40"));
(function(){
  var root=document.getElementById("h40");
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  // depth on scroll: 0 at the top, 1 when the hero has scrolled out. One write per frame, only while it is on screen
  var raf=0;
  function upd(){raf=0;var r=root.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    var p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height)));root.style.setProperty("--p",p.toFixed(3));}
  addEventListener("scroll",function(){if(!raf)raf=requestAnimationFrame(upd);},{passive:true});
  upd();
})();`,
  note:"**שחזור.** השראה: גודאורי, אבן הגליל ונגה רביב (דמו של עדן ג'רמון), שליאב שלח (20.12.2026): הדמות נמצאת בתוך הכותרת ולא לידה. נבנה מאפס עם דיוקן מהמאגר וקופי בדיוני. **סבב שני (20.12):** הגרסה הראשונה שמה טקסט על צילום שטוח, וליאב: \"חמודים אבל לא מעבר\". מה שחסר היה עומק: שום דבר לא היה מאחורי שום דבר. **מה הרעיון:** שלוש שכבות. מילה ענקית ברוחב הבמה מאחור, הדמות החתוכה לפניה, והמילה השנייה לפני הגוף בצבע. **במה זה שונה ממה שיש:** h27 שם את הדיוקן בעמודה ליד הטקסט, h20 שם שם ענק על צילום מלא, h37 ו-g64 מכניסים מילה בין מוצר לרקע. **הכלל שלא מתפשר:** הפנים לא מכוסות אף פעם; הראש מסתיר רק את החלק התחתון של האותיות האמצעיות, והמילה נשארת קריאה. בוחרים מילה שאותיות האמצע שלה מזוהות לפי החלק העליון. **הקריאות:** המילה השנייה יושבת נמוך, איפה שהצילום כבר נמס לכהה. **החיתוך:** הצילום על רקע אחיד נחתך במפתח צבע עם ריכוך של פיקסל (assets/media/team/p1-cut.webp), והתחתית נמסה. בפרויקט: צילום על רקע אחיד או חיתוך מקצועי; לא קרדיטים בלי אישור. **פונט:** תצוגה עם טווח משקלים (Rubik 800 עד 900, OFL); בפרויקט פונט התצוגה של הלקוח במשקל הכבד ביותר שלו. **הכותרת והפסקה גלויות מהפריים הראשון** ונכנסות בתזוזה בלבד; הדמות עולה מלמטה. **בגלילה** המילה האחורית יורדת לאט, הדמות מתקרבת ב-4%, והמילה הקדמית עולה מהר, רק כשתנועה מותרת. **בטלפון** המילה ברוחב המסך למעלה, הראש מתחת לאותיות, והמילה השנייה, הפסקה והכפתורים על החלק התחתון שהוכהה." + NOTE_TAIL
}
];
