// Motion Vault builder: generates one page per animation + a filterable index.
// Run: node _src/build.mjs   (from the project root)
import { writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { portable, standalone, labelPh } from "./portable.mjs";
import { libraryPage } from "./library.mjs";
import { legendPage } from "./legend.mjs";
import { writeInspo } from "./inspo-pages.mjs";
import { readFileSync as __rf } from "node:fs";
import { createHash as __ch } from "node:crypto";
// baseline.js carries a content hash (23.9.2026): after syncing a review report, browsers kept the old file and old statuses won
const BV = __ch("sha1").update(__rf(new URL("../assets/baseline.js", import.meta.url))).digest("hex").slice(0, 8);
// vault.css and status.js too (17.10.2026): the .chip -> .vchip rename showed bare labels for ten minutes from the browser cache
const __hv = f => __ch("sha1").update(__rf(new URL("../assets/" + f, import.meta.url))).digest("hex").slice(0, 8);
const ASSETV = html => html.replace(/(assets\/vault\.css)"/g, `$1?v=${__hv("vault.css")}"`).replace(/(assets\/status\.js)"/g, `$1?v=${__hv("status.js")}"`);
import { writeCompositionsSkill, writeStylesSkill, writeAntiSkill, writeArchSkill } from "./skill.mjs";
import { SITES, SECS, TONES, ROLES, doseLabel, loadPlace, validatePlace } from "./place.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CATS = { comp: "קומפוזיציות", rhythm: "מקצבי עמוד", style: "שפות עיצוב", anti: "אנטי-פטרנים", arch: "ארכיטיפים", gsap: "GSAP", behavior: "התנהגויות", header: "הדרים", hero: "הירו", footer: "פוטרים", conv: "המרה ומצבים", css: "CSS טהור", lm: "חתימה (LM)", misc: "מסגרת" };
// שני אזורים, שתי שאלות שונות: "מה בונים" (תורה) ו"איך זה זז" (מהלכים).
// ההחלטה 6.9.2026: המאגר הופך לשכבה הוויזואלית של התורה, לא לתורה שנייה.
const AREAS = { doctrine: "תורה", moves: "מהלכים" };
const CAT_AREA = { comp: "doctrine", rhythm: "doctrine", style: "doctrine", anti: "doctrine", arch: "doctrine", gsap: "moves", behavior: "moves", header: "moves", hero: "moves", footer: "moves", conv: "moves", css: "moves", lm: "moves", misc: "moves" };
const CDN = {
  gsap: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js",
  ScrollTrigger: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js",
  SplitText: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js",
  Draggable: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Draggable.min.js",
  InertiaPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/InertiaPlugin.min.js",
  DrawSVGPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/DrawSVGPlugin.min.js",
  Flip: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Flip.min.js",
  ScrambleTextPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrambleTextPlugin.min.js",
  MotionPathPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/MotionPathPlugin.min.js",
  ScrollToPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollToPlugin.min.js",
  CustomEase: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomEase.min.js",
  CustomWiggle: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/CustomWiggle.min.js",
  Observer: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/Observer.min.js",
  MorphSVGPlugin: "https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/MorphSVGPlugin.min.js",
  Lenis: "https://cdn.jsdelivr.net/npm/lenis@1.3.11/dist/lenis.min.js",
};
// ספריות שאינן פלאגינים של GSAP: נטענות אבל לא נרשמות ב-registerPlugin
const NON_GSAP = new Set(["Lenis"]);
// שימושים אפשריים: הסינון השני של האינדקס. כל מהלך יכול להשתייך לכמה.
const USES_LABELS = {
  text: "טקסט וכותרות", media: "תמונות וגלריות", cards: "כרטיסים",
  process: "תהליך ושלבים", hero: "הירו ופתיחה", hover: "hover ומיקרו",
  feedback: "טעינה ופידבק", ambient: "רקע ואווירה", numbers: "מספרים ונתונים",
  nav: "ניווט ומבנה",
};
const USES = {
  // תורה (6.9.2026)
  c01: ["text", "media"], c02: ["media", "text"], c03: ["process", "media"], c04: ["cards"],
  c05: ["cards", "numbers", "media"], c06: ["process", "numbers"], c07: ["numbers", "text", "hero"],
  c08: ["text", "media"], c09: ["hero", "media", "numbers"], c10: ["ambient", "numbers"],
  c11: ["nav", "media", "text"], c12: ["media", "cards"], c13: ["media", "cards"],
  c14: ["text", "ambient"], c15: ["cards", "media"], c16: ["nav", "cards"],
  // סקשנים עם אופי (25.10.2026)
  c17: ["text", "cards"], c18: ["process", "cards"], c19: ["media", "cards"], c20: ["cards", "numbers"],
  c21: ["text", "cards"], c22: ["text", "hover", "nav"], c23: ["numbers"], c24: ["media", "cards"],
  c25: ["media"], c28: ["cards", "numbers", "text"],
  p01: ["nav"], p02: ["nav"], p03: ["nav"], p04: ["nav", "process"], p05: ["nav"],
  a01: ["nav", "cards", "text"], a02: ["nav", "cards", "text"], a03: ["nav", "cards", "text"], a04: ["nav", "cards", "text"], a05: ["nav", "cards", "text"], a06: ["nav", "cards", "text"], a07: ["nav", "cards", "text"], a08: ["nav", "cards", "text"], a09: ["nav", "cards", "text"], a10: ["nav", "cards", "text"], a11: ["nav", "cards", "text"], a12: ["nav", "cards", "text"], a13: ["nav", "cards", "text"], a14: ["nav", "cards", "text"], a15: ["nav", "cards", "text"], a16: ["nav", "cards", "text"], a17: ["nav", "cards", "text"], a18: ["nav", "cards", "text"], a19: ["nav", "cards", "text"], a20: ["nav", "cards", "text"], a21: ["nav", "cards", "text"], a22: ["nav", "cards", "text"], a23: ["nav", "cards", "text"], a24: ["nav", "cards", "text"], a25: ["nav", "cards", "text"], a26: ["nav", "cards", "text"],
  ar01: ["nav", "hero", "process"], ar02: ["nav", "hero", "process"], ar03: ["nav", "hero", "process"], ar04: ["nav", "hero", "process"], ar05: ["nav", "hero", "process"], ar06: ["nav", "hero", "process"], ar07: ["nav", "hero", "process"], ar08: ["nav", "hero", "process"], ar09: ["nav", "hero", "process"], ar10: ["nav", "hero", "process"], ar11: ["nav", "hero", "process"], ar12: ["nav", "hero", "process"],
  s05d: ["cards", "hover", "feedback"],
  s01: ["hero", "cards", "nav"], s02: ["hero", "cards", "nav"], s03: ["hero", "cards", "nav"], s04: ["hero", "cards", "nav"], s05: ["hero", "cards", "nav"], s06: ["hero", "cards", "nav"], s07: ["hero", "cards", "nav"], s08: ["hero", "cards", "nav"], s09: ["hero", "cards", "nav"], s10: ["hero", "cards", "nav"], s11: ["hero", "cards", "nav"], s12: ["hero", "cards", "nav"], s13: ["hero", "cards", "nav"], s14: ["hero", "cards", "nav"], s15: ["hero", "cards", "nav"],
  g01: ["process", "media"], g02: ["media", "hero"], g03: ["hero", "media"],
  g04: ["text"], g05: ["media", "process"], g06: ["media"], g07: ["hover", "media", "hero"],
  g08: ["hover", "ambient"], g09: ["hover"], g11: ["media", "hover"],
  g12: ["ambient", "hero"], g13: ["cards"], g14: ["numbers"], g15: ["hero", "feedback"],
  g15b: ["hero", "feedback"], g16: ["text", "hover"], g17: ["cards", "hero"],
  g18: ["hero", "media"], g19: ["numbers", "ambient"], g20: ["process"], g22: ["process", "numbers"],
  r01: ["text", "ambient"], r02: ["ambient", "media"], r03: ["cards", "hover"],
  r04: ["media", "hero"], r05: ["media", "cards"], r06: ["media", "cards", "hover"],
  r07: ["media", "hero"], r08: ["ambient", "media"], r09: ["cards", "process"],
  r10: ["media"], r11: ["media", "cards"],
  b01: ["ambient", "nav"], b02: ["numbers"], b02b: ["media", "hover"], b03: ["nav"],
  b10: ["nav", "ambient"],
  b11: ["feedback", "ambient"], b15: ["feedback"], b16: ["feedback"],
  css01: ["cards", "hover"], css02: ["nav", "hover", "text"], css03: ["hover"],
  css05: ["media", "text"], css06: ["nav"], css07: ["feedback"],
  css08: ["text", "hero"], css09: ["feedback"], css12: ["cards", "ambient"],
  lm1: ["ambient", "hero"], lm3: ["cards", "process"], lm4: ["cards", "process"],
  lm5: ["hero"], lm7: ["hover"], lm8: ["ambient"], lm9: ["cards", "hover"],
  fluid: ["hero", "nav"],
  editorial: ["cards", "text", "hero"], breakout: ["text", "media"], bento: ["cards", "numbers", "media"], modular: ["text", "media", "numbers"],
  g23: ["cards", "media", "hover"], g25: ["process", "ambient"], g30: ["process", "hero"],
  css13: ["text", "hero"], css15: ["cards", "hover"],
  css16: ["media", "hover"], css17: ["nav", "feedback"],
  css19: ["ambient", "text"], css20: ["hover", "feedback"], css21: ["feedback", "hover"],
  r12: ["process", "ambient"], r13: ["cards", "ambient"], r14: ["numbers"], r17: ["media", "cards"],
  r18: ["ambient", "hero"], r19: ["ambient", "hero"], r20: ["ambient"],
  r21: ["nav", "hover"], r22: ["feedback", "cards"], r23: ["hero", "media"],
  r24: ["text", "hero"], r25: ["text"], r26: ["ambient", "hero"], r27: ["hover"],
  g31: ["hero", "media"],
  g35: ["text", "hero"], g36: ["ambient", "nav"], g37: ["media", "hero", "ambient"], g38: ["nav", "ambient"],
  b17: ["nav", "numbers"], b18: ["nav"],
  g39: ["text", "ambient"], b19: ["media", "cards", "hover"], b20: ["numbers", "feedback"],
  css23: ["media", "cards", "nav"],
  g40: ["process", "cards", "nav"], css24: ["text"],
  // פורטים נייטיב (8.9.2026)
  css25: ["cards", "hover"], css26: ["ambient", "media", "hero"], css27: ["ambient", "media"], css28: ["ambient", "hero"], 
  css30: ["text", "hero"], css31: ["ambient", "hero"], css32: ["process", "ambient"], b57: ["media", "cards"], b58: ["nav", "hover"],
  b59: ["feedback", "cards"], b60: ["hero", "media"], b61: ["hover"], b62: ["media", "cards"], b63: ["text", "nav"], b64: ["text", "cards"], lm10: ["media", "ambient"],
  g42: ["text", "hero"], b22: ["media", "hero"],
  g43: ["media", "hover", "cards"], b23: ["nav"], b24: ["hover", "feedback"], b27: ["media", "nav", "cards"],
  g45: ["process", "numbers", "media"], b29: ["ambient", "nav"],
  b30: ["nav", "text"], b31: ["cards", "media", "nav"], b32: ["feedback", "text"], b33: ["media", "cards"],
  b34: ["cards", "media", "nav"], b35: ["process", "nav"], b36: ["feedback", "process", "text"],
  b37: ["cards", "process"], b38: ["nav"], b39: ["nav"], b65: ["nav"], b66: ["nav"], hd1: ["nav"], hd2: ["nav"], hd3: ["nav"], hd4: ["nav"], hd5: ["nav"], hd6: ["nav"], hd7: ["nav"], hd8: ["nav"], hd9: ["nav"], h1: ["hero","text"], h2: ["hero","media","numbers"], h3: ["hero","media"], h4: ["hero","media"], h5: ["hero","text"], h6: ["hero","cards","numbers"], h7: ["hero","process"], h8: ["hero","media","hover"], h9: ["hero","text","media"], h10: ["hero","media"], h11: ["hero","media"], h12: ["hero","text","media"], h13: ["hero","media"], h14: ["hero","media","ambient"], h15: ["hero","media","nav"], h16: ["hero","media","feedback"], h17: ["hero","media","feedback"], h18: ["hero","cards"], h19: ["hero","media","hover"], h20: ["hero","text","media"], h21: ["hero","media","text"], h22: ["hero","cards","hover"], h23: ["hero","numbers","media"], h24: ["hero","feedback","ambient"], h25: ["hero","media","feedback"], h26: ["hero","text","media"], h27: ["hero","media","numbers"], h29: ["hero","text","media"], h30: ["hero","media","hover"], h31: ["hero","nav","media"], h32: ["hero","numbers","media"], h33: ["hero","media","hover"], h34: ["hero","media","ambient"], h35: ["hero", "media"], ft1: ["nav","text"], ft2: ["nav","numbers"], ft3: ["nav"], ft4: ["media","nav"], ft5: ["nav","feedback"], ft6: ["nav"], ft7: ["nav","feedback"], ft8: ["nav","ambient"], ft9: ["nav","cards"], ft10: ["nav","numbers"], cv1: ["nav","feedback"], cv2: ["nav","feedback"], cv3: ["feedback","process"], cv4: ["feedback","process"], cv5: ["feedback","process"], cv6: ["nav","feedback"], cv7: ["nav","feedback"], cv8: ["feedback"], cv9: ["feedback"], b40: ["nav", "ambient"],
  g46: ["numbers", "process"],
  b41: ["process", "media", "cards"], b42: ["ambient", "nav"], b43: ["numbers", "feedback"], b44: ["numbers", "cards"],
  b45: ["cards", "media", "nav"], b46: ["cards", "hover", "media"], g47: ["process", "media", "hero"],
  b47: ["media", "feedback"], b48: ["nav", "process"], b49: ["cards", "process", "media"], b50: ["nav", "ambient", "feedback"],
  b51: ["feedback", "nav"], g48: ["text", "hero"], b52: ["hero", "nav", "media"], b53: ["text", "hover", "nav"],
  b54: ["cards", "hover", "media"], b55: ["nav", "hover"], b56: ["feedback", "text", "nav"],
  g49: ["media", "process", "hero"], g50: ["nav", "feedback", "ambient"], g51: ["media", "ambient", "cards"],
  g54: ["media", "cards", "hero"], g56: ["media", "hero"],
  g57: ["media", "cards", "process"], g58: ["text", "hero", "ambient"], g59: ["cards", "process", "hero"],
  g60: ["text", "hero", "process"], g61: ["media", "hero", "ambient"], g62: ["media", "feedback"],
  g63: ["process", "hero", "ambient"], g64: ["hero", "text", "media"], g65: ["media", "cards", "process"],
  g66: ["ambient", "process", "media"], g67: ["cards", "process", "hero"], g68: ["process", "hero", "ambient"],
  g69: ["media", "feedback", "hero"], g70: ["text", "nav", "process"], g71: ["media", "cards", "numbers"],
  g72: ["cards", "process", "text"],
  // גל 19 (9.9.2026)
  g74: ["text", "hero"], g76: ["hover", "media", "cards"], g77: ["text", "hero"],
  g78: ["nav", "feedback"], g79: ["media", "process", "cards"], g81: ["hero", "media", "hover"], g82: ["media", "cards"],
  g83: ["ambient", "hero"], g84: ["hero", "process"], g85: ["cards", "hover"], g86: ["process", "feedback"], g87: ["text"],
  // גל 20 (9.9.2026): גלילה מיוחדת
  g89: ["hero", "text", "media"], g90: ["media", "process"], g91: ["text", "hero"], g92: ["cards", "text"], 
  g94: ["media", "process"], g95: ["cards", "text"], g96: ["cards"], g97: ["media", "hero"], g98: ["media", "cards"],
  // גל 21 (9.9.2026)
  g99: ["text", "nav"], g100: ["text", "process"], g101: ["media", "process"], g102: ["hero", "process"], g103: ["text", "nav", "process"],
  g104: ["media", "cards"], g105: ["text", "hero"], g106: ["media", "ambient"], g107: ["process", "numbers"], g108: ["hero", "text", "media"],
  // גל 22 (9.9.2026)
  g109: ["text", "hero"], g110: ["text"], g111: ["media", "process"], g112: ["numbers", "ambient"], 
  g115: ["media", "hero"], g116: ["numbers"], g117: ["numbers"], g118: ["ambient"],
  // גל 23 (9.9.2026)
  g119: ["process"], g120: ["text", "nav"], g121: ["media", "hero"], g123: ["media", "ambient"],
  g124: ["cards", "numbers"], g125: ["cards", "media"], g126: ["numbers"], g127: ["hero", "ambient"], g128: ["hero", "process"],
  // גלים 24 ו-25 (10.9.2026)
  g129: ["cards", "process"], g130: ["hero", "media"], g131: ["text", "hero"], g132: ["numbers", "process"], 
  g134: ["hero", "process"], g135: ["ambient"], g136: ["media"], g137: ["text"], g138: ["media", "cards"],
  g139: ["text", "hero"], g140: ["numbers"], g141: ["text", "process"], g142: ["numbers", "cards"], g143: ["media", "cards"],
  g144: ["hero", "media"], g145: ["text"], g146: ["numbers"], g148: ["hero", "ambient"], g149: ["media", "cards"],
  // מאגר האקדמיה, סבב 2 (24.9.2026)
  b67: ["nav"], g150: ["process", "text", "media"], b68: ["ambient", "hero", "hover"], b69: ["cards", "hover"], g151: ["media", "cards"], b70: ["hover", "feedback"],
  // מאגרי קהילה (15.10.2026)
  css33: ["ambient", "nav"], css34: ["nav", "feedback"], css35: ["media", "cards"], g152: ["text", "hero", "media"], b71: ["nav", "hover", "media"], b72: ["cards", "media"], b73: ["numbers", "ambient"], b74: ["feedback", "cards"], b75: ["nav", "feedback"], b76: ["nav", "hover"], g153: ["process", "cards"], g154: ["hero", "media"], g155: ["text"], g156: ["media", "text"], g158: ["process", "cards"], g159: ["text"], g160: ["numbers", "ambient"], b77: ["ambient", "hero"], b78: ["ambient", "hero"], b79: ["ambient", "hero"], css36: ["text", "ambient"], g161: ["numbers", "process"], g162: ["media", "hero"], g164: ["hero", "text"], g165: ["cards", "process"], b80: ["media", "feedback"], g166: ["text", "process"], g167: ["media", "process"], g168: ["media", "hero"], g169: ["media", "ambient"], g170: ["process", "media"], g171: ["numbers", "cards"], g172: ["numbers", "media"], g173: ["process", "cards"], g174: ["process", "cards"], g175: ["process", "cards"], g176: ["media", "text"], g179: ["media", "feedback"], g180: ["process", "feedback", "media"], g181: ["feedback", "text", "hero"], g182: ["process", "feedback"], g183: ["cards", "numbers", "feedback"], g184: ["media", "process", "cards"], g185: ["process", "feedback"], g186: ["process", "media", "numbers"], g187: ["text", "hero"], g188: ["media", "cards"], css37: ["text", "ambient", "hero"], b81: ["text", "ambient", "hover"], g189: ["text", "hero"], g190: ["hero", "cards", "text"], g191: ["process", "media"], g192: ["numbers", "text"], g193: ["numbers", "cards"], g194: ["cards", "numbers"], g195: ["numbers", "cards"], g196: ["numbers", "feedback"], b82: ["hover", "cards", "feedback"], g197: ["numbers", "cards"], g198: ["media", "cards"], g199: ["hero", "media"], g201: ["media", "text"], g202: ["feedback", "cards", "media"], g203: ["hero", "text"], g204: ["feedback", "media"], b83: ["feedback"], b84: ["numbers", "feedback"], b85: ["feedback"], b86: ["feedback", "hover"], g205: ["text", "hero"], g208: ["text", "ambient"], g209: ["text", "process"], g211: ["text", "process"], g212: ["text", "cards"], css38: ["text", "hero"], g213: ["numbers", "cards", "feedback"], b87: ["numbers", "feedback"], g214: ["process", "numbers", "text"], g215: ["numbers", "feedback", "cards"], g216: ["numbers", "feedback"], g217: ["numbers", "feedback", "text"], g218: ["text", "numbers"], g219: ["media", "hero"], g220: ["process", "media"], g221: ["process", "cards"], g222: ["hero", "media"], g223: ["media", "cards"], g224: ["process", "numbers"], g225: ["hero", "numbers"], g226: ["media", "numbers", "hero"], g227: ["hero", "text"], g228: ["hero", "text"], g229: ["hero", "text"], g230: ["process", "text"], b88: ["media", "feedback"], b89: ["numbers", "ambient"], b90: ["hero", "ambient"], b91: ["hero", "ambient"], g231: ["text", "hero"], g232: ["text", "hero"], g233: ["text", "media", "hero"], g234: ["text", "process"], g235: ["text", "hero", "feedback"], g236: ["text", "nav"], b92: ["text", "hover"], b93: ["text", "hover"], g237: ["media", "numbers"], g238: ["process", "feedback", "text"], g239: ["media", "process"], b94: ["feedback", "cards"], g240: ["text", "feedback"], b95: ["media", "feedback"], g241: ["numbers", "process"], g242: ["media", "process"], g243: ["process", "numbers", "cards"], g244: ["process", "text", "feedback"], g245: ["media", "process", "cards"], g246: ["media", "hero", "feedback"], g247: ["feedback", "process", "text"], g248: ["feedback", "numbers", "process"], g249: ["text", "feedback", "numbers"], g250: ["process", "media", "numbers"], g251: ["media", "feedback"], g252: ["process", "numbers"], g253: ["numbers"], g254: ["numbers"], g255: ["numbers", "ambient"], g256: ["numbers"], g257: ["numbers"], g258: ["feedback", "ambient"], g259: ["numbers", "process"], css41: ["media", "ambient"], g260: ["process", "ambient"], b98: ["hero", "ambient"], b99: ["ambient", "hero", "hover"], g261: ["hero", "ambient"], g262: ["media", "process", "hero"], g263: ["media", "ambient"], css42: ["ambient", "media"], css43: ["ambient", "text"], g264: ["media", "cards"], g265: ["media", "cards"], g266: ["process", "media", "cards"], b101: ["feedback", "cards", "media"], g267: ["cards", "media"], g268: ["media", "numbers"], g269: ["hero", "ambient", "media"], css44: ["hero", "ambient"], g270: ["cards", "feedback"], b102: ["ambient", "hero"], g271: ["media", "process"], g272: ["ambient", "media"], b103: ["ambient", "feedback"], g273: ["hero", "ambient"], g274: ["hero", "ambient"], g275: ["hero", "media", "ambient"], g276: ["process", "ambient"], g277: ["hero", "ambient"], g278: ["numbers", "text"], css45: ["hero", "ambient"], css46: ["hero", "ambient"], b104: ["hero", "hover", "ambient"], g279: ["process"], g280: ["process"], g281: ["process", "numbers"], g283: ["process", "ambient"], b105: ["text", "hover"], b107: ["cards", "hover", "media"], b108: ["nav", "media", "hover"], b109: ["media", "hover", "ambient"], b110: ["cards", "media", "hover"], b111: ["cards", "media", "process"], b112: ["cards", "media", "nav"], b113: ["media", "nav"], b114: ["numbers"], b115: ["media", "nav"], css47: ["cards", "ambient"], css48: ["text", "ambient"], css49: ["media", "ambient"], g284: ["media", "numbers"], g285: ["process", "cards"],
  // Scrolltide (1.11.2026)
  h36: ["hero", "media", "hover"], h37: ["hero", "media", "text"],
  b116: ["ambient", "hero"], b120: ["ambient", "hero"], b122: ["ambient", "hover"], b123: ["ambient", "hero"],
  b141: ["media","process"],
  b142: ["media","hover"],
  b143: ["media","hover"],
  b144: ["media","process"],
  b145: ["media","hover"],
  b146: ["media","hero"],
  b147: ["media","hover"],
  b148: ["media","ambient"],
  b149: ["media","hero"],
  // shifragernetz.com, שחזור (1.12.2026)
  b150: ["hero","media"],
  b151: ["text","media"],
  b152: ["process","cards"],
  b153: ["media","hover"],
  // מחקר הסקילים מגיטהאב (1.12.2026)
  b154: ["nav","hover"],
  // הרפרנסים של ליאב (3.12.2026)
  h38: ["hero","media","cards"],
  // הרפרנסים של ליאב (20.12.2026)
  h39: ["hero","cards","feedback"],
  h40: ["hero","media","text"],
  b155: ["ambient","hero"],
  // smartduke (6.12.2026)
  b156: ["feedback","numbers"],
  b157: ["hover","cards","media"],
  b158: ["hover","media","text"],
  b159: ["feedback","ambient"],
  b160: ["feedback","ambient"],
  b161: ["text","hero","ambient"],
  g286: ["process","cards"],
  g287: ["process","feedback","numbers"],
  b162: ["hero","ambient"],
  // Framer (7.12.2026)
  b163: ["media","ambient"],
  b136: ["text","hero","hover"],
  b137: ["media","hero"],
  b138: ["ambient","process"],
  b139: ["ambient","hover"],
  b140: ["media","hover"],
  b125: ["hero","media","hover"],
  b129: ["media","hover","cards"],
};
// רכיבי UI: הסינון השלישי של האינדקס. לכל מהלך אפשר לסמן כמה, והסימון מצטבר.
const ELEMS_LABELS = {
  btn: "כפתורים ו-CTA", card: "כרטיסים וקופסאות", img: "תמונות ומדיה",
  head: "כותרות וטקסט", list: "רשימות וגרידים", sect: "סקשנים ופריסה",
  nav: "תפריטים וניווט", form: "טפסים ושדות", over: "שכבות ומודאלים",
  cursor: "סמן ועכבר", page: "עמוד שלם",
};
const ELEMS = {
  // תורה (6.9.2026)
  c01: ["sect", "img"], c02: ["sect", "card", "img"], c03: ["sect", "list"], c04: ["list", "card"],
  c05: ["list", "card"], c06: ["sect", "list"], c07: ["head", "sect"], c08: ["head", "img"],
  c09: ["img", "card"], c10: ["sect"], c11: ["sect", "list"], c12: ["list", "img"],
  c13: ["list", "img"], c14: ["head", "sect"], c15: ["list", "card"], c16: ["sect", "card"],
  // סקשנים עם אופי (25.10.2026)
  c17: ["sect", "card"], c18: ["sect", "list", "card"], c19: ["list", "img"], c20: ["list", "card", "btn"],
  c21: ["sect", "list"], c22: ["head", "list"], c23: ["head", "sect"], c24: ["sect", "card", "img"],
  c25: ["img", "btn"], c28: ["sect", "btn", "card"],
  p01: ["page"], p02: ["page"], p03: ["page"], p04: ["page"], p05: ["page"],
  a01: ["sect", "card", "btn"], a02: ["sect", "card", "btn"], a03: ["sect", "card", "btn"], a04: ["sect", "card", "btn"], a05: ["sect", "card", "btn"], a06: ["sect", "card", "btn"], a07: ["sect", "card", "btn"], a08: ["sect", "card", "btn"], a09: ["sect", "card", "btn"], a10: ["sect", "card", "btn"], a11: ["sect", "card", "btn"], a12: ["sect", "card", "btn"], a13: ["sect", "card", "btn"], a14: ["sect", "card", "btn"], a15: ["sect", "card", "btn"], a16: ["sect", "card", "btn"], a17: ["sect", "card", "btn"], a18: ["sect", "card", "btn"], a19: ["sect", "card", "btn"], a20: ["sect", "card", "btn"], a21: ["sect", "card", "btn"], a22: ["sect", "card", "btn"], a23: ["sect", "card", "btn"], a24: ["sect", "card", "btn"], a25: ["sect", "card", "btn"], a26: ["sect", "card", "btn"],
  ar01: ["page", "sect"], ar02: ["page", "sect"], ar03: ["page", "sect"], ar04: ["page", "sect"], ar05: ["page", "sect"], ar06: ["page", "sect"], ar07: ["page", "sect"], ar08: ["page", "sect"], ar09: ["page", "sect"], ar10: ["page", "sect"], ar11: ["page", "sect"], ar12: ["page", "sect"],
  s05d: ["btn", "form", "card"],
  s01: ["page", "btn", "card", "form"], s02: ["page", "btn", "card", "form"], s03: ["page", "btn", "card", "form"], s04: ["page", "btn", "card", "form"], s05: ["page", "btn", "card", "form"], s06: ["page", "btn", "card", "form"], s07: ["page", "btn", "card", "form"], s08: ["page", "btn", "card", "form"], s09: ["page", "btn", "card", "form"], s10: ["page", "btn", "card", "form"], s11: ["page", "btn", "card", "form"], s12: ["page", "btn", "card", "form"], s13: ["page", "btn", "card", "form"], s14: ["page", "btn", "card", "form"], s15: ["page", "btn", "card", "form"],
  g01: ["sect","list","img"],
  g02: ["img","over"],
  g03: ["img","over"],
  g04: ["head","sect"],
  g05: ["img","head","sect"],
  g06: ["img","list"],
  g07: ["cursor","img"],
  g08: ["cursor","sect"],
  g09: ["cursor","list"],
  g11: ["img","cursor"],
  g12: ["img","sect"],
  g13: ["list","card"],
  g14: ["sect"],
  g15: ["over","page"],
  g15b: ["over","page"],
  g16: ["head","cursor"],
  g17: ["card","list"],
  g18: ["sect","img","head"],
  g19: ["sect","img"],
  g20: ["sect","list"],
  g22: ["sect"],
  g46: ["sect","list"],
  g23: ["card","list","img"],
  g25: ["sect","img"],
  g30: ["sect","page"],
  g31: ["img","list"],
  g35: ["head","sect"],
  g36: ["sect","head"],
  g37: ["img","sect"],
  g38: ["page","sect"],
  g39: ["head","sect"],
  g40: ["sect","list"],
  g42: ["head"],
  g43: ["list","img","cursor"],
  g45: ["sect","list"],
  r01: ["head","sect"],
  r02: ["cursor"],
  r03: ["btn","card","head"],
  r04: ["img","head"],
  r05: ["card"],
  r06: ["img","cursor"],
  r07: ["img","form"],
  r08: ["sect","nav","cursor"],
  r09: ["card","over"],
  r10: ["img"],
  r11: ["img","list","cursor"],
  r12: ["sect"],
  r13: ["card"],
  r14: ["sect"],
  r17: ["img","list"],
  r18: ["nav"],
  r19: ["btn","sect","nav"],
  r20: ["sect"],
  r21: ["nav","cursor"],
  r22: ["list"],
  r23: ["btn","img","sect"],
  r24: ["head","sect"],
  r25: ["head"],
  r26: ["sect"],
  r27: ["btn","cursor"],
  b01: ["list","sect"],
  b02: ["sect"],
  b02b: ["img","list"],
  b03: ["btn","nav"],
  
  b10: ["sect"],
  b11: ["sect"],
  b15: ["over","card"],
  b16: ["over","page"],
  b17: ["over","nav"],
  b18: ["nav","sect"],
  b19: ["card","img","cursor"],
  b20: ["btn","card"],
  b22: ["img","sect"],
  b23: ["nav","over"],
  b24: ["btn","cursor"],
  b27: ["nav","img"],
  b29: ["sect","page"],
  b30: ["list","head"],
  b31: ["card","list","form"],
  b32: ["form"],
  b33: ["img","over","list"],
  css01: ["card","cursor"],
  css02: ["nav","head"],
  css03: ["btn"],
  
  css05: ["sect","head"],
  css06: ["list"],
  css07: ["over","sect"],
  css08: ["head"],
  css09: ["form","head"],
  
  css12: ["card","sect"],
  css13: ["head"],
  css15: ["card","cursor"],
  css16: ["img","card","cursor"],
  css17: ["page","nav"],
  css19: ["card","list"],
  css20: ["btn"],
  css21: ["btn","form"],
  css23: ["list","page"],
  css24: ["head"],
  css25: ["card","list","btn"], css26: ["sect","img"], css27: ["sect","img"], css28: ["sect","btn"], 
  css30: ["head"], css31: ["sect","head"], css32: ["sect","card"], b57: ["list","img"], b58: ["nav","cursor"],
  b59: ["list","card"], b60: ["img","over","btn"], b61: ["btn","cursor"], b62: ["img","list","btn"], b63: ["list","head"], b64: ["head","list"], lm10: ["img","list"],
  b34: ["list","card"],
  b35: ["sect","list"],
  b36: ["form"],
  b37: ["card","list"],
  b38: ["nav","page"],
  b39: ["nav","over"],
  b65: ["nav","over"],
  b66: ["nav","over"],
  hd1: ["nav","over"], hd2: ["nav","over"], hd3: ["nav","over"], hd4: ["nav","over"], hd5: ["nav","over"], hd6: ["nav","over"], hd7: ["nav","btn"], hd8: ["nav","over"], hd9: ["nav","over"],
  h1: ["sect","head","btn","img"], h2: ["sect","head","img","card"], h3: ["sect","head","img","btn"], h4: ["sect","head","img"], h5: ["sect","head","btn"], h6: ["sect","card","img"], h7: ["sect","head","btn","form"], h8: ["sect","list","img","head"], h9: ["sect","head","btn","img"], h10: ["sect","head","btn","img"], h11: ["sect","head","btn","img"], h12: ["sect","head","btn","img"], h13: ["sect","head","btn","img"], h14: ["sect","head","btn","img"], h15: ["sect","head","btn","img","nav"], h16: ["sect","head","form","img","btn"], h17: ["sect","head","form","img","btn"], h18: ["sect","head","btn","card"], h19: ["sect","head","btn","img"], h20: ["sect","head","btn","img"], h21: ["sect","head","btn","img"], h22: ["sect","head","btn","card","img"], h23: ["sect","head","btn","img"], h24: ["sect","head","btn","card","list"], h25: ["sect","head","btn","img","form"], h26: ["sect","head","btn","img"], h27: ["sect","head","btn","img","list"], h29: ["sect","head","btn","img"], h30: ["sect","head","btn","img","card"], h31: ["sect","head","btn","img","nav","list"], h32: ["sect","head","btn","img"], h33: ["sect","head","btn","img","card"], h34: ["sect","head","btn","img"], h35: ["sect","head","btn","img"], ft1: ["sect","head","btn"], ft2: ["sect","list","btn"], ft3: ["sect","list","nav"], ft4: ["sect","img","btn"], ft5: ["sect","form","list"], ft6: ["sect"], ft7: ["sect","form"], ft8: ["sect","list"], ft9: ["sect","card","nav"], ft10: ["sect","list"], cv1: ["btn","nav","over"], cv2: ["btn","nav"], cv3: ["page","list"], cv4: ["page","list"], cv5: ["page","list","btn"], cv6: ["page","nav","form"], cv7: ["page","nav"], cv8: ["form","btn"], cv9: ["form"],
  b40: ["nav","sect"],
  b41: ["sect","list","img"],
  b42: ["list","sect"],
  b43: ["form","list"],
  b44: ["card","list","btn"],
  b45: ["list","card","img"],
  b46: ["list","card","img"],
  g47: ["sect","img"],
  lm1: ["sect","over"],
  lm3: ["sect"],
  lm4: ["card"],
  lm5: ["head","sect"],
  lm7: ["btn","card","cursor"],
  lm8: ["list","sect"],
  lm9: ["card"],
  b47: ["img","form"],
  b48: ["nav","sect"],
  b49: ["nav","card","img"],
  b50: ["btn","page"],
  b51: ["over","btn","page"],
  g48: ["head","sect"],
  b52: ["sect","nav"],
  b53: ["head","cursor","nav"],
  b54: ["card","list","cursor"],
  b55: ["nav","btn"],
  b56: ["over","head","form"],
  g49: ["img","sect"],
  g50: ["over","page","nav"],
  g51: ["img","list"],
  g54: ["list","img","sect"],
  g56: ["img","sect"],
  g57: ["img","list","sect"],
  g58: ["head","sect"],
  g59: ["card","list","sect"],
  g60: ["head","sect"],
  g61: ["img","sect"],
  g62: ["img","sect"],
  g63: ["sect","page"],
  g64: ["head","img","sect"],
  g65: ["list","card","img"],
  g66: ["sect","img","page"],
  g67: ["card","list","sect"],
  g68: ["sect","page"],
  g69: ["img","over","sect"],
  g70: ["head","nav","sect"],
  g71: ["img","card"],
  g72: ["card","sect"],
  g74: ["head"], g76: ["cursor","img","list"], g77: ["head"], g78: ["btn","page"], g79: ["img","sect","list"], 
  g81: ["sect","img","cursor"], g82: ["list","img"], g83: ["btn","head"], g84: ["sect","page"], g85: ["card","list","cursor"], g86: ["list","img"], g87: ["head"],
  g89: ["head","sect","img"], g90: ["img","sect","list"], g91: ["head","sect"], g92: ["card","sect"], g94: ["img","sect"], g95: ["card","sect"], g96: ["card","list"], g97: ["img","sect"], g98: ["list","img"],
  g99: ["head","list"], g100: ["head","sect"], g101: ["img","sect"], g102: ["sect","page"], g103: ["head","sect","page"], g104: ["img","sect"], g105: ["head","sect"], g106: ["img","sect"], g107: ["head","list"], g108: ["head","img","sect"],
  g109: ["head"], g110: ["head"], g111: ["img","sect"], g112: ["card","head"], g115: ["img","sect"], g116: ["sect","head"], g117: ["head","list"], g118: ["sect","page"],
  g119: ["img","list"], g120: ["list","head"], g121: ["img","list","sect"], g123: ["img","list"], g124: ["list","card"], g125: ["card"], g126: ["card","head"], g127: ["sect","btn"], g128: ["sect","page"],
  g129: ["card","list"], g130: ["img","sect"], g131: ["head"], g132: ["head","sect"], g134: ["sect","page"], g135: ["sect"], g136: ["img"], g137: ["head"], g138: ["list","img"],
  g139: ["head"], g140: ["card","head"], g141: ["list","card"], g142: ["card","list"], g143: ["list","img"], g144: ["img","sect"], g145: ["head"], g146: ["card","head"], g148: ["sect","page"], g149: ["img","sect"],
  b67: ["nav","over","btn"], g150: ["list","img","sect"], b68: ["sect","cursor"], b69: ["card","list","btn"], g151: ["img","list","btn"], b70: ["btn"],
  // מאגרי קהילה (15.10.2026)
  css33: ["over","sect"], css34: ["list","sect"], css35: ["img","list"], g152: ["head","img"], b71: ["list","nav","img"], b72: ["card","over","img"], b73: ["list","img"], b74: ["btn","card"], b75: ["over","form"], b76: ["nav","over"], g153: ["sect"], g154: ["img","sect"], g155: ["head","sect"], g156: ["img","head"], g158: ["card","sect"], g159: ["head","sect"], g160: ["sect","img"], b77: ["head","sect"], b78: ["sect","head"], b79: ["sect","cursor"], css36: ["head"], g161: ["sect","head"], g162: ["img","sect"], g164: ["head","sect"], g165: ["card","list","sect"], b80: ["img","form","over"], g166: ["card","over","sect"], g167: ["img","over","sect"], g168: ["img","page","sect"], g169: ["img","sect"], g170: ["img","sect"], g171: ["sect","list"], g172: ["sect","img"], g173: ["card","sect"], g174: ["card","sect"], g175: ["sect","card"], g176: ["sect","img"], g179: ["sect","list"], g180: ["cursor","card","form"], g181: ["form","card"], g182: ["list","card"], g183: ["card","btn"], g184: ["img","cursor","list"], g185: ["card","form","list"], g186: ["img","sect","list"], g187: ["head","sect"], g188: ["img","sect"], css37: ["head","sect"], b81: ["head","sect"], g189: ["head","sect"], g190: ["head","card","sect"], g191: ["sect","img"], g192: ["sect","list"], g193: ["card","sect"], g194: ["card","list","sect"], g195: ["card","list"], g196: ["list","sect"], b82: ["card","img"], g197: ["card","list","head"], g198: ["card","img","list"], g199: ["img","sect","list"], g201: ["img","head"], g202: ["img","card","sect"], g203: ["sect","btn"], g204: ["sect","card"], b83: ["btn","form","card"], b84: ["btn","card","img"], b85: ["btn","card","img"], b86: ["btn"], g205: ["head","sect"], g208: ["head","sect"], g209: ["head","list"], g211: ["list","sect"], g212: ["list","sect"], css38: ["head","sect"], g213: ["card","list"], b87: ["card","btn"], g214: ["sect","list"], g215: ["card","list"], g216: ["list","card"], g217: ["sect","card"], g218: ["card","head"], g219: ["img","sect"], g220: ["img","sect"], g221: ["card","sect","img"], g222: ["head","sect"], g223: ["img","sect","card"], g224: ["head","list","sect"], g225: ["over","sect"], g226: ["img","sect","head"], g227: ["head","sect"], g228: ["head","sect"], g229: ["head","sect"], g230: ["sect","head"], b88: ["card","btn"], b89: ["sect","head"], b90: ["sect","head"], b91: ["sect","head"], g231: ["head","sect"], g232: ["head","sect"], g233: ["head","img"], g234: ["head","sect"], g235: ["head","img"], g236: ["nav","sect","head"], b92: ["head","cursor"], b93: ["head"], g237: ["img","sect"], g238: ["card","list","sect"], g239: ["card","sect"], b94: ["card","list","btn"], g240: ["card","sect","over"], b95: ["img","btn","card"], g241: ["card","sect"], g242: ["img","sect","list"], g243: ["card","list","sect"], g244: ["card","list"], g245: ["img","page","card"], g246: ["img","over","cursor"], g247: ["form","card"], g248: ["list","card"], g249: ["form","btn"], g250: ["img","sect","list"], g251: ["img","over"], g252: ["sect","card"], g253: ["sect","card"], g254: ["sect","list"], g255: ["sect","card"], g256: ["sect"], g257: ["sect","list"], g258: ["card","sect"], g259: ["sect","list"], css41: ["img","sect"], g260: ["sect"], b98: ["sect","over"], b99: ["sect","over"], g261: ["head","sect"], g262: ["img","sect"], g263: ["sect","img"], css42: ["sect","head"], css43: ["sect","head"], g264: ["card","img","sect"], g265: ["img","sect"], g266: ["img","list","sect"], b101: ["card","img","form"], g267: ["img","list","form"], g268: ["img","card","sect"], g269: ["head","img","sect"], css44: ["head","sect"], g270: ["card","list"], b102: ["head","sect"], g271: ["img","sect","over"], g272: ["img","head","sect"], b103: ["head","sect"], g273: ["sect","img"], g274: ["sect","head"], g275: ["sect","img"], g276: ["sect","list"], g277: ["sect","head"], g278: ["head","sect"], css45: ["sect","head"], css46: ["sect","over"], b104: ["sect","cursor"], g279: ["sect","list"], g280: ["sect","list"], g281: ["sect","list"], g283: ["sect","list"], b105: ["list","head"], b107: ["card","img"], b108: ["nav","over","img"], b109: ["cursor","img","sect"], b110: ["card","img","list"], b111: ["list","img","btn"], b112: ["sect","card","img"], b113: ["img","btn","list"], b114: ["sect","list"], b115: ["sect","img","btn"], css47: ["card","btn"], css48: ["sect"], css49: ["sect","img","btn"], g284: ["sect","img","card"], g285: ["sect","list","card"],
  h36: ["sect","head","btn","img","cursor"], h37: ["sect","head","btn","img"],
  b116: ["sect","head","btn"], b120: ["sect","head","btn"], b122: ["sect","head","btn","cursor"], b123: ["sect","head","btn"],
  b141: ["img","sect"],
  b142: ["img","sect"],
  b143: ["img","sect"],
  b144: ["card","img","sect"],
  b145: ["card","img","sect"],
  b146: ["img","sect"],
  b147: ["img","cursor"],
  b148: ["img","sect"],
  b149: ["img","sect"],
  b150: ["img","sect","head"],
  b151: ["head","img","sect"],
  b152: ["card","list","sect"],
  b153: ["list","img","cursor"],
  b154: ["nav","btn"],
  h38: ["sect","head","btn","img","card"],
  h39: ["sect","head","btn","form","card"],
  h40: ["sect","head","btn","img"],
  b155: ["sect","head","btn","img"],
  b156: ["btn","form","card"],
  b157: ["card","btn"],
  b158: ["cursor","head","img"],
  b159: ["sect","btn"],
  b160: ["btn","sect"],
  b161: ["head"],
  g286: ["sect","list"],
  g287: ["cursor","sect","img"],
  b162: ["sect","head"],
  // Framer (7.12.2026)
  b163: ["img","sect"],
  b136: ["head","cursor"],
  b137: ["img","sect"],
  b138: ["sect","list"],
  b139: ["sect","cursor"],
  b140: ["img","cursor"],
  b125: ["sect","head","btn","img","cursor"],
  b129: ["sect","head","list","img","cursor"],
  fluid: ["sect","page"],
  editorial: ["page","sect","card"], breakout: ["page","img"], bento: ["page","card"], modular: ["page","sect","img"],
};
// סוג פרויקט: שכבת סינון שלישית, עצמאית מהשתיים האחרות. לא חובה לתייג את שתיהן.
const FIT_LABELS = { L: "דף נחיתה", S: "וואן-פייג'ר ותדמית" };
const FIT = {
  // תורה (6.9.2026)
  c01: ["L", "S"], c02: ["S"], c03: ["L", "S"], c04: ["L", "S"], c05: ["L", "S"], c06: ["L", "S"],
  c07: ["S"], c08: ["S"], c09: ["L", "S"], c10: ["L", "S"], c11: ["S"], c12: ["L", "S"],
  c13: ["S"], c14: ["L", "S"], c15: ["L", "S"], c16: ["L", "S"],
  c17: ["L", "S"], c18: ["L", "S"], c19: ["S"], c20: ["L", "S"], c21: ["L", "S"], c22: ["S"],
  c23: ["L", "S"], c24: ["S"], c25: ["S"], c28: ["L", "S"],
  p01: ["L", "S"], p02: ["L"], p03: ["S"], p04: ["S"], p05: ["L", "S"],
  a01: ["L", "S"], a02: ["L", "S"], a03: ["L", "S"], a04: ["L", "S"], a05: ["L", "S"], a06: ["L", "S"], a07: ["L", "S"], a08: ["L", "S"], a09: ["L", "S"], a10: ["L", "S"], a11: ["L", "S"], a12: ["L", "S"], a13: ["L", "S"], a14: ["L", "S"], a15: ["L", "S"], a16: ["L", "S"], a17: ["L", "S"], a18: ["L", "S"], a19: ["L", "S"], a20: ["L", "S"], a21: ["L", "S"], a22: ["L", "S"], a23: ["L", "S"], a24: ["L", "S"], a25: ["L", "S"], a26: ["L", "S"],
  ar01: ["L"], ar02: ["S"], ar03: ["S"], ar04: ["S"], ar05: ["L", "S"], ar06: ["S"], ar07: ["S"], ar08: ["S"], ar09: ["S"], ar10: ["L", "S"], ar11: ["L"], ar12: ["S"],
  s05d: ["L", "S"],
  s01: ["L", "S"], s02: ["L", "S"], s03: ["L", "S"], s04: ["L", "S"], s05: ["L", "S"], s06: ["L", "S"], s07: ["L", "S"], s08: ["L", "S"], s09: ["L", "S"], s10: ["L", "S"], s11: ["L", "S"], s12: ["L", "S"], s13: ["L", "S"], s14: ["L", "S"], s15: ["L", "S"],
  g01: ["S"],
  g02: ["S"],
  g03: ["S"],
  g04: ["L","S"],
  g05: ["S"],
  g06: ["S"],
  g07: ["S"],
  g08: ["S"],
  g09: ["S"],
  g11: ["L","S"],
  g12: ["S"],
  g13: ["L","S"],
  g14: ["L","S"],
  g15: ["S"],
  g15b: ["S"],
  g16: ["S"],
  g17: ["L","S"],
  g18: ["S"],
  g19: ["S"],
  g20: ["L","S"],
  g22: ["L","S"],
  g46: ["L","S"],
  g23: ["L","S"],
  g25: ["S"],
  g30: ["S"],
  g31: ["S"],
  g35: ["S"],
  g36: ["S"],
  g37: ["S"],
  g38: ["L","S"],
  g39: ["S"],
  g40: ["S"],
  g42: ["L","S"],
  g43: ["S"],
  g45: ["L","S"],
  g47: ["S"],
  g48: ["S"],
  g49: ["L","S"],
  g50: ["S"],
  g51: ["S"],
  g54: ["S"],
  g56: ["S"],
  g57: ["S"],
  g58: ["S"],
  g59: ["L","S"],
  g60: ["L","S"],
  g61: ["S"],
  g62: ["L"],
  g63: ["S"],
  g64: ["S"],
  g65: ["S"],
  g66: ["S"],
  g67: ["L","S"],
  g68: ["S"],
  g69: ["S"],
  g70: ["L","S"],
  g71: ["L","S"],
  g72: ["L","S"],
  g74: ["S"], g76: ["S"], g77: ["L","S"], g78: ["L","S"], g79: ["L","S"], g81: ["L","S"], g82: ["S"], g83: ["S"], g84: ["S"], g85: ["L","S"], g86: ["L","S"], g87: ["L","S"],
  g89: ["S"], g90: ["L","S"], g91: ["S"], g92: ["L","S"], g94: ["S"], g95: ["L","S"], g96: ["L","S"], g97: ["L","S"], g98: ["S"],
  g99: ["S"], g100: ["L","S"], g101: ["S"], g102: ["L","S"], g103: ["L","S"], g104: ["L","S"], g105: ["S"], g106: ["S"], g107: ["S"], g108: ["S"],
  g109: ["S"], g110: ["L","S"], g111: ["L","S"], g112: ["L","S"], g115: ["L","S"], g116: ["L","S"], g117: ["L","S"], g118: ["L","S"],
  g119: ["L","S"], g120: ["S"], g121: ["S"], g123: ["L","S"], g124: ["L"], g125: ["L","S"], g126: ["L","S"], g127: ["L","S"], g128: ["L","S"],
  g129: ["L","S"], g130: ["S"], g131: ["L","S"], g132: ["S"], g134: ["S"], g135: ["S"], g136: ["L","S"], g137: ["L","S"], g138: ["S"],
  g139: ["L","S"], g140: ["L","S"], g141: ["L","S"], g142: ["L"], g143: ["S"], g144: ["L","S"], g145: ["L","S"], g146: ["L","S"], g148: ["S"], g149: ["L","S"],
  b67: ["L","S"], g150: ["S"], b68: ["L","S"], b69: ["L","S"], g151: ["S"], b70: ["S"],
  // מאגרי קהילה (15.10.2026)
  css33: ["L","S"], css34: ["L","S"], css35: ["L","S"], g152: ["L","S"], b71: ["S"], b72: ["S"], b73: ["L","S"], b74: ["S"], b75: ["L","S"], b76: ["S"], g153: ["L","S"], g154: ["S"], g155: ["S"], g156: ["S"], g158: ["L","S"], g159: ["S"], g160: ["L","S"], b77: ["L","S"], b78: ["L","S"], b79: ["L","S"], css36: ["L","S"], g161: ["S"], g162: ["S"], g164: ["L","S"], g165: ["L","S"], b80: ["L","S"], g166: ["L","S"], g167: ["L","S"], g168: ["L","S"], g169: ["S"], g170: ["L","S"], g171: ["L","S"], g172: ["L","S"], g173: ["L","S"], g174: ["L","S"], g175: ["L","S"], g176: ["L","S"], g179: ["L","S"], g180: ["L","S"], g181: ["L","S"], g182: ["L","S"], g183: ["L","S"], g184: ["L","S"], g185: ["L","S"], g186: ["S"], g187: ["L","S"], g188: ["L","S"], css37: ["L","S"], b81: ["S"], g189: ["S"], g190: ["L","S"], g191: ["L","S"], g192: ["L","S"], g193: ["L","S"], g194: ["L","S"], g195: ["L","S"], g196: ["L","S"], b82: ["L","S"], g197: ["L","S"], g198: ["L","S"], g199: ["S"], g201: ["L","S"], g202: ["L","S"], g203: ["L","S"], g204: ["L","S"], b83: ["L","S"], b84: ["L","S"], b85: ["L","S"], b86: ["L","S"], g205: ["L","S"], g208: ["S"], g209: ["L","S"], g211: ["L","S"], g212: ["L","S"], css38: ["S"], g213: ["L","S"], b87: ["L","S"], g214: ["L","S"], g215: ["L","S"], g216: ["L","S"], g217: ["L","S"], g218: ["L","S"], g219: ["L","S"], g220: ["L","S"], g221: ["L","S"], g222: ["L","S"], g223: ["S"], g224: ["L","S"], g225: ["S"], g226: ["L","S"], g227: ["L","S"], g228: ["L","S"], g229: ["L","S"], g230: ["S"], b88: ["L","S"], b89: ["S"], b90: ["L","S"], b91: ["L","S"], g231: ["L","S"], g232: ["L","S"], g233: ["L","S"], g234: ["S"], g235: ["L","S"], g236: ["L","S"], b92: ["S"], b93: ["L","S"], g237: ["S"], g238: ["S"], g239: ["S"], b94: ["L","S"], g240: ["S"], b95: ["L","S"], g241: ["S"], g242: ["S"], g243: ["S"], g244: ["L","S"], g245: ["S"], g246: ["L","S"], g247: ["L","S"], g248: ["L","S"], g249: ["L","S"], g250: ["S"], g251: ["L","S"], g252: ["S"], g253: ["L","S"], g254: ["L","S"], g255: ["L","S"], g256: ["S"], g257: ["L","S"], g258: ["L","S"], g259: ["L","S"], css41: ["L","S"], g260: ["S"], b98: ["L","S"], b99: ["L","S"], g261: ["L","S"], g262: ["L","S"], g263: ["L","S"], css42: ["L","S"], css43: ["L","S"], g264: ["L","S"], g265: ["L","S"], g266: ["L","S"], b101: ["L","S"], g267: ["L","S"], g268: ["L","S"], g269: ["L","S"], css44: ["L","S"], g270: ["L","S"], b102: ["L","S"], g271: ["S"], g272: ["L","S"], b103: ["L","S"], g273: ["L","S"], g274: ["L","S"], g275: ["L"], g276: ["L","S"], g277: ["L","S"], g278: ["L","S"], css45: ["L","S"], css46: ["L","S"], b104: ["L","S"], g279: ["L","S"], g280: ["L","S"], g281: ["L","S"], g283: ["L","S"], b105: ["L","S"], b107: ["S"], b108: ["S"], b109: ["S"], b110: ["L","S"], b111: ["L","S"], b112: ["L","S"], b113: ["S"], b114: ["L","S"], b115: ["L","S"], css47: ["L","S"], css48: ["S"], css49: ["L","S"], g284: ["L","S"], g285: ["L","S"],
  h36: ["L","S"], h37: ["L","S"],
  b116: ["L","S"], b120: ["S"], b122: ["S"], b123: ["S"],
  b141: ["L","S"],
  b142: ["L","S"],
  b143: ["L","S"],
  b144: ["L","S"],
  b145: ["L","S"],
  b146: ["L","S"],
  b147: ["L","S"],
  b148: ["L","S"],
  b149: ["L","S"],
  b150: ["L","S"],
  b151: ["L","S"],
  b152: ["L","S"],
  b153: ["L","S"],
  b154: ["L","S"],
  h38: ["L","S"],
  h39: ["L","S"],
  h40: ["L","S"],
  b155: ["L","S"],
  b156: ["L","S"],
  b157: ["L","S"],
  b158: ["L","S"],
  b159: ["L","S"],
  b160: ["L","S"],
  b161: ["L","S"],
  g286: ["L","S"],
  g287: ["L","S"],
  b162: ["L","S"],
  // Framer (7.12.2026)
  b163: ["L","S"],
  b136: ["L","S"],
  b137: ["L","S"],
  b138: ["L","S"],
  b139: ["L","S"],
  b140: ["L","S"],
  b125: ["S"],
  b129: ["S"],
  r01: ["S"],
  r02: ["L","S"],
  r03: ["L","S"],
  r04: ["S"],
  r05: ["S"],
  r06: ["L","S"],
  r07: ["S"],
  r08: ["S"],
  r09: ["L","S"],
  r10: ["S"],
  r11: ["L","S"],
  r12: ["L","S"],
  r13: ["L","S"],
  r14: ["L","S"],
  r17: ["L","S"],
  r18: ["S"],
  r19: ["S"],
  r20: ["S"],
  r21: ["S"],
  r22: ["L","S"],
  r23: ["L","S"],
  r24: ["L","S"],
  r25: ["L","S"],
  r26: ["S"],
  r27: ["L","S"],
  b01: ["L","S"],
  b02: ["L"],
  b02b: ["L","S"],
  b03: ["L"],
  
  b10: ["S"],
  b11: ["L","S"],
  b15: ["L"],
  b16: ["L"],
  b17: ["S"],
  b18: ["L","S"],
  b19: ["L","S"],
  b20: ["L"],
  b22: ["L","S"],
  b23: ["L"],
  b24: ["L"],
  b27: ["L","S"],
  b29: ["S"],
  b30: ["L"],
  b31: ["L"],
  b32: ["L"],
  b33: ["L","S"],
  b34: ["L"],
  b35: ["L"],
  b36: ["L"],
  b37: ["L","S"],
  b38: ["L"],
  b39: ["L"],
  b65: ["S"],
  b66: ["L", "S"],
  hd1: ["S"], hd2: ["S"], hd3: ["L","S"], hd4: ["S"], hd5: ["S"], hd6: ["L","S"], hd7: ["L"], hd8: ["L","S"], hd9: ["L","S"],
  h1: ["L","S"], h2: ["L","S"], h3: ["S"], h4: ["S"], h5: ["S"], h6: ["L","S"], h7: ["L","S"], h8: ["S"], h9: ["L","S"], h10: ["S"], h11: ["L","S"], h12: ["S"], h13: ["S"], h14: ["S"], h15: ["S"], h16: ["L","S"], h17: ["L","S"], h18: ["L","S"], h19: ["L","S"], h20: ["S"], h21: ["S"], h22: ["L","S"], h23: ["L","S"], h24: ["L","S"], h25: ["L","S"], h26: ["S"], h27: ["L","S"], h29: ["L","S"], h30: ["L","S"], h31: ["L","S"], h32: ["L","S"], h33: ["L","S"], h34: ["S"], h35: ["S"], ft1: ["S"], ft2: ["S"], ft3: ["S"], ft4: ["S"], ft5: ["S"], ft6: ["L"], ft7: ["L","S"], ft8: ["S"], ft9: ["S"], ft10: ["L","S"], cv1: ["L","S"], cv2: ["L","S"], cv3: ["L","S"], cv4: ["L","S"], cv5: ["S"], cv6: ["S"], cv7: ["S"], cv8: ["L","S"], cv9: ["L","S"],
  b40: ["L","S"],
  b41: ["L","S"],
  b42: ["S"],
  b43: ["L"],
  b44: ["L"],
  b45: ["L"],
  b46: ["L"],
  b47: ["L"],
  b48: ["L"],
  b49: ["L"],
  b50: ["L","S"],
  b51: ["L"],
  b52: ["L"],
  b53: ["S"],
  b54: ["L","S"],
  b55: ["L"],
  b56: ["L"],
  css01: ["L"],
  css02: ["L"],
  css03: ["L"],
  
  css05: ["L","S"],
  css06: ["L"],
  css07: ["L"],
  css08: ["L","S"],
  css09: ["L"],
  
  css12: ["S"],
  css13: ["S"],
  css15: ["S"],
  css16: ["L","S"],
  css17: ["L","S"],
  css19: ["L"],
  css20: ["L"],
  css21: ["L"],
  css23: ["L","S"],
  css24: ["L","S"],
  css25: ["L","S"], css26: ["S"], css27: ["L","S"], css28: ["L"], css30: ["L","S"], css31: ["L","S"], css32: ["L","S"],
  b57: ["S"], b58: ["S"], b59: ["L","S"], b60: ["L","S"], b61: ["L","S"], b62: ["S"], b63: ["L","S"], b64: ["L","S"], lm10: ["L","S"],
  lm1: ["S"],
  lm3: ["S"],
  lm4: ["S"],
  lm5: ["S"],
  lm7: ["S"],
  lm8: ["S"],
  lm9: ["S"],
  fluid: ["S"],
  editorial: ["L","S"], breakout: ["S"], bento: ["L","S"], modular: ["S"],
};
// load all catalog modules
const entries = [];
for (const f of readdirSync(join(ROOT, "_src", "catalog")).sort()) {
  if (!f.endsWith(".mjs")) continue;
  const mod = await import("./catalog/" + f);
  entries.push(...mod.default);
}
const missing = entries.filter(e => !USES[e.id]).map(e => e.id);
if (missing.length) throw new Error("entries missing USES tags: " + missing.join(", "));
const missingE = entries.filter(e => !ELEMS[e.id]).map(e => e.id);
if (missingE.length) throw new Error("entries missing ELEMS tags: " + missingE.join(", "));
const missingF = entries.filter(e => !FIT[e.id]).map(e => e.id);
if (missingF.length) throw new Error("entries missing FIT tags: " + missingF.join(", "));
// "איפה ומתי" (place.mjs): ערך מחוץ לאוצר המילים עוצר את הבנייה; פריט בלי תיוג רק מדווח עד שסבב ה-QA יסיים
const PLACE = loadPlace(import.meta.url);
const badPlace = validatePlace(PLACE, new Set(entries.map(e => e.id)));
if (badPlace.length) throw new Error("place.json: " + badPlace.join("; "));
const untagged = entries.filter(e => !PLACE[e.id]).map(e => e.id);
if (untagged.length) console.log(`place: ${untagged.length} פריטים עוד בלי "איפה ומתי"`);
// a language closed for good (Liav, 18.10.2026: s03 merged into s08): no page of its own, not in the library, not in prev/next;
// its old address stays alive as a redirect so a saved link does not break
const REDIRECTS = entries.filter(e => e.redirect);
for (const r of REDIRECTS) entries.splice(entries.indexOf(r), 1);
// an archived move (not a style: those are still shown as inspiration) is not listed, exported or offered. Its source stays in the
// catalog and its old demo page stays on its address; removing archived:true brings it back (b11, 3.12.2026)
for (const r of entries.filter(e => e.archived && e.cat !== "style")) entries.splice(entries.indexOf(r), 1);
// השורות של "איפה ומתי" לעמוד הפריט, להנחיה לסוכן ולמניפסט: אותו מקור לכולם
function placeRows(e) {
  const p = PLACE[e.id];
  if (!p) return [];
  const R = [];
  if (p.sites && p.sites.length) R.push(["סוג אתר", p.sites.map(s => SITES[s]).join(" · ")]);
  if (p.secs && p.secs.length) R.push(["בסקשן", p.secs.map(s => SECS[s]).join(" · ")]);
  if (p.tone) R.push(["אופי", TONES[p.tone]]);
  if (p.role || p.dose != null) R.push(["תפקיד ומינון", [p.role && ROLES[p.role], p.dose != null && doseLabel(p.dose)].filter(Boolean).join(", ")]);
  if (p.not) R.push(["מתי לא", p.not]);
  return R;
}
// "הקודם" ו"הבא" בתוך אותה קטגוריה, בסדר של הקטלוג
const SIBS = {};
for (const e of entries) (SIBS[e.cat] = SIBS[e.cat] || []).push(e);
// by number, not by catalog file: the files are waves (b10-gsap11 sorts before b2-gsap3), so g22 was followed by g46.
// Ids without a number (the frames) keep their catalog order.
const idKey = id => { const m = /(\d+)([a-z]*)$/.exec(id); return m ? [Number(m[1]), m[2]] : null; };
for (const L of Object.values(SIBS)) if (L.every(e => idKey(e.id))) L.sort((a, b) => { const x = idKey(a.id), y = idKey(b.id); return x[0] - y[0] || x[1].localeCompare(y[1]); });
// פונט המאגר הוא Google Sans המאוחסן מקומית (assets/fonts, נטען ב-vault.css). עד 17.10.2026 נטען כאן גם Heebo מגוגל
// כגיבוי בכל עמוד; Google Sans מכסה את כל העברית, ₪, גרש וגרשיים, כך שהגיבוי רק הוסיף בקשה חיצונית.
const FONT = "";

const LIVE = "https://liavwebdesign-spec.github.io/motion-vault";
// שפת עיצוב יכולה לדרוש פונט משלה (Suez One לרטרו, Karantina לברוטליזם). הקישור נבנה מהשדה fonts.
const fontLink = e => e.fonts && e.fonts.length ? `<link href="https://fonts.googleapis.com/css2?${e.fonts.map(f => "family=" + f.replace(/ /g, "+")).join("&")}&display=swap" rel="stylesheet">` : "";
// ההנחיה שנדבקת לסוכן קוד. היא נושאת את כל מה שהמהלך צריך כדי לעבוד ביעד,
// כולל הדברים שנשארים מאחור בהעתקה ידנית: כיוון המסמך, סדר הסקריפטים והרישום.
// "איפה ומתי" נכנס להנחיה, כדי שסוכן שמייבא את הפריט יידע גם איפה הוא יושב ומתי לא
const placeBrief = (L, e) => placeRows(e).forEach(([k, v]) => L.push(`${k}: ${v}`));
// the demo's text travels inside the HTML below. It is a placeholder, never the project's copy (CEO 20.10.2026, after Liav's
// 19.10 rule on decorative numbering): it says where the text comes from, never how to write it
const TEXT_RULE = "הטקסט: כל הטקסט בדמו הוא ממלא מקום ולא נכנס לפרויקט. הטקסט בא מהקופי המאושר של הפרויקט. מספר לפני כותרת רק כשהסדר הוא מידע (שלבים, רצף, דירוג), וכרטיס לא נבנה כברירת מחדל ממספר, קטגוריה, כותרת, תיאור וקישור עם חץ.";
function briefFor(e, p) {
  const L = [];
  // תורה: התדריך הוא על פריסה, לא על סקריפטים. אין GSAP, אין המרת React מיוחדת.
  if (e.cat === "anti") {
    L.push(`אנטי-פטרן מתוך Motion Vault: MV:${e.id} · ${e.name}`);
    L.push(`עמוד הדמו (ככה לא מול ככה כן): ${LIVE}/${e.cat}/${e.id}.html`);
    L.push("");
    L.push(`מה זה: ${e.desc}`);
    L.push(`איפה זה קורה: ${e.when}`);
    placeBrief(L, e);
    L.push(`החוק: ${e.rule}`);
    L.push(`למה זה רע: ${e.why}`);
    L.push(`התיקון: ${e.fix}`);
    L.push(`איך מזהים: ${e.spot}`);
    L.push("");
    L.push("הנחיה לסוכן: לפני מסירה, לעבור על העמוד ולחפש את התבנית הזאת בדיוק. הקוד למטה הוא הדמו עצמו (שני החלונות), לא קוד להדבקה; הצד הימני בכל זוג הוא הטעות והשמאלי הוא התיקון.");
    L.push("");
    L.push("=== CSS ===");
    L.push(p.css);
    L.push("");
    L.push("=== HTML ===");
    L.push(p.html);
    return L.join("\n");
  }
  if (e.cat === "arch") {
    L.push(`ארכיטיפ עמוד מתוך Motion Vault: MV:${e.id} · ${e.name}`);
    L.push(`עמוד הדמו: ${LIVE}/${e.cat}/${e.id}.html`);
    L.push("");
    L.push(`מה זה: ${e.desc}`);
    L.push(`מתאים ל: ${e.when}`);
    placeBrief(L, e);
    L.push(`מקצב עמוד: ${e.rhythm}`);
    if (e.mobile) L.push(`מובייל: ${e.mobile}`);
    if (e.note) L.push(`הערה: ${e.note}`);
    L.push("");
    L.push("סדר הסקשנים (תפקיד · קומפוזיציה · למה):");
    e.sections.forEach((s, i) => L.push(`${i + 1}. ${s.role} · ${s.comp || "לפי העור"} · ${s.why}${s.alt ? ` · חלופה: ${s.alt}` : ""}`));
    L.push("");
    L.push("כללי שימוש:");
    L.push("1. הארכיטיפ הוא סדר הסקשנים ותפקידם. הקומפוזיציה בכל סקשן היא המלצה מטבע התוכן; אם התוכן האמיתי שונה, מחליפים קומפוזיציה ולא סדר.");
    L.push("2. הקוד למטה הוא שלד ניטרלי (קווי טקסט וממלאי מקום). הוא נקודת פתיחה למבנה, ומתלבש בעור של הפרויקט. אין בו צבעים או גופנים לשמור.");
    L.push("3. חוק הגיוון נשמר בארכיטיפ עצמו: אין אותה קומפוזיציה פעמיים ברצף.");
    L.push("3א. \"חלופה\" בסקשן היא קומפוזיציה שנייה עם התנאי שבו היא עדיפה. בודקים את התנאי מול התוכן האמיתי; לא מתקיים או לא ברור, נשארים בברירת המחדל.");
    L.push("4. הקריסה כתובה ב-@container. העטיפה .cwrap צריכה container-type:inline-size (כלולה).");
    L.push("");
    L.push(TEXT_RULE);
    L.push("");
    L.push("=== CSS ===");
    L.push(p.css);
    L.push("");
    L.push("=== HTML ===");
    L.push(p.html);
    return L.join("\n");
  }
  if (e.cat === "style") {
    L.push(`שפת עיצוב מתוך Motion Vault: MV:${e.id} · ${e.name} (${e.en})`);
    L.push(`עמוד הדמו: ${LIVE}/${e.cat}/${e.id}.html`);
    L.push("");
    L.push(`המשפט לסוכן: ${e.agent}`);
    L.push("");
    L.push(`מהות: ${e.desc}`);
    L.push(`מתאים ל: ${e.when}`);
    L.push(`לא מתאים ל: ${e.no}`);
    placeBrief(L, e);
    L.push("");
    L.push("מתכון הטוקנים:");
    L.push(e.recipe);
    L.push("");
    L.push(`מפת יישום: ${e.apply}`);
    L.push(`חתימה (מה שהופך אותה לאותנטית): ${e.sig}`);
    L.push(`קריקטורה (מה שהופך אותה לפלסטיק): ${e.avoid}`);
    L.push("QA ייעודי: " + (e.qa || []).map(q => "[ ] " + q).join(" · "));
    if (e.engine) L.push(`אילוצי מנוע: ${e.engine}`);
    if (e.extra) { L.push(""); L.push(e.extra); }
    L.push("");
    L.push("כללי שימוש:");
    L.push("1. שפה מדברים, לא לובשים. מתכון הטוקנים לבד הוא תחפושת; מפת היישום ומהלכי החתימה הם השפה עצמה.");
    L.push("2. עור אחד לעמוד. לעולם לא מערבבים שפות באותו עמוד.");
    L.push("3. הקוד למטה הוא עמוד ייחוס ניטרלי (הדר, הירו, יתרונות, חבילות, טופס) שלבוש בשפה הזאת. הוא נקודת פתיחה לעור: לוקחים את משתני ה---s-* ואת מהלכי החתימה, ומחליפים את התוכן, הפונטים והגריד בשל הפרויקט.");
    L.push("4. המנוע לא מתפשר: כיול פונטים, סולם ריווחים, גריד, RTL ונגישות AA נשמרים גם בשפה הקיצונית ביותר.");
    if (e.fonts && e.fonts.length) L.push(`5. הדמו טוען מגוגל: ${e.fonts.join(", ")}, כמחליף ציבורי בלבד. בפרויקט לא משתמשים בהם: בוחרים צימוד מ-library/fonts.md לפי אופי העסק, ומכיילים לפי engine/font-calibration.md.`);
    L.push("");
    L.push(TEXT_RULE);
    L.push("");
    L.push("=== CSS ===");
    L.push(p.css);
    L.push("");
    L.push("=== HTML ===");
    L.push(p.html);
    return L.join("\n");
  }
  if (e.area === "doctrine") {
    L.push(`קומפוזיציה מתוך Motion Vault: MV:${e.id} · ${e.name}`);
    L.push(`עמוד הדמו: ${LIVE}/${e.cat}/${e.id}.html`);
    L.push("");
    L.push(`מבנה: ${e.desc}`);
    L.push(`מתאים ל: ${e.when}`);
    placeBrief(L, e);
    if (e.mobile) L.push(`קריסת מובייל: ${e.mobile}`);
    if (e.note) L.push(`הערה: ${e.note.replace(/\*\*/g, "")}`);
    L.push("");
    L.push("כללי שימוש:");
    L.push("1. התוכן קובע, לא הקומפוזיציה. אם טבע התוכן לא מתאים לפריסה הזאת, לבחור אחרת.");
    L.push("2. חוק הגיוון: אותה קומפוזיציה לא פעמיים ברצף ולא יותר מפעמיים בעמוד.");
    L.push("3. הקוד למטה ניטרלי בכוונה: הוא מגדיר מבנה בלבד. צבעים, רדיוסים, גופנים וריווח נלקחים מהעור של הפרויקט. המחלקות .ph ו-.tx הן ממלאי מקום להחלפה בתוכן אמיתי.");
    L.push("4. הקריסה למובייל כתובה ב-@container. העטיפה .cwrap חייבת container-type:inline-size (היא כלולה בקוד). אם הפרויקט מעדיף @media, להמיר את @container (max-width:767px) ל-@media (max-width:767px).");
    L.push("");
    L.push(TEXT_RULE);
    L.push("");
    L.push("=== CSS ===");
    L.push(p.css);
    L.push("");
    L.push("=== HTML ===");
    L.push(p.html);
    return L.join("\n");
  }
  L.push(`מהלך מתוך Motion Vault: MV:${e.id} · ${e.name}`);
  L.push(`עמוד הדמו: ${LIVE}/${e.cat}/${e.id}.html`);
  L.push(`קובץ עצמאי לבדיקה: ${LIVE}/export/${e.id}.html`);
  L.push("");
  L.push(`מה זה עושה: ${e.desc}`);
  L.push(`מתי משתמשים: ${e.when}`);
  placeBrief(L, e);
  if (e.mobile) L.push(`קריסת מובייל: ${e.mobile}`);
  L.push("");
  L.push("כללי הטמעה:");
  L.push("1. הקוד למטה עומד בפני עצמו. כל משתנה CSS נושא ברירת מחדל, ולכן אם הפרויקט מגדיר --accent, --line, --ink או --gutter משלו, הרכיב יורש אותם אוטומטית. אם לא, הוא עדיין נראה נכון.");
  if (p.needsRtl) L.push('2. הרכיב מסתמך על dir="rtl" בשורש המסמך. בלי זה כל המיקומים הלוגיים מתהפכים.');
  if (p.scripts.length) L.push(`${p.needsRtl ? 3 : 2}. טען את הסקריפטים האלה לפי הסדר, לפני ה-JS:\n${p.scripts.join("\n")}`);
  L.push(`${(p.needsRtl ? 3 : 2) + (p.scripts.length ? 1 : 0)}. ה-JS חייב לרוץ אחרי שה-HTML כבר קיים ב-DOM.`);
  L.push("");
  L.push(TEXT_RULE);
    L.push("");
    L.push("=== CSS ===");
  L.push(p.css);
  L.push("");
  L.push("=== HTML ===");
  L.push(p.html);
  if (p.js) { L.push(""); L.push("=== JS ==="); L.push(p.js); }
  if (e.note) { L.push(""); L.push("הערת מימוש מהמאגר:"); L.push(e.note.replace(/\*\*/g, "")); }
  L.push("");
  L.push("=== המרה ל-React או ל-Lovable ===");
  L.push("הכללים כאן נבדקו בפועל בפרויקט Vite + React עם StrictMode דלוק, ולא נכתבו מהזיכרון.");
  L.push("");
  L.push("המרת המארקאפ:");
  L.push('- class ל-className, for ל-htmlFor, style="a:b" לאובייקט, ותגים ריקים נסגרים בעצמם.');
  L.push('- input עם checked חייב להפוך ל-defaultChecked. ב-JSX תכונת checked בלי onChange הופכת את השדה לקריאה בלבד והוא פשוט לא נלחץ.');
  L.push('- תכונות מקף הופכות ל-camelCase: playsinline ל-playsInline, autoplay ל-autoPlay.');
  L.push("- אם ה-HTML מכיל יותר מאלמנט אחד ברמה העליונה, עטוף ב-Fragment.");
  L.push("");
  L.push("ה-CSS:");
  L.push("- אל תמיר למחלקות Tailwind. חלק גדול מהכללים נשען על nth-child, על פסאודו-אלמנטים ועל משתני CSS שמונפשים, וזה נשבר בהמרה. שים את הקובץ כמו שהוא וייבא אותו בקומפוננטה.");
  if (p.libs.includes("gsap")) {
    L.push("");
    L.push("GSAP:");
    L.push("- אל תטען מ-CDN. התקן: npm i gsap");
    L.push(`- ייבא ורשום:\n  import gsap from "gsap";`
      + p.plugins.map(pl => `\n  import { ${pl} } from "gsap/${pl}";`).join("")
      + (p.plugins.length ? `\n  gsap.registerPlugin(${p.plugins.join(", ")});` : ""));
    L.push("- כל ה-JS נכנס ל-useEffect עם מערך תלויות ריק, בתוך gsap.context שמקבל ref לשורש הקומפוננטה, והניקוי קורא ל-ctx.revert().");
    L.push("");
    L.push("ארבע מלכודות שנתפסו בבדיקה אמיתית. ctx.revert לבדו לא מטפל באף אחת מהן:");
    L.push('1. סלקטורים גלובליים. החלף כל document.querySelector ב-querySelector על ה-ref. אחרת שני מופעים של אותו רכיב נלחמים על אותם אלמנטים.');
    L.push('2. addEventListener נשאר מחובר אחרי revert. ב-StrictMode ההרצה הראשונה מבוטלת אבל המאזינים שלה נשארים, וכל לחיצה מריצה את הלוגיקה פעמיים. נמדד: שני טווינים מתחרים על אותו אלמנט, וסגנון אינליין שנשאר תקוע. הפתרון: const ac = new AbortController(), להוסיף { signal: ac.signal } לכל מאזין, ולקרוא ל-ac.abort() בניקוי.');
    L.push('3. gsap.ticker.add אינו נרשם בקונטקסט. שמור את הפונקציה וקרא ל-gsap.ticker.remove(fn) בניקוי. נמדד: טיקר נוסף בכל כניסה לרכיב, בלי שאף אחד משתחרר.');
    L.push('4. כל אובייקט GSAP שנוצר בתוך קולבק אסינכרוני (מאזין אירוע, loadedmetadata, fonts.ready, setTimeout) נוצר אחרי ש-gsap.context כבר סיים לרוץ, ולכן הוא נשאר מחוץ לקונטקסט. שמור אליו הפניה וקרא ל-kill בניקוי.');
    L.push("");
    L.push("שלד הניקוי המלא:");
    L.push("  const root = useRef(null);");
    L.push("  useEffect(() => {");
    L.push("    const el = root.current;");
    L.push("    const ac = new AbortController();");
    L.push("    let tickFn = null, lateST = null;");
    L.push("    const ctx = gsap.context(() => { /* קוד המאגר, עם el.querySelector */ }, el);");
    L.push("    return () => {");
    L.push("      ac.abort();");
    L.push("      if (tickFn) gsap.ticker.remove(tickFn);");
    L.push("      if (lateST) lateST.kill();");
    L.push("      ctx.revert();");
    L.push("    };");
    L.push("  }, []);");
  } else {
    L.push("");
    L.push("JS:");
    L.push("- אין GSAP כאן. ה-JS נכנס ל-useEffect עם ref לשורש, והניקוי חייב לשחרר מה שנפתח: observer.disconnect() ל-IntersectionObserver, ו-AbortController לכל addEventListener. בלי זה StrictMode משאיר מופע תלוי באוויר.");
  }
  return L.join("\n");
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
// הקוד עצמו נשלח כ-JSON ולא כטקסט בתוך HTML, כדי שלא יעבור שום שכבת בריחה נוספת
// בדרך אל הלוח. כפתור הקופי מקבל בדיוק את מה שהמניפסט מכיל.
function codePanel(e) {
  const p = portable(e, CDN, NON_GSAP);
  const payload = { brief: briefFor(e, p), css: p.css, html: p.html, js: p.js,
                    scripts: p.scripts.join("\n"), rtl: p.needsRtl };
  const json = JSON.stringify(payload).replace(/<\//g, "<\\/");
  return `<section class="mvcode">
  <h2>קוד להדבקה</h2>
  <p class="mvcode-lead">הקוד כאן עומד בפני עצמו. כל טוקן עיצוב נושא ברירת מחדל, מחלקות העזר של המאגר מוטמעות בו, ותגי הסקריפט מסודרים לפי הסדר הנכון. פרויקט שמגדיר <code>--accent</code> או <code>--line</code> משלו יורש אותם אוטומטית.${p.needsRtl ? ' הרכיב הזה מסתמך על <code>dir="rtl"</code>.' : ""}</p>
  <div class="mvcode-bar">
    <button class="cp cp-main" data-cp="brief">📋 העתק הנחיה מלאה לסוכן</button>
    <button class="cp" data-cp="css">CSS</button>
    <button class="cp" data-cp="html">HTML</button>
    ${p.js ? '<button class="cp" data-cp="js">JS</button>' : ""}
    ${p.scripts.length ? '<button class="cp" data-cp="scripts">תגי סקריפט</button>' : ""}
    <a class="cp cp-link" href="../export/${e.id}.html" target="_blank" rel="noopener">פתח קובץ עצמאי ↗</a>
  </div>
  <details class="mvcode-see"><summary>הצג את הקוד כאן</summary>
    <h3>CSS</h3><pre><code>${esc(p.css)}</code></pre>
    <h3>HTML</h3><pre><code>${esc(p.html)}</code></pre>
    ${p.js ? `<h3>JS</h3><pre><code>${esc(p.js)}</code></pre>` : ""}
  </details>
  <script type="application/json" id="mvcode-data">${json}</script>
</section>`;
}

const MOVE_NOTE = "הדמו כאן עיצובי-ניטרלי בכוונה. כשהמהלך נכנס לפרויקט, מיובאת רק ההתנהגות: הצבעים, הרדיוסים, הפונטים והצללים יורשים את העיצוב של אותו פרויקט.";
const ANTI_NOTE = "שני חלונות, אותו בלוק בדיוק: מימין הטעות, משמאל התיקון. התוכן ניטרלי בכוונה. הכלל שנשבר, הסיבה, התיקון ואיך מזהים אותו בעין נמצאים בכפתור ההעתקה למטה, והם מה שנכנס לצ'קליסט לפני מסירה.";
const ARCH_NOTE = "שלד עמוד מלא: כל סקשן מתויג במספרו, בתפקידו ובקומפוזיציה המומלצת לו (C), ולעמוד כולו יש מקצב (P). קווי הטקסט וממלאי המקום ניטרליים בכוונה; העור של הפרויקט מלביש את השלד. מתג הרוחב למעלה מראה את הקריסה האמיתית של כל הסקשנים.";
// 6.10.2026 (Liav: "שיפוץ רציני לעורות", direction B): the active languages are each a real reference page of a business that
// fits them; the archived ones keep the old shared skeleton and are not offered
const STYLE_NOTE = "כל שפה פעילה היא עמוד ייחוס אמיתי של עסק שמתאים לה, עם תמונות, קופי ומהלך חתימה משלו, ונבדקה מול רף הסטודיו. העסק והתמונות הם דוגמה; בפרויקט לוקחים מהשפה את המתכון, מפת היישום והחתימה, וטובעים מהם עור מלא למותג. שפה בארכיון עדיין מוצגת על השלד המשותף הישן, ולא מוצעת בשאלון.";
const DOC_NOTE = "הדמו כאן ניטרלי בכוונה ומגדיר מבנה בלבד: גריד, יחסים וקריסה. צבעים, רדיוסים, גופנים וריווח נלקחים מהעור של הפרויקט. מתג הרוחב למעלה מצמצם את המכולה ולא את חלון הדפדפן, ולכן הקריסה שרואים כאן היא הקריסה האמיתית.";
// מתג הרוחב: העטיפה נמדדת (container-type) בתוך הקוד המיוצא, ולכן אותה קריסה
// שרואים כאן תקרה גם בפרויקט. הבחירה נשמרת בין עמודים כדי להשוות קומפוזיציות באותו רוחב.
const BP_BAR = `<div class="bpbar"><span class="flabel">רוחב תצוגה:</span>
  <button class="bpbtn on" data-bp="desktop">דסקטופ</button>
  <button class="bpbtn" data-bp="tablet">טאבלט 768</button>
  <button class="bpbtn" data-bp="mobile">מובייל 375</button></div>`;
// מתג הפונט (עמודי שפה בלבד): מחליף את גופן עמוד הייחוס ומחיל את פקטור הכיול ו-λ מ-font-calibration.md.
// למה: כל הדמואים רצים על Google Sans, והאתרים האמיתיים על פלוני, גולן ופרנק. שפה שאושרה ב-Google Sans נראית
// אחרת בפלוני. פונטים מקומיים (aaa) קיימים רק במחשב של ליאב; במכונה אחרת הכפתור מנוטרל.
const FONTS = [
  { id: "gsans", label: "Google Sans", note: "ברירת המחדל", stack: "'Google Sans',system-ui,sans-serif", fz: 1, lh: 1, local: false },
  { id: "ploni", label: "פלוני", note: "מקומי · פקטור 1.19 · λ 0.80", stack: "'Ploni','Google Sans',system-ui,sans-serif", fz: 1.19, lh: 0.80, local: true, family: "Ploni" },
  { id: "frankre", label: "פרנק רי", note: "מקומי · פקטור 1.02 · λ 1.07", stack: "'FrankRe DL v2 AAA','Google Sans',system-ui,sans-serif", fz: 1.02, lh: 1.07, local: true, family: "FrankRe DL v2 AAA" },
  { id: "frl", label: "Frank Ruhl Libre", note: "גוגל · פקטור 0.96 · λ 1.04 (נמדד ב-canvas, לא בפרוטוקול המלא)", stack: "'Frank Ruhl Libre','Google Sans',serif", fz: 0.96, lh: 1.04, local: false },
];
const FRL_LINK = '<link href="https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700&display=swap" rel="stylesheet">';
const FONT_BAR = `<div class="bpbar fontbar"><span class="flabel">פונט מכויל:</span>${FONTS.map((f, i) => `<button class="bpbtn${i ? "" : " on"}" data-font="${f.id}" title="${f.note}">${f.label}${f.local ? " <small>מקומי</small>" : ""}</button>`).join("")}</div>`;
const FONT_JS = `(function(){var F=${JSON.stringify(FONTS)},bs=[].slice.call(document.querySelectorAll(".bpbtn[data-font]")),refs=[].slice.call(document.querySelectorAll(".ref"));
var c=document.createElement("canvas").getContext("2d");function has(fam){c.font="40px __none__";var a=c.measureText("אבגדהוזחטי abc").width;c.font="40px '"+fam+"', __none__";return Math.abs(c.measureText("אבגדהוזחטי abc").width-a)>.5;}
function apply(id){var f=F.filter(function(x){return x.id===id})[0]||F[0];refs.forEach(function(r){r.style.setProperty("--s-font",f.stack);r.style.setProperty("--s-fz",f.fz);r.style.setProperty("--s-lh",f.lh);});bs.forEach(function(b){b.classList.toggle("on",b.dataset.font===f.id)});try{localStorage.setItem("mv-font",f.id)}catch(e){}}
function init(){bs.forEach(function(b){var f=F.filter(function(x){return x.id===b.dataset.font})[0];if(f.local&&!has(f.family)){b.disabled=true;b.title="לא מותקן במחשב הזה";}b.addEventListener("click",function(){apply(b.dataset.font)});});var s=null;try{s=localStorage.getItem("mv-font")}catch(e){}var b0=s&&bs.filter(function(x){return x.dataset.font===s})[0];apply(b0&&!b0.disabled?s:"heebo");}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(init);else init();})();`;
const BP_JS = `(function(){var w=document.querySelector(".bpwrap"),bs=[].slice.call(document.querySelectorAll(".bpbtn[data-bp]"));
function set(v){bs.forEach(function(x){x.classList.toggle("on",x.dataset.bp===v)});w.dataset.bp=v;try{localStorage.setItem("mv-bp",v)}catch(e){}}
bs.forEach(function(b){b.addEventListener("click",function(){set(b.dataset.bp)})});
try{var s=localStorage.getItem("mv-bp");if(s)set(s)}catch(e){}})();`;

// ההערה בתחתית עמוד הפריט נכתבת בקטלוג במרקדאון קל (**הדגשה**, `קוד`), ועד 30.9.2026 הוצגה עם הכוכביות והגרשיים.
// ההנחיה לסוכן ממשיכה לקבל את הטקסט הגולמי (שם הכוכביות מוסרות, ראו briefFor).
const noteHtml = s => String(s).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>").replace(/`([^`]+)`/g, (m, c) => `<code>${c.replace(/</g, "&lt;")}</code>`);
// "איפה ומתי" בעמוד הפריט, מתחת ל"מתי משתמשים"
const placeHtml = e => { const R = placeRows(e); return R.length ? `<dl class="vplace">${R.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""; };
// "הקודם" ו"הבא" באותה קטגוריה (30.9.2026): עד עכשיו כל מעבר בין פריטים היה דרך הספרייה
function sibs(e) {
  const L = SIBS[e.cat], i = L.indexOf(e);
  return { prev: L[(i - 1 + L.length) % L.length], next: L[(i + 1) % L.length], n: i + 1, of: L.length };
}
function page(e) {
  const isDoc = e.area === "doctrine";
  const isStyle = e.cat === "style";
  // the font switch acts on .ref; s05 and s05d are built on another wrapper and calibrated in the skin, so no switch there
  const body = labelPh(isDoc ? `${BP_BAR}${isStyle && /class="[^"]*\bref\b/.test(e.html) ? "\n" + FONT_BAR : ""}\n<div class="bpwrap" data-bp="desktop">\n${e.html}\n</div>` : (e.demoHtml ? e.demoHtml + "\n" : "") + e.html);
  const libs = (e.libs || []).map(l => `<script src="${CDN[l]}"></script>`).join("\n");
  const register = (e.libs || []).filter(l => l !== "gsap" && !NON_GSAP.has(l)).join(", ");
  const runway = e.runway === false ? "" : `<div class="runway">גלול למטה, הדמו מגיע ↓</div>`;
  const runwayEnd = e.runway === false ? "" : `<div class="runway">עוד מסלול גלילה. נסה גם חזרה למעלה ↑</div>`;
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${e.id.toUpperCase()} · ${e.name} | Motion Vault</title>
${FONT}
${fontLink(e)}${e.cat === "style" && e.archived ? FRL_LINK : ""}
<link rel="stylesheet" href="../assets/vault.css">
<style>
${e.css || ""}${e.demoCss ? "\n/* פיגום של עמוד הדמו בלבד: לא בייצוא ולא בקוד להעתקה (30.9.2026) */\n" + e.demoCss : ""}
</style>
</head>
<body>
<script>if(window.top!==window)document.documentElement.classList.add("in-frame")</script>
<div class="vtop"><div class="vtop-in">
  <a class="vback" href="../index.html#c=${e.cat}">→ לספרייה</a>
  <nav class="vpn" aria-label="פריטים סמוכים"><a href="${sibs(e).prev.id}.html" rel="prev" title="הקודם: ${esc(sibs(e).prev.name)}">→<span class="sr-only">הקודם</span></a><span class="vpn-n">${sibs(e).n}/${sibs(e).of}</span><a href="${sibs(e).next.id}.html" rel="next" title="הבא: ${esc(sibs(e).next.name)}">←<span class="sr-only">הבא</span></a></nav>
  <h1><span class="vid">${e.id.toUpperCase()}</span> · ${e.name}</h1>
  <span class="vchip cat-${e.cat}">${CATS[e.cat]}</span>
  <span class="vchip">${e.tech}</span>
  ${(USES[e.id] || []).map(u => `<span class="vchip use">${USES_LABELS[u]}</span>`).join("")}
  <span class="vchip st-pending" data-mvchip>ממתין</span>
  <button class="mvid" data-mvid="MV:${e.id}"><code>MV:${e.id}</code> העתק מזהה</button>
  <button class="vtray" type="button" data-tray="${e.id}">+ לסל הפרויקט</button>
</div></div>
<div class="vintro">
  <p>${e.desc}</p>
  <p class="when"><b>מתי משתמשים:</b> ${e.when}</p>
  ${placeHtml(e)}
  <div class="mvpanel" data-mvpanel="${e.id}"></div>
  <p class="inherit-note">${e.cat === "style" ? STYLE_NOTE : e.cat === "anti" ? ANTI_NOTE : e.cat === "arch" ? ARCH_NOTE : isDoc ? DOC_NOTE : MOVE_NOTE}</p>
</div>
<h2 class="sr-only">הדמו</h2>
${runway}
${body}
${runwayEnd}
${e.note ? `<div class="demo-note">${noteHtml(e.note)}</div>` : ""}
${codePanel(e)}
<nav class="vpn-foot" aria-label="הפריט הקודם והבא"><a href="${sibs(e).prev.id}.html" rel="prev"><small>→ הקודם</small><b>${esc(sibs(e).prev.name)}</b></a><a href="${sibs(e).next.id}.html" rel="next"><small>הבא ←</small><b>${esc(sibs(e).next.name)}</b></a></nav>
${libs}
<script src="../assets/baseline.js?v=${BV}"></script>
<script src="../assets/status.js"></script>
<script src="../assets/tray.js"></script>
<script>
if(window.MV)MV.panel(document.querySelector("[data-mvpanel]"));
document.querySelector(".mvid").addEventListener("click",function(){
  navigator.clipboard.writeText(this.dataset.mvid+${JSON.stringify(" · " + e.name)}).then(()=>{
    this.classList.add("copied");const c=this.querySelector("code").textContent;
    this.innerHTML="<code>"+c+"</code> הועתק ✓";
    setTimeout(()=>{this.classList.remove("copied");this.innerHTML="<code>"+c+"</code> העתק מזהה";},1800);
  });
});
(function(){
  var data=JSON.parse(document.getElementById("mvcode-data").textContent);
  document.querySelectorAll(".mvcode .cp[data-cp]").forEach(function(b){
    b.addEventListener("click",function(){
      var txt=data[b.dataset.cp]; if(!txt)return;
      navigator.clipboard.writeText(txt).then(function(){
        var was=b.textContent; b.classList.add("copied"); b.textContent="הועתק ✓";
        setTimeout(function(){b.classList.remove("copied");b.textContent=was;},1600);
      });
    });
  });
})();
${register ? `if (typeof gsap !== "undefined") gsap.registerPlugin(${register});` : ""}
${isDoc ? BP_JS + String.fromCharCode(10) + (isStyle ? FONT_JS + String.fromCharCode(10) : "") : ""}${e.js || ""}${e.demoJs ? String.fromCharCode(10) + e.demoJs : ""}
</script>
</body>
</html>`;
}
// עמוד סבב סקירה (8.9.2026): 132 מהלכים מעולם לא נשפטו על ידי ליאב, כי לשפוט אותם דרש לפתוח כל
// עמוד בנפרד. כאן: הממתינים בזה אחר זה בתוך iframe, אישור/דחייה מהמקלדת, והדוח באותו כפתור.
// הסטטוס נשמר דרך אותה שכבת אישורים (status.js, localStorage), ולכן האינדקס והעמודים רואים אותו מיד.
function reviewPage() {
  // archived languages stay in the vault as inspiration, but they are not reviewed and not offered (Liav, 6.10.2026)
  const LIST = JSON.stringify([...entries.filter(e => !e.archived).map(e => ({ id: e.id, name: e.name, cat: e.cat, desc: e.desc, when: e.when || "" }))]);
  const CATS_JSON = JSON.stringify(CATS);
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Motion Vault · סבב סקירה</title>
${FONT}
<link rel="stylesheet" href="assets/vault.css">
<style>
html,body{height:100%}
body.rv{margin:0;display:flex;flex-direction:column;background:var(--bg)}
.rv-bar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px var(--gutter);border-bottom:1px solid var(--line);background:#fff;position:sticky;top:0;z-index:5}
.rv-bar h1{font-size:16px;margin:0;font-weight:700}
.rv-count{font-size:14px;color:var(--muted);font-variant-numeric:tabular-nums}
.rv-title{font-size:15px;font-weight:600;display:flex;gap:8px;align-items:center;min-width:0}
.rv-title .vid{font-size:12px}
.rv-desc{font-size:13px;color:var(--muted);max-width:120ch;line-height:1.45}
.rv-acts{display:flex;gap:8px;align-items:center;margin-inline-start:auto;flex-wrap:wrap}
.rv-nav{font-family:inherit;font-size:13px;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:#fff;cursor:pointer}
.rv-nav:hover{border-color:var(--ink)}
.rv-kbd{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:6px;padding:1px 5px;margin-inline-start:4px;font-family:ui-monospace,monospace}
.rv-note{display:none;padding:8px var(--gutter);background:#fff5f5;border-bottom:1px solid #f3c3c3}
.rv-note.on{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.rv-note textarea{flex:1;min-width:260px;font:inherit;font-size:14px;padding:8px 10px;border:1px solid #f3c3c3;border-radius:8px;resize:vertical;min-height:38px}
.rv-note small{color:#c92a2a}
.rv-frame{flex:1;border:0;width:100%;min-height:0;background:#fff}
.rv-filters{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.rv-filters select{font:inherit;font-size:13px;padding:6px 10px;border-radius:999px;border:1px solid var(--line);background:#fff}
.rv-done{padding:60px var(--gutter);text-align:center}
.rv-done h2{margin:0 0 10px}
.rv-open{font-size:13px;color:var(--accent)}
/* מה השתנה + לפני (30.9.2026): פריט שחזר לממתין אחרי תיקון יזום מראה את השינוי במשפט, וצילום "לפני" מעל הדמו */
.rv-chg{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:8px var(--gutter);background:#f1efff;border-bottom:1px solid var(--line);font-size:14px}
.rv-chg[hidden]{display:none}
.rv-chg b{font-weight:600}
.rv-chg button{font:inherit;font-size:13px;font-weight:600;min-height:36px;padding:0 14px;border-radius:999px;border:1px solid var(--accent);background:#fff;color:var(--accent);cursor:pointer}
.rv-chg button[aria-pressed="true"]{background:var(--accent);color:var(--accent-ink)}
.rv-stage{position:relative;flex:1;min-height:0;display:flex}
.rv-before{position:absolute;inset:0;z-index:2;width:100%;height:100%;object-fit:contain;object-position:top center;background:#fff}
.rv-before[hidden]{display:none}
@media (max-width:767px){.rv-desc{display:none}.rv-kbd{display:none}}
</style>
</head>
<body class="rv">
<div class="rv-bar">
  <h1>סבב סקירה</h1>
  <span class="rv-count" data-count></span>
  <div class="rv-filters">
    <select data-filter aria-label="מה לסקור">
      <option value="pending">רק ממתינים</option>
      <option value="all">הכל</option>
      <option value="no">רק לא מאושרים</option>
      <option value="changed">רק מה שהשתנה בתיקון</option>
    </select>
    <select data-cat aria-label="קטגוריה"><option value="all">כל הקטגוריות</option></select>
  </div>
  <div class="rv-title"><span class="vid" data-id></span><span data-name></span><a class="rv-open" data-open target="_blank" rel="noopener">פתח בטאב ↗</a></div>
  <div class="rv-acts">
    <button class="rv-nav" data-prev>→ הקודם<span class="rv-kbd">←</span></button>
    <button class="stbtn ok" data-s="ok">מאשר ✓<span class="rv-kbd">A</span></button>
    <button class="stbtn no" data-s="no">לא מאושר ✕<span class="rv-kbd">X</span></button>
    <button class="rv-nav" data-next>הבא ←<span class="rv-kbd">→</span></button>
    <button class="rv-nav" data-report>העתק דוח</button>
    <a class="rv-nav" href="index.html">לכל המאגר</a>
  </div>
</div>
<div class="rv-desc" style="padding:8px var(--gutter) 0" data-desc></div>
<div class="rv-chg" data-chg hidden><b>מה השתנה:</b><span data-chgt></span><button type="button" data-before aria-pressed="false">לפני<span class="rv-kbd">B</span></button></div>
<div class="rv-note" data-note><small>מה לא עובד? (נכנס לדוח)</small><textarea rows="1" data-ta placeholder="לדוגמה: הכרטיסים קופצים בכניסה, הטקסט נחתך במובייל..."></textarea></div>
<div class="rv-stage"><iframe class="rv-frame" data-frame title="דמו"></iframe><img class="rv-before" data-bimg alt="צילום לפני התיקון" hidden></div>
<div class="rv-done" hidden data-done><h2>אין מה לסקור בסינון הזה</h2><p class="rv-desc" style="margin-inline:auto">כל המהלכים שנבחרו כבר מסומנים. אפשר לעבור ל"הכל" כדי לבדוק שוב, או להעתיק את הדוח.</p></div>
<script src="assets/baseline.js?v=${BV}"></script>
<script src="assets/status.js"></script>
${existsSync(join(ROOT, "assets", "changes.js")) ? `<script src="assets/changes.js?v=${BV}"></script>` : ""}
<script>
(function(){
  const ALL=${LIST}, CATS=${CATS_JSON}, CHG=window.MV_CHANGES||{};
  // הסדר: מהלכים קודם (הם מה שלא נשפט), ואז הדוקטרינה
  const ORDER=["gsap","behavior","header","hero","footer","conv","css","lm","misc","comp","rhythm","style","anti","arch"];
  ALL.sort((a,b)=>ORDER.indexOf(a.cat)-ORDER.indexOf(b.cat));
  const $=s=>document.querySelector(s);
  const frame=$("[data-frame]"),count=$("[data-count]"),note=$("[data-note]"),ta=$("[data-ta]"),done=$("[data-done]");
  const fsel=$("[data-filter]"),csel=$("[data-cat]");
  Object.entries(CATS).forEach(([k,v])=>{const o=document.createElement("option");o.value=k;o.textContent=v;csel.appendChild(o);});
  // קישור ישיר לקטגוריה: review.html?cat=gsap. אתרי ההשראה עברו למסך משלהם, וקישור ישן אליהם ממשיך לעבוד
  const qcat=new URLSearchParams(location.search).get("cat"); if(qcat==="inspo")location.replace("inspo-review.html"); if(qcat&&CATS[qcat])csel.value=qcat;
  let list=[],i=0,cur=null;
  function build(){
    const f=fsel.value,c=csel.value;
    list=ALL.filter(e=>(c==="all"||e.cat===c)&&(f==="all"||(f==="changed"?!!CHG[e.id]&&MV.state(e.id)!=="ok":MV.state(e.id)===f)));
    i=Math.min(i,Math.max(0,list.length-1)); show();
  }
  function show(){
    cur=list[i]||null;
    done.hidden=!!cur; frame.hidden=!cur;
    if(!cur){count.textContent="0 בסינון";return;}
    count.textContent=(i+1)+" מתוך "+list.length+(fsel.value==="pending"?" ממתינים":"");
    $("[data-id]").textContent="MV:"+cur.id; $("[data-name]").textContent=cur.name;
    $("[data-desc]").textContent=cur.desc+(cur.when?" · מתאים ל: "+cur.when:"");
    $("[data-open]").href=cur.cat+"/"+cur.id+".html";
    frame.src=cur.cat+"/"+cur.id+".html?qa=0";
    const ch=CHG[cur.id], chg=$("[data-chg]"), bimg=$("[data-bimg]"), bb=$("[data-before]");
    chg.hidden=!ch; bimg.hidden=true; bb.setAttribute("aria-pressed","false");
    if(ch){$("[data-chgt]").textContent=ch.text; bimg.src="assets/before/"+cur.id+(innerWidth<768?"-m":"-d")+".jpg";}
    paint();
  }
  function paint(){
    const s=cur?MV.state(cur.id):"pending";
    document.querySelectorAll(".stbtn").forEach(b=>b.classList.toggle("on",b.dataset.s===s));
    note.classList.toggle("on",s==="no"); ta.value=cur?MV.note(cur.id):"";
  }
  function mark(s){
    if(!cur)return;
    const now=MV.state(cur.id);
    if(now===s){MV.set(cur.id,null);paint();return;}   // לחיצה חוזרת מחזירה לממתין
    MV.set(cur.id,s,s==="no"?ta.value:"");
    paint();
    if(s==="ok")next();  // אישור זורם הלאה; דחייה נשארת כדי לכתוב סיבה
    else ta.focus();
  }
  function next(){ if(fsel.value==="pending"){ list=list.filter(e=>MV.state(e.id)==="pending"); i=Math.min(i,list.length-1); if(i<0)i=0; show(); } else { i=Math.min(list.length-1,i+1); show(); } }
  function prev(){ i=Math.max(0,i-1); show(); }
  ta.addEventListener("input",()=>{ if(cur&&MV.state(cur.id)==="no")MV.set(cur.id,"no",ta.value); });
  document.querySelectorAll(".stbtn").forEach(b=>b.addEventListener("click",()=>mark(b.dataset.s)));
  $("[data-next]").addEventListener("click",next); $("[data-prev]").addEventListener("click",prev);
  function toggleBefore(){const b=$("[data-before]"),img=$("[data-bimg]");if($("[data-chg]").hidden)return;const on=img.hidden;img.hidden=!on;b.setAttribute("aria-pressed",String(on));}
  $("[data-before]").addEventListener("click",toggleBefore);
  fsel.addEventListener("change",()=>{i=0;build();}); csel.addEventListener("change",()=>{i=0;build();});
  $("[data-report]").addEventListener("click",function(){
    const txt=MV.report(ALL); navigator.clipboard.writeText(txt).then(()=>{this.textContent="הועתק ✓";setTimeout(()=>this.textContent="העתק דוח",1500);});
  });
  document.addEventListener("keydown",e=>{
    if(e.target===ta)return;
    if(e.key==="ArrowRight")next(); else if(e.key==="ArrowLeft")prev();
    else if(e.key==="a"||e.key==="A"||e.key==="ש")mark("ok");
    else if(e.key==="x"||e.key==="X"||e.key==="ס")mark("no");
    else if(e.key==="b"||e.key==="B"||e.key==="נ")toggleBefore();
  });
  // סימון מתוך ה-iframe (הפאנל של העמוד עצמו) מתעדכן כאן דרך localStorage
  window.addEventListener("storage",paint);
  build();
})();
</script>
</body>
</html>`;
}

function indexPage() {
  const cards = entries.map(e => `<a class="vcard" data-id="${e.id}" data-cat="${e.cat}" data-area="${CAT_AREA[e.cat]}" data-uses="${(USES[e.id] || []).join(" ")}" data-elems="${(ELEMS[e.id] || []).join(" ")}" data-fit="${(FIT[e.id] || []).join(" ")}" data-txt="${("MV:" + e.id + " " + e.name + " " + e.desc + " " + e.tech + " " + (USES[e.id] || []).map(u => USES_LABELS[u]).join(" ") + " " + (ELEMS[e.id] || []).map(u => ELEMS_LABELS[u]).join(" ") + " " + (FIT[e.id] || []).map(u => FIT_LABELS[u]).join(" ")).replace(/"/g, "")}" href="${e.cat}/${e.id}.html">
  <div class="row"><span class="vid">MV:${e.id}</span><span class="vchip cat-${e.cat}">${CATS[e.cat]}</span><span class="vchip stchip st-pending">ממתין</span></div>
  <h3>${e.name}</h3><p>${e.desc}</p>
  <div class="row">${e.archived ? `<span class="vchip">ארכיון</span>` : ""}<span class="vchip">${e.tech}</span>${(USES[e.id] || []).map(u => `<span class="vchip use">${USES_LABELS[u]}</span>`).join("")}${(ELEMS[e.id] || []).map(u => `<span class="vchip elem">${ELEMS_LABELS[u]}</span>`).join("")}</div>
</a>`).join("\n");
  const REPORT_LIST = JSON.stringify(entries.map(e => ({ id: e.id, name: e.name, cat: e.cat })));
  const counts = Object.fromEntries(Object.keys(CATS).map(c => [c, entries.filter(e => e.cat === c).length]));
  const fbtns = Object.entries(CATS).map(([k, v]) => `<button class="fbtn" data-f="${k}" data-area="${CAT_AREA[k]}">${v} · ${counts[k]}</button>`).join("");
  const acounts = Object.fromEntries(Object.keys(AREAS).map(a => [a, entries.filter(e => CAT_AREA[e.cat] === a).length]));
  const AREA_ICON = { doctrine: "📐", moves: "✨" };
  const abtns = Object.entries(AREAS).map(([k, v]) => `<button class="abtn" data-a="${k}">${AREA_ICON[k]} ${v} · ${acounts[k]}</button>`).join("");
  const ucounts = Object.fromEntries(Object.keys(USES_LABELS).map(u => [u, entries.filter(e => (USES[e.id] || []).includes(u)).length]));
  const ubtns = Object.entries(USES_LABELS).map(([k, v]) => `<button class="ubtn" data-u="${k}">${v} · ${ucounts[k]}</button>`).join("");
  const ecounts = Object.fromEntries(Object.keys(ELEMS_LABELS).map(u => [u, entries.filter(e => (ELEMS[e.id] || []).includes(u)).length]));
  const ebtns = Object.entries(ELEMS_LABELS).map(([k, v]) => `<button class="ebtn" data-e="${k}">${v} · ${ecounts[k]}</button>`).join("");
  const FIT_ICON = { L: "🎯", S: "✨" };
  const fcounts = Object.fromEntries(Object.keys(FIT_LABELS).map(u => [u, entries.filter(e => (FIT[e.id] || []).includes(u)).length]));
  const fitbtns = Object.entries(FIT_LABELS).map(([k, v]) => `<button class="fitbtn" data-fit="${k}">${FIT_ICON[k]} ${v}<b class="fn">${fcounts[k]}</b></button>`).join("");
  return `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>Motion Vault | מאגר האנימציות של ליאב</title>
${FONT}
<link rel="stylesheet" href="assets/vault.css">
</head>
<body>
<div class="vhead">
  <h2>Motion Vault</h2>
  <a class="vhead-review" href="review.html">סבב סקירה מהיר</a>
</div>
<div class="vtoolbar">
  <div class="vtoolbar-row">
    <div class="vseg area-seg" role="tablist" aria-label="אזור">
      <button class="abtn on" data-a="all">הכל · ${entries.length}</button>
      ${abtns}
    </div>
  </div>
  <div class="vtoolbar-row">
    <div class="vseg" role="tablist" aria-label="קטגוריה">
      <button class="fbtn on" data-f="all">הכל · ${entries.length}</button>
      ${fbtns}
    </div>
    <input class="fsearch" type="search" placeholder="חיפוש חופשי או MV:id...">
  </div>
  <div class="vtoolbar-row">
    <span class="fgroup fit-row"><span class="flabel">מתאים ל:</span>${fitbtns}</span>
    <button class="adv-toggle" aria-expanded="false" aria-controls="adv-panel">
      <span>סינון מתקדם</span><b class="adv-badge" hidden></b>
      <svg class="adv-chev" width="11" height="7" viewBox="0 0 11 7" fill="none"><path d="M1 1l4.5 4.5L10 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </button>
    <span class="fcount"></span>
    <button class="clr-btn" hidden>נקה הכל</button>
  </div>
  <div class="adv-panel" id="adv-panel" hidden>
    <div class="fgroup"><span class="flabel">לפי שימוש:</span>${ubtns}</div>
    <div class="fgroup"><span class="flabel">רכיב UI:</span>${ebtns}</div>
    <div class="fgroup status"><span class="flabel">לפי סטטוס:</span>
      <button class="sbtn" data-s="ok">מאושרים<b class="sn"></b></button>
      <button class="sbtn" data-s="no">לא מאושרים<b class="sn"></b></button>
      <button class="sbtn" data-s="pending">ממתינים<b class="sn"></b></button>
      <button class="report-btn">📋 העתק דוח לקלוד</button>
    </div>
  </div>
</div>
<div class="vgrid">
${cards}
</div>
<script src="assets/baseline.js?v=${BV}"></script>
<script src="assets/status.js"></script>
<script>
const LIST=${REPORT_LIST};
const cards=[...document.querySelectorAll('.vcard')],btns=[...document.querySelectorAll('.fbtn')],
ubtns=[...document.querySelectorAll('.ubtn')],ebtns=[...document.querySelectorAll('.ebtn')],
fitbtns=[...document.querySelectorAll('.fitbtn')],
sbtns=[...document.querySelectorAll('.sbtn')],clr=document.querySelector('.clr-btn'),
advToggle=document.querySelector('.adv-toggle'),advPanel=document.querySelector('.adv-panel'),advBadge=document.querySelector('.adv-badge'),
search=document.querySelector('.fsearch'),count=document.querySelector('.fcount');
// שלוש קבוצות רב-בחירה: בתוך כל קבוצה זה "או", ובין הקבוצות זה "וגם"
let cat='all',stf=null,area='all';const useSet=new Set(),elemSet=new Set(),fitSet=new Set();
const abtns=[...document.querySelectorAll('.abtn')];
// כפתורי הקטגוריה מצטמצמים לאזור שנבחר, כדי שלא יוצגו קטגוריות ריקות
function syncCats(){btns.forEach(b=>{if(b.dataset.f==='all')return;b.hidden=!(area==='all'||b.dataset.area===area);});}
function paintStatus(){
  const tally={ok:0,no:0,pending:0};
  cards.forEach(c=>{
    const s=MV.state(c.dataset.id),chip=c.querySelector('.stchip');
    chip.textContent=MV.label(s);chip.className='vchip stchip st-'+s;
    c.dataset.status=s;tally[s]=(tally[s]||0)+1;
  });
  // הספירה חיה: היא נגזרת מהאישורים בפועל ולא מהבנייה
  sbtns.forEach(b=>{b.querySelector('.sn').textContent=tally[b.dataset.s]||0;});
}
function apply(){
  const q=search.value.trim().toLowerCase();let n=0;
  cards.forEach(c=>{
    const ok=(area==='all'||c.dataset.area===area)&&(cat==='all'||c.dataset.cat===cat)
      &&(!useSet.size||c.dataset.uses.split(' ').some(u=>useSet.has(u)))
      &&(!elemSet.size||c.dataset.elems.split(' ').some(u=>elemSet.has(u)))
      &&(!fitSet.size||c.dataset.fit.split(' ').some(u=>fitSet.has(u)))
      &&(!stf||c.dataset.status===stf)
      &&(!q||c.dataset.txt.toLowerCase().includes(q));
    c.hidden=!ok; if(ok)n++;
  });
  const advActive=useSet.size+elemSet.size+(stf?1:0);
  const active=advActive+fitSet.size+(cat==='all'?0:1)+(q?1:0);
  count.textContent=n+' מוצגים'+(active?' · '+active+' סינונים פעילים':'');
  clr.hidden=!active;
  advBadge.hidden=!advActive; advBadge.textContent=advActive;
  advToggle.classList.toggle('active',!!advActive);
}
btns.forEach(b=>b.addEventListener('click',()=>{btns.forEach(x=>x.classList.remove('on'));b.classList.add('on');cat=b.dataset.f;apply();}));
abtns.forEach(b=>b.addEventListener('click',()=>{abtns.forEach(x=>x.classList.remove('on'));b.classList.add('on');area=b.dataset.a;cat='all';btns.forEach(x=>x.classList.toggle('on',x.dataset.f==='all'));syncCats();apply();}));
function multi(list,set,key){
  list.forEach(b=>b.addEventListener('click',()=>{
    const v=b.dataset[key];
    if(set.has(v)){set.delete(v);b.classList.remove('on');}
    else{set.add(v);b.classList.add('on');}
    apply();
  }));
}
multi(ubtns,useSet,'u');
multi(ebtns,elemSet,'e');
multi(fitbtns,fitSet,'fit');
function setAdv(open){
  advPanel.hidden=!open;
  advToggle.setAttribute('aria-expanded',String(open));
}
advToggle.addEventListener('click',()=>setAdv(advPanel.hidden));
clr.addEventListener('click',()=>{
  useSet.clear();elemSet.clear();fitSet.clear();stf=null;cat='all';area='all';search.value='';
  abtns.forEach(x=>x.classList.toggle('on',x.dataset.a==='all'));syncCats();
  [...ubtns,...ebtns,...fitbtns,...sbtns].forEach(x=>x.classList.remove('on'));
  btns.forEach(x=>x.classList.toggle('on',x.dataset.f==='all'));
  apply();
});
sbtns.forEach(b=>b.addEventListener('click',()=>{
  if(b.classList.contains('on')){b.classList.remove('on');stf=null;}
  else{sbtns.forEach(x=>x.classList.remove('on'));b.classList.add('on');stf=b.dataset.s;}
  apply();
}));
document.querySelector('.report-btn').addEventListener('click',function(){
  navigator.clipboard.writeText(MV.report(LIST)).then(()=>{
    this.classList.add('copied');this.textContent='הדוח הועתק ✓ הדבק לקלוד';
    setTimeout(()=>{this.classList.remove('copied');this.textContent='📋 העתק דוח לקלוד';},2200);
  });
});
search.addEventListener('input',apply);
syncCats();paintStatus();apply();
addEventListener('pageshow',()=>{paintStatus();apply();});
</script>
</body>
</html>`;
}
// write everything
for (const cat of Object.keys(CATS)) mkdirSync(join(ROOT, cat), { recursive: true });
mkdirSync(join(ROOT, "export"), { recursive: true });
let n = 0;
for (const e of entries) { writeFileSync(join(ROOT, e.cat, e.id + ".html"), ASSETV(page(e))); n++; }
for (const r of REDIRECTS) writeFileSync(join(ROOT, r.cat, r.id + ".html"), `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>${esc(r.name)} · עבר ל-${r.redirect}</title><meta http-equiv="refresh" content="0; url=${r.redirect}.html"><link rel="canonical" href="${r.redirect}.html"></head><body><p><a href="${r.redirect}.html">${esc(r.name)} אוחדה לתוך MV:${r.redirect}</a></p></body></html>
`);
// ייצוא נייד: קובץ עצמאי לכל מהלך + מניפסט מובנה לסוכן קוד
const manifest = [];
for (const e of entries) {
  writeFileSync(join(ROOT, "export", e.id + ".html"), standalone(e, CDN, NON_GSAP));
  const p = portable(e, CDN, NON_GSAP);
  manifest.push({
    id: e.id, name: e.name, cat: e.cat, tech: e.tech,
    desc: e.desc, when: e.when, note: e.note || null, place: PLACE[e.id] || null,
    libs: p.libs, plugins: p.plugins, scripts: p.scripts,
    needsRtl: p.needsRtl, usesVaultHelpers: p.helpers,
    demo: `${e.cat}/${e.id}.html`, standalone: `export/${e.id}.html`,
    css: p.css, html: p.html, js: p.js,
  });
}
writeFileSync(join(ROOT, "export", "manifest.json"), JSON.stringify({
  generated: new Date().toISOString(), count: manifest.length,
  place: { sites: SITES, secs: SECS, tones: TONES, roles: ROLES, dose: "1, 2, 3 = כמה פעמים בעמוד; 0 = בלי הגבלה" },
  readme: "כל כניסה כאן עומדת בפני עצמה. place אומר איפה נכון להשתמש בפריט (סוג אתר, סקשן, אופי, תפקיד, מינון, מתי לא). css נושא ברירות מחדל לכל טוקן ומהלות העזר מוטמעות בו. scripts כולל את כל תגי ה-CDN לפי הסדר. js מתחיל ברישום הפלאגינים, מוגן למקרה שהספרייה לא נטענה. needsRtl אומר אם הרכיב מסתמך על dir=rtl.",
  text: TEXT_RULE,
  entries: manifest,
}, null, 1));

// 23.9.2026: Liav approved the library view ("היא מעולה כן"), so it is the home page now.
// The old flat grid stays reachable as classic.html; library.html (the prototype URL he got) forwards with its hash.
writeFileSync(join(ROOT, "index.html"), ASSETV(libraryPage({ entries: Object.values(SIBS).flat(), CATS, FIT, FIT_LABELS, USES, USES_LABELS, ELEMS, ELEMS_LABELS, BV, PLACE, SITES, SECS })));
writeFileSync(join(ROOT, "classic.html"), ASSETV(indexPage()));
writeFileSync(join(ROOT, "library.html"), `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Design DNA · הספרייה</title>
<script>location.replace("index.html"+location.hash)</script><meta http-equiv="refresh" content="0;url=index.html"></head><body><a href="index.html">לספרייה</a></body></html>`);
writeInspo({ ROOT, FONT, ASSETV, BV });
writeFileSync(join(ROOT, "review.html"), ASSETV(reviewPage()));
writeFileSync(join(ROOT, "legend.html"), ASSETV(legendPage()));
// התורה נכתבת לסקיל מהקטלוג: המאגר הוא מקור האמת (6.9.2026)
const skillTargets = [...writeCompositionsSkill(entries, ROOT), ...writeStylesSkill(entries, ROOT), ...writeAntiSkill(entries, ROOT), ...writeArchSkill(entries, ROOT)];
console.log("doctrine -> " + skillTargets.join(" , "));
writeFileSync(join(ROOT, "robots.txt"), "User-agent: *\nDisallow: /\n");
writeFileSync(join(ROOT, ".nojekyll"), "");
console.log(`built ${n} pages + index + ${manifest.length} standalone exports`);
