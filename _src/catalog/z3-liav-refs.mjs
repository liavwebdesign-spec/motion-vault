// שני הירואים מתוך 17 ההירו שליאב שלח (20.12.2026): "אני מאוד אוהב את הקומפוזיציות היצירתיות שיוצאות מהקופסא ומעבירות את המסר בצורה חדה".
// ליאב: "כן, לבנות". נבנה מאפס מהצילומים בלבד, עם קופי בדיוני ומדיה של המאגר. השראה: דמואים של עדן ג'רמון (רצועה, יום רגיל, חותמת טרוול; נגה רביב),
// אבן הגליל וגודאורי. לא לקחנו את סימני התבנית שלהם: גלולה עם חץ בעיגול, תג עגול מסתובב, נקודה בסוף כל כותרת, פתקים מפוזרים.
// h39: החפץ שהוא ההבטחה, ועליו המידע האמיתי (תווית הובלה על ארגז). h40: הכותרת בנויה סביב הדיוקן (מילה אחת ליד הראש, השנייה חוצה את הגוף).
// שניהם: הכותרת והפסקה גלויות מהפריים הראשון (heroes.md, 20.12.2026), כניסה בתזוזה בלבד.

import { E, OPEN_GATE, REVEAL_JS, FRAME_CSS, TOP, NOTE_TAIL } from "./r-heroes.mjs";

// the h1 and the lead enter by movement only: never opacity 0 at load (first-frame gate in hero-fit)
const MOVE_CSS = `
.mv{transition:transform .7s ${E}}
.open-anim .mv{transform:translate(var(--mx,0px),var(--my,16px));animation:mv-fs 0s 2.5s forwards}
.is-in .mv{transform:none;transition-delay:calc(var(--t0,0s) + var(--i,0) * 90ms)}
.rv-on .mv{animation:none}
@keyframes mv-fs{to{transform:none}}
@media (prefers-reduced-motion:reduce){.mv{transition:none!important}}`;

export default [
{
  id:"h39", cat:"hero", name:"הירו החפץ שמחזיק את המידע", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"החפץ של העסק הוא הוויז'ואל, והוא עושה עבודה: על ארגז קרטון של חברת הובלות מודבקת תווית משלוח, ועליה כל מה שהלקוח רוצה לדעת. בוחרים בתווית את גודל הדירה, והצוות, המשאית, הזמן והמחיר מתעדכנים במקום. הכותרת מבטיחה בדיוק את מה שהתווית מראה.",
  when:"עסק שיש לו חפץ מוכר מהעולם שלו, ושאלה ראשונה שאפשר לענות עליה במספר: הובלות (ארגז ותווית), מכבסה (תג כביסה), סדנת אפייה (מתכון), צלם (פס פילם), טיולים (כרטיס), נגרות (סרט מדידה). החפץ מתרגם את השם או את ההבטחה, והמידע עליו אמיתי. מתי לא: כשאין מספר אמיתי להראות (מחיר, זמן, כמות), כשהחפץ הוא סתם קישוט, או לעסק שמוכר תחושה ולא תשובה; אז h20 או h3.",
  libs:[],
  css:`${FRAME_CSS}${MOVE_CSS}
.h39h{--kraft:#c99c68;--kraft-d:#a97c4a;--paper:#fffdf8;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:center;gap:clamp(24px,4vw,64px);
  min-height:min(88vh,820px);padding:96px clamp(20px,4vw,56px) 40px;background:var(--bg)}
.h39-tx{display:grid;gap:clamp(16px,2.4vh,24px);align-content:center;max-width:34rem}
/* one family, the hierarchy in weight: a light first line, a heavy second line with the promise */
.h39-tx h1{margin:0;font-size:clamp(34px,min(4.4vw,7.6vh),66px);line-height:1.04;letter-spacing:-.015em;text-wrap:balance}
.h39-tx h1 span{display:block;font-weight:400}
.h39-tx h1 b{display:block;font-weight:700}
.h39-tx h1 em{font-style:normal;color:color-mix(in srgb,var(--accent) 72%,var(--ink))}
.h39-tx .hlead{max-width:40ch}

/* ---- the box: one face of a cardboard box, flaps on top, a strip of tape, printed handling marks ---- */
.h39-box{position:relative;justify-self:center;width:min(100%,560px);aspect-ratio:1.12;border-radius:10px;
  background:radial-gradient(120% 90% at 30% 20%,color-mix(in srgb,var(--kraft) 82%,#fff),var(--kraft) 55%,var(--kraft-d));
  box-shadow:inset 0 -14px 0 color-mix(in srgb,var(--kraft-d) 70%,#000 6%),0 30px 60px -20px color-mix(in srgb,var(--ink) 40%,transparent),0 6px 14px -4px color-mix(in srgb,var(--ink) 22%,transparent)}
/* the corrugated grain, so it reads as cardboard and not a beige card */
.h39-box::before{content:"";position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(90deg,rgba(0,0,0,.035) 0 2px,transparent 2px 7px);pointer-events:none}
.h39-flap{position:absolute;top:-7%;height:9%;width:50.4%;background:linear-gradient(to top,var(--kraft),color-mix(in srgb,var(--kraft) 70%,#fff));border-radius:6px 6px 0 0;transform-origin:bottom}
.h39-flap.a{inset-inline-start:0;transform:perspective(500px) rotateX(38deg)}
.h39-flap.b{inset-inline-end:0;transform:perspective(500px) rotateX(46deg)}
.h39-tape{position:absolute;top:-2%;bottom:auto;inset-inline-start:calc(50% - 9%);width:18%;height:38%;background:color-mix(in srgb,var(--accent) 78%,#fff 8%);opacity:.92;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.18);transform-origin:top;clip-path:polygon(0 0,100% 0,100% 96%,88% 100%,72% 95%,55% 100%,38% 96%,20% 100%,0 96%)}
.h39-mark{position:absolute;inset-inline-end:6%;bottom:9%;display:flex;gap:16px;color:#2a1d10}
.h39-mark svg{width:30px;height:30px}
.h39-mark small{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-align:center}

/* ---- the shipping label: the information lives here ---- */
.h39-lab{position:absolute;inset-inline-start:7%;top:16%;width:min(78%,400px);padding:16px 18px 14px;border-radius:6px;background:var(--paper);color:#1d1a16;
  box-shadow:0 1px 0 rgba(0,0,0,.06),0 10px 24px -10px rgba(40,24,8,.45);transform:rotate(-1.6deg)}
.h39-lab header{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding-bottom:10px;border-bottom:2px solid #1d1a16}
.h39-lab header b{font-size:20px;font-weight:700}
.h39-lab header span{font-size:12px;font-weight:600;color:#6b6257}
.h39-route{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:10px 0;border-bottom:1px dashed #b8ad9e;font-size:14px}
.h39-route small{display:block;font-size:11px;color:#6b6257;font-weight:600}
.h39-route svg{width:28px;height:12px;color:#6b6257}
.h39-lab fieldset{margin:0;padding:10px 0 4px;border:0}
.h39-lab legend{padding:0;font-size:12px;font-weight:700;color:#6b6257}
.h39-sz{display:flex;gap:6px;margin-top:6px}
.h39-sz label{position:relative;flex:1}
.h39-sz input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.h39-sz span{display:grid;place-items:center;min-height:40px;border-radius:6px;box-shadow:inset 0 0 0 1.5px #1d1a16;font-size:15px;font-weight:700;transition:background .18s ${E},color .18s ${E}}
.h39-sz input:checked+span{background:#1d1a16;color:var(--paper)}
.h39-sz input:focus-visible+span{outline:2px solid var(--accent);outline-offset:2px}
@media (hover:hover) and (pointer:fine){.h39-sz input:not(:checked):hover+span{background:#efe8dc}}
.h39-out{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1.3fr);gap:4px 10px;margin:10px 0 0;padding:10px 0;border-top:1px dashed #b8ad9e}
.h39-out div{min-width:0}
.h39-out dt{font-size:11px;font-weight:600;color:#6b6257}
.h39-out dd{margin:0;font-size:16px;font-weight:700;overflow:hidden}
.h39-price{display:flex;justify-content:space-between;align-items:end;gap:12px;padding-top:10px;border-top:2px solid #1d1a16}
.h39-price small{font-size:12px;font-weight:600;color:#6b6257}
.h39-price b{font-size:clamp(26px,2.4vw,34px);font-weight:700;line-height:1;font-variant-numeric:tabular-nums}
/* a value that changed slides in from below, like a new line printed on the label */
.h39-v{display:inline-block}
.h39-v.swap{animation:h39-sw .42s ${E}}
@keyframes h39-sw{from{transform:translateY(60%);opacity:.2}}
.h39-bar{height:26px;margin-top:10px;background:repeating-linear-gradient(90deg,#1d1a16 0 2px,transparent 2px 4px,#1d1a16 4px 5px,transparent 5px 9px,#1d1a16 9px 12px,transparent 12px 13px);opacity:.85}

/* ---- the opening: the box rises, the tape runs down over it, the label is pressed on ---- */
.h39-box{transition:transform .9s ${E}}
.open-anim .h39-box{transform:translateY(40px);animation:mv-fs 0s 2.5s forwards}
.open-anim .h39-tape{transform:scaleY(0);animation:mv-fs 0s 2.5s forwards}
.open-anim .h39-lab{transform:rotate(-5deg) translateY(-14px) scale(1.04);opacity:0;animation:h39-lab-fs 0s 2.5s forwards}
.is-in .h39-box{transform:none}
.is-in .h39-tape{transform:none;transition:transform .6s ${E} .35s}
.is-in .h39-lab{transform:rotate(-1.6deg);opacity:1;transition:transform .55s ${E} .6s,opacity .2s linear .6s}
.rv-on .h39-box,.rv-on .h39-tape,.rv-on .h39-lab{animation:none}
@keyframes h39-lab-fs{to{transform:rotate(-1.6deg);opacity:1}}
@media (prefers-reduced-motion:reduce){.h39-box,.h39-tape,.h39-lab,.h39-v.swap{transition:none!important;animation:none!important}}

/* phone: the text first, then the box, smaller; the route line and the handling marks drop, the label keeps the choice and the answer */
@media (max-width:860px){.h39h{grid-template-columns:1fr;gap:18px;min-height:0;padding:72px 16px 20px}
  .h39-tx h1{font-size:clamp(30px,8.6vw,40px)}
  .h39-tx .hlead .h39-more{display:none}
  .h39-tx .hcta{flex-wrap:nowrap}.h39-tx .hbtn{flex:1;padding:0 12px;min-height:48px}
  .h39-tx .hmicro{display:none}
  .h39-box{width:100%;aspect-ratio:auto;padding:24px 16px 20px}
  .h39-flap{display:none}
  .h39-lab{position:relative;inset:auto;width:auto;padding:12px 14px 10px}
  .h39-tape{height:24px}
  .h39-route,.h39-mark,.h39-bar{display:none}
  .h39-lab header b{font-size:17px}
  .h39-sz span{min-height:36px;font-size:14px}
  .h39-out{margin-top:8px;padding:8px 0}
  .h39-out dd{font-size:14px}
  .h39-price b{font-size:24px}}`,
  html:`${OPEN_GATE}
<div class="hf">${TOP(true)}
  <section class="h39h" id="h39">
    <div class="h39-tx">
      <span class="hkick rv">ארגז הובלות, מרכז והשרון</span>
      <h1 class="mv"><span>יודעים כמה זה עולה</span><b>עוד <em>לפני</em> הארגז הראשון</b></h1>
      <p class="hlead mv" style="--i:1">מסמנים על התווית את גודל הדירה, ורואים מי מגיע, באיזו משאית, לכמה זמן ובכמה. <span class="h39-more">אותו מחיר נכתב בהצעה, בלי תוספות ביום ההובלה.</span></p>
      <div class="hcta rv" style="--i:2"><a class="hbtn" href="#h39">לתיאום הובלה</a><a class="hbtn ghost" href="#h39">מה כלול במחיר</a></div>
      <div class="hmicro rv" style="--i:3"><span>ביטוח תכולה כלול</span><span>פירוק והרכבה של רהיטים</span><span>ארגזים בחינם</span></div>
    </div>
    <div class="h39-box" aria-label="ארגז הובלה עם תווית משלוח">
      <span class="h39-flap a" aria-hidden="true"></span><span class="h39-flap b" aria-hidden="true"></span>
      <span class="h39-tape" aria-hidden="true"></span>
      <div class="h39-mark" aria-hidden="true">
        <div><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 28V8M4 14l6-6 6 6M22 28V8M16 14l6-6 6 6"/></svg><small>למעלה</small></div>
        <div><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4h12l-1 9a5 5 0 0 1-10 0zM16 18v10M11 28h10"/></svg><small>שביר</small></div>
      </div>
      <form class="h39-lab" onsubmit="return false">
        <header><b>ארגז</b><span>תווית הובלה</span></header>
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
    </div>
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
  note:"**שחזור.** השראה: הדמואים של עדן ג'רמון שליאב שלח (20.12.2026): סרט המדידה של רצועה, פס הפילם של יום רגיל, כרטיס הטיסה של חותמת טרוול. נבנה מאפס, עם עסק אחר (הובלות, תחום שעוד לא היה לו רפרנס טוב במאגר). **מה הרעיון:** ההבטחה של העסק (מחיר ידוע מראש) הופכת לחפץ מהעולם שלו (ארגז ותווית משלוח), והמידע האמיתי כתוב עליו. החפץ לא מקשט: הוא עונה על השאלה הראשונה של הגולש ונותן לו פעולה ראשונה. **במה זה שונה ממה שיש:** h7 שואל שאלה ומחליף טקסט, h16 הוא טופס, h25 מחליף צילום של מוצר. כאן החפץ עצמו הוא הממשק, והכותרת מבטיחה בדיוק את מה שהתווית מראה. **מה לא לקחנו מהרפרנסים:** גלולה עם חץ בעיגול, תג עגול מסתובב, נקודה בסוף הכותרת, שורת מספרים. **הכותרת:** משפחה אחת, שורה ראשונה במשקל 400 ושנייה ב-700, ומילה אחת בצבע הסלוטייפ, כי הצבע בא מהחפץ. **הכותרת והפסקה גלויות מהפריים הראשון** ונכנסות בתזוזה בלבד (heroes.md, 20.12.2026); הארגז עולה, הסלוטייפ נמתח עליו, והתווית נלחצת למקום. **הבחירה בתווית** היא כפתורי רדיו אמיתיים, נגישים במקלדת, והתשובה ב-aria-live. מספר שהשתנה נכנס מלמטה כמו שורה חדשה שהודפסה. **בפרויקט:** המספרים מהמחירון של הלקוח, אחרי שהוא אישר אותם בכתב; בלי מחירון אמיתי לא בונים את ההירו הזה. **בטלפון** הטקסט קודם, הארגז קטן יותר, ובתווית נשארות רק הבחירה והתשובה." + NOTE_TAIL
},
{
  id:"h40", cat:"hero", name:"הירו הכותרת שנבנית סביב הדיוקן", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"דיוקן של בעל העסק ממלא את גובה ההירו, והכותרת לא יושבת לידו אלא נבנית סביבו: המילה הראשונה ענקית ליד הראש, והשנייה חוצה את הגוף מלפנים, בצבע. הפנים אף פעם לא מכוסות. בגלילה שתי המילים נפרדות לאט לכיוונים הפוכים, והדיוקן מתקרב מעט, כך שנוצר עומק.",
  when:"עסק שהוא אדם אחד, והכותרת קצרה ושייכת לו: מאמן כושר, עורכת דין, מטפלת, יועץ, שף פרטי, מדריכת טיולים. דורש דיוקן מקצועי על רקע אחיד וכהה, והכותרת בשתי מילים עד ארבע. מתי לא: צוות, צילום עם רקע עמוס (המילים לא נקראות עליו), או כותרת ארוכה; אז h27 או h3.",
  libs:[],
  css:`${FRAME_CSS}${MOVE_CSS}
/* the section takes the exact tone of the photo's backdrop, so the portrait has no edge */
.h40h{--back:#5c6265;--p:0;position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto 1fr auto;min-height:min(88vh,820px);
  padding:96px clamp(20px,4vw,56px) 40px;background:var(--back);color:#fff;overflow:hidden;isolation:isolate}
.h40-ph{position:absolute;inset-block:0;inset-inline-start:55%;translate:50% 0;height:100%;aspect-ratio:3/4;z-index:0;
  transform:scale(calc(1 + var(--p) * .05));transform-origin:50% 100%}
/* sides and bottom dissolve into the backdrop: no straight cut line in the middle of the section (heroes.md, cut portrait) */
.h40-ph img{width:100%;height:100%;object-fit:cover;object-position:50% 0;display:block;
  -webkit-mask-image:linear-gradient(to top,transparent 0,#000 34%),linear-gradient(to right,transparent,#000 14%,#000 86%,transparent);-webkit-mask-composite:source-in;
  mask-image:linear-gradient(to top,transparent 0,#000 34%),linear-gradient(to right,transparent,#000 14%,#000 86%,transparent);mask-composite:intersect}
.h40-ph{transition:opacity .9s ${E},transform .2s linear}
.open-anim .h40-ph{opacity:0;animation:h40-fs 0s 2.5s forwards}
.is-in .h40-ph{opacity:1}
.rv-on .h40-ph{animation:none}
@keyframes h40-fs{to{opacity:1}}
.hf-h40 .hf-top{color:#fff}
/* one shade over the portrait and the backdrop together: the lower body darkens with the section, so word two reads and no edge appears */
.h40h::after{content:"";position:absolute;inset:0;z-index:0;pointer-events:none;background:linear-gradient(to bottom,transparent 40%,rgba(26,29,31,.84) 86%)}
.h40-k{grid-column:1 / -1;position:relative;z-index:2;font-size:15px;font-weight:600;opacity:.85}
/* the headline is the composition: word one beside the head, word two in front of the body */
.h40h h1{grid-column:1 / -1;grid-row:2;position:relative;z-index:1;margin:0;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;align-items:center;
  font-size:clamp(64px,min(11vw,19vh),210px);line-height:.88;letter-spacing:-.02em}
.h40-w1{grid-column:1;grid-row:1;justify-self:start;align-self:start;margin-top:.12em;font-weight:400;color:#f4f1ea;--mx:24px;--my:0px;
  translate:calc(var(--p) * 60px) 0}
.h40-w2{grid-column:1 / -1;grid-row:2;justify-self:end;align-self:end;margin-bottom:.06em;font-weight:700;color:var(--hot,#ffb067);position:relative;z-index:2;--mx:-24px;--my:0px;
  translate:calc(var(--p) * -60px) 0}
.h40-w1,.h40-w2{display:block}
.h40-foot{grid-column:1;grid-row:3;position:relative;z-index:3;display:grid;gap:16px;max-width:24rem}
.h40-foot .hlead{opacity:.9}
.h40h .hbtn{background:var(--hot,#ffb067);color:#1d1a16}
.h40h .hbtn.ghost{background:none;color:#fff}
@media (prefers-reduced-motion:reduce){.h40-ph{transition:none!important}.h40-w1,.h40-w2{translate:none!important}}

/* phone: word one above the head, the portrait, word two across the body, then the line and the buttons */
@media (max-width:860px){.h40h{grid-template-columns:1fr;grid-template-rows:auto auto 1fr auto;min-height:min(100svh,860px);padding:72px 16px 24px}
  .h40-ph{inset-block:auto 0;height:74%;inset-inline-start:50%}
  .h40h::after{background:linear-gradient(to bottom,transparent 36%,rgba(26,29,31,.88) 74%)}
  .h40h h1{grid-row:2 / 4;grid-template-columns:1fr;grid-template-rows:auto 1fr;font-size:clamp(56px,19vw,92px)}
  .h40-w1{grid-column:1;justify-self:center;margin-top:.04em}
  .h40-w2{grid-column:1;justify-self:center;margin-bottom:.1em}
  .h40-foot{grid-row:4;max-width:none}
  .h40-foot .hlead .h40-more{display:none}
  .h40-foot .hcta{flex-wrap:nowrap}.h40-foot .hbtn{flex:1;padding:0 12px;min-height:48px}}`,
  html:`${OPEN_GATE}
<div class="hf hf-h40">${TOP(true)}
  <section class="h40h" id="h40">
    <div class="h40-ph"><img src="../assets/media/team/p1.webp" alt="עידו לוי, מאמן כושר אישי, עם ידיים שלובות" fetchpriority="high" decoding="async"></div>
    <span class="h40-k rv">עידו לוי, מאמן כושר אישי, השרון</span>
    <h1><span class="h40-w1 mv">האימון</span> <span class="h40-w2 mv">מגיע אליך</span></h1>
    <div class="h40-foot">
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
  note:"**שחזור.** השראה: נגה רביב (דמו של עדן ג'רמון), אבן הגליל וגודאורי, שליאב שלח (20.12.2026): הכותרת והדמות באותו מרחב ולא זו ליד זו. נבנה מאפס עם דיוקן מהמאגר וקופי בדיוני. **במה זה שונה ממה שיש:** h27 שם את הדיוקן בעמודה ליד הטקסט; h20 שם שם ענק על צילום מלא; h37 ו-g64 מכניסים מילה בין מוצר לרקע עם חיתוך. כאן אין חיתוך: הכותרת עצמה (h1 אמיתי, לא תמונה) נבנית סביב הראש והגוף, וזה עובד עם כל דיוקן על רקע אחיד. **הכלל שלא מתפשר:** הפנים לא מכוסות אף פעם (מבחן ההירו, self-review 5); המילה השנייה חוצה את הגוף מתחת לכתפיים. **הקריאות:** הרקע של הסקשן הוא בדיוק הגוון של רקע הצילום, והצילום נמס לרקע בצדדים ובתחתית, כך שאין קו חיתוך באמצע הסקשן, והמילה השנייה יושבת בעיקר על האזור שנמס. בפרויקט מודדים את הניגודיות של המילה הצבעונית על הנקודה הבהירה ביותר מתחתיה (image-contrast). **משקלים:** משפחה אחת, המילה הראשונה 400 והשנייה 700 בצבע. **הכותרת והפסקה גלויות מהפריים הראשון** ונכנסות בתזוזה בלבד: המילים מחליקות זו אל זו, והדיוקן נחשף. **בגלילה** המילים נפרדות 60 פיקסלים לכיוונים הפוכים והדיוקן מתקרב ב-5%, רק כשתנועה מותרת. **בטלפון** המילה הראשונה מעל הראש, הדיוקן באמצע והמילה השנייה חוצה את הגוף, כמו בנגה רביב. **בפרויקט:** דיוקן מקצועי על רקע אחיד וכהה מספיק לטקסט לבן; צילום על רקע עמוס לא מתאים." + NOTE_TAIL
}
];
