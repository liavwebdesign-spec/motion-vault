// smartduke, קבוצה א: מהלכי DOM ו-CSS מתוך הרילים הציבוריים של העמוד (נצפו 6.12.2026).
// ליאב: "את כל התנועות האפשריות". נבנה מאפס מהצפייה בלבד: בלי קוד, טקסט, תמונה, שם מותג או שם מהלך מהמקור.
// קופי בדיוני בעברית, מדיה של המאגר בלבד. b156 מפת מושבים, b157 מדף קופסאות, b158 כתם דיו שעוקב אחרי הסמן, b159 צבע שנשפך ומציף.

const E = "cubic-bezier(.2,.6,.2,1)";

/* ---------- b156: the seat map, generated at build time so the buttons are in the HTML ---------- */
const ROWS = ["א", "ב", "ג", "ד", "ה", "ו"];
const N = 10;
const TAKEN = new Set(["א4", "א5", "ב1", "ב8", "ג2", "ג3", "ד9", "ד10", "ה6", "ו1", "ו9", "ו10"]);
const seatRows = ROWS.map((r) => {
  const seats = [];
  for (let n = 1; n <= N; n++) {
    const mid = (N + 1) / 2, y = Math.round(Math.pow(n - mid, 2) * 0.9);
    const t = TAKEN.has(r + n);
    if (n === N / 2 + 1) seats.push(`<span class="st-gap" aria-hidden="true"></span>`);
    seats.push(`<button class="st-s" type="button" style="--y:${y}px" data-seat="${r}-${n}"${t ? ` disabled aria-label="שורה ${r}, מקום ${n}, תפוס"` : ` aria-pressed="false" aria-label="שורה ${r}, מקום ${n}"`}></button>`);
  }
  return `<div class="st-row"><span class="st-rl" aria-hidden="true">${r}</span>${seats.join("")}<span class="st-rl" aria-hidden="true">${r}</span></div>`;
}).join("\n        ");

/* ---------- b157: three product boxes ---------- */
const BOXES = [
  { k: "tea", name: "תה ירוק עם נענע", w: "80 גרם", c: "#4a6640", back: ["תה ירוק", "נענע מיובשת", "קליפת לימון"],
    pop: `<svg viewBox="0 0 80 80"><path d="M14 66 C 14 30, 40 10, 68 12 C 66 42, 46 66, 14 66 Z" fill="#6f9a52"/><path d="M14 66 C 30 50, 44 36, 60 20" fill="none" stroke="#3d5a2c" stroke-width="3" stroke-linecap="round"/></svg>` },
  { k: "spice", name: "תערובת שקשוקה", w: "120 גרם", c: "#a13d27", back: ["פפריקה מתוקה", "כמון", "שום קלוי", "צ'ילי"],
    pop: `<svg viewBox="0 0 80 80"><path d="M22 20 C 30 30, 34 46, 58 66 C 66 72, 72 64, 66 56 C 52 42, 44 30, 34 16 Z" fill="#d2452b"/><path d="M34 16 C 30 10, 24 8, 18 10" fill="none" stroke="#4a6a2a" stroke-width="4" stroke-linecap="round"/></svg>` },
  { k: "salt", name: "מלח ים עם עשבים", w: "150 גרם", c: "#2a5068", back: ["מלח ים גס", "זעתר", "אורגנו"],
    pop: `<svg viewBox="0 0 80 80"><rect x="16" y="30" width="20" height="20" rx="3" transform="rotate(18 26 40)" fill="#e9eef2"/><rect x="40" y="18" width="16" height="16" rx="3" transform="rotate(-14 48 26)" fill="#d6e1e8"/><rect x="44" y="44" width="22" height="22" rx="3" transform="rotate(32 55 55)" fill="#f4f7f9"/></svg>` },
];
const boxHtml = BOXES.map((b, i) => `
      <li class="bx-it" style="--c:${b.c}">
        <div class="bx-sc">
          <div class="bx-b" data-box>
            <div class="bx-f bx-front"><span class="bx-br">בית התבלין</span><strong>${b.name}</strong><span class="bx-wt">${b.w}</span></div>
            <div class="bx-f bx-back"><span class="bx-br">מה בפנים</span><ul>${b.back.map((x) => `<li>${x}</li>`).join("")}</ul></div>
            <div class="bx-f bx-side bx-r" aria-hidden="true"></div>
            <div class="bx-f bx-side bx-l" aria-hidden="true"></div>
            <div class="bx-f bx-bot" aria-hidden="true"></div>
            <div class="bx-f bx-in bx-ib" aria-hidden="true"></div>
            <div class="bx-f bx-in bx-if" aria-hidden="true"></div>
            <div class="bx-f bx-in bx-side bx-ir" aria-hidden="true"></div>
            <div class="bx-f bx-in bx-side bx-il" aria-hidden="true"></div>
            <div class="bx-f bx-in bx-fl" aria-hidden="true"></div>
            <div class="bx-f bx-lid" aria-hidden="true"></div>
            <div class="bx-pop" aria-hidden="true">${b.pop}</div>
          </div>
        </div>
        <div class="bx-ct"><button type="button" data-act="flip" aria-pressed="false">לצד האחורי<span class="vh">: ${b.name}</span></button><button type="button" data-act="open" aria-pressed="false">לפתוח<span class="vh">: ${b.name}</span></button></div>
      </li>`).join("");

const H2 = (id, t) => `<h2 id="${id}">${t}</h2>`;

export default [
{
  id:"b156", cat:"behavior", name:"מפת מושבים שבוחרים בה מקום", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"מפת אולם קטנה מול במה מעוגלת, והשורות מתעקלות סביבה. לוחצים על מקום פנוי והוא קופץ ונצבע, ונקודה בצבע שלו עפה בקשת אל כרטיס ההזמנה שלצד המפה ונוחתת שם כתווית עם השורה והמקום. הסכום והמונה מתעדכנים, מקום תפוס לא נלחץ, ואפשר להסיר מקום מהכרטיס עצמו.",
  when:"כל מקום שבו בוחרים כיסא או משבצת מתוך מפה: הופעות והצגות, קולנוע קטן, סדנאות עם מספר מקומות, ארוחות שף סביב שולחן, טיסות קצרות, שולחנות באירוע. מתי לא: כשאין באמת מקומות מסומנים (כרטיס כניסה כללי), או כשהמפה גדולה מכמה מאות מקומות, שם צריך זום ומפה אמיתית ולא גריד כפתורים.",
  libs:[],
  css:`.st{position:relative;padding:clamp(24px,4vw,56px) clamp(20px,4vw,56px)}
.st-hd{display:grid;gap:10px;margin-bottom:clamp(20px,3vw,40px)}
.st-hd h2{margin:0;font-size:clamp(30px,3.6vw,52px);line-height:1.08;font-weight:800;letter-spacing:-.01em;text-wrap:balance}
.st-hd p{margin:0;max-width:46ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
.st-w{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(280px,1fr);gap:clamp(20px,3vw,48px);align-items:start}
.st-map{display:grid;justify-items:center;gap:6px;padding:clamp(16px,2vw,28px);border-radius:22px;background:var(--bg)}
/* the stage: an arc, the rows bend around it with a fixed per-seat offset (translate, never layout) */
.st-stage{width:min(100%,460px);height:auto;display:block}
.st-stage path{fill:none;stroke:var(--ink);stroke-opacity:.5;stroke-width:3;stroke-linecap:round}
.st-sl{margin:-6px 0 18px;font-size:14px;font-weight:700;letter-spacing:.06em;color:var(--muted)}
.st-row{display:flex;align-items:flex-start;gap:6px;direction:rtl}
.st-rl{width:18px;font-size:13px;font-weight:700;line-height:26px;text-align:center;color:var(--muted)}
.st-gap{width:14px}
.st-s{width:28px;height:26px;padding:0;border:1.5px solid color-mix(in srgb,var(--ink) 30%,transparent);border-radius:8px 8px 4px 4px;background:var(--card);cursor:pointer;
  translate:0 var(--y,0px);transition:background-color .25s,border-color .25s,transform .2s ${E}}
.st-s:hover:not(:disabled){transform:translateY(-3px)}
.st-s:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.st-s[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);animation:st-pop .42s ${E}}
.st-s:disabled{cursor:not-allowed;background:color-mix(in srgb,var(--ink) 14%,var(--bg));border-color:transparent}
@keyframes st-pop{40%{transform:scale(1.28)}100%{transform:scale(1)}}
.st-lg{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:18px 0 0;padding:0;list-style:none;font-size:14px;color:var(--muted)}
.st-lg li{display:flex;align-items:center;gap:8px}
.st-lg i{display:block;width:22px;height:20px;border-radius:6px 6px 3px 3px;border:1.5px solid color-mix(in srgb,var(--ink) 30%,transparent);background:var(--card)}
.st-lg .on{background:var(--accent);border-color:var(--accent)}
.st-lg .off{background:color-mix(in srgb,var(--ink) 14%,var(--bg));border-color:transparent}
/* the booking card */
.st-card{display:grid;gap:14px;padding:clamp(20px,2.4vw,32px);border-radius:22px;background:var(--card);box-shadow:0 18px 44px -28px color-mix(in srgb,var(--ink) 45%,transparent)}
.st-card h3{margin:0;font-size:22px;line-height:1.2;font-weight:800}
.st-ev{margin:0;font-size:15px;color:var(--muted)}
.st-chips{display:flex;flex-wrap:wrap;gap:8px;min-height:40px;margin:0;padding:0;list-style:none}
.st-chips li{display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:4px 6px 4px 12px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-size:15px;font-weight:700;animation:st-in .32s ${E}}
.st-chips li.st-wait{visibility:hidden;animation:none}
.st-chips li.st-out{animation:st-outk .22s ${E} forwards}
@keyframes st-in{from{transform:scale(.6);opacity:0}}
@keyframes st-outk{to{transform:scale(.6);opacity:0}}
.st-x{display:grid;place-items:center;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer}
.st-x svg{width:14px;height:14px}
.st-x:focus-visible{outline:2px solid currentColor;outline-offset:1px}
.st-empty{margin:0;font-size:15px;color:var(--muted)}
.st-sum{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding-top:14px;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}
.st-cnt{font-size:15px;color:var(--muted)}
.st-tot b{display:inline-block;font-size:clamp(26px,2.4vw,34px);font-weight:800;font-variant-numeric:tabular-nums}
.st-tot b.st-bump{animation:st-bump .36s ${E}}
@keyframes st-bump{from{transform:translateY(8px);opacity:.3}}
.st-go{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 24px;border-radius:999px;background:var(--ink);color:var(--bg);font-weight:700;text-decoration:none}
.st-go[aria-disabled="true"]{opacity:.45}
.st-go:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.st-msg{margin:0;min-height:1.5em;font-size:14px;font-weight:700;color:var(--ink)}
.st-card.st-no{animation:st-no .4s ${E}}
@keyframes st-no{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}
/* the dot that flies from the seat to the card */
.st-fly{position:absolute;z-index:3;width:18px;height:18px;translate:-50% -50%;border-radius:6px 6px 3px 3px;background:var(--accent);pointer-events:none}
@media (prefers-reduced-motion:reduce){.st-s,.st-s[aria-pressed="true"],.st-chips li,.st-tot b.st-bump,.st-card.st-no{animation:none!important;transition:none!important}}
@media (max-width:860px){.st-w{grid-template-columns:1fr}
  .st-map{padding:14px 8px}
  .st-row{gap:4px}.st-s{width:25px;height:24px}.st-rl{width:14px;font-size:12px}.st-gap{width:10px}}`,
  html:`<div class="stage"><section class="st" data-st aria-labelledby="b156h">
  <div class="st-hd">${H2("b156h", "בחרו איפה לשבת")}<p>לחצו על מקום פנוי. כל מקום שבחרתם עובר לכרטיס, והסכום מתעדכן לבד.</p></div>
  <div class="st-w">
    <div class="st-map">
      <svg class="st-stage" viewBox="0 0 460 44" aria-hidden="true"><path d="M14 38 Q230 -6 446 38"/></svg>
      <p class="st-sl">הבמה</p>
      <div class="st-rows" role="group" aria-label="מפת המקומות באולם">
        ${seatRows}
      </div>
      <ul class="st-lg"><li><i></i>פנוי</li><li><i class="on"></i>נבחר</li><li><i class="off"></i>תפוס</li></ul>
    </div>
    <aside class="st-card" aria-label="ההזמנה שלכם">
      <h3>ההזמנה שלכם</h3>
      <p class="st-ev">ערב שירי משוררים · יום חמישי, 21:00</p>
      <ul class="st-chips" aria-label="המקומות שבחרתם"></ul>
      <p class="st-empty">עוד לא בחרתם מקום. שתי השורות הראשונות ב־180 ₪, השאר ב־140 ₪.</p>
      <div class="st-sum"><span class="st-cnt">0 מקומות</span><span class="st-tot">סה״כ <b>0 ₪</b></span></div>
      <a class="st-go" href="#b156h" aria-disabled="true">להמשך ההזמנה</a>
      <p class="st-msg" aria-live="polite"></p>
    </aside>
  </div>
</section></div>`,
  js:`(function(){
const X='<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
document.querySelectorAll("[data-st]").forEach(function(root){
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const chips=root.querySelector(".st-chips"),empty=root.querySelector(".st-empty"),tot=root.querySelector(".st-tot b"),cnt=root.querySelector(".st-cnt"),go=root.querySelector(".st-go"),msg=root.querySelector(".st-msg"),card=root.querySelector(".st-card");
  const MAX=6,sel=new Map();
  const price=function(r){return r==="א"||r==="ב"?180:140;};
  const fmt=function(n){return n.toLocaleString("he-IL")+" ₪";};
  function say(t,bad){msg.textContent=t;if(bad&&!rm){card.classList.remove("st-no");void card.offsetWidth;card.classList.add("st-no");}}
  function sum(){
    let s=0;sel.forEach(function(v){s+=price(v.r);});
    const n=sel.size;tot.textContent=fmt(s);
    if(!rm){tot.classList.remove("st-bump");void tot.offsetWidth;tot.classList.add("st-bump");}
    cnt.textContent=n===1?"מקום אחד":n+" מקומות";
    empty.hidden=n>0;go.setAttribute("aria-disabled",n?"false":"true");
  }
  function fly(b,li){
    if(rm){li.classList.remove("st-wait");return;}
    const rr=root.getBoundingClientRect(),sb=b.getBoundingClientRect(),lb=li.getBoundingClientRect();
    const x0=sb.left+sb.width/2-rr.left,y0=sb.top+sb.height/2-rr.top,dx=lb.left+lb.width/2-rr.left-x0,dy=lb.top+lb.height/2-rr.top-y0;
    const f=document.createElement("span");f.className="st-fly";f.style.left=x0+"px";f.style.top=y0+"px";root.appendChild(f);
    const lift=Math.min(140,Math.abs(dx)*.35+60);
    f.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate("+dx*.5+"px,"+(dy*.5-lift)+"px) scale(1.25)",offset:.5},{transform:"translate("+dx+"px,"+dy+"px) scale(.7)",opacity:.6}],{duration:640,easing:"cubic-bezier(.2,.6,.2,1)"}).onfinish=function(){f.remove();li.classList.remove("st-wait");};
  }
  function toggle(b){
    const id=b.dataset.seat,p=id.split("-");
    if(b.getAttribute("aria-pressed")==="true"){
      b.setAttribute("aria-pressed","false");
      const li=sel.get(id).li;sel.delete(id);
      if(rm)li.remove();else{li.classList.add("st-out");setTimeout(function(){li.remove();},230);}
      say("הסרתם את שורה "+p[0]+", מקום "+p[1]+".");sum();return;
    }
    if(sel.size>=MAX){say("אפשר לבחור עד "+MAX+" מקומות בהזמנה אחת.",true);return;}
    b.setAttribute("aria-pressed","true");
    const li=document.createElement("li");li.className="st-wait";
    li.innerHTML="<span>"+p[0]+" "+p[1]+"</span><button class=\\"st-x\\" type=\\"button\\" data-for=\\""+id+"\\" aria-label=\\"הסרת שורה "+p[0]+" מקום "+p[1]+"\\">"+X+"</button>";
    chips.appendChild(li);sel.set(id,{r:p[0],li:li});
    say("שורה "+p[0]+", מקום "+p[1]+" נוסף להזמנה.");sum();fly(b,li);
  }
  root.addEventListener("click",function(e){
    const s=e.target.closest(".st-s");if(s&&!s.disabled){toggle(s);return;}
    const x=e.target.closest(".st-x");if(x){const b=root.querySelector('[data-seat="'+x.dataset.for+'"]');toggle(b);b.focus();return;}
    if(e.target.closest(".st-go")&&!sel.size){e.preventDefault();say("בחרו קודם מקום אחד לפחות.",true);}
  });
});
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של מפת מושבים שבוחרים בה מקום. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** אין במאגר בחירה מתוך מפה. הקרובים הם עגלות ומונים (כמות שעולה בכפתור), וכאן הבחירה היא מיקום, והכרטיס בונה את ההזמנה מהמקומות עצמם. **הבנאלי:** טבלת שורות ומספרים עם תיבות סימון, או בחירת כמות בלי לראות איפה יושבים. **המצב:** הכיסא שנצבע, הנקודה שעפה לכרטיס והתווית שנוחתת שם הן אותו מצב בשלוש צורות, כך שרואים מה נבחר גם בלי לגלול לכרטיס. **מה זה מקל:** בחירת מקום והסרה שלו בלחיצה אחת כל אחת, בלי טופס, ועם סכום שמתעדכן מול העיניים. **נגישות:** כל מקום הוא כפתור עם שורה ומספר ו-aria-pressed, מקום תפוס הוא disabled, והודעה חיה אומרת מה נוסף או הוסר. **המנוע:** CSS ו-JS קטן בלי ספרייה. העיקול של השורות הוא translate קבוע לכל כיסא, והנקודה עפה ב-Web Animations על transform בלבד. **טלפון:** הכרטיס יורד מתחת למפה, הכיסאות 25 פיקסלים. **הפחתת תנועה:** בלי קפיצה ובלי מעוף, התווית מופיעה ישר בכרטיס.",
},
{
  id:"b157", cat:"behavior", name:"מדף קופסאות מוצר שנוטות, מתהפכות ונפתחות", tech:"CSS 3D · JS", status:"ממתין", runway:false,
  desc:"שלוש קופסאות מוצר תלת-ממדיות על מדף, בזווית שרואים בה חזית, צד ומכסה. מעבר עכבר מטה קופסה קדימה אל הקורא. כפתור אחד מסובב אותה לצד האחורי, שבו כתוב מה בפנים, וכפתור שני פותח את המכסה על הציר שלו, ואחד הרכיבים קופץ מתוך הקופסה.",
  when:"מוצר ארוז שהאריזה שלו היא חלק מהמכירה: תבלינים, תה וקפה, קוסמטיקה, שוקולד, נרות, מארזי מתנה. הצד האחורי הוא המקום לרכיבים, להוראות או לסיפור. מתי לא: מוצר בלי אריזה (בגדים, שירות), או יותר מארבע קופסאות, כי אז זה כבר קטלוג וצריך גריד עם תמונות.",
  libs:[],
  css:`.bx{padding:clamp(24px,4vw,56px) clamp(20px,4vw,56px)}
.bx-hd{display:grid;gap:10px;margin-bottom:clamp(8px,2vw,20px)}
.bx-hd h2{margin:0;font-size:clamp(30px,3.6vw,52px);line-height:1.08;font-weight:800;letter-spacing:-.01em;text-wrap:balance}
.bx-hd p{margin:0;max-width:46ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
.bx-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,32px);margin:0;padding:0;list-style:none}
.bx-it{display:grid;justify-items:center;gap:20px}
/* the scene: perspective here, preserve-3d on the box. Nothing between them may clip or filter, or the box goes flat */
.bx-sc{--w:180px;--h:230px;--d:96px;display:grid;place-items:center;width:100%;height:calc(var(--h) + 170px);padding-top:112px;perspective:1100px;perspective-origin:50% 30%}
.bx-b{--rx:-14deg;--ry:-24deg;--ly:0px;--fl:0deg;position:relative;width:var(--w);height:var(--h);transform-style:preserve-3d;
  transform:translateY(var(--ly)) rotateX(var(--rx)) rotateY(calc(var(--ry) + var(--fl)));transition:transform .8s ${E};cursor:pointer}
.bx-it:hover .bx-b,.bx-it:focus-within .bx-b{--rx:-24deg;--ry:-16deg;--ly:-12px}
.bx-b.is-flip{--fl:180deg}
.bx-f{position:absolute;inset:0;backface-visibility:hidden;background:var(--c)}
.bx-front,.bx-back{display:grid;align-content:space-between;justify-items:start;padding:20px 18px;color:#fff;border-radius:2px}
.bx-front{transform:translateZ(calc(var(--d) / 2));background:linear-gradient(160deg,color-mix(in srgb,var(--c) 82%,#fff),var(--c) 60%)}
.bx-back{transform:rotateY(180deg) translateZ(calc(var(--d) / 2));align-content:start;gap:12px}
.bx-br{font-size:13px;font-weight:700;letter-spacing:.06em;opacity:.9}
.bx-front strong{font-size:24px;line-height:1.12;font-weight:800;text-wrap:balance}
.bx-wt{font-size:14px;font-weight:600}
.bx-back ul{display:grid;gap:6px;margin:0;padding:0;list-style:none;font-size:16px;font-weight:600;line-height:1.3}
.bx-side{inset:0 auto auto calc((var(--w) - var(--d)) / 2);width:var(--d);height:var(--h);background:color-mix(in srgb,var(--c) 72%,#000)}
.bx-r{transform:rotateY(90deg) translateZ(calc(var(--w) / 2))}
.bx-l{transform:rotateY(-90deg) translateZ(calc(var(--w) / 2))}
.bx-bot{inset:calc((var(--h) - var(--d)) / 2) 0 auto 0;height:var(--d);transform:rotateX(-90deg) translateZ(calc(var(--h) / 2));background:color-mix(in srgb,var(--c) 55%,#000)}
/* the inside: five panels facing inward, so an open box shows a dark inside and not the page behind it */
.bx-in{background:color-mix(in srgb,var(--c) 45%,#000)}
.bx-ib{transform:translateZ(calc(var(--d) / -2 + 1px))}
.bx-if{transform:rotateY(180deg) translateZ(calc(var(--d) / -2 + 1px))}
.bx-ir{transform:rotateY(-90deg) translateZ(calc(var(--w) / -2 + 1px))}
.bx-il{transform:rotateY(90deg) translateZ(calc(var(--w) / -2 + 1px))}
.bx-fl{inset:calc((var(--h) - var(--d)) / 2) 0 auto 0;height:var(--d);transform:rotateX(90deg) translateZ(calc(var(--h) / -2 + 1px));background:color-mix(in srgb,var(--c) 35%,#000)}
/* the lid hangs on the back top edge: closed at 90deg, open past vertical */
.bx-lid{inset:0 0 auto 0;height:var(--d);transform-origin:50% 0;transform:translateZ(calc(var(--d) / -2)) rotateX(90deg);background:color-mix(in srgb,var(--c) 86%,#fff);backface-visibility:visible;transition:transform .7s ${E}}
.bx-b.is-open .bx-lid{transform:translateZ(calc(var(--d) / -2)) rotateX(206deg)}
.bx-pop{position:absolute;left:50%;top:50%;width:76px;height:76px;translate:-50% -50%;opacity:0;transform:scale(.3);transition:transform .6s ${E},opacity .3s}
.bx-pop svg{display:block;width:100%;height:100%}
.bx-b.is-open .bx-pop{opacity:1;transform:translateY(calc(var(--h) * -.5 - 60px)) scale(1) rotate(-8deg);transition-delay:.28s}
.bx-ct{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.bx-ct button{min-height:44px;padding:8px 18px;border:1.5px solid color-mix(in srgb,var(--ink) 25%,transparent);border-radius:999px;background:var(--bg);color:var(--ink);font:inherit;font-size:15px;font-weight:700;cursor:pointer;transition:background-color .2s,color .2s}
.bx-ct button[aria-pressed="true"]{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.bx-ct button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.bx-b,.bx-lid,.bx-pop{transition:none!important}}
/* phone: a row you swipe, one box and a peek of the next */
@media (max-width:860px){
  .bx-row{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:8px;margin-inline:calc(clamp(20px,4vw,56px) * -1);padding-inline:clamp(20px,4vw,56px)}
  .bx-it{flex:0 0 76%;scroll-snap-align:center}
  .bx-sc{--w:150px;--h:196px;--d:80px}
  .bx-front strong{font-size:20px}}`,
  html:`<div class="stage"><section class="bx" data-bx aria-labelledby="b157h">
  <div class="bx-hd">${H2("b157h", "שלוש קופסאות, ומה שיש בתוכן")}<p>הפכו קופסה כדי לקרוא מה בפנים, או פתחו אותה ותראו מה מחכה מתחת למכסה.</p></div>
  <ul class="bx-row">${boxHtml}
  </ul>
</section></div>`,
  js:`(function(){
document.querySelectorAll("[data-bx]").forEach(function(root){
  function set(it,act,on){
    const b=it.querySelector("[data-box]"),btn=it.querySelector('[data-act="'+act+'"]');
    if(on===undefined)on=btn.getAttribute("aria-pressed")!=="true";
    btn.setAttribute("aria-pressed",on?"true":"false");
    b.classList.toggle(act==="flip"?"is-flip":"is-open",on);
  }
  root.addEventListener("click",function(e){
    const it=e.target.closest(".bx-it");if(!it)return;
    const btn=e.target.closest("[data-act]");
    if(btn){set(it,btn.dataset.act);return;}
    if(e.target.closest("[data-box]"))set(it,"flip");
  });
});
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של קופסאות מוצר שנוטות אל הקורא, מתהפכות ונפתחות. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** g95 הוא קובייה שמסתובבת עם הגלילה ו-css15 כרטיס שמתהפך בשטוח. כאן זו אריזה אמיתית עם עובי, מכסה על ציר ותוכן שקופץ ממנה, והקורא הוא שמחליט מה לראות. **הבנאלי:** תמונת מוצר שטוחה וגלריה של ארבע זוויות. **המצב:** הקופסה עצמה היא המצב: הפוכה או לא, פתוחה או לא, ושני הכפתורים מתחתיה מסומנים בהתאם. **מה זה מקל:** קריאת הרכיבים בלחיצה אחת, בלי לפתוח עמוד מוצר. **המנוע:** CSS 3D וקצת JS להחלפת מחלקות. שש פאות בחוץ וחמש פנימה, כדי שקופסה פתוחה תראה פנים כהה. משתנה רק transform. **מלכודת:** אסור overflow, filter או opacity על מה שבין הסצנה לקופסה, אחרת הדפדפן משטיח אותה. **טלפון:** שורה שגוללים לצד, קופסה ועוד חצי. **הפחתת תנועה:** אותם מצבים, בלי מעבר.",
},
{
  id:"b158", cat:"behavior", name:"כתם דיו שעוקב אחרי הסמן וחושף שכבה שנייה", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"עיגול גדול נע אחרי הסמן באיחור קל ונמתח לכיוון התנועה כמו טיפת דיו. בתוכו הסקשן מתהפך: הכותרת בצבעים הפוכים, והצילום מתחלף לגרסת שרטוט עם מידות שלא רואים מבחוץ. העיגול עומד במקום ברגע שהסמן עוצר, ובטלפון זזים איתו במגע.",
  when:"כשיש שכבה שנייה אמיתית מאחורי מה שרואים: אדריכלות ועיצוב פנים (התוכנית מאחורי החדר), מוצר עם מבנה פנימי, לפני ואחרי, חומר גלם מול תוצר. הוא מזמין לשחק ונותן לקורא סיבה להישאר. מתי לא: סקשן עם טופס או כפתורים צפופים, או כשהשכבה השנייה היא רק אפקט בלי מידע, כי אז זה קישוט שמסתיר את הכותרת.",
  libs:[],
  css:`.ik{position:relative;overflow:hidden;isolation:isolate;border-radius:28px;background:var(--bg);color:var(--ink);touch-action:pan-y}
.ik-pad{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);align-items:center;gap:clamp(20px,4vw,64px);min-height:clamp(520px,78vh,740px);padding:clamp(28px,5vw,72px)}
.ik-tx{display:grid;gap:18px;justify-items:start}
.ik-tx h2,.ik-tx .h2l{margin:0;font-size:clamp(36px,5vw,76px);line-height:1.02;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
.ik-tx p:not(.h2l){margin:0;max-width:40ch;font-size:var(--fs-body);line-height:1.6;color:var(--muted)}
.ik-cta{display:inline-flex;align-items:center;min-height:50px;padding:12px 24px;border-radius:999px;background:var(--ink);color:var(--bg);font-weight:700;text-decoration:none}
.ik-cta:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.ik-ph{position:relative;margin:0;aspect-ratio:4/3;border-radius:22px;overflow:hidden}
.ik-ph img{display:block;width:100%;height:100%;object-fit:cover}
/* the second layer: the same layout, inverted, with the photo as a drawing */
.ik-alt{background:var(--ink);color:var(--bg)}
.ik-alt .ik-tx p:not(.h2l){color:color-mix(in srgb,var(--bg) 78%,var(--ink))}
.ik-alt .ik-cta{background:var(--bg);color:var(--ink)}
.ik-alt .ik-ph img{filter:grayscale(1) invert(1) contrast(1.35) brightness(1.05)}
.ik-alt .ik-ph::after{content:"";position:absolute;inset:0;background:var(--accent);mix-blend-mode:multiply;opacity:.55}
.ik-dim{position:absolute;z-index:1;inset-inline-start:var(--x);top:var(--y);padding:6px 10px;border:1.5px solid currentColor;border-radius:8px;font-size:14px;font-weight:700;line-height:1;color:var(--bg);background:var(--ink)}
/* the lens: a circle that only translates, rotates and stretches; its child gets the inverse matrix so the second layer stays put */
.ik-lens{position:absolute;left:0;top:0;z-index:2;width:calc(var(--r) * 2);height:calc(var(--r) * 2);border-radius:50%;overflow:hidden;transform-origin:0 0;pointer-events:none;--r:clamp(84px,11vw,150px);will-change:transform}
.ik-in{position:absolute;left:0;top:0;transform-origin:0 0}
.ik-in .ik-pad{min-height:100%;height:100%}
@media (max-width:860px){.ik-pad{grid-template-columns:1fr;gap:24px;min-height:0;padding:28px 20px 24px}
  .ik-tx h2,.ik-tx .h2l{font-size:clamp(34px,10vw,48px)}
  .ik-lens{--r:72px}}`,
  html:`<div class="stage"><section class="ik" data-ik aria-labelledby="b158h">
  <div class="ik-pad ik-base">
    <div class="ik-tx">
      <h2 id="b158h">חדר שנראה כאילו תמיד היה כאן</h2>
      <p>שום דבר בו לא קרה במקרה. העבירו את הסמן על הסקשן וראו את התוכנית שמתחת.</p>
      <a class="ik-cta" href="#b158h">לפרויקטים שלנו</a>
    </div>
    <figure class="ik-ph"><img src="../assets/media/real/s13/proj-a.webp" width="1800" height="1200" alt="סלון כהה עם חלון גדול" loading="lazy" decoding="async"></figure>
  </div>
  <div class="ik-lens" aria-hidden="true"><div class="ik-in">
    <div class="ik-pad ik-alt">
      <div class="ik-tx">
        <p class="h2l">חדר שנראה כאילו תמיד היה כאן</p>
        <p>שום דבר בו לא קרה במקרה. העבירו את הסמן על הסקשן וראו את התוכנית שמתחת.</p>
        <span class="ik-cta">לפרויקטים שלנו</span>
      </div>
      <div class="ik-ph"><img src="../assets/media/real/s13/proj-a.webp" width="1800" height="1200" alt="" loading="lazy" decoding="async">
        <span class="ik-dim" style="--x:8%;--y:10%">תקרה 2.80 מ׳</span>
        <span class="ik-dim" style="--x:46%;--y:30%">חלון 3.20 מ׳</span>
        <span class="ik-dim" style="--x:14%;--y:72%">ספה 2.40 מ׳</span>
      </div>
    </div>
  </div></div>
</section></div>`,
  js:`(function(){
document.querySelectorAll("[data-ik]").forEach(function(root){
  const lens=root.querySelector(".ik-lens"),inner=root.querySelector(".ik-in");
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=1,H=1,R=100,x=0,y=0,tx=0,ty=0,k=1,tk=1,vx=0,vy=0,raf=0,placed=false;
  function home(){const ph=root.querySelector(".ik-base .ik-ph").getBoundingClientRect(),rr=root.getBoundingClientRect();return[ph.left-rr.left+ph.width*.32,ph.top-rr.top+ph.height*.42];}
  function size(){
    W=root.clientWidth;H=root.clientHeight;R=lens.offsetWidth/2;
    inner.style.width=W+"px";inner.style.height=H+"px";
    if(!placed){const h=home();x=tx=h[0];y=ty=h[1];placed=true;}
    draw();
  }
  function draw(){
    const sp=Math.hypot(vx,vy),s=rm?0:Math.min(.32,sp/70),a=Math.atan2(vy,vx)*180/Math.PI,kk=Math.max(.001,k);
    const m=new DOMMatrix().translate(x,y).rotate(a).scale(1+s,1-s*.55).rotate(-a).scale(kk).translate(-R,-R);
    lens.style.transform=m.toString();inner.style.transform=m.inverse().toString();
  }
  function tick(){
    raf=0;const f=rm?1:.16;
    const nx=x+(tx-x)*f,ny=y+(ty-y)*f;vx=nx-x;vy=ny-y;x=nx;y=ny;k+=(tk-k)*(rm?1:.2);
    draw();
    if(Math.abs(tx-x)>.15||Math.abs(ty-y)>.15||Math.abs(tk-k)>.002||Math.hypot(vx,vy)>.05)raf=requestAnimationFrame(tick);
    else{vx=vy=0;draw();}
  }
  function go(){if(!raf)raf=requestAnimationFrame(tick);}
  function to(e){const rr=root.getBoundingClientRect();tx=e.clientX-rr.left;ty=e.clientY-rr.top;go();}
  root.addEventListener("pointermove",function(e){if(e.pointerType==="mouse"||e.buttons)to(e);});
  root.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")to(e);});
  root.addEventListener("pointerenter",function(e){if(e.pointerType==="mouse"){tk=1;to(e);}});
  new ResizeObserver(size).observe(root);
  size();
});
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס שבהם כתם כהה עוקב אחרי הסמן והופך את מה שמתחתיו. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** css36 הוא כתם שהופך מילה ונע לבד ב-CSS, g101 עדשת רנטגן שנעה עם הגלילה, b92 עדשת זכוכית ו-b79 עיגולים דביקים. כאן העדשה ביד של הקורא, נמתחת לפי המהירות, ובתוכה יש שכבת מידע אחרת ולא רק צבע הפוך. **הבנאלי:** תמונת לפני ואחרי עם ידית גרירה. **המצב:** העיגול נשאר איפה שעזבו אותו, כך שהשכבה השנייה מסומנת תמיד ולא נעלמת כשהסמן יוצא. **מה זה מקל:** להשוות את החדר לתוכנית שלו באותו מקום בדיוק, בלי לעבור בין שתי תמונות. **המנוע:** JS בלי ספרייה. העדשה מקבלת מטריצה אחת (הזזה, סיבוב, מתיחה) והילד שלה את ההופכית, כך שהשכבה השנייה עומדת במקום. רק transform, והלולאה רצה רק עד שהעיגול נעצר. **השכבה השנייה:** אותו צילום של המאגר עם פילטר קבוע וצבע המותג, ותוויות מידה. בלי תמונה נוספת. **טלפון:** עיגול קטן יותר, נגיעה או גרירה מזיזות אותו, והגלילה האנכית לא נחסמת. **הפחתת תנועה:** העיגול קופץ ישר למקום, בלי איחור ובלי מתיחה. **נגישות:** השכבה השנייה היא aria-hidden והעיגול לא חוסם לחיצות, כל התוכן קיים בשכבה הרגילה.",
},
{
  id:"b159", cat:"behavior", name:"צבע שנשפך מפחית ומציף את הסקשן", tech:"CSS · JS", status:"ממתין", runway:false,
  desc:"פחית צבע תלויה בראש הסקשן. בוחרים גוון, הפחית נוטה, זרם צבע יורד עד הרצפה, ושלולית מתפשטת מהנקודה שבה נחת עד שהיא מכסה את כל הסקשן. הרקע נשאר בגוון החדש, הטקסט מתחלף לצבע שקריא עליו, והפחית חוזרת למקומה.",
  when:"כשהצבע הוא המוצר או ההחלטה: חנות צבע ושיפוצים, עיצוב פנים, טקסטיל, קוסמטיקה עם גוונים, הדפסה, מותג שמציג פלטה. בוחרים גוון ורואים אותו על משטח גדול ולא בריבוע קטן. מתי לא: יותר משישה גוונים (שם צריך פלטה עם תצוגה מקדימה), או סקשן עם תמונות שהצבע יכסה.",
  libs:[],
  css:`.pp{--pp-bg:var(--bg);--pp-ink:var(--ink);--pour:var(--accent);position:relative;overflow:hidden;isolation:isolate;min-height:clamp(480px,72vh,680px);border-radius:28px;background:var(--pp-bg);color:var(--pp-ink)}
.pp-fx{position:absolute;inset:0;z-index:0;pointer-events:none}
/* the tin hangs at the top center; the stream starts at its lip and runs to the floor */
.pp-tin{position:absolute;left:50%;top:14px;width:84px;height:auto;translate:-50% 0;transform-origin:70% 30%;overflow:visible}
.pp-tin .body{fill:var(--pp-ink);fill-opacity:.9}
.pp-tin .lip{fill:var(--pour)}
.pp-tin .h{fill:none;stroke:var(--pp-ink);stroke-width:4;stroke-linecap:round}
.pp-str{position:absolute;left:50%;top:74px;bottom:0;width:14px;translate:-50% 0;border-radius:7px;background:var(--pour);transform:scaleY(0);transform-origin:50% 0}
.pp-pud{position:absolute;left:50%;bottom:0;width:var(--D,1000px);height:var(--D,1000px);margin-left:calc(var(--D,1000px) / -2);margin-bottom:calc(var(--D,1000px) / -2);border-radius:50%;background:var(--pour);transform:scale(0)}
.pp-tx{position:relative;z-index:1;display:grid;justify-items:center;gap:18px;max-width:40rem;margin:0 auto;padding:144px clamp(20px,4vw,48px) clamp(32px,5vw,64px);text-align:center}
.pp-tx h2{margin:0;font-size:clamp(34px,4.6vw,68px);line-height:1.04;font-weight:800;letter-spacing:-.015em;text-wrap:balance}
.pp-tx>p{margin:0;max-width:40ch;font-size:var(--fs-body);line-height:1.6;opacity:.82}
.pp-sw{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:8px}
.pp-sw button{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:8px 18px 8px 10px;border:1.5px solid color-mix(in srgb,currentColor 30%,transparent);border-radius:999px;background:transparent;color:inherit;font:inherit;font-size:15px;font-weight:600;cursor:pointer}
.pp-sw button[aria-pressed="true"]{border-color:currentColor;border-width:2px;font-weight:800}
.pp-sw button:focus-visible{outline:2px solid currentColor;outline-offset:3px}
.pp-sw i{display:block;width:30px;height:30px;border-radius:50%;background:var(--s);box-shadow:inset 0 0 0 1.5px color-mix(in srgb,currentColor 25%,transparent)}
.pp-live{margin:0;min-height:1.4em;font-size:15px;font-weight:700}
@media (max-width:860px){.pp{min-height:0}.pp-tin{width:64px;margin-left:-32px}.pp-str{top:58px}.pp-tx{padding-top:112px}}`,
  html:`<div class="stage"><section class="pp" data-pp aria-labelledby="b159h">
  <div class="pp-fx" aria-hidden="true">
    <svg class="pp-tin" viewBox="0 0 84 64"><path class="h" d="M14 18 C 14 2, 70 2, 70 18"/><rect class="body" x="8" y="16" width="68" height="46" rx="6"/><rect class="lip" x="8" y="14" width="68" height="8" rx="4"/></svg>
    <span class="pp-str"></span><span class="pp-pud"></span>
  </div>
  <div class="pp-tx">
    <h2 id="b159h">גוון אחד משנה את כל החדר</h2>
    <p>בחרו גוון ותראו אותו על קיר שלם, לא על ריבוע בגודל של בול.</p>
    <div class="pp-sw" role="group" aria-label="גוונים">
      <button type="button" aria-pressed="true" data-n="הבסיס" data-bg="" data-ink=""><i style="--s:var(--bg)"></i>הבסיס</button>
      <button type="button" aria-pressed="false" data-n="חול" data-bg="#e6d5b8" data-ink="#2a2118"><i style="--s:#e6d5b8"></i>חול</button>
      <button type="button" aria-pressed="false" data-n="זית" data-bg="#5f6e42" data-ink="#ffffff"><i style="--s:#5f6e42"></i>זית</button>
      <button type="button" aria-pressed="false" data-n="טרקוטה" data-bg="#b5532f" data-ink="#ffffff"><i style="--s:#b5532f"></i>טרקוטה</button>
      <button type="button" aria-pressed="false" data-n="כחול לילה" data-bg="#1f3350" data-ink="#ffffff"><i style="--s:#1f3350"></i>כחול לילה</button>
    </div>
    <p class="pp-live" aria-live="polite"></p>
  </div>
</section></div>`,
  js:`(function(){
document.querySelectorAll("[data-pp]").forEach(function(root){
  const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const tin=root.querySelector(".pp-tin"),str=root.querySelector(".pp-str"),pud=root.querySelector(".pp-pud"),live=root.querySelector(".pp-live");
  let busy=false,next=null;
  function apply(b){
    if(b.dataset.bg){root.style.setProperty("--pp-bg",b.dataset.bg);root.style.setProperty("--pp-ink",b.dataset.ink);}
    else{root.style.removeProperty("--pp-bg");root.style.removeProperty("--pp-ink");}
  }
  function ink(b){if(b.dataset.ink)root.style.setProperty("--pp-ink",b.dataset.ink);else root.style.removeProperty("--pp-ink");}
  function pick(b){
    root.querySelectorAll(".pp-sw button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
    live.textContent="הקיר עכשיו בגוון "+b.dataset.n+".";
    if(rm){apply(b);return;}
    busy=true;
    const col=b.dataset.bg||getComputedStyle(root).getPropertyValue("--bg").trim()||"#fff";
    root.style.setProperty("--pour",col);
    const w=root.clientWidth,h=root.clientHeight,D=2*Math.hypot(w/2,h)+40;
    pud.style.setProperty("--D",D+"px");
    const ez="cubic-bezier(.2,.6,.2,1)";
    tin.animate([{transform:"rotate(0deg)"},{transform:"rotate(-34deg)",offset:.2},{transform:"rotate(-34deg)",offset:.75},{transform:"rotate(0deg)"}],{duration:1900,easing:ez});
    str.animate([{transform:"scaleY(0)"},{transform:"scaleY(1)"}],{duration:420,delay:300,easing:"cubic-bezier(.76,0,.24,1)",fill:"forwards"});
    const p=pud.animate([{transform:"scale(0)"},{transform:"scale(.04,.02)",offset:.08},{transform:"scale(1)"}],{duration:980,delay:690,easing:ez,fill:"forwards"});
    setTimeout(function(){ink(b);},690+520);
    p.onfinish=function(){
      apply(b);
      str.getAnimations().forEach(function(a){a.cancel();});
      p.cancel();busy=false;
      if(next){const n=next;next=null;pick(n);}
    };
  }
  root.querySelector(".pp-sw").addEventListener("click",function(e){
    const b=e.target.closest("button");if(!b||b.getAttribute("aria-pressed")==="true")return;
    if(busy){next=b;return;}
    pick(b);
  });
});
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס של צבע שנשפך מפחית וממלא את המסך. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** g148 היא מסכת דיו שנפתחת עם הגלילה ו-g118 מעבר צבע בין סקשנים. כאן זו בחירה של הקורא, יש לה מקור (הפחית) ומסלול (זרם ושלולית), והסקשן נשאר בגוון שבחרו. **הבנאלי:** ריבועי צבע קטנים עם שם מתחת. **המצב:** הגוון שבחרו הוא הרקע עצמו, והכפתור שלו מודגש. **מה זה מקל:** לראות גוון על משטח גדול ולהחליט, בלחיצה אחת לכל גוון. **המנוע:** JS קטן עם Web Animations, בלי ספרייה: הפחית מסתובבת, הזרם ב-scaleY, השלולית ב-scale של עיגול שגודלו מחושב כדי לכסות את הפינה הרחוקה. רק transform. בסוף הרקע מוחלף ברגע אחד מתחת לשלולית, והשלולית מתאפסת. **צבע:** לכל גוון זוג רקע וטקסט שנבדק לניגודיות, והטקסט מתחלף באמצע ההצפה. **הבסיס** חוזר לצבעי העור. **טלפון:** פחית קטנה יותר, אותה תנועה. **הפחתת תנועה:** הגוון מתחלף מיד, בלי שפיכה.",
},
];
