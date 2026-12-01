// שחזור, השראה: shifragernetz.com (1.12.2026). ליאב: "לבנות את ארבעתם (מומלץ)".
// נבנה מאפס מהצפייה בלבד: בלי הקוד, הטקסטים או התמונות של המקור. הקופי בדיוני, והתמונות מהמאגר שלנו.
// ארבעה מהלכים: הירו שהגלילה טסה בו דרך שדה תמונות, כותרת ענקית בתוך טבעת תמונות, תהליך בטורים שנפתחים,
// ורשימת עבודות במרכז עם שני מוקאפים שמתחלפים בצדדים.

const E = "cubic-bezier(.2,.6,.2,1)";
const IO = "cubic-bezier(.76,0,.24,1)";
const R = "../assets/media/real/";
const H1 = "margin:0;font-size:clamp(34px,4.6vw,68px);font-weight:800;line-height:1.05;letter-spacing:-.015em;text-wrap:balance";
const H2 = "margin:0;font-size:clamp(30px,3.4vw,48px);font-weight:800;line-height:1.1;letter-spacing:-.01em;text-wrap:balance";
const SHADOW = "0 1px 2px color-mix(in srgb,var(--ink) 8%,transparent),0 12px 32px color-mix(in srgb,var(--ink) 14%,transparent)";
const K = (c) => `.${c}-k{margin:0;font-size:15px;font-weight:700;letter-spacing:.04em;color:var(--accent)}`;
const CTA = (c) => `.${c}-cta{display:inline-flex;align-items:center;min-height:48px;padding:12px 24px;border-radius:999px;background:var(--ink);color:var(--bg);font-weight:700;text-decoration:none;transition:transform .3s ${E}}
.${c}-cta:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(hover:hover) and (pointer:fine){.${c}-cta:hover{transform:translateY(-2px)}}`;
const SR = (c) => `.${c}-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}`;

const P = {
  proja:["s13/proj-a",1800,1200,"סלון כהה עם חלון גדול"], projb:["s13/proj-b",1200,1600,"פינה כהה עם מראה ועציץ"], projc:["s13/proj-c",2400,1026,"מטבח פתוח בגוון כהה"], room:["s13/room",2200,1469,"חדר קריאה עם ספריה מוארת"],
  cafe:["s14/cafe-window",1400,1050,"בית קפה מואר מהחלון"], baker:["s14/baker-hands",1100,1320,"אופה לש כיכר"], croiss:["s14/croissants",1250,1000,"קרואסונים וספל קפה"], bread:["s14/hero-bread",1600,1333,"כיכרות לחם על עץ"],
  marble:["s15/marble",1600,1000,"שיש אדום כהה"], pour:["s15/pour",1000,1250,"ברמנית מוזגת לכוס"], glass:["s15/hero-glass",1100,1375,"כוס קוקטייל על שולחן שיש"], flute:["s15/flute",1000,1250,"גביע שמפניה"], bar:["s15/room",1100,1320,"בר עם תאורה חמה"],
  camp:["s12/dusk-camp",1000,1000,"קרוואן בשדה עם דמדומים"], van:["s12/van-door",1000,1200,"חברים בדלת קרוואן"], thermos:["s12/thermos",900,1200,"מוזגים קפה מתרמוס"], window:["s12/hero-window",1100,1100,"שלושה חברים בחלון קרוואן"],
  cones:["s11/cones-yellow",1400,1050,"שלושה גביעי גלידה על צהוב"], scoops:["s11/hero-scoops",1400,1750,"כדורי גלידה על ורוד"], bowls:["s11/bowls",1100,1650,"קערות גלידה"], magenta:["s11/magenta-cone",1000,1000,"גביע מג'נטה על רקע דו-צבעי"],
  posters:["s07/hero-posters",1100,1375,"כרזות דפוס בשחור לבן"], ink:["s07/ink-hands",1000,1000,"ידיים פורשות דיו כתום"], paper:["s07/paper-stack",1100,1100,"יד על ערימת נייר"], type:["s07/band-type",2560,1000,"אותיות עופרת"],
  bench:["s01/bench-hands",1500,1000,"ידיים מנקות מצלמה במברשת"], dial:["s01/hero-dial",1900,1267,"אצבעות מסובבות חוגה של מצלמה"], street:["s01/street-light",1700,1138,"רחוב אבן בשקיעה"],
  singer:["s06/singer",1800,1012,"זמרת על במה"], dancers:["s06/dancers",1500,1212,"חברים רוקדים בפסטיבל"], hands:["s06/hands",2560,1400,"ידיים מורמות מול השמש"],
  monster:["s04/hero-monster",1200,1500,"מפלצת פלסטלינה בטורקיז"], tusk:["s04/tusk",900,1125,"דמות פלסטלינה על רקע ורוד"],
  sea:["s08/sea",2560,1706,"שמש נמוכה מעל ים כהה"], light:["s13/hero",2560,1435,"אור שקיעה על קיר כהה"],
};
const IMG = (k, o = {}) => {
  const [s, w, h, a] = P[k];
  return `<img${o.cls ? ` class="${o.cls}"` : ""} src="${R}${s}.webp" width="${w}" height="${h}" alt="${o.dec ? "" : a}" loading="${o.eager ? "eager" : "lazy"}" decoding="async" draggable="false">`;
};

// עזרים משותפים לגלילה: התקדמות בתוך סקשן נעוץ, ולולאת פריים שרצה רק כשהסקשן במסך ורק כל עוד יש תנועה.
const SC = `function cl(v,a,b){return Math.max(a,Math.min(b,v));}
function ss(a,b,x){const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t);}
function prog(el){const r=el.getBoundingClientRect(),d=r.height-innerHeight;return d>0?cl(-r.top/d,0,1):0;}
function runner(root,fn){let raf=0,seen=false;
  const go=function(){if(seen&&!raf)raf=requestAnimationFrame(function(t){raf=0;if(fn(t))go();});};
  new IntersectionObserver(function(es){seen=es[0].isIntersecting;go();},{rootMargin:"25% 0px"}).observe(root);
  addEventListener("scroll",go,{passive:true});addEventListener("resize",go);return go;}`;

const NOTE = (insp, diff, rest) => `**שחזור.** השראה: shifragernetz.com (1.12.2026), ${insp}. נבנה מאפס מהצפייה, בלי קוד, טקסט או תמונות של המקור. **במה זה שונה ממה שיש:** ${diff} ${rest}`;

// b150: הירו שהגלילה טסה בו דרך שדה תמונות
const DF = ["proja","cafe","pour","camp","scoops","posters","bench","singer","projb","baker","glass","van","cones","ink","dancers","monster","room","croiss","flute","window","bowls","paper","street","tusk"];

// b151: כותרת ענקית בתוך טבעת תמונות
const RS = ["projb","baker","pour","van","scoops","posters","glass","monster","bar","thermos","bowls","tusk","flute","proja"];

// b152: ארבעה שלבים של סטודיו לאתרים
const PC = [
  ["01", "שיחת היכרות", "חצי שעה בטלפון: מה העסק מוכר, למי, ומה האתר צריך לעשות בשבילו. יוצאים ממנה עם רשימה קצרה של מה שחסר.", "סיכום כתוב באותו יום", "paper"],
  ["02", "סקיצה ראשונה", "תוך שבוע מקבלים עמוד בית אמיתי בדפדפן, עם הטקסטים שלכם ולא עם מילוי זמני. מעירים ישר על המסך.", "קישור אחד, בטלפון ובמחשב", "ink"],
  ["03", "בנייה ותיקונים", "שאר העמודים נבנים על אותה שפה. כל הערה נכנסת לרשימה אחת, וכל תיקון מסומן כשהוא מוכן.", "שני סבבי תיקונים כלולים", "bench"],
  ["04", "עלייה לאוויר", "דומיין, טפסים שמגיעים ישר לטלפון, ובדיקה במכשירים אמיתיים לפני שמכריזים.", "חודש ליווי אחרי ההשקה", "hands"],
];

// b153: שש עבודות, לכל אחת צילום רחב למחשב וצילום גבוה לטלפון
const WL = [
  ["בית ירדן", "עיצוב פנים · 2026", "proja", "projb"],
  ["מאפיית השכונה", "אתר ומשלוחים · 2026", "cafe", "baker"],
  ["בר אדום", "מיתוג ואתר · 2025", "marble", "pour"],
  ["גלידה על החוף", "חנות אונליין · 2025", "cones", "scoops"],
  ["קרוואנים בגליל", "אתר הזמנות · 2025", "camp", "van"],
  ["דפוס ישן", "תיק עבודות · 2024", "type", "posters"],
];

export default [
{
  id:"b150", cat:"behavior", name:"הירו שהגלילה טסה בו דרך שדה תמונות", tech:"CSS 3D · JS · sticky", status:"ממתין", runway:false,
  desc:"עשרות תמונות מפוזרות בעומק סביב כותרת ההירו. כשגוללים, המצלמה טסה קדימה: תמונות רחוקות מתקרבות וגדלות, עוברות ליד המסך ונעלמות, וחדשות מגיחות מהעומק. כותרת ההירו גדלה ונמוגה כבר בצעדים הראשונים, ובסוף המסע מגיע מהעומק משפט אחד, והמילים שלו נדלקות אחת אחרי השנייה. העכבר מטה מעט את כל העולם.",
  when:"הירו של סטודיו, צלם, מעצב, מותג אופנה או אוכל, כשיש לפחות 12 תמונות חזקות ושונות זו מזו, והרושם הראשון הוא חלק מהמכירה. מתי לא: דף נחיתה שצריך להמיר מהר (ההירו לוקח כמה גלילות), עסק עם תמונה אחת או שתיים, ותוכן שהגולש צריך לקרוא מיד.",
  note:NOTE("הירו שבו הגלילה טסה דרך שדה כרטיסי תמונות בעומק",
    "g59 ו-css49 מזיזים תמונות במישור או בפרלקסה, g37 טס דרך שכבות שטוחות של סצנה אחת, ו-b146 הוא מנהרה סגורה. כאן זה שדה פתוח של תמונות נפרדות, כל אחת בעומק משלה, והמצלמה עוברת ביניהן בתנועה אחת רציפה, עם כותרת שנמוגה ומשפט שמגיע מהעומק.",
    "**שלוש השאלות:** (1) הבנאלי הוא קולאז' תמונות קבוע מאחורי כותרת; כאן העומק הוא הסיפור, והגלילה היא מה שמזיז אותו. (2) המשפט שנדלק מילה אחר מילה מראה לגולש כמה נשאר לגלול עד הסוף, והכותרת שגדלה ונעלמת אומרת לו שהתחיל מסע. (3) אין מה ללמוד: הגולש גולל כרגיל, והכפתור זמין במסך הראשון. **המנוע:** כל תמונה ממוקמת פעם אחת על אליפסה סביב המרכז, בעומק לפי הסדר שלה; הגלילה מזיזה רק את ה-z. שקיפות לפי עומק: נכנסת מרחוק, יוצאת לפני שהיא נוגעת במסך. רק transform ו-opacity, הלולאה עוצרת כשהסקשן מחוץ למסך וכשהתנועה נרגעת. מאחורי הטקסט הילה רכה בצבע הרקע, כדי שהכותרת והמשפט יהיו קריאים מעל התמונות. **המשפט:** מפוצל למילים ב-JS, והטקסט המלא נשאר פעם אחת לקורא מסך. **טלפון:** 12 תמונות ומסע קצר יותר, בלי הטיה. **בלי JS או בהפחתת תנועה:** כותרת, משפט וגריד תמונות רגיל."),
  libs:[],
  css:`.df{position:relative;background:var(--bg);color:var(--ink)}
.df-pin{position:relative;display:grid;gap:40px;padding:clamp(48px,8vw,128px) clamp(20px,5vw,72px)}
.df-copy{display:grid;gap:20px;justify-items:center;text-align:center;max-width:820px;margin-inline:auto}
${K("df")}
.df-copy h2{${H1}}
.df-copy p:not(.df-k){margin:0;max-width:46ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
${CTA("df")}
.df-world{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,140px),1fr));gap:12px}
.df-f{margin:0;overflow:hidden;border-radius:12px;aspect-ratio:4/5;background:var(--card)}
.df-f img{display:block;width:100%;height:100%;object-fit:cover}
.df-say{margin:0;max-width:20ch;margin-inline:auto;text-align:center;font-size:clamp(28px,4.2vw,64px);font-weight:800;line-height:1.15;letter-spacing:-.01em;text-wrap:balance}
${SR("df")}
.df.is-on{height:380vh}
.df.is-on .df-pin{position:sticky;top:0;display:block;height:100vh;height:100svh;padding:0;overflow:hidden}
.df.is-on .df-pin::after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(closest-side,var(--bg) 35%,color-mix(in srgb,var(--bg) 60%,transparent) 62%,transparent);opacity:var(--sc,1)}
.df.is-on .df-view{position:absolute;inset:0;perspective:1000px;pointer-events:none}
.df.is-on .df-world{position:absolute;inset:0;display:block;transform-style:preserve-3d}
.df.is-on .df-f{position:absolute;top:50%;left:50%;width:clamp(104px,12.5vw,210px);box-shadow:${SHADOW};will-change:transform,opacity}
.df.is-on .df-copy{position:absolute;inset:0;z-index:2;height:fit-content;margin:auto;padding-inline:clamp(20px,5vw,72px);will-change:transform,opacity}
.df.is-on .df-say{position:absolute;inset:0;z-index:3;height:fit-content;margin:auto;padding-inline:20px;opacity:0;will-change:transform,opacity}
.df.is-on .df-say span span{display:inline-block}
@media(max-width:800px){.df.is-on{height:300vh}}`,
  html:`<div class="stage full"><section class="df" data-df>
  <div class="df-pin">
    <div class="df-copy">
      <p class="df-k">סטודיו קווים · מיתוג ואתרים</p>
      <h2>כל מותג מתחיל בסקיצה אחת על שולחן</h2>
      <p>אנחנו לוקחים עסק עם סיפור טוב ונותנים לו שפה: שם, צבע, אתר וכל מה שהלקוחות רואים בדרך.</p>
      <a class="df-cta" href="#">לפרויקטים שלנו</a>
    </div>
    <div class="df-view" aria-hidden="true"><div class="df-world">
${DF.map((k) => `      <figure class="df-f">${IMG(k, { dec:true, eager:true })}</figure>`).join("\n")}
    </div></div>
    <p class="df-say">לא מעצבים לוגו. בונים את הדרך שבה יזכרו אתכם.</p>
  </div>
</section></div>`,
  js:`(function(){
${SC}
const root=document.querySelector("[data-df]");
if(!root||matchMedia("(prefers-reduced-motion:reduce)").matches)return;   // נשארים כותרת, משפט וגריד
const pin=root.querySelector(".df-pin"),view=root.querySelector(".df-view"),world=root.querySelector(".df-world"),copy=root.querySelector(".df-copy"),say=root.querySelector(".df-say");
const phone=innerWidth<800;let figs=[...world.children];
if(phone){figs.slice(12).forEach(function(f){f.remove();});figs=figs.slice(0,12);}
const txt=say.textContent.trim();say.textContent="";
const sr=document.createElement("span");sr.className="df-sr";sr.textContent=txt;
const vis=document.createElement("span");vis.setAttribute("aria-hidden","true");
const words=txt.split(/\\s+/).map(function(w){const s=document.createElement("span");s.textContent=w;vis.append(s," ");return s;});
say.append(sr,vis);
root.classList.add("is-on");
const N=figs.length,seed=figs.map(function(f,i){return{a:i*2.39996+.7,k:((i*7)%N)/N,z:i/N};});
let W=1,H=1,D=1;function size(){W=view.clientWidth||1;H=view.clientHeight||1;D=phone?2400:3400;}
size();addEventListener("resize",size);
let p=0,mx=0,my=0,tx=0,ty=0;
if(!phone&&matchMedia("(hover:hover) and (pointer:fine)").matches)root.addEventListener("pointermove",function(e){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;go();});
const go=runner(root,function(){
  const tp=prog(root);p+=(tp-p)*.12;mx+=(tx-mx)*.08;my+=(ty-my)*.08;
  const cam=p*D*1.02,c=ss(0,.1,p),a=ss(.56,.72,p),clr=Math.max(1-c,ss(.5,.68,p));   // המרכז מתפנה כשיש טקסט
  world.style.transform="rotateX("+(my*-5).toFixed(2)+"deg) rotateY("+(mx*7).toFixed(2)+"deg)";
  figs.forEach(function(f,i){const s=seed[i],z=cam-s.z*D-D*.06;
    const x=Math.cos(s.a)*W*(.24+.2*s.k),y=Math.sin(s.a)*H*(.22+.16*s.k);
    const q=1000/Math.max(200,1000-z),cn=1-ss(.14,.46,Math.hypot(x*q/W,y*q/H));
    const o=ss(-D,-D*.62,z)*(1-ss(240,720,z))*(1-clr*cn);
    f.style.transform="translate(-50%,-50%) translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,"+z.toFixed(1)+"px)";
    f.style.opacity=o.toFixed(3);f.style.visibility=o<.01?"hidden":"visible";});
  copy.style.opacity=(1-c).toFixed(3);copy.style.transform="scale("+(1+c*.18).toFixed(3)+")";copy.style.visibility=c>.99?"hidden":"visible";
  say.style.opacity=a.toFixed(3);say.style.transform="scale("+(.72+.28*a).toFixed(3)+")";
  const n=words.length;words.forEach(function(w,i){w.style.opacity=(.16+.84*ss(.72+i/n*.2,.76+i/n*.2,p)).toFixed(3);});
  pin.style.setProperty("--sc",Math.max(1-c,a).toFixed(3));
  return Math.abs(tp-p)>.0004||Math.abs(tx-mx)>.001||Math.abs(ty-my)>.001;});
go();
})();`,
},
{
  id:"b151", cat:"behavior", name:"כותרת ענקית בתוך טבעת תמונות שהגלילה מסובבת", tech:"CSS 3D · JS · sticky", status:"ממתין", runway:false,
  desc:"כותרת בשתי שורות ענקיות באמצע המסך, וטבעת תמונות נטויה מקיפה אותה: התמונות שבחצי הקרוב עוברות מלפני האותיות, ואלה שבחצי הרחוק נעלמות מאחוריהן. הגלילה מסובבת את הטבעת ומשנה את ההטיה שלה, ושתי שורות הכותרת זזות לאט לכיוונים מנוגדים.",
  when:"סקשן מעבר אחרי ההירו, פתיחה של אודות או של תיק עבודות, כשיש משפט חזק של שתי שורות קצרות ותמונות שמספרות על העולם של העסק. מתי לא: כותרת ארוכה (השורות לא נשברות, הן ענקיות), סקשן שצריך להעביר מידע, ועמוד שכבר יש בו מהלך תלת ממד גדול אחר.",
  note:NOTE("כותרת ענקית שטבעת כרטיסי תמונות מסתובבת סביבה ועוברת מלפניה ומאחוריה",
    "b149 מקיף מוצר בטבעות שמסתובבות לבד וגרירה, g201 הוא טבעת שנפתחת לשדה, b112 טבעת שמסתובבת בלחיצה, ו-g57 כותרת שזזה בגלילה בלי עומק. כאן הטבעת עוטפת טקסט אמיתי: אותן תמונות קיימות בשתי שכבות, אחת מאחורי הכותרת ואחת לפניה, וכל תמונה נראית רק בשכבה שמתאימה לצד שלה בטבעת.",
    "**שלוש השאלות:** (1) הבנאלי הוא כותרת ענקית עם קרוסלה מתחתיה; כאן התמונות והמילים חולקות את אותו חלל, וזה מה שנותן עומק בלי מודל תלת ממד. (2) ההטיה של הטבעת משתנה עם הגלילה ומראה לגולש שהוא מתקדם בסקשן, והשורות שנפרדות לאט אומרות לו מתי הוא כמעט בסוף. (3) הכותרת תמיד קריאה, גם כשתמונה עוברת לפניה: התמונות קטנות, והחצי הקדמי של הטבעת נמוך מהשורות. **הגיאומטריה:** אותה פרספקטיבה בשתי השכבות, ולכן תמונה שעוברת משכבה לשכבה לא קופצת; המעבר רך סביב הנקודה שבה היא חוצה את הכותרת. השכבה הקדמית היא העתק עם aria-hidden ובלי טקסט חלופי. **טלפון:** 8 תמונות ורדיוס קטן יותר. **בלי JS או בהפחתת תנועה:** כותרת וגריד תמונות רגיל."),
  libs:[],
  css:`.rs{position:relative;background:var(--bg);color:var(--ink)}
.rs-pin{position:relative;display:grid;gap:40px;padding:clamp(48px,8vw,128px) clamp(20px,5vw,72px)}
.rs-mid{display:grid;gap:24px;justify-items:center;text-align:center}
${K("rs")}
.rs h2{margin:0;display:grid;justify-items:center;font-size:clamp(46px,10.5vw,176px);font-weight:800;line-height:.95;letter-spacing:-.02em}
.rs h2 span{display:block}
.rs-mid>p:not(.rs-k){margin:0;max-width:44ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
.rs-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,140px),1fr));gap:12px}
.rs-f{margin:0;overflow:hidden;border-radius:14px;aspect-ratio:3/4;background:var(--card)}
.rs-f img{display:block;width:100%;height:100%;object-fit:cover}
.rs.is-on{height:300vh}
.rs.is-on .rs-pin{position:sticky;top:0;display:grid;place-items:center;height:100vh;height:100svh;padding:0;overflow:hidden}
.rs.is-on .rs-g{position:absolute;inset:0;display:block;perspective:1400px;pointer-events:none}
.rs.is-on .rs-back{z-index:1}
.rs.is-on .rs-front{z-index:3}
.rs.is-on .rs-mid{position:relative;z-index:2;padding-inline:20px}
.rs.is-on h2 span{white-space:nowrap;will-change:transform}
.rs.is-on .rs-f{position:absolute;top:50%;left:50%;width:clamp(80px,8.5vw,150px);box-shadow:${SHADOW};will-change:transform,opacity}`,
  html:`<div class="stage full"><section class="rs" data-rs>
  <div class="rs-pin">
    <div class="rs-g rs-back">
${RS.map((k) => `      <figure class="rs-f">${IMG(k, { eager:true })}</figure>`).join("\n")}
    </div>
    <div class="rs-mid">
      <p class="rs-k">הדרך שלנו</p>
      <h2><span>כל פרויקט</span><span>מתחיל בשאלה</span></h2>
      <p>לפני צבע ולפני פונט, אנחנו שואלים מה הלקוח שלכם צריך להרגיש כשהוא פוגש אתכם בפעם הראשונה.</p>
    </div>
  </div>
</section></div>`,
  js:`(function(){
${SC}
const root=document.querySelector("[data-rs]");
if(!root||matchMedia("(prefers-reduced-motion:reduce)").matches)return;   // כותרת וגריד תמונות רגיל
const back=root.querySelector(".rs-back"),mid=root.querySelector(".rs-mid"),lines=[...root.querySelectorAll("h2 span")];
const phone=innerWidth<800;
if(phone)[...back.children].slice(8).forEach(function(f){f.remove();});
const front=back.cloneNode(true);front.classList.replace("rs-back","rs-front");front.setAttribute("aria-hidden","true");
front.querySelectorAll("img").forEach(function(i){i.alt="";});mid.after(front);
root.classList.add("is-on");
const fb=[...back.children],ff=[...front.children],N=fb.length;
let Rx=1,Rz=1;function size(){const w=root.clientWidth,h=innerHeight;Rx=Math.min(w*(phone?.4:.38),h*.9);Rz=Rx*.8;}
size();addEventListener("resize",size);
let p=0,mx=0,tx=0;
if(!phone&&matchMedia("(hover:hover) and (pointer:fine)").matches)root.addEventListener("pointermove",function(e){tx=e.clientX/innerWidth-.5;go();});
const go=runner(root,function(){
  const tp=prog(root);p+=(tp-p)*.1;mx+=(tx-mx)*.06;
  const rot=p*Math.PI*1.5+mx*.5,tilt=.62-.4*p,st=Math.sin(tilt);
  for(let i=0;i<N;i++){const g=i/N*6.2832+rot,sx=Math.sin(g),cz=Math.cos(g);
    const x=sx*Rx,z=cz*Rz,y=cz*Rz*st*.95+innerHeight*.03;
    const t="translate(-50%,-50%) translate3d("+x.toFixed(1)+"px,"+y.toFixed(1)+"px,"+z.toFixed(1)+"px) rotateY("+(sx*.55).toFixed(3)+"rad)";
    const fo=ss(-.14,.14,cz);fb[i].style.transform=t;ff[i].style.transform=t;
    fb[i].style.opacity=((1-fo)*.9).toFixed(3);ff[i].style.opacity=fo.toFixed(3);}
  const d=(p-.5)*14;lines[0].style.transform="translateX("+(-d).toFixed(2)+"vw)";lines[1].style.transform="translateX("+d.toFixed(2)+"vw)";
  return Math.abs(tp-p)>.0004||Math.abs(tx-mx)>.001;});
go();
})();`,
},
{
  id:"b152", cat:"behavior", name:"תהליך בטורים שהגלילה פותחת אחד אחרי השני", tech:"CSS grid · JS · sticky", status:"ממתין", runway:false,
  desc:"ארבעה שלבים של תהליך עבודה בשורה אחת של טורים. הטור הפעיל מתרחב, והטקסט והתמונה שלו נפתחים, בזמן שהאחרים נשארים צרים עם המספר והשם. הגלילה מעבירה משלב לשלב, ופס התקדמות בארבעה חלקים מתמלא איתה. מעבר עכבר או פוקוס על טור פותח אותו מיד, ולחיצה על שם של שלב גוללת אליו. כשהסקשן נכנס למסך, הרקע שלו מתהפך מכהה לבהיר.",
  when:"\"איך זה עובד\" עם שלושה עד חמישה שלבים קצרים, כשלכל שלב יש משפט או שניים ותמונה: סטודיו, שירות התקנה, קורס, תהליך הזמנה. מתי לא: יותר מחמישה שלבים, שלבים עם הרבה טקסט, ועמוד שכבר יש בו סקשן נעוץ ארוך אחר.",
  note:NOTE("סקשן תהליך שבו טורים מתרחבים אחד אחרי השני בגלילה, עם פס התקדמות מחולק",
    "g150 הוא אקורדיון אופקי שנפתח בהובר בלבד, ושאר סקשני התהליך במאגר הם ציר זמן או כרטיסים קבועים. כאן הגלילה היא שמובילה, ההובר והפוקוס גוברים עליה רק כשהגולש מזיז את העכבר, והרקע מתהפך בכניסה כדי לסמן פרק חדש בעמוד.",
    "**שלוש השאלות:** (1) הבנאלי הוא ארבעה כרטיסים זהים עם מספר; כאן רק שלב אחד מדבר בכל רגע, והשאר מראים איפה הוא ברצף. (2) פס ההתקדמות המחולק נושא את המצב: כמה שלבים עברו וכמה נשארו, והטור שמתרחב הוא המשוב לגלילה. (3) שם של שלב הוא כפתור: לחיצה גוללת בדיוק לשלב הזה, כך שאין צורך לגלול ולחפש. **התרחבות:** המעבר הוא על grid-template-columns של שורה אחת עם ארבעה טורים, לא על רוחב של כל אחד, והטקסט בתוך הטור ברוחב קבוע, כך שהוא לא נשבר מחדש בזמן התנועה. **הובר מול גלילה:** הובר נחשב רק אם העכבר זז בחצי השנייה האחרונה, אחרת סקשן נעוץ שהעכבר עומד עליו לא היה מתקדם. **נגישות:** כל שם שלב הוא כפתור עם aria-expanded. **טלפון:** בלי נעיצה, הטורים זה מתחת לזה עם כל הטקסט, והשלב הקרוב למרכז המסך מודגש. **בלי JS:** כל ארבעת השלבים פתוחים בגריד. **הפחתת תנועה:** אותה התנהגות בלי אנימציה."),
  libs:[],
  css:`.pc{--d:0;position:relative;background:color-mix(in srgb,var(--ink) calc(var(--d) * 100%),var(--bg));color:color-mix(in srgb,var(--bg) calc(var(--d) * 100%),var(--ink))}
.pc-pin{display:grid;gap:clamp(24px,3vw,40px);padding:clamp(40px,6vw,96px) clamp(20px,5vw,72px)}
.pc-hd{display:grid;gap:12px}
${K("pc")}
.pc-hd h2{${H2}}
.pc-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:16px}
.pc-c{display:grid;align-content:start;gap:16px;min-width:0;overflow:hidden;padding:clamp(20px,2vw,28px);border-radius:clamp(16px,1.8vw,24px);background:color-mix(in srgb,var(--card) calc(100% - var(--d) * 100%),color-mix(in srgb,var(--bg) 10%,var(--ink)));transition:background-color .4s ${E}}
.pc-b{display:grid;justify-items:start;gap:8px;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}
.pc-b:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:6px}
.pc-n{font-size:15px;font-weight:700;color:var(--accent);font-variant-numeric:tabular-nums}
.pc-t{font-size:clamp(20px,1.8vw,26px);font-weight:800;line-height:1.2}
.pc-body{display:grid;gap:12px}
.pc-body p{margin:0;font-size:var(--fs-body);line-height:1.6;opacity:.8}
.pc-body .pc-m{font-size:15px;font-weight:700;opacity:1}
.pc-f{margin:0;overflow:hidden;border-radius:12px;aspect-ratio:16/10}
.pc-f img{display:block;width:100%;height:100%;object-fit:cover}
.pc-bar{display:none}
.pc.is-pin{height:340vh}
.pc.is-pin .pc-pin{position:sticky;top:0;height:100vh;height:100svh;align-content:center}
.pc.is-pin .pc-row{grid-template-columns:2.8fr 1fr 1fr 1fr;height:min(62vh,560px);transition:grid-template-columns .8s ${IO}}
.pc.is-pin .pc-c{grid-template-rows:auto minmax(0,1fr)}
.pc.is-pin .pc-body{width:clamp(280px,30vw,460px);align-content:start;opacity:0;visibility:hidden;transform:translateY(16px);transition:opacity .35s ${E},transform .35s ${E},visibility 0s .35s}
.pc.is-pin .pc-c.is-a .pc-body{opacity:1;visibility:visible;transform:none;transition:opacity .6s ${E} .25s,transform .6s ${E} .25s,visibility 0s}
.pc.is-pin .pc-f{aspect-ratio:auto;height:clamp(120px,22vh,240px)}
.pc.is-pin .pc-bar{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.pc-bar i{height:3px;border-radius:2px;overflow:hidden;background:color-mix(in srgb,currentColor 18%,transparent)}
.pc-bar b{display:block;height:100%;background:var(--accent);transform:scaleX(0);transform-origin:right}
.pc.is-list .pc-row{grid-template-columns:minmax(0,1fr)}
.pc.is-list .pc-c{transition:background-color .4s ${E},box-shadow .4s ${E}}
.pc.is-list .pc-c.is-a{box-shadow:inset 0 0 0 2px var(--accent)}
@media(prefers-reduced-motion:reduce){.pc.is-pin .pc-row,.pc.is-pin .pc-body,.pc.is-pin .pc-c.is-a .pc-body,.pc-c{transition:none}}`,
  html:`<div class="stage full"><section class="pc" data-pc>
  <div class="pc-pin">
    <header class="pc-hd"><p class="pc-k">איך זה עובד</p><h2>ארבעה צעדים, ואתר באוויר</h2></header>
    <div class="pc-row" data-order>
${PC.map(([n, t, b, m, img], i) => `      <article class="pc-c${i === 0 ? " is-a" : ""}">
        <button class="pc-b" type="button" aria-expanded="true"><span class="pc-n">${n}</span><span class="pc-t">${t}</span></button>
        <div class="pc-body"><p>${b}</p><p class="pc-m">${m}</p><figure class="pc-f">${IMG(img)}</figure></div>
      </article>`).join("\n")}
    </div>
    <div class="pc-bar" aria-hidden="true">${PC.map(() => "<i><b></b></i>").join("")}</div>
  </div>
</section></div>`,
  js:`(function(){
${SC}
const root=document.querySelector("[data-pc]");
if(!root)return;   // בלי JS כל השלבים פתוחים
const row=root.querySelector(".pc-row"),cols=[...root.querySelectorAll(".pc-c")],bars=[...root.querySelectorAll(".pc-bar b")],n=cols.length;
const wide=matchMedia("(min-width:900px)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches,still=matchMedia("(prefers-reduced-motion:reduce)").matches;
root.classList.add(wide?"is-pin":"is-list");
let act=-1,over=-1,overT=0,raf=0;
function setA(i){if(i===act)return;act=i;
  cols.forEach(function(c,j){c.classList.toggle("is-a",j===i);c.querySelector(".pc-b").setAttribute("aria-expanded",wide?String(j===i):"true");});
  if(wide)row.style.gridTemplateColumns=cols.map(function(c,j){return j===i?"2.8fr":"1fr";}).join(" ");}
function upd(){raf=0;
  const r=root.getBoundingClientRect(),e=cl(1-r.top/innerHeight,0,1);
  root.style.setProperty("--d",(1-ss(.3,.95,e)).toFixed(3));
  if(over>=0&&performance.now()-overT>500&&!cols[over].contains(document.activeElement))over=-1;
  if(wide){const p=prog(root);bars.forEach(function(b,i){b.style.transform="scaleX("+cl(p*n-i,0,1).toFixed(3)+")";});
    setA(over>=0?over:Math.min(n-1,Math.floor(p*n)));}
  else{let best=0,bd=1e9;cols.forEach(function(c,i){const q=c.getBoundingClientRect(),dd=Math.abs(q.top+q.height/2-innerHeight/2);if(dd<bd){bd=dd;best=i;}});setA(best);}}
function req(){if(!raf)raf=requestAnimationFrame(upd);}
cols.forEach(function(c,i){
  if(fine)c.addEventListener("pointermove",function(){over=i;overT=performance.now();req();});
  c.addEventListener("focusin",function(){over=i;overT=performance.now();req();});
  c.querySelector(".pc-b").addEventListener("click",function(){
    const r=root.getBoundingClientRect();let top;
    if(wide)top=scrollY+r.top+(r.height-innerHeight)*((i+.5)/n);
    else{const q=c.getBoundingClientRect();top=scrollY+q.top+q.height/2-innerHeight/2;}
    over=-1;scrollTo({top:top,behavior:still?"auto":"smooth"});});});
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);
upd();
})();`,
},
{
  id:"b153", cat:"behavior", name:"רשימת עבודות במרכז ושני מוקאפים בצדדים שמתחלפים", tech:"CSS sticky · clip-path · JS", status:"ממתין", runway:false,
  desc:"שמות הפרויקטים גדולים במרכז המסך, אחד מתחת לשני. בצד אחד לפטופ ובצד השני טלפון, שניהם נעוצים באמצע המסך בזמן שהרשימה עוברת ביניהם. הפרויקט שקרוב למרכז המסך נדלק, ושני המסכים מתחלפים אליו: התמונה החדשה נחשפת מלמטה מעל הקודמת, צילום רחב בלפטופ וצילום גבוה בטלפון. מעבר עכבר על שם בוחר אותו מיד, ותווית קטנה \"לצפייה בפרויקט\" נצמדת לעכבר.",
  when:"תיק עבודות של סטודיו לאתרים, מעצב או צלם, כשלכל פרויקט יש צילום מסך או תמונה רחבה וגם גבוהה. ארבעה עד שמונה פרויקטים. מתי לא: מוצרים פיזיים בלי מסך (מוקאפים לא מתאימים), יותר משמונה פרויקטים, ופרויקטים בלי תמונה טובה לכל אחד.",
  note:NOTE("רשימת עבודות ממורכזת עם מוקאפים נעוצים בשני הצדדים שמתחלפים לפי השם הפעיל",
    "g120 היא רשימה עם תמונה שצפה ליד העכבר, b110 תמונה אחת נעוצה שמתחלפת לפי הגלילה, ורשימות הפרויקטים עם תצוגה ליד הסמן מראות תמונה רק בהובר. כאן שני מכשירים בגדלים שונים מראים את אותו פרויקט בבת אחת, הגלילה בוחרת לבד, וההחלפה היא חשיפה מכוונת ולא דהייה.",
    "**שלוש השאלות:** (1) הבנאלי הוא גריד של כרטיסי פרויקט; כאן השם הוא הכותרת, והמכשירים מראים מיד איך הפרויקט נראה במחשב ובטלפון, בלי ללחוץ. (2) החשיפה מלמטה מעל התמונה הקודמת שומרת על המשכיות: תמיד רואים מאיפה באנו, והתווית שליד העכבר אומרת מה יקרה בלחיצה. (3) גלילה רגילה מספיקה כדי לעבור על כל העבודות; אין חצים ואין קרוסלה. **המנגנון:** הפעיל נקבע לפי המרחק של כל שם ממרכז המסך, והובר או פוקוס גוברים עליו. כל תמונה מקבלת clip-path מ-inset מלא לאפס; הקודמת נשארת מתחת עד שהחדשה מכסה אותה. המוקאפים בנויים ב-CSS, בלי תמונת מסגרת. **נגישות:** השמות הם קישורים רגילים, המוקאפים aria-hidden כי הם מראה ולא תוכן. **טלפון:** הלפטופ והטלפון קטנים יחד בפס נעוץ מעל הרשימה, בלי תווית עכבר. **בלי JS:** המוקאפים מראים את הפרויקט הראשון והרשימה עובדת. **הפחתת תנועה:** החלפה מיידית, והתווית לא נגררת."),
  libs:[],
  css:`.wl{position:relative;display:grid;gap:clamp(24px,3vw,48px);padding:clamp(40px,6vw,96px) clamp(20px,5vw,72px);background:var(--bg);color:var(--ink)}
.wl-hd{display:grid;gap:12px;justify-items:center;text-align:center}
${K("wl")}
.wl-hd h2{${H2}}
.wl-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,.55fr);gap:clamp(24px,4vw,64px);align-items:start}
.wl-mk{display:contents}
.wl-lap{order:1;position:sticky;top:calc(50vh - clamp(120px,13vw,210px))}
.wl-list{order:2}
.wl-ph{order:3;position:sticky;top:calc(50vh - clamp(150px,16vw,250px));justify-self:center;width:min(100%,200px)}
.wl-scr{position:relative;overflow:hidden;background:var(--card)}
.wl-lap .wl-scr{aspect-ratio:16/10;border:clamp(6px,.7vw,10px) solid var(--ink);border-radius:14px 14px 4px 4px}
.wl-base{display:block;height:clamp(8px,.9vw,14px);margin-inline:-6%;border-radius:0 0 14px 14px;background:color-mix(in srgb,var(--ink) 78%,var(--bg))}
.wl-ph .wl-scr{aspect-ratio:9/19;border:6px solid var(--ink);border-radius:28px}
.wl-scr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;clip-path:inset(100% 0 0 0);transform:scale(1.08);transition:clip-path .8s ${IO},transform 1.2s ${E}}
.wl-scr img.is-p{z-index:1;clip-path:inset(0 0 0 0);transform:none}
.wl-scr img.is-a{z-index:2;clip-path:inset(0 0 0 0);transform:none}
.wl-list{list-style:none;margin:0;padding:calc(36vh - 48px) 0}
.wl-a{display:grid;gap:4px;justify-items:center;text-align:center;padding:clamp(12px,1.4vw,20px) 0;text-decoration:none;color:color-mix(in srgb,var(--ink) 32%,var(--bg));transition:color .4s ${E}}
.wl-a b{font-size:clamp(30px,4.4vw,72px);font-weight:800;line-height:1.05;letter-spacing:-.01em;text-wrap:balance}
.wl-a span{font-size:15px;font-weight:600;color:var(--muted);opacity:0;transform:translateY(-6px);transition:opacity .4s ${E},transform .4s ${E}}
.wl-a.is-a{color:var(--ink)}
.wl-a.is-a span{opacity:1;transform:none}
.wl-a:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:8px}
.wl-cur{position:fixed;top:0;left:0;z-index:50;padding:10px 16px;border-radius:999px;background:var(--ink);color:var(--bg);font-size:14px;font-weight:700;white-space:nowrap;pointer-events:none;opacity:0;scale:.6;transition:opacity .25s ${E},scale .25s ${E}}
.wl-cur.is-on{opacity:1;scale:1}
@media(hover:none),(pointer:coarse){.wl-cur{display:none}}
@media(max-width:900px){.wl-grid{display:block}
.wl-mk{position:sticky;top:8px;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.36fr);align-items:end;gap:16px;padding:12px;border-radius:16px;background:color-mix(in srgb,var(--bg) 92%,transparent)}
.wl-lap,.wl-ph{position:static;width:auto;justify-self:stretch}
.wl-ph .wl-scr{border-width:4px;border-radius:16px}
.wl-list{padding:24px 0 20vh}}
@media(prefers-reduced-motion:reduce){.wl-scr img,.wl-a,.wl-a span,.wl-cur{transition:none}}`,
  html:`<div class="stage"><section class="wl" data-wl>
  <header class="wl-hd"><p class="wl-k">עבודות נבחרות</p><h2>שישה פרויקטים מהשנה האחרונה</h2></header>
  <div class="wl-grid">
    <div class="wl-mk">
      <div class="wl-lap" aria-hidden="true"><div class="wl-scr">
${WL.map(([, , a], i) => `        ${IMG(a, { dec:true, cls:i === 0 ? "is-a" : "" })}`).join("\n")}
      </div><i class="wl-base"></i></div>
      <div class="wl-ph" aria-hidden="true"><div class="wl-scr">
${WL.map(([, , , b], i) => `        ${IMG(b, { dec:true, cls:i === 0 ? "is-a" : "" })}`).join("\n")}
      </div></div>
    </div>
    <ol class="wl-list">
${WL.map(([n, m], i) => `      <li><a class="wl-a${i === 0 ? " is-a" : ""}" href="#"><b>${n}</b><span>${m}</span></a></li>`).join("\n")}
    </ol>
  </div>
  <span class="wl-cur" aria-hidden="true">לצפייה בפרויקט</span>
</section></div>`,
  js:`(function(){
const root=document.querySelector("[data-wl]");
if(!root)return;   // בלי JS: הפרויקט הראשון במסכים
const as=[...root.querySelectorAll(".wl-a")],sets=[...root.querySelectorAll(".wl-scr")].map(function(s){return[...s.querySelectorAll("img")];});
const cur=root.querySelector(".wl-cur"),still=matchMedia("(prefers-reduced-motion:reduce)").matches,fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
let act=0,over=-1,raf=0;
function setA(i){if(i===act)return;
  sets.forEach(function(imgs){imgs.forEach(function(im,j){im.classList.toggle("is-p",j===act);im.classList.toggle("is-a",j===i);});});
  as.forEach(function(a,j){a.classList.toggle("is-a",j===i);});act=i;}
function upd(){raf=0;if(over>=0){setA(over);return;}
  let best=act,bd=1e9;as.forEach(function(a,i){const q=a.getBoundingClientRect(),d=Math.abs(q.top+q.height/2-innerHeight/2);if(d<bd){bd=d;best=i;}});setA(best);}
function req(){if(!raf)raf=requestAnimationFrame(upd);}
as.forEach(function(a,i){
  a.addEventListener("pointerenter",function(){if(fine){over=i;req();}});
  a.addEventListener("pointerleave",function(){over=-1;req();});
  a.addEventListener("focus",function(){over=i;req();});
  a.addEventListener("blur",function(){over=-1;req();});});
addEventListener("scroll",req,{passive:true});addEventListener("resize",req);req();
if(!fine)return;
let x=0,y=0,tx=0,ty=0,on=false,lr=0;
function move(){lr=0;x+=(tx-x)*(still?1:.2);y+=(ty-y)*(still?1:.2);
  cur.style.transform="translate("+(x+18).toFixed(1)+"px,"+(y+18).toFixed(1)+"px)";
  if(Math.abs(tx-x)>.3||Math.abs(ty-y)>.3)lr=requestAnimationFrame(move);}
root.querySelector(".wl-list").addEventListener("pointermove",function(e){tx=e.clientX;ty=e.clientY;
  const hit=!!e.target.closest(".wl-a");if(hit&&!on){x=tx;y=ty;}if(hit!==on){on=hit;cur.classList.toggle("is-on",on);}
  if(!lr)lr=requestAnimationFrame(move);});
root.querySelector(".wl-list").addEventListener("pointerleave",function(){on=false;cur.classList.remove("is-on");});
})();`,
},
];
