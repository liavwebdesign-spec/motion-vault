// שני דפוסים מתוך חמשת ההירו שליאב שלח (3.12.2026): "הקומפוזיציות, התכשיטים... אחלה של רפרנסים לכיוונים שארצה לראות יותר בעתיד אצלנו".
// ליאב: "כן, לבנות". נבנה מאפס מהצילומים בלבד (w921 סולנו, w923 מקסטק, ומשאבים שנשמר כצילום פנימי), עם קופי בדיוני ומדיה של המאגר.
// h38: כרטיס צילום גדול עם הכותרת עליו ושני כרטיסי קהל לצדו. b155: שכבת תכשיטים, בשתי גרסאות (מכחול ענק; צורות ושביל מקווקו).

import { E, OPEN_GATE, REVEAL_JS, FRAME_CSS, TOP, NOTE_TAIL } from "./r-heroes.mjs";

const PIC = (f, alt, { pri = false, deco = false } = {}) =>
  `<img src="../assets/media/${f}" alt="${deco ? "" : alt}"${pri ? ' fetchpriority="high"' : ""} decoding="async">`;

export default [
{
  id:"h38", cat:"hero", name:"הירו כרטיס צילום ושני כרטיסי קהל", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"כרטיס צילום גדול ומעוגל, והכותרת יושבת עליו מעל הצללה רכה. לצדו שני כרטיסים קטנים זה מעל זה, אחד לכל קהל (למשל לבית ולעסקים), ולכל אחד כותרת, שתי שורות וכפתור משלו. הצילום נפתח מעט מהמרכז החוצה, והכרטיסים נכנסים אחריו.",
  when:"עסק עם שני קהלים שמגיעים לאותו אתר ורוצים דברים שונים: מתנות לבית ולחברות, מאפייה לבית ולבתי קפה, סטודיו לפרטיים ולארגונים, קייטרינג לאירוע פרטי ולכנס. כל קהל מוצא את הדלת שלו במסך הראשון. לא לעסק עם קהל אחד (שם h4 או h6), ולא ליותר משני קהלים: שלושה כרטיסים כבר נראים כמו תפריט.",
  libs:[],
  css:`${FRAME_CSS}
.h38h{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:16px;min-height:min(88vh,820px);padding:88px 24px 24px;background:var(--bg)}
/* the photo card: the headline sits on the photo, over a scrim that is darkest where the text is (visual-language.md, immersive) */
.h38-ph{position:relative;display:flex;flex-direction:column;justify-content:flex-end;gap:14px;min-height:0;padding:clamp(24px,3.2vw,48px);border-radius:24px;overflow:hidden;isolation:isolate;color:#fff;
  clip-path:inset(0 round 24px);transition:clip-path 1s ${E}}
.h38-ph>img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:50% 45%;transition:transform 1.4s ${E}}
.h38-ph::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to top,rgba(24,16,8,.74),rgba(24,16,8,.34) 48%,rgba(24,16,8,0) 78%)}
.h38-ph .hkick{opacity:.9}
.h38-ph h1{margin:0;max-width:15ch;font-size:clamp(36px,min(4.4vw,8vh),68px);line-height:1.06;font-weight:700;letter-spacing:-.01em;text-wrap:balance}
.h38-ph .hlead{max-width:42ch;opacity:.9}
/* the opening: the photo card opens a little from its center, the image settles from a slight zoom */
.open-anim .h38-ph{clip-path:inset(6% 4% round 24px);animation:h38-fs 0s 2.5s forwards}
.open-anim .h38-ph>img{transform:scale(1.06)}
.is-in .h38-ph{clip-path:inset(0 round 24px)}
.is-in .h38-ph>img{transform:none}
.rv-on .h38-ph{animation:none}
@keyframes h38-fs{to{clip-path:inset(0 round 24px)}}
/* the two audience cards: one light, one in the card tone, same corners as the photo */
.h38-aud{display:grid;grid-template-rows:1fr 1fr;gap:16px;min-height:0}
.h38-c{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto 1fr auto;column-gap:16px;row-gap:8px;padding:clamp(20px,2.2vw,32px);border-radius:24px;
  background:color-mix(in srgb,var(--accent) 7%,var(--bg))}
.h38-c+.h38-c{background:var(--card)}
.h38-c h2{grid-column:1;margin:0;font-size:clamp(22px,1.8vw,28px);line-height:1.15;font-weight:700}
.h38-c p{grid-column:1;margin:0;font-size:16px;line-height:1.55;color:var(--muted)}
.h38-c .h38-t{grid-column:2;grid-row:1 / 3;width:clamp(72px,6.4vw,104px);aspect-ratio:1;border-radius:18px;overflow:hidden}
.h38-t img{width:100%;height:100%;object-fit:cover;display:block}
.h38-pill{grid-column:1 / -1;justify-self:start;display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;background:var(--ink);color:var(--bg);
  font-size:16px;font-weight:600;text-decoration:none;transition:transform .18s ${E}}
.h38-c+.h38-c .h38-pill{background:var(--accent);color:var(--accent-ink)}
.h38-pill:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media (hover:hover) and (pointer:fine){.h38-pill:hover{transform:translateY(-2px)}}
@media (prefers-reduced-motion:reduce){.h38-ph,.h38-ph>img,.h38-pill{transition-duration:.01ms!important}}
/* phone: the photo with the headline first, then the two audiences side by side, title and button only, so both doors fit the first screen */
@media (max-width:860px){.h38h{grid-template-columns:1fr;gap:10px;min-height:0;padding:64px 16px 16px}
  .h38-ph{min-height:min(52svh,420px);padding:24px;border-radius:20px}
  .h38-ph h1{font-size:clamp(30px,8.4vw,40px)}
  .h38-ph .hlead{display:none}
  .h38-aud{grid-template-rows:none;grid-template-columns:1fr 1fr;gap:10px}
  .h38-c{grid-template-columns:1fr;grid-template-rows:none;align-content:space-between;gap:12px;padding:16px;border-radius:20px}
  .h38-c p,.h38-c .h38-t{display:none}
  .h38-c h2{font-size:18px}
  .h38-pill{justify-self:stretch;justify-content:center;min-height:44px;padding:0 10px;font-size:14px;white-space:nowrap}}`,
  html:`${OPEN_GATE}
<div class="hf">${TOP(true)}
  <section class="h38h" id="h38">
    <div class="h38-ph">
      ${PIC("real/s14/hero-bread.webp", "כיכרות לחם מחמצת טריות על משטח עץ במאפייה", { pri: true })}
      <span class="hkick rv">מאפיית שיפון, יפו</span>
      <h1 class="rv">לחם של בוקר, אפוי לפני שהעיר מתעוררת</h1>
      <p class="hlead rv">מחמצת של 36 שעות, קמח טחון באבן ותנור עצים. יוצא מהמאפייה כל בוקר בחמש וחצי.</p>
    </div>
    <div class="h38-aud">
      <article class="h38-c rv" style="--i:3">
        <h2>לבית</h2>
        <p>סל לחמים ומאפים שמגיע עד הדלת בשישי בבוקר, או איסוף מהמאפייה.</p>
        <span class="h38-t">${PIC("real/s14/croissants.webp", "", { deco: true })}</span>
        <a class="h38-pill" href="#h38">להזמנה לשישי</a>
      </article>
      <article class="h38-c rv" style="--i:4">
        <h2>לבתי קפה ומסעדות</h2>
        <p>אספקה יומית לפי הזמנה קבועה, עם מחירון סיטונאי ותיאום מול השף.</p>
        <span class="h38-t">${PIC("real/s14/cafe-window.webp", "", { deco: true })}</span>
        <a class="h38-pill" href="#h38">לתיאום אספקה</a>
      </article>
    </div>
  </section>
</div>`,
  js:`${REVEAL_JS}
enter(document.getElementById("h38"));`,
  note:"**שחזור.** השראה: w921 (סולנו, מתנות), כרטיס צילום גדול עם הכותרת עליו ושני כרטיסי קהל לצדו. נבנה מאפס מהצילום בלבד, עם קופי בדיוני ומדיה של המאגר. **במה זה שונה ממה שיש:** h4 הוא צילום על כל המסך עם כותרת אחת, h6 הוא בנטו של כרטיסי תוכן בלי פנייה לקהל, ו-h7 מפצל את המסך לטקסט ולצילום. כאן המסך הראשון מחלק את המבקרים לשני קהלים, וכל קהל מקבל כפתור משלו. **השפה:** אותן פינות (24) לצילום ולכרטיסים, כפתור גלולה בכל כרטיס, כרטיס אחד בהיר ואחד בגוון הכרטיס, כך ששני הקהלים נבדלים בלי מסגרות ובלי קווים. **הקריאות:** הכותרת על הצילום, מעל הצללה שהכי כהה בתחתית, איפה שהטקסט יושב; בפרויקט בודקים את הקונטרסט על הנקודה הבהירה ביותר שמתחת לטקסט. **הכפתורים** הם קישורים אמיתיים לשני עמודים שונים, ולכן אין כפתור ראשי בכרטיס הצילום: הוא מספר, הכרטיסים מנתבים. **הפתיחה:** הכרטיס נפתח מעט מהמרכז החוצה והצילום מתיישב מזום קטן, הטקסט עולה, ואחריו שני הכרטיסים. **בטלפון** הצילום עם הכותרת למעלה, המשפט המשני יורד, ושני הכרטיסים יושבים זה לצד זה עם הכותרת והכפתור בלבד, כך ששתי הדלתות במסך הראשון." + NOTE_TAIL
},
{
  id:"b155", cat:"behavior", name:"שכבת תכשיטים מאחורי ההירו", tech:"SVG · CSS · JS", status:"ממתין", runway:false,
  desc:"שכבה דקורטיבית שיושבת מאחורי הכותרת והוויז'ואל, בשתי גרסאות. בראשונה, קו מכחול רך וענק מצטייר פעם אחת מאחורי המוצר. בשנייה, צורות קטנות (כוכב, משולש, חלק פאזל, קו גלי) מפוזרות בפינות, ושביל מקווקו בלולאה מצטייר ביניהן כמו ציור יד. הכל נכנס פעם אחת עם ההירו ונשאר במקום.",
  when:"עיצוב שמרגיש יבש וצריך עניין, או הירו עם חלל ריק שצריך לסגור את הקומפוזיציה. המכחול לאתר בוגר עם מוצר או אובייקט אחד (בית ספר, טכנולוגיה, מוצר יוקרה). הצורות והשביל לאתר משחקי וחם: ילדים, סדנאות, חינוך, קהילה, אוכל. מתי לא: חנות, טופס, מחירים או צ'קאאוט (אפס תכשיטים באזור פעולה), מסך שכבר עמוס, או לצד מהלך דקורטיבי אחר באותו מסך.",
  libs:[],
  css:`${FRAME_CSS}
.jw{display:grid;gap:24px}
.jw .hf{min-height:min(78vh,700px)}
/* the stacking that keeps the jewels behind the content (anti-pattern a08): the layer is absolute at z 0, the content is relative at z 1 */
.jw-in{position:relative;isolation:isolate;display:grid;align-items:center;min-height:inherit;padding:96px clamp(20px,5vw,72px) 48px}
.jw-deco{position:absolute;inset:0;z-index:0;pointer-events:none;overflow:hidden}
.jw-deco svg{position:absolute;overflow:visible}
.jw-tx{position:relative;z-index:1;display:grid;gap:18px;align-content:center}
.jw-tx h3{margin:0;font-size:clamp(34px,min(4.6vw,8vh),68px);line-height:1.06;font-weight:800;letter-spacing:-.01em;text-wrap:balance}

/* ---- A: the giant brush stroke behind the headline and the product ---- */
.jwa{grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(20px,4vw,56px);background:var(--bg)}
.jwa .jw-tx{max-width:32rem}
.jwa-pd{position:relative;z-index:1;justify-self:center;width:min(100%,340px);aspect-ratio:4/5}
.jwa-pd img{width:100%;height:100%;object-fit:contain;display:block}
.jw-brush{inset-inline-end:-6%;top:6%;width:112%;height:88%}
.jw-brush path{fill:none;stroke:color-mix(in srgb,var(--accent) 16%,var(--bg));stroke-width:150;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}

/* ---- B: scattered shapes and a hand-drawn dashed loop ---- */
.jwb{justify-items:center;text-align:center;background:color-mix(in srgb,var(--accent) 6%,var(--bg))}
.jwb .jw-tx{justify-items:center;max-width:36rem}
.jwb .hcta{justify-content:center}
.jw-sh{fill:var(--accent);stroke:var(--accent);stroke-width:6;stroke-linejoin:round}
.jw-sh.soft{fill:color-mix(in srgb,var(--accent) 40%,var(--bg));stroke:color-mix(in srgb,var(--accent) 40%,var(--bg))}
.jw-sq{fill:none;stroke:color-mix(in srgb,var(--accent) 60%,var(--bg));stroke-width:9;stroke-linecap:round}
.jw-star{inset-inline-start:7%;top:16%;width:clamp(44px,4.6vw,72px)}
.jw-puz{inset-inline-end:8%;top:13%;width:clamp(52px,5vw,80px);transform:rotate(-12deg)}
.jw-tri{inset-inline-end:11%;bottom:12%;width:clamp(40px,4vw,64px);transform:rotate(18deg)}
.jw-wave{inset-inline-start:9%;bottom:16%;width:clamp(90px,9vw,140px)}
/* the loop runs across the top, from the star to the puzzle piece, above the kicker: never through the text and never near the buttons */
.jw-loop{inset-inline:10%;top:4%;width:80%;height:18%}
.jw-loop .dash{fill:none;stroke:var(--ink);stroke-opacity:.4;stroke-width:2.5;stroke-linecap:round;stroke-dasharray:7 11}
.jw-loop .rev{fill:none;stroke:#fff;stroke-width:8;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0}

/* ---- one entrance, then still. No idle loop: a loop would need a pause control ---- */
.open-anim .jw-brush path,.open-anim .jw-loop .rev{stroke-dashoffset:1;animation:jw-draw 0s 2.5s forwards}
.is-in .jw-brush path{stroke-dashoffset:0;transition:stroke-dashoffset 1.5s ${E} .15s}
.is-in .jw-loop .rev{stroke-dashoffset:0;transition:stroke-dashoffset 1.6s ${E} .45s}
.jw-pop{transform-box:fill-box;transform-origin:center;transition:opacity .6s ${E},scale .6s ${E}}
.open-anim .jw-pop{opacity:0;scale:.4;animation:jw-pop 0s 2.5s forwards}
.is-in .jw-pop{opacity:1;scale:1;transition-delay:calc(.2s + var(--d,0) * 120ms)}
.rv-on .jw-brush path,.rv-on .jw-loop .rev,.rv-on .jw-pop{animation:none}
@keyframes jw-draw{to{stroke-dashoffset:0}}
@keyframes jw-pop{to{opacity:1;scale:1}}
@media (prefers-reduced-motion:reduce){.jw-brush path,.jw-loop .rev,.jw-pop{transition:none!important}}

/* phone: the brush moves behind the product only; of the shapes, only the two that stay clear of the text remain */
@media (max-width:860px){.jw .hf{min-height:0}
  .jw-in{padding:72px 20px 32px}
  .jwa{grid-template-columns:1fr;gap:8px}
  .jwa-pd{width:min(64%,240px);grid-row:2}
  .jw-brush{inset-inline-end:-30%;top:auto;bottom:-4%;width:150%;height:56%}
  .jw-tx h3{font-size:clamp(30px,8.4vw,40px)}
  .jw-tx .hlead{display:none}
  .jw-puz,.jw-wave,.jw-loop{display:none}
  .jw-star{inset-inline-start:auto;inset-inline-end:6%;top:14%;width:32px}
  .jw-tri{display:none}
  .jwb .hcta{flex-wrap:nowrap;width:100%}.jwb .hcta .hbtn{flex:1;padding-inline:14px}}`,
  html:`${OPEN_GATE}
<div class="jw">
  <div class="hf">${TOP(true)}
    <section class="jw-in jwa" id="b155a">
      <div class="jw-deco" aria-hidden="true">
        <svg class="jw-brush" viewBox="0 0 1000 600" preserveAspectRatio="none"><path pathLength="1" d="M60 420 C 180 250, 330 170, 470 250 S 700 470, 820 330 S 930 120, 960 150"/></svg>
      </div>
      <div class="jw-tx">
        <span class="hkick rv">LUMA, בושם חדש</span>
        <h3 class="rv">ריח אחד שנשאר איתך מהבוקר עד הלילה</h3>
        <p class="hlead rv">תווי ענבר, תאנה ועץ ארז, בבקבוק זכוכית שממלאים מחדש.</p>
        <div class="hcta rv"><a class="hbtn" href="#b155a">לבחירת גודל</a><a class="hbtn ghost" href="#b155a">דוגמית בחינם</a></div>
      </div>
      <div class="jwa-pd rv" style="--i:1">${PIC("luma/t-2-06.webp", "בקבוק בושם זכוכית עם פקק זהב")}</div>
    </section>
  </div>
  <div class="hf">${TOP(true)}
    <section class="jw-in jwb" id="b155b">
      <div class="jw-deco" aria-hidden="true">
        <svg class="jw-loop" viewBox="0 0 800 160" preserveAspectRatio="none">
          <defs><mask id="jw-m" maskUnits="userSpaceOnUse" x="-20" y="-20" width="840" height="200"><path class="rev" pathLength="1" d="M20 110 C 80 30, 180 20, 210 70 C 235 115, 160 130, 150 90 C 140 50, 260 20, 400 36 S 640 90, 780 30"/></mask></defs>
          <path class="dash" mask="url(#jw-m)" d="M20 110 C 80 30, 180 20, 210 70 C 235 115, 160 130, 150 90 C 140 50, 260 20, 400 36 S 640 90, 780 30"/>
        </svg>
        <svg class="jw-star" viewBox="0 0 100 100"><path class="jw-sh jw-pop" style="--d:0" d="M50 6 L61 37 L94 38 L68 58 L77 90 L50 71 L23 90 L32 58 L6 38 L39 37 Z"/></svg>
        <svg class="jw-puz" viewBox="0 0 100 100"><path class="jw-sh soft jw-pop" style="--d:1" d="M12 30 H36 C 32 12, 64 12, 60 30 H86 V52 C 104 48, 104 80, 86 76 V90 H12 V72 C 30 76, 30 44, 12 48 Z"/></svg>
        <svg class="jw-tri" viewBox="0 0 100 100"><path class="jw-sh jw-pop" style="--d:2" d="M50 12 L90 84 H10 Z"/></svg>
        <svg class="jw-wave" viewBox="0 0 140 40"><path class="jw-sq jw-pop" style="--d:3" d="M6 24 Q 22 4, 38 20 T 70 20 T 102 20 T 134 18"/></svg>
      </div>
      <div class="jw-tx">
        <span class="hkick rv">סדנאות יצירה, גילאי 6 עד 10</span>
        <h3 class="rv">אחר צהריים אחד בשבוע שבו מותר ללכלך הכל</h3>
        <p class="hlead rv">קבוצות של שמונה ילדים, מדריכה אחת, וכל החומרים עלינו. נפגשים בסטודיו ביום שלישי.</p>
        <div class="hcta rv"><a class="hbtn" href="#b155b">להרשמה</a><a class="hbtn ghost" href="#b155b">שיעור ניסיון</a></div>
      </div>
    </section>
  </div>
</div>`,
  js:`${REVEAL_JS}
enter(document.getElementById("b155a"));
enter(document.getElementById("b155b"));`,
  note:"**שחזור.** השראה: w923 (מקסטק), קו מכחול אפור ענק מאחורי הכותרת והאובייקט, ומשאבים (צילום פנימי בלבד), צורות מפוזרות ושביל מקווקו מצויר. נבנה מאפס: הצורות, השבילים והקוד שלנו. **במה זה שונה ממה שיש:** g42 הוא קו ביד מתחת לכותרת, צמוד לטקסט. g263 מכניס צורות גיאומטריות כחלק מההרכב עצמו. כאן התכשיטים הם שכבה נפרדת מאחורי התוכן, שלא נוגעת בטקסט ובכפתורים. **החוקים (visual-language.md, תכשיטים):** אף תכשיט לא נראה כמו כפתור, אפס תכשיטים ליד אזור פעולה, ותכשיט מדבר באותה שפה כמו השאר: המכחול רך ועגול לצד מוצר מעוגל, הצורות עם פינות מעוגלות לצד כפתורים עגולים. **השביל המקווקו הוא איור, לא קו:** הוא מתעקל ועושה לולאה, אף פעם לא ישר, לא מפריד בין חלקים ולא צמוד לכותרת או לשם; הכלל נגד קווים ומפרידים לא נוגע בו. **השכבות (a08):** העטיפה עם `isolation:isolate`, שכבת התכשיטים `position:absolute; z-index:0; pointer-events:none; aria-hidden`, והתוכן `position:relative; z-index:1`. **הציור:** המכחול הוא נתיב אחד עם `pathLength=1` שמצטייר ב-`stroke-dashoffset`. השביל המקווקו לא יכול להצטייר ישירות (המקווקו כבר תופס את ה-dasharray), ולכן מתחתיו יש מסכה עם אותו נתיב מלא שמצטייר, והיא חושפת את המקווקו. הצורות קופצות פעם אחת בזו אחר זו. **פעם אחת ונשאר:** אין לולאה ואין ריחוף, כי תנועה שלא נגמרת דורשת כפתור עצירה, ואצלנו אין כפתורי עצירה. **בלי JS ובהפחתת תנועה:** הכל מצויר מההתחלה. **בטלפון** המכחול זז אל מאחורי המוצר, ומהצורות נשארים רק הכוכב והמשולש בפינות, הרחק מהטקסט. **צבע:** הכל מגוונים של צבע המבטא, כדי שהתכשיטים לא יתחרו בכפתור. **מינון:** סט אחד במסך, בהירו או בסקשן אחד באמצע העמוד, לא בכל סקשן." + NOTE_TAIL
},
];
