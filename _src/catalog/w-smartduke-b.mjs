// smartduke, קבוצה ב: קנבס, SVG ו-GSAP מתוך הרילים הציבוריים של העמוד (נצפו 6.12.2026).
// ליאב: "את כל התנועות האפשריות". נבנה מאפס מהצפייה בלבד: בלי קוד, טקסט, תמונה, שם מותג או שם מהלך מהמקור.
// b160 פחית צבע שמתנדנדת ומציירת, b161 עשן צבעוני בתוך האותיות, g286 ספר קופץ שנפתח בגלילה, g287 צוות סמנים שבונה סקשן.

const E = "cubic-bezier(.2,.6,.2,1)";
const H2 = (id, t) => `<h2 id="${id}">${t}</h2>`;
const SR = (sel) => `${sel}{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;

/* ---------- b160: swatches ---------- */
const PD_SW = [
  ["base", "הבסיס", ""],
  ["terra", "טרקוטה", "#b5532f"],
  ["olive", "זית", "#5f6e42"],
  ["night", "כחול לילה", "#1f3350"],
  ["mustard", "חרדל", "#b8861f"],
];

/* ---------- b161: smoke blobs inside the word ---------- */
const SM_BLOBS = [
  // cx, cy, r, colour, animation duration (s), delay (s)
  [220, 170, 190, "#ff6b4a", 13, 0],
  [470, 120, 170, "#ffd23f", 11, -3],
  [690, 210, 200, "#3fc1ff", 15, -6],
  [380, 270, 160, "#b25cff", 12, -2],
  [600, 90, 140, "#4fe0a0", 14, -8],
  [140, 300, 150, "#ff4fa3", 16, -5],
];

/* ---------- g286: the pop-up book spreads ---------- */
const PB = [
  { t: "מודדים את הגג", p: "יום אחד על הגג: שמש, רוח, משקל ומים. מכאן יודעים מה אפשר לשתול ואיפה.", s: "measure" },
  { t: "משרטטים את הגינה", p: "ערוגות, שבילים ופינת ישיבה על התוכנית, עם רשימת צמחים שמתאימה לגובה ולשמש.", s: "plan" },
  { t: "שותלים ומשקים", p: "שלושה ימי עבודה, השקיה בטפטוף על טיימר, וגינה שגדלה בלי שתצטרכו לזכור.", s: "plant" },
];
// each scene is a few standing layers, back to front; drawn in inline SVG with token colours
const PB_SCENE = {
  measure: [
    `<svg class="pb-pop" style="--h:78%" viewBox="0 0 200 160" aria-hidden="true"><path d="M10 160V70h44V40h52v30h40V20h44v140Z" fill="var(--pb-far)"/></svg>`,
    `<svg class="pb-pop" style="--h:52%" viewBox="0 0 200 110" aria-hidden="true"><path d="M0 110V44h70v-18h60v18h70v66Z" fill="var(--pb-mid)"/><rect x="18" y="58" width="16" height="16" rx="2" fill="var(--pb-paper)"/><rect x="92" y="40" width="16" height="16" rx="2" fill="var(--pb-paper)"/><rect x="164" y="58" width="16" height="16" rx="2" fill="var(--pb-paper)"/></svg>`,
    `<svg class="pb-pop" style="--h:30%" viewBox="0 0 200 60" aria-hidden="true"><rect x="20" y="22" width="160" height="22" rx="4" fill="var(--accent)"/><path d="M36 22v10M56 22v14M76 22v10M96 22v14M116 22v10M136 22v14M156 22v10" stroke="var(--pb-paper)" stroke-width="3"/></svg>`,
  ],
  plan: [
    `<svg class="pb-pop" style="--h:70%" viewBox="0 0 200 150" aria-hidden="true"><rect x="16" y="30" width="168" height="120" rx="6" fill="var(--pb-far)"/><path d="M40 60h50M40 80h80M40 100h36" stroke="var(--pb-paper)" stroke-width="5" stroke-linecap="round"/><circle cx="148" cy="84" r="20" fill="none" stroke="var(--pb-paper)" stroke-width="5"/></svg>`,
    `<svg class="pb-pop" style="--h:46%" viewBox="0 0 200 100" aria-hidden="true"><path d="M60 100V60" stroke="var(--pb-mid)" stroke-width="8"/><circle cx="60" cy="42" r="34" fill="var(--pb-mid)"/><path d="M140 100V70" stroke="var(--pb-mid)" stroke-width="6"/><circle cx="140" cy="56" r="24" fill="var(--pb-mid)"/></svg>`,
    `<svg class="pb-pop" style="--h:26%" viewBox="0 0 200 50" aria-hidden="true"><rect x="10" y="14" width="80" height="36" rx="4" fill="var(--accent)"/><rect x="110" y="14" width="80" height="36" rx="4" fill="var(--accent)"/></svg>`,
  ],
  plant: [
    `<svg class="pb-pop" style="--h:80%" viewBox="0 0 200 160" aria-hidden="true"><circle cx="150" cy="40" r="26" fill="var(--accent)"/><path d="M0 160c30-60 60-80 100-80s70 20 100 80Z" fill="var(--pb-far)"/></svg>`,
    `<svg class="pb-pop" style="--h:56%" viewBox="0 0 200 110" aria-hidden="true"><path d="M40 110V64M100 110V50M160 110V66" stroke="var(--pb-mid)" stroke-width="7"/><circle cx="40" cy="48" r="26" fill="var(--pb-mid)"/><circle cx="100" cy="32" r="32" fill="var(--pb-mid)"/><circle cx="160" cy="50" r="24" fill="var(--pb-mid)"/></svg>`,
    `<svg class="pb-pop" style="--h:28%" viewBox="0 0 200 50" aria-hidden="true"><g fill="var(--accent)"><circle cx="30" cy="20" r="10"/><circle cx="70" cy="14" r="10"/><circle cx="110" cy="22" r="10"/><circle cx="150" cy="12" r="10"/><circle cx="182" cy="24" r="9"/></g><path d="M30 30v20M70 24v26M110 32v18M150 22v28M182 33v17" stroke="var(--pb-mid)" stroke-width="4"/></svg>`,
  ],
};
const pbScene = (k) => `<div class="pb-scene">${PB_SCENE[k].join("")}</div>`;
const pbText = (i) => `<div class="pb-text"><span class="pb-n">שלב ${i + 1} מתוך ${PB.length}</span><h3>${PB[i].t}</h3><p>${PB[i].p}</p></div>`;

/* ---------- g287: the team ---------- */
const MC_TEAM = [
  ["נועה", "#c2410c"],
  ["איתי", "#0f766e"],
  ["מאיה", "#6d28d9"],
];
const mcCursor = ([n, c], i) => `<div class="mc-cur" style="--c:${c}" data-c="${i}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 2l15 9-7 1.6L8.6 20Z" fill="var(--c)" stroke="var(--card)" stroke-width="1.6" stroke-linejoin="round"/></svg><span>${n}</span></div>`;

export default [
{
  id:"b160", cat:"behavior", name:"פחית צבע שמתנדנדת ומציירת לולאות", tech:"Canvas 2D · מטוטלת דועכת · JS", status:"ממתין", runway:false,
  desc:"פחית צבע תלויה על חוט ומתנדנדת מעל משטח, ומטפטפת קו רציף של צבע. התנודה דועכת לאט, והקו נסגר ללולאות שהולכות וקטנות לכיוון המרכז עד שנוצר ציור שלם. בוחרים גוון בכפתורים, או מצב שני צבעים שבו שתי פחיות מציירות יחד צמה. כפתור אחד מתחיל ציור חדש.",
  when:"מותג שהמוצר שלו הוא צבע, דיו או תנועה: חנות צבעים, סטודיו לאמנות, סדנאות יצירה, מיתוג של מעצב גרפי, מוצר שמייצר דוגמאות. גם כסקשן ״איך זה נראה בפועל״ שהגולש משחק בו. מתי לא: באתר שמוכר שקט ורצינות (עורך דין, רפואה), או יותר מפעם אחת בעמוד. לא באותו עמוד עם b159, שגם הוא משחק בגוונים.",
  libs:[],
  css:`.pd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:clamp(24px,4vw,64px);align-items:center;padding:clamp(24px,4vw,56px) clamp(20px,4vw,56px)}
.pd-tx{display:grid;gap:16px;align-content:center}
.pd-tx h2{margin:0;font-size:clamp(30px,3.6vw,52px);line-height:1.08;font-weight:800;letter-spacing:-.01em;text-wrap:balance}
.pd-tx p{margin:0;max-width:44ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
.pd-sw{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;padding:0;list-style:none}
.pd-b{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 16px 8px 12px;border:1.5px solid color-mix(in srgb,var(--ink) 18%,transparent);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:border-color .25s,transform .2s ${E}}
.pd-b i{display:block;width:18px;height:18px;border-radius:50%;background:var(--sw)}
.pd-b:hover{transform:translateY(-2px)}
.pd-b[aria-pressed="true"]{border-color:var(--ink)}
.pd-b:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.pd-act{display:flex;flex-wrap:wrap;gap:12px;margin-top:4px}
.pd-go{display:inline-flex;align-items:center;min-height:48px;padding:12px 24px;border:0;border-radius:999px;background:var(--ink);color:var(--bg);font:inherit;font-size:16px;font-weight:700;cursor:pointer}
.pd-go:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.pd-art{position:relative;aspect-ratio:1;border-radius:28px;background:var(--card);overflow:hidden}
.pd-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
@media (max-width:760px){.pd{grid-template-columns:1fr}.pd-art{order:2}}`,
  html:`<div class="stage"><section class="pd" data-pd aria-labelledby="b160h">
  <div class="pd-tx">
    ${H2("b160h", "כל תנועה משאירה סימן")}
    <p>פחית אחת, חוט אחד וגוון שבחרתם. התנודה נחלשת לאט, והקו נסגר לציור שאף אחד לא יצייר שוב בדיוק כך.</p>
    <ul class="pd-sw" aria-label="גוון הצבע">
${PD_SW.map(([k, n, c], i) => `      <li><button class="pd-b" type="button" data-sw="${k}" aria-pressed="${i === 0}" style="--sw:${c || "var(--accent)"}"><i aria-hidden="true"></i>${n}</button></li>`).join("\n")}
    </ul>
    <div class="pd-act">
      <button class="pd-b pd-two" type="button" aria-pressed="false">שני צבעים יחד</button>
      <button class="pd-go" type="button">ציור חדש</button>
    </div>
  </div>
  <div class="pd-art"><canvas class="pd-cv" role="img" aria-label="קו צבע רציף שנסגר ללולאות קטנות והולכות, כמו טפטוף של פחית שמתנדנדת"></canvas></div>
</section></div>`,
  js:`(function(){
  const root=document.querySelector("[data-pd]");if(!root)return;
  const art=root.querySelector(".pd-art"),cv=root.querySelector(".pd-cv"),ctx=cv.getContext("2d");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sws=[...root.querySelectorAll("[data-sw]")],two=root.querySelector(".pd-two"),go=root.querySelector(".pd-go");
  const T_END=60,STEP=.045;               // זמן הציור כולו ביחידות של המטוטלת, וכמה מתקדמים בכל פריים
  let W=0,H=0,t=0,vis=false,raf=0,seed=1,P=null,cols=[];
  function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
  // צבע: "הבסיס" נקרא מהטוקן בזמן ריצה, השאר קבועים
  function swCol(b){return b.dataset.sw==="base"?(getComputedStyle(root).getPropertyValue("--accent").trim()||"#555"):b.style.getPropertyValue("--sw");}
  function pickCols(){
    const i=sws.findIndex(b=>b.getAttribute("aria-pressed")==="true"),a=swCol(sws[i]);
    cols=two.getAttribute("aria-pressed")==="true"?[a,swCol(sws[(i+2)%sws.length])]:[a];
  }
  // מטוטלת דועכת בשני צירים: שני תדרים קרובים זה לזה ופאזה אקראית, כך שכל ציור שונה
  function newParams(){P={f1:2+rnd()*.06,f2:3+rnd()*.06,f3:2+rnd()*.06,f4:2+rnd()*.06,p1:rnd()*6.28,p2:rnd()*6.28,p3:rnd()*6.28,p4:rnd()*6.28,d:.035+rnd()*.01};}
  function pt(tt,off){
    const k=Math.exp(-P.d*tt),R=Math.min(W,H)*.22;
    return[W/2+R*k*(Math.sin(P.f1*tt+P.p1+off)+Math.sin(P.f2*tt+P.p2)),H/2+R*k*(Math.sin(P.f3*tt+P.p3)+Math.sin(P.f4*tt+P.p4+off))];
  }
  function seg(a,b,c){
    for(let j=0;j<cols.length;j++){
      const off=j?.9:0,p=pt(a,off),q=pt(b,off);
      ctx.strokeStyle=cols[j];ctx.globalAlpha=.88;ctx.lineWidth=c;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0],q[1]);ctx.stroke();
      // טיפה עבה יותר בנקודות שבהן הפחית כמעט עוצרת (ראש התנודה)
      const v=Math.hypot(q[0]-p[0],q[1]-p[1]);if(v<.5&&rnd()<.06){ctx.globalAlpha=.7;ctx.fillStyle=cols[j];ctx.beginPath();ctx.arc(q[0],q[1],1.6+rnd()*2.4,0,6.29);ctx.fill();}
    }
    ctx.globalAlpha=1;
  }
  function drawTo(tt){ctx.clearRect(0,0,W,H);ctx.lineCap="round";for(let a=0;a<tt;a+=STEP)seg(a,Math.min(tt,a+STEP),2.2);}
  function frame(){
    raf=0;if(!vis)return;
    const n=t+STEP*6;for(let a=t;a<n;a+=STEP)seg(a,a+STEP,2.2);t=n;
    if(t<T_END)raf=requestAnimationFrame(frame);
  }
  function start(){
    newParams();pickCols();t=0;ctx.clearRect(0,0,W,H);
    if(reduced){t=T_END;drawTo(T_END);return;}       // בהפחתת תנועה: הציור השלם בבת אחת
    if(vis&&!raf)raf=requestAnimationFrame(frame);
  }
  function build(){
    const dpr=Math.min(2,devicePixelRatio||1),r=art.getBoundingClientRect();if(!r.width)return;
    W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    if(!P)start();else drawTo(t);                     // שינוי גודל: מציירים מחדש עד הנקודה שבה עצרנו
  }
  sws.forEach(b=>b.addEventListener("click",()=>{sws.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));start();}));
  two.addEventListener("click",()=>{two.setAttribute("aria-pressed",String(two.getAttribute("aria-pressed")!=="true"));start();});
  go.addEventListener("click",start);
  new ResizeObserver(build).observe(art);
  new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!reduced&&P&&t<T_END&&!raf)raf=requestAnimationFrame(frame);},{rootMargin:"10% 0px"}).observe(root);
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של פחית צבע שמתנדנדת על חוט ומציירת לולאות על הרצפה. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** b90 ו-b77 הם קנבס של רקע שרץ לבד בלי שהגולש נוגע בו. כאן הקנבס הוא התוצר: הגולש בוחר גוון ומקבל ציור שנבנה מולו ונגמר, ואז אפשר להתחיל שוב. b159 צובע משטח שלם בלחיצה אחת; כאן הצבע הוא קו שנבנה בזמן. **הבנאלי:** תמונה סטטית של כתם צבע ליד כפתור ״לקטלוג הגוונים״. **המצב:** הגולש לוחץ על גוון ורואה מה הגוון עושה, לא רק איך הוא נראה בריבוע. **מה זה מקל:** בחירה בין גוונים בלי לקרוא מספרים. **המנוע:** מטוטלת דועכת בשני צירים, שני תדרים קרובים בכל ציר ופאזה אקראית בכל ציור, כך ששני ציורים לא יוצאים זהים. בכל פריים מתווספים שישה מקטעים קצרים, והקנבס לא נמחק בין פריים לפריים, כך שהעבודה בכל פריים קטנה. בנקודות שבהן הפחית כמעט עוצרת נופלת לפעמים טיפה עבה. מצב שני צבעים מצייר את אותה מטוטלת פעמיים בהפרש פאזה קטן, וזה נראה כמו צמה. הצבעים: ״הבסיס״ נקרא מ-`--accent` בזמן ריצה, ושאר הגוונים קבועים כי הם הדוגמה עצמה. **הלולאה** רצה רק כשהסקשן במסך (IntersectionObserver) ונעצרת כשהציור נגמר. אין כפתור עצירה: הציור נגמר לבד אחרי כעשר שניות. שינוי גודל מצייר מחדש עד הנקודה שבה עצרנו (ResizeObserver), ו-dpr מוגבל ל-2. **טלפון:** הטקסט למעלה והקנבס מתחתיו, ריבוע ברוחב המסך. **הפחתת תנועה:** הציור השלם מופיע מיד, והכפתורים עדיין מחליפים גוון. **נגישות:** הקנבס `role=img` עם תיאור, והגוונים כפתורי `aria-pressed` עם שם כתוב, לא רק עיגול צבע."
},
{
  id:"b161", cat:"behavior", name:"עשן צבעוני שזז בתוך האותיות", tech:"SVG clipPath · radialGradient · CSS", status:"ממתין", runway:false,
  desc:"מילה אחת ענקית, וכל האותיות שלה מלאות בעשן צבעוני שזז לאט: כתמים רכים של כתום, צהוב, תכלת וסגול שנודדים ומתערבבים רק בתוך קווי האותיות. כשהסמן זז מעל הסקשן העשן נדחף קצת לכיוונו, כאילו נשפו עליו.",
  when:"כותרת פתיחה של מותג צבעוני: אירועים ומסיבות, ממתקים, צבעי שיער, סטודיו לעיצוב, פסטיבל, מוצר לילדים. מילה אחת או שתיים קצרות, לא משפט. מתי לא: מותג שקט או רציני, כותרת שצריך לקרוא מהר (העשן מחליש את הקצוות), ולא יותר ממקום אחד בעמוד.",
  libs:[],
  css:`.sm{display:grid;justify-items:center;gap:clamp(12px,2vw,24px);padding:clamp(32px,5vw,72px) clamp(20px,4vw,56px);text-align:center}
.sm h2{margin:0;width:min(100%,960px)}
.sm-svg{display:block;width:100%;height:auto;overflow:visible}
.sm-word{font-family:inherit;font-size:300px;font-weight:900;letter-spacing:-.01em}
.sm-base{fill:var(--ink)}
.sm-push{transform:translate(calc(var(--mx,0) * 36px),calc(var(--my,0) * 24px));transition:transform .9s ${E}}
.sm-b{transform-box:fill-box;transform-origin:center;animation:sm-drift var(--t) ease-in-out var(--d) infinite alternate;animation-play-state:paused}
.sm.is-on .sm-b{animation-play-state:running}
@keyframes sm-drift{0%{transform:translate(-60px,20px) scale(.9)}50%{transform:translate(50px,-30px) scale(1.15)}100%{transform:translate(-20px,40px) scale(1)}}
.sm p{margin:0;max-width:42ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
${SR(".sm-sr")}
@media (prefers-reduced-motion:reduce){.sm-b{animation:none}.sm-push{transition:none;transform:none}}`,
  html:`<div class="stage"><section class="sm" data-sm aria-labelledby="b161h">
  <h2 id="b161h"><span class="sm-sr">צבע</span><svg class="sm-svg" viewBox="0 0 900 380" aria-hidden="true">
    <defs>
      <clipPath id="sm-clip"><text class="sm-word" x="450" y="300" text-anchor="middle" direction="rtl">צבע</text></clipPath>
${SM_BLOBS.map(([, , , c], i) => `      <radialGradient id="sm-g${i}"><stop offset="0" stop-color="${c}" stop-opacity=".95"/><stop offset=".55" stop-color="${c}" stop-opacity=".55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("\n")}
    </defs>
    <g clip-path="url(#sm-clip)">
      <rect class="sm-base" width="900" height="380"/>
      <g class="sm-push">
${SM_BLOBS.map(([x, y, r, , t, d], i) => `        <circle class="sm-b" cx="${x}" cy="${y}" r="${r}" fill="url(#sm-g${i})" style="--t:${t}s;--d:${d}s"/>`).join("\n")}
      </g>
    </g>
  </svg></h2>
  <p>סדנאות צבע לילדים ולמבוגרים, בלי חוקים ובלי ציור ״נכון״. מביאים סינר, יוצאים עם בד שלא היה כמותו.</p>
</section></div>`,
  js:`(function(){
  const root=document.querySelector("[data-sm]");if(!root)return;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  // העשן זז רק כשהסקשן במסך
  new IntersectionObserver(es=>root.classList.toggle("is-on",es[0].isIntersecting&&!reduced),{rootMargin:"10% 0px"}).observe(root);
  if(reduced)return;
  // הסמן דוחף את העשן: ערכים בין 1- ל-1 לפי מיקומו בסקשן, והמעבר עצמו ב-CSS
  root.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse")return;
    const r=root.getBoundingClientRect();
    root.style.setProperty("--mx",(((e.clientX-r.left)/r.width)*2-1).toFixed(3));
    root.style.setProperty("--my",(((e.clientY-r.top)/r.height)*2-1).toFixed(3));
  });
  root.addEventListener("pointerleave",()=>{root.style.setProperty("--mx",0);root.style.setProperty("--my",0);});
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של עשן צבעוני שממלא אותיות ענקיות. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** h9, h23 ו-h26 שמים תמונה או וידאו בתוך האותיות; כאן אין מדיה בכלל, רק כתמי צבע רכים שזזים לבד, ולכן זה קל, חד בכל גודל ומתאים לכל עור. g152 ו-g233 חושפים מדיה דרך מסכה בגלילה; כאן התנועה רציפה ולא קשורה לגלילה. **הבנאלי:** כותרת בגרדיאנט צבעוני קבוע. **המצב:** הכותרת חיה, והגולש מרגיש שהמותג משחק. **מה זה מקל:** להעביר ״צבעוני ושמח״ בלי תמונה ובלי מילים נוספות. **המנוע:** SVG אחד. המילה היא `clipPath` של `text`, ובתוכו מלבן בצבע `--ink` (הבסיס, כדי שהאותיות ייקראו גם כשהעשן דליל) ושישה עיגולים עם `radialGradient` שדועך לשקוף. בלי `filter: blur`: הגרדיאנט עצמו רך, ולכן הדפדפן לא מחשב טשטוש בכל פריים. כל עיגול נודד ב-`@keyframes` משלו עם משך והשהיה שונים, כך שהתנועה לא חוזרת על עצמה בקצב אחד. הסמן מזיז את כל קבוצת העיגולים ב-`translate` עם מעבר CSS ארוך, רק בעכבר. **הלולאה** עוצרת מחוץ למסך (`animation-play-state` לפי IntersectionObserver). אין כפתור עצירה: התנועה איטית וקטנה, באזור של כותרת אחת. **טלפון:** אותו SVG מתכווץ לרוחב המסך, בלי דחיפה של הסמן. **הפחתת תנועה:** העשן עומד, והמילה צבעונית וסטטית. **נגישות:** הכותרת היא `h2` עם טקסט מוסתר, וה-SVG `aria-hidden`. המילה ב-SVG יורשת את הפונט של העמוד."
},
{
  id:"g286", cat:"gsap", name:"ספר קופץ שנפתח ומדפדף בגלילה", tech:"GSAP · ScrollTrigger scrub · sticky · CSS 3D", status:"ממתין", runway:false,
  desc:"ספר פתוח באמצע הסקשן. בצד ימין טקסט של שלב, ובצד שמאל תפאורה מנייר שקמה מהדף: שכבות של בניין, עצים ושמש שעומדות אחת לפני השנייה. ככל שגוללים, הדף השמאלי מתהפך אל צד ימין כמו בספר אמיתי, השכבות שלו נשכבות, ומתחתיו מתגלה השלב הבא שהתפאורה שלו קמה. שלושה שלבים, דף אחרי דף.",
  when:"תהליך של שלושה עד ארבעה שלבים שיש לו תוצאה מוחשית: גינון ואדריכלות נוף, שיפוץ, עיצוב פנים, הפקת אירוע, טיול מאורגן, ספר ילדים או הוצאה לאור. כשרוצים שה״איך זה עובד״ ירגיש כמו סיפור ולא כמו רשימה. מתי לא: יותר מארבעה שלבים (הגלילה מתארכת), שלבים בלי תמונה ברורה, או באותו עמוד עם g63 ועם g285, שגם הם מצמידים סקשן ארוך.",
  libs:["gsap","ScrollTrigger"],
  css:`.pb{--pb-paper:var(--card);--pb-far:color-mix(in srgb,var(--ink) 22%,var(--card));--pb-mid:color-mix(in srgb,var(--ink) 55%,var(--card));color:var(--ink)}
.pb-pin{display:grid;align-content:center;justify-items:center;gap:clamp(24px,3vw,40px);padding:clamp(40px,6vw,96px) clamp(20px,5vw,72px);overflow:clip}
.pb.is-live .pb-run{height:320vh}
.pb.is-live .pb-pin{position:sticky;top:0;min-height:100vh;min-height:100svh}
.pb-hd{display:grid;gap:12px;max-width:44rem;text-align:center}
.pb-hd h2{margin:0;font-size:clamp(30px,3.4vw,48px);font-weight:800;line-height:1.1;letter-spacing:-.01em;text-wrap:balance}
.pb-hd p{margin:0;color:var(--muted);font-size:var(--fs-body);line-height:1.6}
/* the book: only when GSAP runs; otherwise the plain list of steps below */
.pb-book{display:none;position:relative;width:min(100%,880px);aspect-ratio:16/10;perspective:2200px}
.pb.is-live .pb-book{display:block}
.pb-half{position:absolute;top:0;bottom:0;width:50%;border-radius:18px;background:var(--pb-paper);box-shadow:0 24px 50px -30px color-mix(in srgb,var(--ink) 50%,transparent)}
.pb-R{right:0;border-radius:4px 18px 18px 4px}
.pb-L{left:0;border-radius:18px 4px 4px 18px}
.pb-leaf{position:absolute;top:0;bottom:0;left:0;width:50%;transform-origin:100% 50%;transform-style:preserve-3d}
.pb-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--pb-paper);border-radius:18px 4px 4px 18px}
.pb-back{transform:rotateY(180deg);border-radius:4px 18px 18px 4px}
.pb-scene{position:absolute;inset:8% 8% 10%;display:grid;align-items:end}
.pb-pop{grid-area:1/1;align-self:end;width:100%;height:var(--h);transform-origin:50% 100%}
.pb-scene::after{content:"";grid-area:1/1;align-self:end;height:4px;border-radius:2px;background:color-mix(in srgb,var(--ink) 20%,transparent)}
.pb-text{position:absolute;inset:0;display:grid;align-content:center;gap:12px;padding:clamp(16px,4vw,48px);text-align:right}
.pb-n{font-size:14px;font-weight:700;color:var(--muted)}
.pb-text h3{margin:0;font-size:clamp(20px,2.6vw,34px);line-height:1.15;font-weight:800}
.pb-text p{margin:0;font-size:clamp(14px,1.3vw,17px);line-height:1.6;color:var(--muted)}
.pb-spine{position:absolute;top:2%;bottom:2%;left:50%;width:2px;translate:-50% 0;background:color-mix(in srgb,var(--ink) 14%,transparent);z-index:20}
/* fallback list */
.pb-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,24px);width:min(100%,960px);margin:0;padding:0;list-style:none}
.pb.is-live .pb-steps{display:none}
.pb-steps li{display:grid;gap:12px;align-content:start;padding:clamp(16px,2vw,24px);border-radius:18px;background:var(--card)}
.pb-steps .pb-scene{position:relative;inset:auto;height:160px}
.pb-steps .pb-text{position:static;padding:0}
@media (max-width:760px){.pb-steps{grid-template-columns:1fr}.pb-text{gap:6px;padding:14px}.pb-text p{display:none}}`,
  html:`<div class="stage"><section class="pb" data-pb aria-labelledby="g286h"><div class="pb-run"><div class="pb-pin">
  <div class="pb-hd">${H2("g286h", "גינה על הגג, בשלושה פרקים")}<p>מהמדידה הראשונה ועד ההשקיה הראשונה. גללו ודפדפו.</p></div>
  <div class="pb-book" aria-hidden="true">
    <div class="pb-half pb-R">${pbText(0)}</div>
    <div class="pb-half pb-L">${pbScene(PB[PB.length - 1].s)}</div>
${PB.slice(0, -1).map((s, i) => `    <div class="pb-leaf" style="z-index:${10 - i}"><div class="pb-face pb-front">${pbScene(s.s)}</div><div class="pb-face pb-back">${pbText(i + 1)}</div></div>`).join("\n")}
    <span class="pb-spine"></span>
  </div>
  <ol class="pb-steps">
${PB.map((s, i) => `    <li>${pbScene(s.s)}${pbText(i)}</li>`).join("\n")}
  </ol>
</div></div></section></div>`,
  js:`(function(){
  if(typeof gsap==="undefined")return;      // בלי GSAP: רשימת השלבים הרגילה (במארקאפ)
  const root=document.querySelector("[data-pb]");if(!root)return;
  gsap.registerPlugin(ScrollTrigger);
  const run=root.querySelector(".pb-run"),book=root.querySelector(".pb-book");
  const leaves=[...book.querySelectorAll(".pb-leaf")];
  // התפאורה של כל שלב לפי הסדר: דף 1, דף 2 וכן הלאה, והאחרונה יושבת על הדף השמאלי שמתחת לכולם
  const scenes=[...leaves.map(l=>l.querySelector(".pb-front .pb-scene")),book.querySelector(".pb-L .pb-scene")];
  const pops=s=>[...s.querySelectorAll(".pb-pop")];
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference) and (min-height: 600px)",()=>{
    root.classList.add("is-live");
    const tl=gsap.timeline({scrollTrigger:{trigger:run,start:"top top",end:"bottom bottom",scrub:.6}});
    // כל השכבות מתחילות שכובות; של השלב הראשון קמות בתחילת הגלילה
    scenes.forEach(s=>gsap.set(pops(s),{rotationX:-88,opacity:.4}));
    pops(scenes[0]).forEach((p,j)=>tl.to(p,{rotationX:0,opacity:1,ease:"power3.out",duration:.3},j*.08));
    leaves.forEach((leaf,k)=>{
      const at=.6+k*1.3;
      // השכבות של הדף שמתהפך נשכבות, הדף עובר מעל השדרה לצד ימין
      pops(scenes[k]).forEach(p=>tl.to(p,{rotationX:-88,opacity:.4,ease:"power2.in",duration:.25},at));
      tl.to(leaf,{rotationY:180,ease:"power2.inOut",duration:1},at);
      tl.set(leaf,{zIndex:20+k},at+.5);
      // השכבות של השלב הבא קמות כשהדף כבר עבר את חציו
      pops(scenes[k+1]).forEach((p,j)=>tl.to(p,{rotationX:0,opacity:1,ease:"power3.out",duration:.35},at+.55+j*.08));
    });
    return()=>root.classList.remove("is-live");
  });
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של ספר קופץ שנפתח ובניינים מנייר קמים מהדף. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** g63 מסובב כרטיסים בתלת ממד סביב ציר, וב-g285 כרטיסים מסתדרים ביומן; כאן יש דפדוף אמיתי של ספר, וכל דף מביא איתו תפאורה שקמה ונשכבת. זה תהליך שמסופר כפרקים. **הבנאלי:** שלוש עמודות עם אייקון, כותרת ושורה. **המצב:** הגולש מדפדף בעצמו, וכל שלב מקבל רגע משלו ותמונה ברורה. **מה זה מקל:** להבין שיש סדר ושיש תוצאה בסוף, בלי לקרוא רשימה. **המבנה:** בצד ימין הטקסט של השלב, בצד שמאל התפאורה, כי בעברית קוראים מימין. לכל דף שמתהפך יש שני צדדים: מלפנים התפאורה של השלב הנוכחי, ומאחור (`rotateY(180deg)` עם `backface-visibility:hidden`) הטקסט של השלב הבא. הדף מסתובב סביב השדרה (`transform-origin` בקצה הימני שלו) מ-0 ל-180 מעלות, ובאמצע הסיבוב ה-`z-index` שלו עולה כדי שינחת מעל הדף הקודם. **השכבות:** כל תפאורה היא שלוש שכבות SVG בגבהים שונים, מאחור לפנים, בצבעי הטוקנים (`--card`, `--ink` מעורבב ו-`--accent`), ולכן היא מתחלפת עם העור. שכבה ״שכובה״ היא `rotationX:-88` מהבסיס שלה, וקמה עם `power3.out` קטן כמו נייר שנמתח. **tween נפרד לכל שכבה ולכל דף, לא `stagger`,** כמו ב-g285. **הגלילה:** הסקשן גבוה פי 3.2 מהמסך והתוכן מוצמד ב-sticky, ו-`scrub` מחזיר את הדפים אחורה כשגוללים למעלה. **בלי GSAP, בהפחתת תנועה או במסך נמוך מ-600:** הספר מוסתר, ובמקומו רשימה מסודרת של שלושת השלבים עם אותן תפאורות, עומדות. **טלפון:** הספר מתכווץ לרוחב המסך, ובדף נשארים רק מספר השלב והכותרת. **נגישות:** הספר `aria-hidden`, והרשימה (`ol`) היא התוכן האמיתי שקורא מסך מקבל גם כשהספר מוצג."
},
{
  id:"g287", cat:"gsap", name:"צוות סמנים עם שמות שבונה את הסקשן מול העיניים", tech:"GSAP timeline · ScrollTrigger once", status:"ממתין", runway:false,
  desc:"סקשן ריק, רק שלד של עמוד. כשהוא נכנס למסך נכנסים שלושה סמנים צבעוניים, לכל אחד שם. הראשון מקליד את הכותרת אות אחרי אות, השני גורר תמונה מבחוץ ומפיל אותה למקום, השלישי מדביק פתק עם הערה, והראשון חוזר וסופר מספר עד הסוף. בסוף הסמנים זזים הצידה והסקשן גמור. כפתור קטן מריץ שוב.",
  when:"מוצר או שירות שעובדים בו יחד: כלי לצוותים, סוכנות שבונה אתרים, סטודיו, מערכת לניהול פרויקטים, שירות ״אנחנו עושים בשבילכם״. פעם אחת בעמוד, כהדגמה של איך העבודה נראית. מתי לא: כשאין באמת עבודה משותפת (פרילנסר יחיד), או באותו עמוד עם g180, g183 או g186, שגם הם מציגים ממשק חי.",
  libs:["gsap","ScrollTrigger"],
  css:`.mc{display:grid;gap:clamp(24px,3vw,40px);padding:clamp(32px,5vw,72px) clamp(20px,4vw,56px)}
.mc-hd{display:grid;gap:10px;max-width:44rem}
.mc-hd h2{margin:0;font-size:clamp(30px,3.4vw,48px);font-weight:800;line-height:1.1;letter-spacing:-.01em;text-wrap:balance}
.mc-hd p{margin:0;color:var(--muted);font-size:var(--fs-body);line-height:1.6}
.mc-board{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(16px,3vw,40px);align-items:center;padding:clamp(20px,3vw,40px);border-radius:24px;background:color-mix(in srgb,var(--ink) 5%,var(--bg));overflow:clip}
.mc-copy{display:grid;gap:16px;align-content:center}
.mc-h{margin:0;min-height:2.3em;font-size:clamp(24px,2.8vw,40px);line-height:1.15;font-weight:800}
.mc-num{display:flex;align-items:baseline;gap:10px;margin:0;color:var(--muted);font-size:16px}
.mc-num b{font-size:clamp(32px,4vw,52px);font-weight:800;color:var(--ink);font-variant-numeric:tabular-nums}
.mc-btn{justify-self:start;display:inline-flex;align-items:center;min-height:48px;padding:12px 24px;border-radius:999px;background:var(--ink);color:var(--bg);font-weight:700;text-decoration:none}
.mc-media{position:relative;aspect-ratio:4/3;border-radius:18px;background:color-mix(in srgb,var(--ink) 8%,var(--bg))}
.mc-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:18px}
.mc-note{position:absolute;inset-inline-start:-12px;bottom:-14px;max-width:15rem;margin:0;padding:12px 14px;border-radius:12px;background:#ffe58a;color:#2a2110;font-size:15px;font-weight:600;line-height:1.4;box-shadow:0 10px 24px -14px rgba(0,0,0,.45);rotate:-3deg}
.mc-cur{position:absolute;left:0;top:0;z-index:5;display:none;align-items:flex-start;gap:2px;pointer-events:none}
.mc.is-live .mc-cur{display:flex}
.mc-cur svg{width:24px;height:24px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
.mc-cur span{margin-top:16px;padding:3px 8px;border-radius:6px;background:var(--c);color:#fff;font-size:13px;font-weight:700;white-space:nowrap}
.mc-again{justify-self:start;min-height:40px;padding:8px 16px;border:1.5px solid color-mix(in srgb,var(--ink) 20%,transparent);border-radius:999px;background:var(--card);color:var(--ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.mc-again[hidden]{display:none}
.mc-again:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
${SR(".mc-sr")}
@media (max-width:760px){.mc-board{grid-template-columns:1fr}.mc-media{order:-1}.mc-note{inset-inline-start:8px}}`,
  html:`<div class="stage"><section class="mc" data-mc aria-labelledby="g287h">
  <div class="mc-hd">${H2("g287h", "שלושה אנשים, עמוד אחד, עשר דקות")}<p>ככה נראית עבודה אצלנו: כולם על אותו עמוד, באותו זמן, ואף אחד לא מחכה לקובץ במייל.</p></div>
  <div class="mc-board" data-mark-ok>
    <div class="mc-copy">
      <h3 class="mc-h"><span class="mc-sr">שולחן אחד לכל המשפחה, בהזמנה אישית</span><span class="mc-ty" aria-hidden="true">שולחן אחד לכל המשפחה, בהזמנה אישית</span></h3>
      <p class="mc-num"><b data-to="128">128</b>שולחנות יצאו מהנגרייה השנה</p>
      <a class="mc-btn" href="#">לתיאום ביקור</a>
    </div>
    <div class="mc-media">
      <img class="mc-img" src="../assets/media/real/s07/paper-stack.webp" alt="ערימת דפי עבודה ושרטוטים על שולחן" loading="lazy" decoding="async">
      <p class="mc-note">אולי תמונה של השולחן עצמו כאן?</p>
    </div>
${MC_TEAM.map(mcCursor).map((c) => "    " + c).join("\n")}
  </div>
  <button class="mc-again" type="button" hidden>להריץ שוב</button>
</section></div>`,
  js:`(function(){
  if(typeof gsap==="undefined")return;      // בלי GSAP: הסקשן הגמור (במארקאפ), בלי סמנים
  const root=document.querySelector("[data-mc]");if(!root)return;
  gsap.registerPlugin(ScrollTrigger);
  const board=root.querySelector(".mc-board"),ty=root.querySelector(".mc-ty"),num=root.querySelector(".mc-num b"),btn=root.querySelector(".mc-btn");
  const img=root.querySelector(".mc-img"),note=root.querySelector(".mc-note"),again=root.querySelector(".mc-again");
  const cur=[...root.querySelectorAll(".mc-cur")],FULL=ty.textContent,TO=+num.dataset.to;
  let tl=null;
  // נקודה על אלמנט, ביחס ללוח: fx ו-fy הם שבר מהרוחב ומהגובה שלו
  function at(el,fx,fy){const b=board.getBoundingClientRect(),r=el.getBoundingClientRect();return{x:r.left-b.left+r.width*fx,y:r.top-b.top+r.height*fy};}
  function blank(){
    ty.textContent="";num.textContent="0";
    gsap.set([img,note,btn],{autoAlpha:0});
    const bw=board.clientWidth,bh=board.clientHeight;
    // הסמנים מחכים מחוץ ללוח, כל אחד מצד אחר
    gsap.set(cur[0],{x:bw+40,y:bh*.2});gsap.set(cur[1],{x:-60,y:bh*.8});gsap.set(cur[2],{x:bw*.5,y:bh+40});
  }
  function build(){
    blank();
    const t=gsap.timeline({defaults:{ease:"power2.inOut"},onComplete:()=>{again.hidden=false;}});
    const h0=at(ty.parentNode,.85,0),h={x:h0.x,y:h0.y-48},m=at(img,.5,.5),n=at(note,.4,.5),c=at(num,.5,.6),bt=at(btn,.5,.5);
    // נועה ניגשת לכותרת ומקלידה אותה
    t.to(cur[0],{x:h.x,y:h.y,duration:.8});
    const p={i:0};t.to(p,{i:FULL.length,duration:1.6,ease:"none",onUpdate:()=>{ty.textContent=FULL.slice(0,Math.round(p.i));}});
    t.to(cur[0],{x:"-="+Math.min(220,ty.offsetWidth*.6),duration:1.6,ease:"none"},"<");
    // איתי גורר תמונה מבחוץ ומפיל אותה למקום
    t.to(cur[1],{x:m.x-40,y:m.y+30,duration:1},"-=1.2");
    t.fromTo(img,{autoAlpha:0,scale:.55,x:-140,y:60,rotation:-6},{autoAlpha:1,scale:1,x:0,y:0,rotation:0,duration:.7,ease:"power3.out"},">-.1");
    t.to(cur[1],{x:m.x+20,y:m.y+10,duration:.7},"<");
    // מאיה מדביקה פתק
    t.to(cur[2],{x:n.x,y:n.y,duration:.9},"-=.5");
    t.fromTo(note,{autoAlpha:0,scale:.6},{autoAlpha:1,scale:1,duration:.4,ease:"power3.out"});
    // נועה חוזרת לסכום, וסופרת
    t.to(cur[0],{x:c.x,y:c.y,duration:.7},"-=.2");
    const q={v:0};t.to(q,{v:TO,duration:1.1,ease:"power1.out",onUpdate:()=>{num.textContent=Math.round(q.v);}});
    t.to(cur[1],{x:bt.x,y:bt.y,duration:.7},"<");
    t.to(btn,{autoAlpha:1,duration:.3});
    // כולם זזים הצידה
    t.to(cur,{x:(i)=>board.clientWidth-60-i*70,y:(i)=>board.clientHeight-40-i*26,duration:.9,ease:"power2.out"},"+=.3");
    return t;
  }
  function play(){again.hidden=true;if(tl)tl.kill();tl=build();}
  const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
    root.classList.add("is-live");
    blank();
    const st=ScrollTrigger.create({trigger:board,start:"top 70%",once:true,onEnter:play});
    again.addEventListener("click",play);
    return()=>{st.kill();if(tl)tl.kill();tl=null;root.classList.remove("is-live");ty.textContent=FULL;num.textContent=TO;gsap.set([img,note,btn],{clearProps:"all"});again.hidden=true;again.removeEventListener("click",play);};
  });
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס שבו כמה סמנים עם שמות בונים יחד עמוד. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** g180, g183 ו-g186 מציגים ממשק של מוצר שמתמלא בנתונים; כאן רואים אנשים, כל אחד עם שם וצבע, שעושים פעולות שונות על אותו עמוד: הקלדה, גרירה, פתק וספירה. הסיפור הוא שיתוף פעולה, לא המוצר. **הבנאלי:** תמונת מסך של הכלי עם הכיתוב ״עבודה משותפת בזמן אמת״. **המצב:** הגולש רואה בעשר שניות איך נראה יום עבודה, ולא צריך להאמין למשפט. **מה זה מקל:** להסביר ״אנחנו עובדים יחד איתכם״ בלי הסבר. **המארקאפ הוא הסקשן הגמור:** כותרת, מספר, תמונה, פתק וכפתור. בלי GSAP או בהפחתת תנועה זה מה שרואים, בלי סמנים. **הרצף:** timeline אחד שנבנה ברגע הכניסה למסך (`once`), כי כל היעדים נמדדים מהפריסה באותו רגע (`getBoundingClientRect` ביחס ללוח). ההקלדה היא מונה שמתקדם ו-`textContent` שנחתך לפיו; הספירה מונה שני. התמונה נכנסת מקטנה ומוטה עם `power3.out`, והפתק קופץ. בסוף מופיע כפתור ״להריץ שוב״ שבונה את הרצף מחדש לפי הפריסה הנוכחית. **צבעי הסמנים** קבועים וכהים מספיק לטקסט לבן בתגית (כתום, ירוק-כחול וסגול כהים), כי הם צבעים של אנשים ולא של המותג. **טלפון:** התמונה למעלה והטקסט מתחתיה, והסמנים נוסעים לאותם יעדים כי הם נמדדים. **הפחתת תנועה:** הסקשן גמור מההתחלה, בלי סמנים ובלי כפתור. **נגישות:** הכותרת שמוקלדת היא שכבה `aria-hidden`, והטקסט המלא יושב לידה מוסתר, כך שקורא מסך לא שומע חצאי מילים. הסמנים `aria-hidden`. הלוח מסומן `data-mark-ok` כי תגיות השם ליד הסמנים הן חלק מהמהלך ולא שורת ״שם הכותב״."
}
];
