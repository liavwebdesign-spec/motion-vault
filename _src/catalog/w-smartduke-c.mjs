// smartduke, קבוצה ג: WebGL מתוך הרילים הציבוריים של העמוד (נצפו 6.12.2026).
// ליאב: "את כל התנועות האפשריות". נבנה מאפס מהצפייה בלבד: בלי קוד, טקסט, תמונה, שם מותג או שם מהלך מהמקור.
// b162 שמיים עם עננים שזזים, שעוברים מצהריים לשקיעה עם הגלילה.

const E = "cubic-bezier(.2,.6,.2,1)";

const FRAG = `precision highp float;
uniform vec2 R;uniform float T,P;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),u.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return s;}
void main(){
  vec2 uv=gl_FragCoord.xy/R;float ar=R.x/R.y;
  // השמיים: גרדיאנט אנכי, צהריים מול שקיעה
  vec3 dayT=vec3(.13,.37,.66),dayB=vec3(.50,.70,.88),sunT=vec3(.17,.12,.29),sunB=vec3(.91,.48,.29);
  vec3 sky=mix(mix(dayB,dayT,pow(uv.y,.8)),mix(sunB,sunT,pow(uv.y,.7)),P);
  // השמש יורדת לאופק ומתחממת
  // במסך צר הטקסט תופס את החלק העליון, אז השמש מתחילה נמוך יותר כדי לא לשבת על הפסקה
  vec2 sp=vec2(.28*ar,mix(mix(.5,.82,smoothstep(.8,1.2,ar)),.16,P));vec2 q=vec2(uv.x*ar,uv.y);float d=length(q-sp);
  vec3 sc=mix(vec3(1.,.97,.86),vec3(1.,.66,.33),P);
  sky+=sc*(smoothstep(.07,.05,d)*.9+exp(-d*mix(9.,4.,P))*mix(.25,.6,P));
  // עננים: fbm שנע לרוחב, נמתח אופקית
  vec2 cp=vec2(q.x*1.3+T*.018,q.y*2.6);
  float n=fbm(cp*1.6);float dens=smoothstep(.48,.78,n)*smoothstep(.0,.35,uv.y);
  float lit=clamp((n-fbm(cp*1.6+normalize(sp-q)*.06))*6.+.5,0.,1.);
  vec3 cLit=mix(vec3(.98,.99,1.),vec3(1.,.72,.52),P),cSh=mix(vec3(.70,.78,.88),vec3(.36,.24,.38),P);
  vec3 col=mix(sky,mix(cSh,cLit,lit),dens*.92);
  // הצללה עדינה בפינה העליונה של הטקסט (צד ההתחלה), כדי שטקסט לבן ייקרא גם על ענן
  col*=1.-.42*smoothstep(.3,1.,uv.x)*smoothstep(.3,1.,uv.y);
  col+=(h21(gl_FragCoord.xy+fract(T)*97.)-.5)/255.;
  gl_FragColor=vec4(col,1.);
}`;

export default [
{
  id:"b162", cat:"behavior", name:"שמיים עם עננים שעוברים מצהריים לשקיעה בגלילה", tech:"WebGL · GLSL fbm · JS", status:"ממתין", runway:false,
  desc:"מאחורי הכותרת יש שמיים חיים: עננים רכים שנעים לאט לרוחב, ושמש. כשגוללים לאורך הסקשן השעה מתקדמת: הכחול מתחמם לכתום וסגול, השמש יורדת לאופק ומאדימה, והעננים מקבלים שוליים ורודים מהצד שלה. הכל מצויר בקוד, בלי תמונה ובלי וידאו.",
  when:"הירו או סקשן פתיחה של מקום שהשמיים הם חלק מהחוויה: גג, מרפסת, וילה, צימר, גן אירועים, בית קפה בחוץ, תיירות, אנרגיה סולארית. גם כרקע לסיפור ״יום אחד אצלנו״. מתי לא: באתר עם צילום הירו חזק (שני רקעים מתחרים), מתחת לטקסט ארוך, או יותר מפעם אחת בעמוד. לא באותו עמוד עם g262, שגם הוא עובר משעה לשעה.",
  libs:[],
  css:`.sk{position:relative;isolation:isolate;display:grid;align-content:start;min-height:min(88vh,800px);padding:clamp(40px,6vw,96px) clamp(20px,5vw,72px);border-radius:clamp(20px,2.4vw,32px);overflow:hidden;background-color:#26305c;background-image:linear-gradient(180deg,#1e2a58 0%,#3b3266 55%,#7a4a5c 100%);color:#fff}
.sk>canvas{position:absolute;inset:0;z-index:-1;width:100%;height:100%;display:block;opacity:0;transition:opacity .8s ${E}}
.sk.is-gl>canvas{opacity:1}
.sk-run{position:relative}
.sk-run.is-live{height:240vh}
.sk-run.is-live .sk{position:sticky;top:6vh}
.sk-tx{display:grid;gap:16px;max-width:36rem}
.sk h2{margin:0;font-size:clamp(36px,4.8vw,72px);font-weight:800;line-height:1.04;letter-spacing:-.015em;text-wrap:balance;text-shadow:0 2px 24px rgba(10,14,40,.35)}
.sk p{margin:0;max-width:44ch;font-size:var(--fs-body);line-height:1.6;text-shadow:0 1px 12px rgba(10,14,40,.4)}
/* qa-allow: white. השמיים הם תוכן בצבע קבוע, ולכן הכפתור לבן קבוע ולא טוקן */
.sk-btn{justify-self:start;display:inline-flex;align-items:center;min-height:48px;margin-top:8px;padding:12px 24px;border-radius:999px;background:#fff;color:#1d2240;font-weight:700;font-size:16px;text-decoration:none;transition:transform .25s ${E}}
.sk-btn:hover{transform:translateY(-2px)}
.sk-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}`,
  html:`<div class="stage"><div class="sk-run"><section class="sk" data-sk aria-labelledby="b162h">
  <canvas aria-hidden="true"></canvas>
  <div class="sk-tx">
    <h2 id="b162h">גג פתוח, מהצהריים ועד שהשמש שוקעת</h2>
    <p>ארבעה שולחנות, עציצים גבוהים ושמיים מעל הראש. בואו מוקדם לקפה, או מאוחר לכוס יין מול השקיעה.</p>
    <a class="sk-btn" href="#b162h">להזמין מקום</a>
  </div>
</section></div></div>`,
  js:`(function(){
  const root=document.querySelector("[data-sk]");if(!root)return;
  const cv=root.querySelector("canvas"),gl=cv.getContext("webgl",{alpha:false,antialias:false,depth:false,stencil:false,powerPreference:"low-power"});
  if(!gl)return;                                           // הגרדיאנט של ה-CSS נשאר
  const FRAG=${JSON.stringify(FRAG)};
  function sh(t,s){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(x));return null;}return x;}
  const vs=sh(gl.VERTEX_SHADER,"attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"),fs=sh(gl.FRAGMENT_SHADER,FRAG);
  if(!vs||!fs)return;
  const pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.bindAttribLocation(pr,0,"a");gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const uR=gl.getUniformLocation(pr,"R"),uT=gl.getUniformLocation(pr,"T"),uP=gl.getUniformLocation(pr,"P");
  const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone=matchMedia("(max-width:700px),(pointer:coarse)").matches;
  let w=1,h=1,t=4,p=still?.55:0,tp=p,seen=false,raf=0,last=0;
  const run=root.parentNode;
  // ההתקדמות: 0 כשהמסלול מגיע לראש המסך, 1 כשהגלילה בו נגמרת. הסקשן נעוץ לאורך המסלול
  function prog(){const r=run.getBoundingClientRect(),len=r.height-innerHeight;return len>0?Math.min(1,Math.max(0,-r.top/len)):0;}
  function size(){const s=(phone?.45:.6)*Math.min(devicePixelRatio||1,2);w=Math.max(1,Math.round(cv.clientWidth*s));h=Math.max(1,Math.round(cv.clientHeight*s));cv.width=w;cv.height=h;gl.viewport(0,0,w,h);}
  function frame(){gl.uniform2f(uR,w,h);gl.uniform1f(uT,t);gl.uniform1f(uP,p);gl.drawArrays(gl.TRIANGLES,0,3);}
  function loop(now){raf=0;if(!seen||document.hidden)return;t+=Math.min(.05,(now-last)/1000);last=now;tp=prog();p+=(tp-p)*.08;frame();raf=requestAnimationFrame(loop);}
  function go(){if(!raf&&seen&&!document.hidden&&!still){last=performance.now();raf=requestAnimationFrame(loop);}}
  size();if(!still)p=tp=prog();frame();root.classList.add("is-gl");
  new ResizeObserver(()=>{size();frame();}).observe(cv);
  if(still)return;                                         // הפחתת תנועה: פריים אחד בשעת אחר הצהריים, בלי לולאה ובלי מסלול
  run.classList.add("is-live");size();p=tp=prog();frame();
  new IntersectionObserver(([e])=>{seen=e.isIntersecting;go();}).observe(root);
  document.addEventListener("visibilitychange",go);
})();`,
  note:"**שחזור.** השראה: smartduke (6.12.2026), רילס שבו שמיים עם עננים משמשים רקע לכותרת ומשנים את השעה. נבנה מאפס מהצפייה בלבד. **במה זה שונה ממה שיש:** g262 עובר משקיעה ללילה על צילום אמיתי בשלושה שלבים נעוצים; הרקעים של Scrolltide (קבוצה ב) הם צורות מופשטות בצבעי העור שמגיבות לעכבר. כאן השמיים עצמם מצוירים בקוד, עם עננים שזזים כל הזמן, והגלילה היא השעון: מעבר רציף מצהריים לשקיעה, בלי שלבים. **הבנאלי:** צילום סטוק של שקיעה מאחורי הכותרת. **המצב:** הגולש מרגיש איך נראה המקום בשעות שונות, בלי שהעמוד אומר ״מהבוקר ועד הערב״. **מה זה מקל:** למכור מקום פתוח, שהשמיים שלו הם חלק מהמוצר. **השיידר:** גרדיאנט אנכי שעובר בין זוג צבעי צהריים לזוג צבעי שקיעה לפי `P`; שמש עם הילה שיורדת לאופק ומתחממת; עננים מ-fbm בשש שכבות שנמתח אופקית ונע לאט לרוחב, והצד שלהם שפונה לשמש מואר (הפרש בין שתי דגימות של הרעש). פינת הטקסט מוצללת קלות בתוך השיידר, כדי שטקסט לבן ייקרא גם כשענן עובר מאחוריו. גרעין של רעש עדין מונע פסים בגרדיאנט. **הצבעים** הם צבעי שמיים, לא צבעי המותג: זה תוכן, כמו צילום, ולכן הטקסט לבן קבוע והכפתור לבן עם טקסט כהה. **ההתקדמות:** הסקשן נעוץ (`sticky`) בתוך מסלול גלילה של 240vh, וההתקדמות היא כמה מהמסלול כבר נגלל; היא מוחלקת בכל פריים, כך שגלילה מהירה לא קופצת. המסלול נוסף רק כשהתנועה פעילה. **ביצועים:** הקנבס מרונדר ב-60% מהרזולוציה (45% בטלפון) ונמתח ב-CSS, ועוצר מחוץ למסך ובלשונית מוסתרת. **טלפון:** אותו דבר ברזולוציה נמוכה יותר. **הפחתת תנועה:** פריים אחד קבוע בשעת אחר הצהריים, בלי עננים זזים ובלי שינוי בגלילה. **בלי WebGL או בלי JS:** גרדיאנט CSS של שעת דמדומים, והטקסט נקרא עליו. **נגישות:** הקנבס `aria-hidden`; הטקסט והכפתור הם HTML רגיל.",
},
];
