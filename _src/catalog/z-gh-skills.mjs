// מחקר הסקילים מגיטהאב (1.12.2026, סעיף ד בהצעה שהמנכ"ל העביר). דפוס שלא היה במאגר:
// טאבים עם מחוון שהוא עותק של הרשימה שנחתך ב-clip-path.
// נבדק ונדחה: קרוסלה עם ::scroll-marker. בכרום 156 בגלילה מימין לשמאל :target-current מסמן תמיד את הנקודה
// האחרונה (נבדק 1.12.2026 בדפדפן אמיתי: בטעינה, בגלילה ובאמצע). נכון רק אחרי לחיצה על נקודה. לא לעברית עד שיתוקן.
// נכתב מאפס מתיעוד MDN ו-Chrome. בלי קוד, טקסט או תמונות מהריפואים. הקופי בדיוני, התמונות מהמאגר שלנו.

const E = "cubic-bezier(.2,.6,.2,1)";
const R = "../assets/media/real/s13/";

export default [
{
  id:"b154", cat:"behavior", name:"טאבים שהגלולה שלהם צובעת את הטקסט בדיוק בקצה", tech:"CSS clip-path · JS · tablist ARIA", status:"ממתין", runway:false,
  desc:"שורת טאבים בגלולה. הטאב הנבחר מסומן במשטח בצבע המבטא שמחליק אל הטאב הבא, והטקסט מתחלף לצבע ההפוך בדיוק בקו של המשטח, גם באמצע מילה. אין כאן מחוון שזז מתחת לטקסט: יש עותק שני של כל הרשימה, צבוע במבטא, שנחתך ב-clip-path לגודל של הטאב הנבחר. המעבר הוא transition על clip-path, ולכן לחיצה מהירה על כמה טאבים ברצף לא קופצת אלא ממשיכה מהמקום שבו המשטח נמצא.",
  when:"מעבר בין שלוש עד חמש קטגוריות באותו סקשן: שירותים, תפריט, מסלולי מחיר (חודשי או שנתי), סוגי מוצרים. מתי לא: יותר מחמישה טאבים או שמות ארוכים (הגלולה נשברת לשתי שורות בטלפון), וניווט בין עמודים (שם קישורים, לא tablist).",
  note:"**למה עותק ולא מחוון.** מחוון רגיל יושב מאחורי הטקסט, והטקסט מחליף צבע בבת אחת כשהטאב נבחר, כך שיש רגע שבו טקסט כהה יושב על משטח כהה. כאן הטקסט הבהיר הוא חלק מהעותק, ולכן הוא תמיד חתוך בדיוק עם המשטח. **RTL:** ה-inset של clip-path הוא פיזי (למעלה, ימין, למטה, שמאל), אבל הוא מחושב מ-offsetLeft ומהרוחב, שנמדדים על המסך, ולכן אותו קוד נכון בעברית ובאנגלית. החצים במקלדת עוברים לפי הכיוון: בעברית חץ שמאלה הוא הטאב הבא. **נגישות:** רשימה אחת אמיתית עם role=tab, aria-selected ו-roving tabindex; העותק aria-hidden ו-inert, ולא נלחץ. Home ו-End עוברים לקצוות. **תנועה:** transition ולא keyframes, כי טאבים נלחצים שוב ושוב (engine/motion.md 2ב). reduced-motion: בלי מעבר, המשטח קופץ. **בלי JS:** אין גלולה, כל הפאנלים מוצגים אחד מתחת לשני. **שינוי גודל:** ResizeObserver ו-fonts.ready מחשבים מחדש, בלי מעבר. שחזור, השראה: הדפוס מתואר בסקיל animate של emilkowalski/skills (MIT); נכתב מחדש מתיעוד clip-path ב-MDN.",
  libs:[],
  css:`.tci{max-width:min(880px,100%);margin-inline:auto}
.tci-bar{display:none;margin-block-end:clamp(24px,3vw,40px);overflow-x:auto;scrollbar-width:none}
.tci-bar::-webkit-scrollbar{display:none}
.tci.on .tci-bar{display:block}
.tci-in{position:relative;inline-size:max-content;margin-inline:auto}
.tci-list{display:flex;gap:4px;padding:6px;margin:0;border-radius:999px;background:color-mix(in srgb,var(--ink) 7%,var(--bg))}
.tci-list button,.tci-ghost span{min-block-size:48px;padding:0 clamp(16px,2vw,24px);border:0;border-radius:999px;font:inherit;font-size:16px;font-weight:600;line-height:48px;white-space:nowrap}
.tci-list button{background:none;color:var(--ink);cursor:pointer}
.tci-list button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.tci-ghost{position:absolute;inset:0;display:flex;gap:4px;padding:6px;border-radius:999px;background:var(--accent);color:var(--bg);pointer-events:none;
  clip-path:inset(var(--t,6px) var(--r,0px) var(--b,6px) var(--l,0px) round 999px);transition:clip-path .32s ${E}}
.tci-ghost span{display:block}
.tci.snap .tci-ghost{transition:none}
.tci-panel{display:grid;grid-template-columns:1fr 1fr;gap:clamp(20px,3vw,40px);align-items:center}
.tci-panel + .tci-panel{margin-block-start:clamp(32px,4vw,56px)}
.tci.on .tci-panel + .tci-panel{margin-block-start:0}
.tci-panel[hidden]{display:none}
.tci-panel img{display:block;inline-size:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--r)}
.tci-panel h3{margin:0 0 12px;font-size:clamp(24px,2.4vw,32px);font-weight:700;line-height:1.2}
.tci-panel p{margin:0;font-size:18px;line-height:1.65;color:var(--muted)}
@media (max-width:767px){
  .tci-panel{grid-template-columns:1fr}
  .tci-list button,.tci-ghost span{padding:0 14px}
}
@media (prefers-reduced-motion:reduce){.tci-ghost{transition:none}}`,
  html:`<div class="stage tight"><div class="tci">
  <div class="tci-bar"><div class="tci-in">
    <div class="tci-list" role="tablist" aria-label="תחומי העבודה של הסטודיו">
      <button type="button" role="tab" id="tci-t1" aria-controls="tci-p1" aria-selected="true">מטבחים</button>
      <button type="button" role="tab" id="tci-t2" aria-controls="tci-p2" aria-selected="false" tabindex="-1">חדרי רחצה</button>
      <button type="button" role="tab" id="tci-t3" aria-controls="tci-p3" aria-selected="false" tabindex="-1">סלונים</button>
      <button type="button" role="tab" id="tci-t4" aria-controls="tci-p4" aria-selected="false" tabindex="-1">פינות קריאה</button>
    </div>
    <div class="tci-ghost" aria-hidden="true" inert><span>מטבחים</span><span>חדרי רחצה</span><span>סלונים</span><span>פינות קריאה</span></div>
  </div></div>
  <section class="tci-panel" role="tabpanel" id="tci-p1" aria-labelledby="tci-t1" tabindex="0">
    <img src="${R}proj-c.webp" alt="מטבח אפור פתוח עם אי ארוך" loading="lazy">
    <div><h3>מטבח שעובדים בו, לא רק מצלמים</h3><p>מתכננים לפי הדרך שבה אתם מבשלים: איפה עומדים, מה צריך ביד, ואיפה מניחים את הקניות כשנכנסים הביתה.</p></div>
  </section>
  <section class="tci-panel" role="tabpanel" id="tci-p2" aria-labelledby="tci-t2" tabindex="0">
    <img src="${R}proj-b.webp" alt="פינת רחצה עם מראה עגולה וצמח" loading="lazy">
    <div><h3>חדר רחצה קטן שמרגיש גדול</h3><p>אור, מראה במקום הנכון ואחסון סגור. כל סנטימטר מקבל תפקיד, ושום דבר לא עומד על השיש.</p></div>
  </section>
  <section class="tci-panel" role="tabpanel" id="tci-p3" aria-labelledby="tci-t3" tabindex="0">
    <img src="${R}proj-a.webp" alt="סלון כהה עם ספה רחבה ותאורה חמה" loading="lazy">
    <div><h3>סלון לערב, לא לתערוכה</h3><p>תאורה בשלוש שכבות, ספה שאפשר לשקוע בה וחומרים שלא מפחדים מילדים.</p></div>
  </section>
  <section class="tci-panel" role="tabpanel" id="tci-p4" aria-labelledby="tci-t4" tabindex="0">
    <img src="${R}room.webp" alt="פינת קריאה עם כורסה ומדפי ספרים" loading="lazy">
    <div><h3>פינה אחת שקטה בבית</h3><p>כורסה, מנורה ומדף. מספיק מטר וחצי ליד חלון כדי שיהיה מקום לשבת עם ספר.</p></div>
  </section>
</div></div>`,
  js:`document.querySelectorAll(".tci").forEach(root=>{
  const list=root.querySelector(".tci-list"),ghost=root.querySelector(".tci-ghost");
  const tabs=[...list.querySelectorAll("[role=tab]")],panels=tabs.map(t=>root.querySelector("#"+t.getAttribute("aria-controls")));
  let ready=false,cur=Math.max(0,tabs.findIndex(t=>t.getAttribute("aria-selected")==="true"));
  // העותק נחתך לגבולות הטאב הנבחר. offsetLeft והרוחב נמדדים על המסך, ולכן החישוב נכון גם בעברית
  function clip(){
    const t=tabs[cur],W=list.offsetWidth,H=list.offsetHeight;
    ghost.style.setProperty("--t",t.offsetTop+"px");
    ghost.style.setProperty("--b",(H-t.offsetTop-t.offsetHeight)+"px");
    ghost.style.setProperty("--l",t.offsetLeft+"px");
    ghost.style.setProperty("--r",(W-t.offsetLeft-t.offsetWidth)+"px");
  }
  function snap(){root.classList.add("snap");clip();requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove("snap")));}
  function select(i,focus){
    cur=(i+tabs.length)%tabs.length;
    tabs.forEach((t,k)=>{const on=k===cur;t.setAttribute("aria-selected",String(on));t.tabIndex=on?0:-1;panels[k].hidden=!on;});
    clip();
    if(focus)tabs[cur].focus();
    else if(ready)tabs[cur].scrollIntoView({block:"nearest",inline:"nearest"}); // בטלפון הטאב הנבחר נכנס לפס
  }
  tabs.forEach((t,i)=>t.addEventListener("click",()=>select(i,false)));
  list.addEventListener("keydown",e=>{
    const rtl=getComputedStyle(list).direction==="rtl";
    const map={ArrowLeft:rtl?1:-1,ArrowRight:rtl?-1:1};
    if(e.key in map){e.preventDefault();select(cur+map[e.key],true);}
    else if(e.key==="Home"){e.preventDefault();select(0,true);}
    else if(e.key==="End"){e.preventDefault();select(tabs.length-1,true);}
  });
  root.classList.add("on");
  select(cur,false);ready=true;snap();
  new ResizeObserver(snap).observe(list);
  if(document.fonts)document.fonts.ready.then(snap);
});`,
},
];
