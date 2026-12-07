// Framer, קבוצה א: מהלך אחד שחסר במאגר, מתוך תבנית Framer שנבחנה ב-7.12.2026 (שיטת "קוצרים מפריימר" של זיב).
// נבנה מאפס מרשימת התנהגויות בלבד (מה הרכיב עושה), בלי להעתיק קוד, טקסט או תמונה מהתבנית. מדיה של המאגר בלבד.
// המהלך השני שנבחן שם, טקסט שנכנס מילה-מילה מטשטוש, כבר קיים במאגר כ-css30 ולא נבנה שוב.

const R = "../assets/media/real/";
const P = [
  ["s14/baker-hands", 1100, 1320, "אופה לש כיכר"],
  ["s11/cones-yellow", 1400, 1050, "שלושה גביעי גלידה על צהוב"],
  ["s13/proj-a", 1800, 1200, "סלון כהה עם חלון גדול"],
  ["s06/dancers", 1500, 1212, "חברים רוקדים בפסטיבל"],
  ["s15/hero-glass", 1100, 1375, "כוס קוקטייל על שולחן שיש"],
  ["s12/hero-window", 1100, 1100, "שלושה חברים בחלון קרוואן"],
  ["s07/hero-posters", 1100, 1375, "כרזות דפוס בשחור לבן"],
  ["s14/hero-bread", 1600, 1333, "כיכרות לחם על עץ"],
];
const FIGS = P.map(([s, w, h, a]) =>
  `<figure class="tg-i"><img src="${R}${s}.webp" width="${w}" height="${h}" alt="${a}" loading="lazy" decoding="async" draggable="false"></figure>`
).join("\n      ");

export default [
{
  id:"b163", cat:"behavior", name:"רצועת תמונות מוטה שזורמת, נגררת ביד ועוקבת אחרי הגלילה", tech:"CSS · JS · Pointer Events", status:"ממתין", runway:false,
  desc:"שורת תמונות אינסופית בהטיה קלה שזורמת לבד. גוללים למטה והיא מאיצה לרגע, גוללים למעלה והיא מתהפכת. תופסים אותה ביד (עכבר או אצבע) וגוררים, ובשחרור היא ממשיכה בתנופה ונרגעת חזרה לקצב שלה. עכבר שעומד עליה עוצר אותה בעדינות.",
  when:"תיק עבודות, גלריית אווירה, מוצרים בקולקציה, צילומי מקום (מסעדה, סטודיו, אירועים), שורת לקוחות עם תמונות. מתאים כמעט לכל עסק שיש לו 6 תמונות טובות. מתי לא: תמונות שחייבים לקרוא בהן טקסט, כי הן בתנועה מתמדת ובזווית; ולא יותר מרצועה נעה אחת בעמוד.",
  note:"**שחזור.** השראה: תבנית Framer שנבחנה ב-7.12.2026 (רכיב רצועת תמונות). נבנה מאפס מרשימת ההתנהגויות בלבד. **במה זה שונה ממה שיש:** lm8 מוטה ונגרר עם הגלילה אבל אי אפשר לתפוס אותו ביד, ו-b42 מגיב למהירות הגלילה אבל ישר ובלי גרירה. g06 נגרר עם תנופה אבל לא זורם לבד ולא אינסופי. כאן שלושתם יחד ברצועת תמונות. **איך:** מיקום אחד בפיקסלים (x) שמתעדכן בכל פריים ונגלל במודולו של רוחב קבוצה אחת, כך שאין קפיצה. המהירות רודפת אחרי יעד (בסיס כפול כיוון הגלילה, ועוד דחיפה שדועכת), ולכן כל שינוי חלק. **גרירה:** נתפסת רק אחרי 6 פיקסלים, ואז לחיצה לא נורית; `touch-action:pan-y` משאיר לטלפון את הגלילה האנכית, והאצבע תופסת רק תנועה לרוחב. **חיתוך:** `overflow-x:clip` על הסקשן, אחרת העמוד שמייבא נגלל הצידה (כמו ב-lm8). `direction:ltr` על המסילה, אחרת בעמוד עברי היא מתיישרת לימין ופותחת חור (כמו ב-b42). **הפחתת תנועה:** אין זרימה, אין תנופה ואין תגובה לגלילה; גרירה ביד נשארת, כי היא תנועה שהגולש יזם. הלולאה עוצרת כשהרצועה מחוץ למסך או כשהלשונית מוסתרת.",
  libs:[],
  css:`.tg{overflow-x:clip;padding-block:clamp(40px,7vw,96px);display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(28px,4vw,56px)}
.tg-t{display:grid;gap:12px;justify-items:center;text-align:center;padding-inline:clamp(20px,5vw,72px)}
.tg-k{margin:0;font-size:15px;font-weight:700;letter-spacing:.04em;color:var(--accent)}
.tg-t h2{margin:0;font-size:var(--fs-demo);font-weight:800;line-height:1.1;max-width:18ch}
.tg-t p{margin:0;max-width:46ch;opacity:.75}
/* ההטיה על עוטף רחב מהמסך, כך שהפינות המוטות לא חושפות את הקצה */
.tg-tilt{min-width:0;transform:rotate(-4deg);width:calc(100% + 160px);margin-inline:-80px;padding-block:24px}
.tg-view{overflow:hidden;cursor:grab;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.tg-view.is-drag{cursor:grabbing}
/* ltr על המסילה: בעמוד עברי רצועה ברוחב max-content מתיישרת לימין והלולאה פותחת חור */
.tg-track{direction:ltr;display:flex;width:max-content;will-change:transform}
.tg-set{display:flex;gap:clamp(12px,1.6vw,24px);padding-inline-end:clamp(12px,1.6vw,24px)}
.tg-i{margin:0;width:clamp(170px,22vw,320px);aspect-ratio:4/5;border-radius:18px;overflow:hidden;background:color-mix(in srgb,var(--ink) 8%,transparent)}
.tg-i img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;opacity:0;transition:opacity .9s cubic-bezier(.22,1,.36,1)}
.tg-i img.ok{opacity:1}`,
  html:`<section class="stage full tg" data-tg>
  <div class="tg-t">
    <p class="tg-k">מהסטודיו</p>
    <h2>כל מה שיצא מהידיים שלנו השנה</h2>
    <p>גררו את הרצועה כדי לעצור על תמונה, או פשוט תמשיכו לגלול.</p>
  </div>
  <div class="tg-tilt">
    <div class="tg-view" role="region" aria-label="גלריית עבודות, אפשר לגרור לצדדים">
      <div class="tg-track">
        <div class="tg-set">
      ${FIGS}
        </div>
      </div>
    </div>
  </div>
</section>`,
  js:`(function(){
  const root=document.querySelector("[data-tg]");if(!root)return;
  const view=root.querySelector(".tg-view"),track=root.querySelector(".tg-track"),proto=track.firstElementChild;
  const still=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(hover:hover) and (pointer:fine)");
  root.querySelectorAll("img").forEach(i=>{if(i.complete)i.classList.add("ok");else i.addEventListener("load",()=>i.classList.add("ok"),{once:true});});
  let setW=0;
  function build(){
    [...track.children].slice(1).forEach(c=>c.remove());
    setW=proto.getBoundingClientRect().width;if(!setW)return;
    const need=Math.ceil(view.getBoundingClientRect().width/setW)+2;
    for(let i=1;i<need;i++){const c=proto.cloneNode(true);c.setAttribute("aria-hidden","true");c.querySelectorAll("img").forEach(m=>{m.alt="";m.classList.add("ok")});track.appendChild(c);}
  }
  build();
  let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(build,200);});
  // x בפיקסלים; base = פיקסלים לשנייה. כיוון 1 = זרימה שמאלה, הכיוון הטבעי לקריאה בעברית
  const base=42;let x=0,cur=0,dir=1,boost=0,vel=0,hover=false,drag=false,inView=false,raf=0,last=0;
  function wrap(){if(setW)x=((x%setW)-setW)%setW;}
  function paint(){wrap();track.style.transform="translate3d("+x.toFixed(2)+"px,0,0)";}
  function loop(now){
    raf=0;const dt=Math.min(.05,(now-(last||now))/1000);last=now;const f=Math.max(.06,dt*60);
    if(!still.matches){
      const target=hover?0:base*dir*(1+boost);
      cur+=(target-cur)*(1-Math.pow(.92,f));boost*=Math.pow(.92,f);
      if(!drag){x-=cur*dt;x+=vel*f;vel*=Math.pow(.94,f);if(Math.abs(vel)<.05)vel=0;}
    }
    paint();
    if(inView&&!document.hidden&&!still.matches)raf=requestAnimationFrame(loop);
  }
  function start(){if(!raf&&inView&&!document.hidden&&!still.matches){last=0;raf=requestAnimationFrame(loop);}}
  new IntersectionObserver(e=>{inView=e[0].isIntersecting;start();}).observe(root);
  document.addEventListener("visibilitychange",start);
  still.addEventListener("change",()=>{start();paint();});
  // גלילה: הכיוון מתהפך לפי כיוון הגלילה, ומהירות הגלילה נותנת דחיפה שדועכת
  let lastY=scrollY;
  addEventListener("scroll",()=>{const dy=scrollY-lastY;lastY=scrollY;if(!dy||still.matches)return;dir=dy>0?1:-1;boost=Math.min(4,boost+Math.abs(dy)*.02);},{passive:true});
  view.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&fine.matches)hover=true;});
  view.addEventListener("pointerleave",()=>{hover=false;});
  // גרירה: נתפסת רק אחרי 6 פיקסלים לרוחב, כדי שלחיצה תישאר לחיצה וגלילה אנכית בטלפון תישאר גלילה
  let down=false,px=0,py=0,moved=0,id=null;
  view.addEventListener("pointerdown",e=>{if(e.button>0)return;down=true;px=e.clientX;py=e.clientY;moved=0;id=e.pointerId;vel=0;});
  view.addEventListener("pointermove",e=>{
    if(!down||e.pointerId!==id)return;
    const dx=e.clientX-px,dy=e.clientY-py;
    if(!drag){if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(dy))return;drag=true;view.classList.add("is-drag");try{view.setPointerCapture(id)}catch(_){}}
    // ההטיה של 4 מעלות כמעט לא משנה את המרחק, ולכן הגרירה היא פשוט dx
    x+=dx;vel=still.matches?0:dx;moved+=Math.abs(dx);px=e.clientX;py=e.clientY;paint();
  });
  function up(){if(!down)return;down=false;if(drag){drag=false;view.classList.remove("is-drag");}start();}
  view.addEventListener("pointerup",up);view.addEventListener("pointercancel",up);
  view.addEventListener("click",e=>{if(moved>6){e.preventDefault();e.stopPropagation();moved=0;}},true);
  paint();
})();`
},
];
