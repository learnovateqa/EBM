/* ──────────────────────────────────────────────────────────────
   Entrepreneurship course site — shared behaviour.

   Students sign in with a code. Everything they do is saved in
   their own browser under that code, and — when a Google Apps
   Script is connected in config.js — a copy is sent to Ms. Maria's
   Sheet so she can see it in the Teacher portal.
   ────────────────────────────────────────────────────────────── */

const WHOKEY = "ent.who";
const BASEKEY = "ent.v2";

const BLANK = {
  done: [],          // sessions marked finished
  steps: [],         // final-project steps finished
  big: false,        // larger text
  biz: {},           // my business profile
  org: [],           // org chart roles
  swot: {},          // SWOT text
  pestel: {},        // PESTLE factor + response
  comp: {},          // three real competitors
  decision: {},      // scenario decision matrix
  money: {},         // break-even / budget inputs
  cards: {},         // flashcards  "w:i" -> "known" | "again"
  quiz: {},          // quiz scores "w"   -> {s,t,at}
  notes: {},         // per-session notes
  exam: {},          // midterm and final results
  ewb: {},           // e-workbook answers  n -> {a:{box:answer}, sent}
  teacher: {}        // teacher portal settings
};

/* ───────── who is signed in ───────── */
function who() {
  try {
    const raw = localStorage.getItem(WHOKEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function storeKey() {
  const w = who();
  return w && w.code ? `${BASEKEY}:${w.code}` : BASEKEY;
}
function signIn(code, name) {
  try { localStorage.setItem(WHOKEY, JSON.stringify({ code, name })); } catch (e) {}
}
function signOut() {
  try { localStorage.removeItem(WHOKEY); } catch (e) {}
}
/* Log out: send any unsaved work to the Sheet first (up to 3 seconds),
   then forget who is signed in. Their saved work stays on this device
   under their own code, so it is all there when they sign in again. */
async function logOut() {
  clearTimeout(pushTimer);
  if (who() && CONFIG.scriptUrl) {
    try { await Promise.race([pushProgress(), new Promise(r => setTimeout(r, 3000))]); } catch (e) {}
  }
  signOut();
  location.href = "signin.html?out=1";
}
const teacherIn = () => { try { return !!sessionStorage.getItem("ent.teacher"); } catch (e) { return false; } };
const initials = n => String(n || "?").trim().split(/\s+/).slice(0, 2)
  .map(x => x[0]).join("").toUpperCase();

/* ───────── saved work ───────── */
const state = load();
/* whose work this page holds. It is never saved or sent under another code */
const OWNER = who() ? who().code : "";
const stillOwner = () => (who() ? who().code : "") === OWNER;
const dirtyKey = () => "ent.unsent:" + OWNER;

function load() {
  try {
    const raw = localStorage.getItem(storeKey());
    if (raw) return Object.assign(structuredClone(BLANK), JSON.parse(raw));
    const old = localStorage.getItem(BASEKEY);
    if (old && who()) {
      /* work done before signing in moves to the first student who signs in, once */
      localStorage.setItem(storeKey(), old); localStorage.removeItem(BASEKEY);
      return Object.assign(structuredClone(BLANK), JSON.parse(old));
    }
  } catch (e) { /* private window or blocked storage — carry on */ }
  return structuredClone(BLANK);
}

let pushTimer = null;
function save() {
  if (!stillOwner()) return;
  try { localStorage.setItem(storeKey(), JSON.stringify(state)); } catch (e) {}
  if (who() && CONFIG.scriptUrl) {
    clearTimeout(pushTimer);
    try { localStorage.setItem(dirtyKey(), "1"); } catch (e) {}
    pushTimer = setTimeout(pushProgress, 2500);   // one send, not one per keystroke
  }
}

/* ───────── talking to the Google Sheet (optional) ───────── */
async function api(action, payload) {
  if (!CONFIG.scriptUrl) return { ok: false, offline: true };
  try {
    const r = await fetch(CONFIG.scriptUrl, {
      method: "POST",
      /* text/plain keeps the browser from sending a preflight,
         which Apps Script cannot answer */
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(Object.assign({ action }, payload || {}))
    });
    return await r.json();
  } catch (e) { return { ok: false, error: String(e) }; }
}

function summary() {
  const cs = cardStatsAll();
  return {
    done: state.done.length,
    steps: state.steps.length,
    cardsKnown: cs.known,
    cardsTotal: cs.total,
    quizzes: Object.keys(state.quiz).length,
    bestQuiz: Object.values(state.quiz).map(q => Math.round(q.s / q.t * 100))
      .sort((a, b) => b - a)[0] || 0,
    business: (state.biz && state.biz.name) || "",
    midterm: examPc("midterm"),
    final: examPc("final"),
    workbooks: Object.values(state.ewb || {}).filter(b => b && b.sent).length
  };
}
async function pushProgress() {
  const w = who(); if (!w || !stillOwner()) return { ok: false, nobody: true };
  clearTimeout(pushTimer); pushTimer = null;
  const r = await api("progress", { code: w.code, name: w.name,
                                    summary: summary(), state });
  if (r && r.ok) { try {
    localStorage.setItem("ent.lastPush:" + w.code, String(Date.now()));
    if (!pushTimer) localStorage.removeItem(dirtyKey());
  } catch (e) {} }
  return r;
}
/* leaving the page before the 2.5 seconds are over: send it now. If that is
   not possible, the next page sees the "unsent" mark and sends it */
window.addEventListener("pagehide", () => {
  const w = who(); if (!pushTimer || !w || !stillOwner() || !CONFIG.scriptUrl) return;
  clearTimeout(pushTimer); pushTimer = null;
  try { navigator.sendBeacon(CONFIG.scriptUrl, JSON.stringify(
    { action: "progress", code: w.code, name: w.name, summary: summary(), state })); } catch (e) {}
});
/* a signed-in student's progress reaches the Sheet at least every 15 minutes
   they use the site — even if they only read — so "Last seen" stays true */
function heartbeat() {
  const w = who(); if (!w || !CONFIG.scriptUrl) return;
  let last = 0; try { last = +localStorage.getItem("ent.lastPush:" + w.code) || 0; } catch (e) {}
  let unsent = false; try { unsent = !!localStorage.getItem(dirtyKey()); } catch (e) {}
  if (unsent) pushTimer = setTimeout(pushProgress, 2500);
  else if (Date.now() - last > 15 * 60 * 1000) pushProgress();
}
/* ───────── icons ─────────
   One line-icon set, drawn on a 24px grid at a 1.8 stroke, so every
   icon in the app has the same weight. They take the colour of the
   text around them. */
const ICONS = {
  home:      '<path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4.5v-6h-5v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
  sessions:  '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4M7.5 13.5h3M7.5 16.5h6"/>',
  business:  '<rect x="3" y="7.5" width="18" height="12.5" rx="2"/><path d="M9 7.5V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5v2M3 13h18M10.5 13v1.5h3V13"/>',
  study:     '<rect x="7.5" y="3.5" width="13" height="14.5" rx="2"/><path d="M4 7.5V19a1.5 1.5 0 0 0 1.5 1.5H16M11 8.5h6M11 12h4"/>',
  progress:  '<path d="M3.5 20.5h17"/><rect x="5" y="12" width="3.2" height="5.5" rx="1"/><rect x="10.4" y="8" width="3.2" height="9.5" rx="1"/><rect x="15.8" y="4.5" width="3.2" height="13" rx="1"/>',
  frameworks:'<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M17 13.5v7M13.5 17h7"/>',
  quiz:      '<circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.3 2.6 2.6 4.9-5.4"/>',
  exam:      '<circle cx="12" cy="9" r="5.5"/><path d="m8.6 13.4-1.4 7.1 4.8-2.5 4.8 2.5-1.4-7.1"/><path d="m12 6.6.8 1.6 1.7.2-1.2 1.2.3 1.7-1.6-.8-1.6.8.3-1.7-1.2-1.2 1.7-.2z"/>',
  compass:   '<circle cx="12" cy="12" r="8.5"/><path d="m15.4 8.6-1.9 5-4.9 1.9 1.9-5z"/>',
  teacher:   '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/><path d="m15.5 4.8 2.2-1.3 2.2 1.3"/>',
  help:      '<circle cx="12" cy="12" r="8.5"/><path d="M9.6 9.6a2.4 2.4 0 1 1 3.4 2.2c-.6.3-1 .9-1 1.5v.6M12 16.9h.01"/>',
  glossary:  '<path d="M3 5.5h5.5A3.5 3.5 0 0 1 12 9v11.5a2.6 2.6 0 0 0-2.6-2.6H3zM21 5.5h-5.5A3.5 3.5 0 0 0 12 9v11.5a2.6 2.6 0 0 1 2.6-2.6H21z"/>',
  flag:      '<path d="M5.5 21V4M5.5 4.5h11.5l-2.2 4 2.2 4H5.5"/>',
  slides:    '<rect x="3" y="4" width="18" height="12" rx="1.6"/><path d="M12 16v4.5M8.5 20.5h7M8 12l2.8-3 2.4 2 2.8-3.5"/>',
  handout:   '<path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z"/><path d="M14 3.5V8h4.5M8.8 12.5h6.4M8.8 16h6.4"/>',
  workbook:  '<path d="M4.5 19.5h4l10.3-10.3a2 2 0 0 0 0-2.8l-1.2-1.2a2 2 0 0 0-2.8 0L4.5 15.5z"/><path d="m13.3 6.7 4 4"/>',
  exit:      '<circle cx="12" cy="12" r="8.5"/><path d="M8 12h8M12.8 8.6 16.2 12l-3.4 3.4"/>',
  check:     '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow:     '<path d="M5 12h14M13 6l6 6-6 6"/>',
  install:   '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M12 7v7M9 11.5l3 3 3-3M10 18.5h4"/>',
  download:  '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 19.5h15"/>',
  cv:        '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10.5" r="2.3"/><path d="M5.8 16.5a3.4 3.4 0 0 1 6.4 0M14 9.5h3.5M14 12.5h3.5"/>',
  sheet:     '<rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 9h17M3.5 14h17M9.5 9v11"/>',
  logout:    '<path d="M14.5 4.5h3A1.5 1.5 0 0 1 19 6v12a1.5 1.5 0 0 1-1.5 1.5h-3"/><path d="M10 8l-4 4 4 4M6 12h9"/>',
  mail:      '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  phone:     '<path d="M7.2 3.8h2.3l1.3 4-1.9 1.3a10.5 10.5 0 0 0 6 6l1.3-1.9 4 1.3v2.3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5.2 6a2 2 0 0 1 2-2.2z"/>',
  spark:     '<path d="M12 3.5v4M12 16.5v4M3.5 12h4M16.5 12h4M6 6l2.6 2.6M15.4 15.4 18 18M6 18l2.6-2.6M15.4 8.6 18 6"/>'
};
/* These are 3D pictures (docs/img/i-*.webp, drawn by tools/art/icons.py). Inside
   buttons (16 px and smaller) and for arrows and ticks the simple line icon stays. */
const ICON3D = "home sessions business study progress frameworks quiz exam compass teacher help glossary flag slides handout workbook exit install download cv sheet mail".split(" ");
const ic = (name, size) => ICON3D.includes(name) && (size || 20) > 16
  ? `<img class="i3" src="img/i-${name}.webp" alt="" width="${Math.round((size || 20) * 1.4)}" height="${Math.round((size || 20) * 1.4)}">` : `<svg class="i" viewBox="0 0 24 24" width="${size || 20}" ` +
  `height="${size || 20}" fill="none" stroke="currentColor" stroke-width="1.8" ` +
  `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
  `${ICONS[name] || ""}</svg>`;
function fillIcons(root) {
  (root || document).querySelectorAll("[data-ic]").forEach(e => {
    if (!e.firstElementChild) e.innerHTML = ic(e.dataset.ic, +e.dataset.size || 20);
  });
}

/* ───────── installing as an app ─────────
   Chrome and Edge (Android, Windows, Mac) offer their own install box,
   which we keep and show when the student taps Install. iPhone and iPad
   have no such box — there the student uses Share → Add to Home Screen,
   so we show those steps instead. */
let installEvt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installEvt = e;
  document.dispatchEvent(new Event("caninstall"));
});
window.addEventListener("appinstalled", () => {
  installEvt = null;
  try { localStorage.setItem("ent.installed", "1"); } catch (e) {}
  document.dispatchEvent(new Event("installed"));
});
const isInstalled = () =>
  matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
function device() {
  const ua = navigator.userAgent;
  const ipad = /iPad/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ipad) return "ipad";
  if (/iPhone|iPod/.test(ua)) return "iphone";
  if (/Android/.test(ua)) return "android";
  if (/Mac/.test(ua)) return /Chrome|Edg\//.test(ua) ? "desktop" : "mac-safari";
  return "desktop";
}
async function promptInstall() {
  if (!installEvt) return false;
  installEvt.prompt();
  const choice = await installEvt.userChoice.catch(() => ({ outcome: "dismissed" }));
  installEvt = null;
  return choice.outcome === "accepted";
}

/* ───────── navigation ───────── */
const NAV_MAIN = [
  ["index.html",      "Home",        "home"],
  ["sessions.html",   "Sessions",    "sessions"],
  ["lab.html",        "My Business", "business"],
  ["study.html",      "Study",       "study"],
  ["frameworks.html", "Frameworks",  "frameworks"],
  ["progress.html",   "Progress",    "progress"]
];
const NAV_BOTTOM = [
  ["index.html",    "Home",     "home"],
  ["sessions.html", "Sessions", "sessions"],
  ["lab.html",      "Business", "business"],
  ["study.html",    "Study",    "study"],
  ["progress.html", "Progress", "progress"]
];
const NAV_LEARN = [
  ["check.html",      "Diagnostic",          "flag"],
  ["check.html?exam", "Entry exam",          "exam"],
  ["what-is-entrepreneurship.html", "What entrepreneurship is", "compass"],
  ["skills.html",     "What you will practise","cv"],
  ["units.html",      "Unit summaries",      "slides"],
  ["study.html",      "Flashcards",          "study"],
  ["study.html#gl",   "Glossary",            "glossary"],
  ["frameworks.html", "Charts and frameworks","frameworks"],
  ["quizzes.html",    "Quizzes",             "quiz"],
  ["exams.html",      "Midterm and final",   "exam"]
];
const NAV_TOOLS = [
  ["lab.html",      "My Business Lab",      "business"],
  ["progress.html", "Final Project tracker","flag"],
  ["tools.html",    "Business tools",       "sheet"],
  ["templates.html","Templates and downloads","download"],
  ["teacher.html",  "Teacher portal",       "teacher"]
];

/* the 3D picture of each page (docs/img), on the navy title block */
const PAGE_ART = { "sessions.html": "climb", "frameworks.html": "puzzle", "study.html": "bulb", "lab.html": "shop", "units.html": "notebook",
  "templates.html": "tools", "quizzes.html": "target", "skills.html": "team", "tools.html": "laptop", "exams.html": "badge", "progress.html": "bars", "help.html": "talk",
  "install.html": "phone", "what-is-entrepreneurship.html": "compass", "signin.html": "key", "teacher.html": "clipboard" };
/* ───────── the floating "How to use" button ─────────
   What to do on this page first, then the way through a session. */
const HOW = {
  "index.html": ["Press the yellow button to open your next session.", "Type the name of your business. It then shows in your Lab.", "Open My timetable to see the dates of your classes."],
  "sessions.html": ["Tap a session to open it.", "A session in your batch opens on its date and time.", "Press Open Session to see the slides, handout, E-workbook and quiz."],
  "session.html": ["Look at the slides first.", "Do the quiz.", "Fill in the E-workbook in the activity, and press Send.", "Do the exit ticket before you go home."],
  "slides.html": ["Swipe, or use the arrows, to change the slide.", "Press the full screen button to make the slides bigger."],
  "ewb.html": ["Type in the boxes. Your work saves as you type.", "Press Send to Ms. Maria when you finish.", "The answers open after you press Send."],
  "quiz.html": ["Choose one answer for each question.", "Your score shows at the end. The answers do not show.", "Take a screenshot of your score and send it to Ms. Maria."],
  "quizzes.html": ["Choose a session to open its quiz.", "You can take each quiz again."],
  "exams.html": ["An exam opens when Ms. Maria opens it for your batch.", "You can take each exam once."],
  "study.html": ["Choose a deck. Tap the card to turn it over.", "Press I know this, or Go over again.", "Use Glossary or Search to find a word."],
  "lab.html": ["Fill in My business first.", "Then open the other tools. They use the same business.", "Your work saves as you type."],
  "progress.html": ["See the sessions you finished, your scores and your grades.", "Mark each Project Build when it is done."],
  "templates.html": ["Tap a template to download it.", "Open it in Word and fill it in."],
  "signin.html": ["Choose Student or Teacher.", "New student? Choose I am new. Type your name, contact number and email address.", "Take a screenshot of your code. It works when Ms. Maria accepts you."],
  "check.html": ["There are two steps before Session 1: the diagnostic and the entry exam.", "Choose “I do not know yet” when you do not know.", "Your answers save on this device. You can stop and come back.", "Press Finish at the end."],
  "guide.html": ["Read The idea of this session first.", "Tap a concept to open its explanation.", "Press Teach it to see the time plan for your 2 hours.", "Press a slide number to open that slide."],
  "teacher.html": ["Teach: open the guide, slides, handout, E-workbook and quiz of any session.", "Batches and schedule: add a batch with its first date and class days.", "Students: copy the invite link and send it to your students.", "When they register, choose a batch and press Accept.", "Press Send code, so the student can sign in.", "Diagnostic: see the diagnostic and the entry exam of each student.", "Workbooks, Grades and Progress show their work."]
};
function howTo() {
  const page = location.pathname.split("/").pop() || "index.html", teach = page === "teacher.html" || page === "guide.html";
  const list = a => `<ol>${a.map(x => `<li><span>${x}</span></li>`).join("")}</ol>`;
  const steps = ["Sign in with your code.", "Open the session and look at the slides.", "Fill in the E-workbook and press Send to Ms. Maria.", "Do the quiz. Send a screenshot of your score.", "Study with the flashcards."];
  document.body.insertAdjacentHTML("beforeend", `
    <button class="howbtn" id="howBtn" aria-haspopup="dialog" aria-label="How to use this page"><b aria-hidden="true">?</b><span>How to use</span></button>
    <dialog class="how" id="howBox" aria-labelledby="howT"><div class="how-in">
      <div class="how-hd"><h2 id="howT" tabindex="-1" autofocus>How to use</h2><button class="how-x" id="howX" aria-label="Close">✕</button></div>
      ${HOW[page] ? `<h3>${teach ? "Start here" : "On this page"}</h3>${list(HOW[page])}` : ""}
      ${teach || page === "signin.html" || page === "session.html" ? "" : `<h3>Each session</h3>${list(steps)}`}
      <div class="how-ft">${teach ? "" : `<a class="btn" href="help.html">Read the full guide</a>`}
        <a class="btn ghost" href="${teach ? "help.html" : "install.html"}">${teach ? "See the student guide" : "Install the app"}</a></div></div></dialog>`);
  const box = document.getElementById("howBox");
  document.getElementById("howBtn").onclick = () => box.showModal();
  document.getElementById("howX").onclick = () => box.close();
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
}
/* the teacher's own row of buttons, on every page of one session */
const teachLinks = (n, here) => [["guide", "Guide", `guide.html?n=${n}`], ["slides", "Slides", `slides.html?n=${n}`], ["handout", "Handout", `weeks/week-${String(n).padStart(2, "0")}/handout.pdf`],
    ["ewb", "E-workbook", `ewb.html?n=${n}`], ["quiz", "Quiz", `quiz.html?n=${n}`], ["session", "Session page", `session.html?n=${n}`]]
  .map(([k, t, h]) => `<a href="${h}"${k === here ? ' class="on" aria-current="page"' : ""}${k === "handout" ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("");
function teachBar() {
  const here = (location.pathname.split("/").pop() || "").replace(".html", ""), q = new URLSearchParams(location.search);
  if (!teacherIn() || !["guide", "slides", "ewb", "quiz", "session"].includes(here) || q.get("x")) return;
  const n = Math.max(1, Math.min(12, parseInt(q.get("n") || "1", 10) || 1));
  document.querySelector("header.top").insertAdjacentHTML("afterend", `<nav class="tbar" aria-label="Teach Session ${n}"><div class="in"><a class="back" href="teacher.html#teach">‹ Portal</a><b>Session ${n}</b>${teachLinks(n, here)}</div></nav>`);
}
function buildChrome(current) {
  const hr = document.querySelector(".wrap > .hero"), pa = PAGE_ART[current];
  if (hr && pa) { hr.classList.add("pic"); hr.insertAdjacentHTML("beforeend", `<img class="hpic" src="img/w-${pa}.webp" alt="" width="880" height="960">`); }
  const w = who();
  const a = (h, t, i) =>
    `<a href="${h}" class="${h === current ? "on" : ""}">` +
    `<span class="ic">${ic(i, 18)}</span>${t}</a>`;

  document.body.insertAdjacentHTML("afterbegin", `
    <header class="top"><div class="in">
      <img class="mark3" src="icon-192.png" alt="" width="36" height="36">
      <div class="brand">
        <span class="m">${COURSE.title}</span>
        <span class="s">${COURSE.brand}</span>
      </div>
      <span class="sp"></span>
      <nav class="tnav">${NAV_MAIN.map(([h, t]) =>
        `<a href="${h}" class="${h === current ? "on" : ""}">${t}</a>`).join("")}</nav>
      ${w
        ? `<div class="me"><button class="avatar" id="meBtn" aria-haspopup="true" aria-expanded="false"
               aria-label="${esc(w.name)} — account">${initials(w.name)}</button>
             <div class="memenu" id="meMenu" hidden>
               <div class="who"><div class="nm">${esc(w.name)}</div><div class="cd">${esc(w.code)}</div></div>
               <a href="progress.html">${ic("progress", 17)}My progress</a>
               <button type="button" class="out" id="meOut">${ic("logout", 17)}Log out</button>
             </div></div>`
        : teacherIn() ? `<a class="btn sm teach" href="teacher.html">Portal</a>`
        : `<a class="btn sm signin-top" href="signin.html">Sign in</a>`}
      <button class="iconbtn" id="sizeBtn" aria-label="Larger text" title="Larger text">AA</button>
      <button class="iconbtn" id="menuBtn" aria-label="Open menu">☰</button>
    </div></header>

    <div class="scrim" id="scrim"></div>

    <aside class="side" id="side" aria-label="More">
      <div class="hd">
        <div class="m">More</div>
        <button class="x" id="closeBtn" aria-label="Close">✕</button>
      </div>
      <div class="sidepad">
        ${w
          ? `<div class="mecard"><div class="av">${initials(w.name)}</div>
               <div><div class="nm">${esc(w.name)}</div>
               <div class="cd">${esc(w.code)}</div></div></div>
             <button class="btn wide ghost-l" id="outBtn">${ic("logout", 16)}Log out</button>`
          : `<a class="btn wide" href="signin.html">Sign in</a>
             <a class="btn wide ghost-l" style="margin-top:8px" href="signin.html?new=1">I am new: register</a>`}
      </div>
      <div class="grp">Learn</div>
      <nav>${NAV_LEARN.map(([h, t, i]) => a(h, t, i)).join("")}</nav>
      <div class="grp">Tools</div>
      <nav>${NAV_TOOLS.map(([h, t, i]) => a(h, t, i)).join("")}</nav>
      <div class="grp">Settings</div>
      <div class="tool"><span>Larger text</span>
        <button class="sw" id="sizeSw" aria-label="Toggle larger text"></button></div>
      <div class="tool"><span>Back up my work</span>
        <button class="btn ghost sm" id="expBtn">Export</button></div>
      <div class="tool"><span>Restore a backup</span>
        <button class="btn ghost sm" id="impBtn">Import</button></div>
      <input type="file" id="impFile" accept="application/json" hidden>
      <div class="grp">Help</div>
      <nav>${a("help.html", "How to use this site", "help")}
        ${isInstalled() ? "" : a("install.html", "Install the app", "install")}</nav>
      <div class="grp">Course</div>
      <nav>${a("sessions.html", "All twelve sessions", "sessions")}</nav>
    </aside>`);

  teachBar();
  document.body.insertAdjacentHTML("beforeend", `
    <nav class="nav">${NAV_BOTTOM.map(([h, t, i]) =>
      `<a href="${h}" class="${h === current ? "on" : ""}">
         <span class="ic">${ic(i, 21)}</span>${t}</a>`).join("")}</nav>

    <footer class="sitefoot"><div class="in">
      <div>
        <div class="bl">${COURSE.brand}</div>
        <p class="about">${COURSE.tagline}
        Taught at ${esc(CONFIG.centre)}.</p>
      </div>
      <div><h4>Course</h4>
        <a href="index.html">Home</a>
        <a href="sessions.html">All sessions</a>
        <a href="progress.html">My Project Builds</a></div>
      <div><h4>Learn</h4>
        <a href="what-is-entrepreneurship.html">What entrepreneurship is</a>
        <a href="units.html">Unit summaries</a>
        <a href="study.html">Flashcards</a>
        <a href="study.html#gl">Glossary</a>
        <a href="frameworks.html">Frameworks</a>
        <a href="skills.html">What you will practise</a>
        <a href="quizzes.html">Quizzes</a>
        <a href="exams.html">Midterm and final</a></div>
      <div><h4>More</h4>
        <a href="lab.html">My Business Lab</a>
        <a href="tools.html">Business tools</a>
        <a href="templates.html">Templates and downloads</a>
        <a href="teacher.html">Teacher portal</a>
        <a href="help.html">How to use this site</a></div>
    </div>
    <div class="legal">© ${new Date().getFullYear()} ${COURSE.brand}. Prepared and taught
      by Ms. Maria. Businesses and numbers marked “made-up” are for teaching only.</div>
    </footer>`);

  /* not signed in → Ms. Maria cannot see anything they do. Say so, gently. */
  if (!w && !teacherIn() && CONFIG.scriptUrl && !/^(signin|teacher)\.html$/.test(current)) {
    let hide = false; try { hide = sessionStorage.getItem("ent.nosignbar") === "1"; } catch (e) {}
    if (!hide) {
      document.querySelector("header.top").insertAdjacentHTML("afterend", `
        <div class="signbar" id="signbar"><div class="in">
          <span>Sign in so Ms. Maria can see your work.</span>
          <a class="btn sm" href="signin.html">Sign in or register</a>
          <button class="x" id="signbarX" aria-label="Hide">✕</button></div></div>`);
      document.getElementById("signbarX").onclick = () => {
        document.getElementById("signbar").remove();
        try { sessionStorage.setItem("ent.nosignbar", "1"); } catch (e) {}
      };
    }
  }
  howTo();
  heartbeat();
  /* a session due to open while the page is open: redraw at that moment */
  setInterval(() => {
    if (!MYBATCH.schedule) return;
    const now = Date.now();
    const due = Object.values(MYBATCH.schedule).some(it => { const t = whenOf(it);
      return t && t.getTime() <= now && t.getTime() > now - 61000; });
    if (due) window.dispatchEvent(new Event("linksupdated"));
  }, 60000);

  fillIcons();

  /* side panel */
  const side = document.getElementById("side"), scrim = document.getElementById("scrim");
  const open = v => { side.classList.toggle("open", v); scrim.classList.toggle("open", v); };
  document.getElementById("menuBtn").onclick = () => open(true);
  document.getElementById("closeBtn").onclick = () => open(false);
  scrim.onclick = () => open(false);
  document.addEventListener("keydown", e => { if (e.key === "Escape") open(false); });

  /* log out — from the ☰ menu or the initials menu */
  const busy = b => { b.disabled = true; b.lastChild.textContent = "Logging out…"; };
  const out = document.getElementById("outBtn");
  if (out) out.onclick = () => { busy(out); logOut(); };
  const meBtn = document.getElementById("meBtn"), meMenu = document.getElementById("meMenu");
  if (meBtn) {
    const meOpen = v => { meMenu.hidden = !v; meBtn.setAttribute("aria-expanded", String(v)); };
    meBtn.onclick = e => { e.stopPropagation(); meOpen(meMenu.hidden); };
    document.addEventListener("click", e => { if (!meMenu.hidden && !meMenu.contains(e.target)) meOpen(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") meOpen(false); });
    const mo = document.getElementById("meOut");
    mo.onclick = () => { busy(mo); logOut(); };
  }

  /* larger text */
  const sw = document.getElementById("sizeSw");
  const applySize = () => {
    document.body.classList.toggle("big", !!state.big);
    sw.classList.toggle("on", !!state.big);
  };
  const toggle = () => { state.big = !state.big; save(); applySize(); };
  sw.onclick = toggle;
  document.getElementById("sizeBtn").onclick = toggle;
  applySize();

  /* backup */
  document.getElementById("expBtn").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a2 = document.createElement("a");
    a2.href = URL.createObjectURL(blob);
    a2.download = "entrepreneurship-backup.json";
    a2.click();
    setTimeout(() => URL.revokeObjectURL(a2.href), 1000);
  };
  const impFile = document.getElementById("impFile");
  document.getElementById("impBtn").onclick = () => impFile.click();
  impFile.onchange = () => {
    const f = impFile.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        Object.assign(state, structuredClone(BLANK), JSON.parse(r.result));
        save(); location.reload();
      } catch (e) { alert("That file could not be read. Try the other backup file."); }
    };
    r.readAsText(f);
  };
}

/* ───────── links Ms. Maria keeps in the Sheet ───────── */
/* Links can come from two places. The Sheet wins, because she can
   change it from the Teacher portal without touching the repository.
   The week folders still work on their own if the Sheet is empty or
   unreachable. The last answer is cached, so the site opens instantly
   and still shows the links offline. */

const LINKKEY = "ent.links";
let LINKS = {};
try { LINKS = JSON.parse(localStorage.getItem(LINKKEY) || "{}"); } catch (e) { LINKS = {}; }

let linksJob = null;

/* Fetch in the background and tell the page when something changed.
   Nothing ever waits on the network to draw — a slow or blocked
   connection must not leave a student looking at an empty page. */
function refreshLinks() {
  if (linksJob) return linksJob;
  linksJob = (async () => {
    try {
      const ctrl = new AbortController();
      const bail = setTimeout(() => ctrl.abort(), 8000);
      const me = who();
      const r = await fetch(CONFIG.scriptUrl + "?action=links" +
                            (me ? "&code=" + encodeURIComponent(me.code) : ""),
                            { cache: "no-store", signal: ctrl.signal });
      clearTimeout(bail);
      const j = await r.json();
      if (j && j.ok && me && "batch" in j) {
        const nb = { batch: j.batch || "", schedule: j.schedule || null, at: Date.now() };
        const changed = JSON.stringify([MYBATCH.batch, MYBATCH.schedule]) !== JSON.stringify([nb.batch, nb.schedule]);
        MYBATCH = nb;
        try { localStorage.setItem(BATCHKEY(), JSON.stringify(nb)); } catch (e) {}
        if (changed) window.dispatchEvent(new Event("linksupdated"));
      }
      if (j && j.ok && j.links) {
        const before = JSON.stringify(Object.keys(LINKS).sort().map(k => k + LINKS[k].url));
        LINKS = j.links; LINKS.__at = Date.now();
        try { localStorage.setItem(LINKKEY, JSON.stringify(LINKS)); } catch (e) {}
        const after = JSON.stringify(Object.keys(LINKS).sort().map(k => k + LINKS[k].url));
        if (before !== after) window.dispatchEvent(new Event("linksupdated"));
      }
    } catch (e) { /* offline, slow, or not set up — the cache carries on */ }
    finally { linksJob = null; }
  })();
  return linksJob;
}

async function ensureLinks(wait) {
  if (!CONFIG.scriptUrl) return LINKS;
  const fresh = LINKS.__at && (Date.now() - LINKS.__at < 15 * 1000);
  const job = fresh && !wait ? null : refreshLinks();
  if (wait && job) await job;          // only the Teacher portal waits
  return LINKS;
}
const linkAt = key => (LINKS[key] && LINKS[key].url) ? LINKS[key] : null;

/* ───────── the student's batch and timetable ─────────
   A student in a batch can open a session (or exam) when Ms. Maria's
   timetable says so: on its date and time, or straight away if she set it
   to Open now. A student with no batch sees everything that is uploaded,
   exactly as before. (This decides what the site shows; it is not a lock
   on the files themselves.) */
const BATCHKEY = () => { const w = who(); return "ent.batch:" + (w ? w.code : ""); };
let MYBATCH = { batch: "", schedule: null };
try { MYBATCH = JSON.parse(localStorage.getItem(BATCHKEY()) || "null") || MYBATCH; } catch (e) {}

function whenOf(it) {
  if (!it || !it.date) return null;
  const [y, m, d] = it.date.split("-").map(Number);
  const [hh, mm] = (it.time || "00:00").split(":").map(Number);
  const t = new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0);
  return isNaN(t) ? null : t;
}
/* key: "s3", "midterm", "final" → { open, when, why } */
function itemAccess(key) {
  /* the teacher can open every session, on any day */
  if (teacherIn() && /^s\d+$/.test(key)) return { open: true, when: null, why: "teacher" };
  /* sessions are open to everybody without a batch; an exam waits for Ms. Maria */
  if (!MYBATCH.batch || !MYBATCH.schedule) return { open: key !== "midterm" && key !== "final", when: null, why: "nobatch" };
  const it = MYBATCH.schedule[key];
  const when = whenOf(it);
  const mode = it ? (it.open || "auto") : "auto";
  if (mode === "open") return { open: true, when, why: "open" };
  if (mode === "closed") return { open: false, when, why: "closed" };
  if (!when) return { open: false, when: null, why: "nodate" };
  return { open: Date.now() >= when.getTime(), when, why: "date" };
}
const batchAllows = n => itemAccess("s" + n).open;
const fmtWhen = t => t ? t.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }) +
  (t.getHours() || t.getMinutes() ? ", " + t.toLocaleTimeString("en-GB", { hour: "numeric", minute: "2-digit", hour12: true }) : "") : "";
/* a short line for a locked item */
function lockLine(key) {
  const a = itemAccess(key);
  if (a.open) return "";
  if (a.why === "date") return "Opens " + fmtWhen(a.when);
  return "Ms. Maria will open it";
}
/* the whole timetable, for Home */
const itemName = k => k === "midterm" ? "Midterm exam" : k === "final" ? "Final exam" : "Session " + k.slice(1);
function timetable() {
  if (!MYBATCH.batch || !MYBATCH.schedule) return "";
  const all = Object.keys(MYBATCH.schedule).map(k => ({ k, t: whenOf(MYBATCH.schedule[k]) })).filter(x => x.t).sort((a, b) => a.t - b.t);
  if (!all.length) return "";
  const next = all.find(x => x.t > Date.now());
  return `<details class="card tt"><summary><span><b>My timetable</b><span class="sm muted">${next
      ? `Next: ${itemName(next.k)} · ${esc(fmtWhen(next.t))}` : "All sessions have started"}</span></span><span class="chev">▾</span></summary>
    <ol>${all.map(x => { const n = /^s/.test(x.k) ? +x.k.slice(1) : 0, open = itemAccess(x.k).open;
      const body = `<span class="d">${esc(fmtWhen(x.t))}</span><span class="n"><b>${itemName(x.k)}</b>${n ? " " + esc(week(n).short) : ""}</span>
        <span class="s">${x === next ? "Next" : open ? "Open" : ""}</span>`;
      return `<li class="${x === next ? "next" : ""}">${open ? `<a href="${n ? "session.html?n=" + n : "exams.html"}">${body}</a>` : `<span>${body}</span>`}</li>`; }).join("")}</ol></details>`;
}
/* the full box shown in place of a locked page */
function lockedBox(key, what) {
  const a = itemAccess(key);
  return `<div class="locked-box"><b>${esc(what)} is not open${MYBATCH.batch ? " for " + esc(MYBATCH.batch) : ""} yet.</b><br>` +
    (a.why === "date" ? `It opens on <b>${esc(fmtWhen(a.when))}</b>. Come back then — it opens by itself.`
                      : "Ms. Maria will open it for your batch.") + `</div>`;
}

/* draw now from what we have, and draw again if better links arrive */
function renderOn(fn) {
  let busy = false, again = false;
  const run = async () => {
    /* links can arrive while the page is still drawing — remember that,
       and draw once more as soon as this pass finishes */
    if (busy) { again = true; return; }
    busy = true;
    try { await fn(); fillIcons(); } catch (e) { console.error(e); }
    finally {
      busy = false;
      if (again) { again = false; run(); }
    }
  };
  run();
  window.addEventListener("linksupdated", run);
}

/* the two exams */
const EXAMS = [
  { id: "midterm", t: "Midterm exam", after: 7,
    d: "30 questions. Everything from Session 1 to Session 7 (Units 1 and 2).",
    slots: [["slides", "Review slides"], ["paper", "Exam paper"], ["quiz", "Online exam"]] },
  { id: "final", t: "Final exam", after: 12,
    d: "40 questions. The whole course, Sessions 1 to 12.",
    slots: [["slides", "Review slides"], ["paper", "Exam paper"], ["quiz", "Online exam"]] }
];

/* ───────── which sessions have been uploaded ───────── */
const pad = n => String(n).padStart(2, "0");

/* a session opens when it is built (course.js says so), or when
   Ms. Maria has added any link for it in the Teacher portal */
function weekReady(n) {
  const w = week(n);
  return !!(w && w.ready) || SLOTS.some(sl => linkAt(`s${n}.${sl.key}`));
}
async function readySet() {
  ensureLinks();
  return COURSE.weeks.filter(w => weekReady(w.n) && batchAllows(w.n)).map(w => w.n);
}
/* Turn whatever was pasted into a link a web page is allowed to show.
   Canva hands out several kinds — the edit link, the share link, the
   whole "embed code" — and only the /view?embed form works inside a
   page. Google Slides is handled the same way. Anything else is left
   alone. */
function slideEmbed(raw) {
  let u = String(raw || "").trim();
  if (!u || /REPLACE-WITH/i.test(u)) return "";
  const src = u.match(/src\s*=\s*["']([^"']+)["']/i);     // pasted the embed code
  if (src) u = src[1];
  u = u.replace(/&amp;/g, "&");
  if (u.startsWith("//")) u = "https:" + u;
  if (!/^https?:\/\//i.test(u) && /canva\.com|docs\.google\.com/i.test(u)) u = "https://" + u;
  let url;
  try { url = new URL(u); } catch (e) { return ""; }

  if (/(^|\.)canva\.com$/i.test(url.hostname)) {
    const m = url.pathname.match(/^\/design\/([^/]+)(?:\/([^/]+))?\/(edit|view|watch|present)/i);
    if (m) {
      const tok = m[2] ? "/" + m[2] : "";
      return `https://www.canva.com/design/${m[1]}${tok}/view?embed`;
    }
  }
  if (/docs\.google\.com$/i.test(url.hostname)) {
    const g = url.pathname.match(/^\/presentation\/d\/([^/]+)/);
    if (g) return `https://docs.google.com/presentation/d/${g[1]}/embed?start=false&loop=false`;
  }
  return url.href;
}
async function weekSlides(n) {
  /* Ms. Maria's own link (Links tab) comes first; then the deck built with the site */
  ensureLinks();
  const fromSheet = linkAt(`s${n}.slides`);
  if (fromSheet) { const e = slideEmbed(fromSheet.url); if (e) return e; }
  const w = week(n);
  return w && w.ready && w.ready.slides.pages ? w.ready.slides.pdf : "";
}
/* the picture deck for the slide viewer, or null */
function slideDeck(n) {
  /* a Canva link for this session replaces the picture viewer */
  ensureLinks();
  const c = linkAt(`s${n}.slides`);
  if (c && slideEmbed(c.url)) return Promise.resolve(null);
  const w = week(n);
  return Promise.resolve(w && w.ready && w.ready.slides.pages ? w.ready.slides : null);
}

/* ───────── the slide viewer ─────────
   One picture per slide, with first / back / count / next / full screen
   underneath, a bar to drag, swipe, tap the sides, and the arrow keys. */
const SV_IC = {
  first: '<path d="M7 6v12M18 6l-7 6 7 6"/>',
  prev:  '<path d="M15 6l-6 6 6 6"/>',
  next:  '<path d="M9 6l6 6-6 6"/>',
  full:  '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
};
const svIcon = k => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
  stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SV_IC[k]}</svg>`;
/* the four units, as units.html and the Teacher portal use them */
const UNIT_SUMS = COURSE.units.map((u, i) => ({ n: i + 1, name: u.t, s: u.weeks, ask: u.d, about: u.about }));

function slideViewerHTML(n, deck, label) {
  const lab = label || "Session " + n;   /* unit summaries pass their own name */
  return `<div class="sv" data-sv="${n}" data-label="${esc(lab)}" data-img="${esc(deck.img)}" data-pages="${deck.pages}" tabindex="0"
      aria-label="${esc(lab)} slides">
    <div class="sv-stage">
      <img class="sv-img" alt="${esc(lab)}, slide 1">
      <button class="sv-hit sv-l" aria-label="Previous slide"></button>
      <button class="sv-hit sv-r" aria-label="Next slide"></button>
    </div>
    <div class="sv-bar">
      <div class="sv-grp"><button class="sv-b" data-go="first" aria-label="First slide">${svIcon("first")}</button>
        <button class="sv-b" data-go="prev" aria-label="Previous slide">${svIcon("prev")}</button></div>
      <div class="sv-count"><b>1</b> / ${deck.pages}</div>
      <div class="sv-grp"><button class="sv-b" data-go="next" aria-label="Next slide">${svIcon("next")}</button>
        <button class="sv-b" data-go="full" aria-label="Full screen">${svIcon("full")}</button></div>
    </div>
    <div class="sv-track"><input class="sv-range" type="range" min="1" max="${deck.pages}" value="1" aria-label="Go to slide"></div>
  </div>`;
}
function mountSlideViewers(root) {
  (root || document).querySelectorAll(".sv:not([data-on])").forEach(el => {
    el.dataset.on = "1";
    const n = el.dataset.sv, base = el.dataset.img, total = +el.dataset.pages;
    const img = el.querySelector(".sv-img"), range = el.querySelector(".sv-range");
    const count = el.querySelector(".sv-count b");
    const KEY = "ent.slide:" + n;
    const src = i => base + "s" + String(i).padStart(3, "0") + ".webp";
    let at = 1;
    try { at = Math.min(total, Math.max(1, parseInt(localStorage.getItem(KEY), 10) || 1)); } catch (e) {}
    const ask = parseInt(new URLSearchParams(location.search).get("s"), 10);   /* slides.html?n=3&s=12 */
    if (ask) at = Math.min(total, Math.max(1, ask));
    const show = i => {
      at = Math.min(total, Math.max(1, i));
      img.src = src(at); img.alt = `${el.dataset.label || "Session " + n}, slide ${at} of ${total}`;
      count.textContent = at; range.value = at;
      range.style.setProperty("--p", ((at - 1) / Math.max(1, total - 1) * 100) + "%");
      el.querySelector('[data-go="first"]').disabled = el.querySelector('[data-go="prev"]').disabled = at === 1;
      el.querySelector('[data-go="next"]').disabled = at === total;
      [at + 1, at - 1].forEach(j => { if (j >= 1 && j <= total) { const p = new Image(); p.src = src(j); } });
      try { localStorage.setItem(KEY, at); } catch (e) {}
      el.dispatchEvent(new CustomEvent("slide", { bubbles: true, detail: at }));
    };
    const full = () => {
      const on = document.fullscreenElement === el || el.classList.contains("sv-full");
      if (on) {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        el.classList.remove("sv-full"); document.body.classList.remove("sv-lock");
      } else if (el.requestFullscreen && !/iPhone|iPod/.test(navigator.userAgent)) {
        el.requestFullscreen().catch(() => { el.classList.add("sv-full"); document.body.classList.add("sv-lock"); });
      } else { el.classList.add("sv-full"); document.body.classList.add("sv-lock"); }
      el.focus();
    };
    el.addEventListener("click", e => {
      const b = e.target.closest("[data-go]");
      if (b) { const g = b.dataset.go;
        if (g === "first") show(1); else if (g === "prev") show(at - 1);
        else if (g === "next") show(at + 1); else if (g === "full") full(); return; }
      if (e.target.closest(".sv-l")) show(at - 1);
      else if (e.target.closest(".sv-r")) show(at + 1);
    });
    range.addEventListener("input", () => show(+range.value));
    el.addEventListener("keydown", e => {
      if (e.target === range && e.key !== "Escape") return;
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { show(at + 1); e.preventDefault(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { show(at - 1); e.preventDefault(); }
      else if (e.key === "Home") show(1); else if (e.key === "End") show(total);
      else if (e.key === "Escape" && el.classList.contains("sv-full")) full();
    });
    let x0 = null, y0 = null;
    const stage = el.querySelector(".sv-stage");
    stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { show(at + (dx < 0 ? 1 : -1)); e.preventDefault(); }
      x0 = null;
    });
    document.addEventListener("fullscreenchange", () => el.classList.toggle("sv-fs", document.fullscreenElement === el));
    /* the arrow keys also work when nothing else on the page has focus */
    if (!window.__svKeys) {
      window.__svKeys = true;
      document.addEventListener("keydown", e => {
        if (e.defaultPrevented || /input|textarea|select/i.test((e.target.tagName || "")) || e.target.closest && e.target.closest(".sv")) return;
        const v = document.querySelector(".sv"); if (!v || !(e.key === "ArrowRight" || e.key === "ArrowLeft")) return;
        v.dispatchEvent(new KeyboardEvent("keydown", { key: e.key, bubbles: false }));
      });
    }
    show(at);
  });
}
const isPdf = u => /\.pdf(\?|#|$)/i.test(String(u || ""));
/* the five tiles every session page shows, in this order */
const SLOTS = [
  { key: "slides",   label: "Slides",       icon: "slides" },
  { key: "handout",  label: "Handout",      icon: "handout" },
  { key: "workbook", label: "E-workbook",   icon: "workbook" },
  { key: "quiz",     label: "Quiz",icon: "quiz" },
  { key: "exit",     label: "Exit ticket",  icon: "exit" }
];

/* everything a session page needs about its materials */
async function weekMaterials(n) {
  ensureLinks();
  const slides = await weekSlides(n), R = (week(n) || {}).ready, slot = {};
  if (R) {
    slot.handout  = { t: "Handout", h: R.handout };
    slot.workbook = { t: "E-workbook", h: `ewb.html?n=${n}` };
    slot.quiz     = { t: "Quiz", h: `quiz.html?n=${n}` };
    slot.exit     = { t: "Exit ticket", h: `ewb.html?n=${n}#p6` };
  }
  /* a link in the Teacher portal replaces the one built with the site */
  SLOTS.forEach(sl => {
    const L = linkAt(`s${n}.${sl.key}`);
    if (L) slot[sl.key] = { t: L.label || sl.label, h: L.url };
  });
  if (slides) slot.slides = { t: "Slides", h: `slides.html?n=${n}` };   // always via our own page
  return { slides, slot, extra: [] };
}
const ewbSent = n => !!(state.ewb && state.ewb[n] && state.ewb[n].sent);

/* ───────── progress ───────── */
const allDecks = () => COURSE.weeks.concat(COURSE.overview ? [COURSE.overview] : []);
const week = n => allDecks().find(w => w.n === n);
const isDone = n => state.done.includes(n);
function setDone(n, v) {
  const i = state.done.indexOf(n);
  if (v && i < 0) state.done.push(n);
  if (!v && i >= 0) state.done.splice(i, 1);
  save();
}
const stepDone = n => state.steps.includes(n);
function setStep(n, v) {
  const i = state.steps.indexOf(n);
  if (v && i < 0) state.steps.push(n);
  if (!v && i >= 0) state.steps.splice(i, 1);
  save();
}

/* flashcards */
const cardKey = (w, i) => `${w}:${i}`;
const cardMark = (w, i) => state.cards[cardKey(w, i)] || "";
function setCard(w, i, v) {
  if (v) state.cards[cardKey(w, i)] = v; else delete state.cards[cardKey(w, i)];
  save();
}
function cardStats(w) {
  const cards = week(w) ? week(w).cards : [];
  let known = 0, again = 0;
  cards.forEach((c, i) => {
    const m = cardMark(w, i);
    if (m === "known") known++; else if (m === "again") again++;
  });
  return { known, again, total: cards.length };
}
function cardStatsAll() {
  let known = 0, again = 0, total = 0;
  allDecks().forEach(w => {
    const s = cardStats(w.n); known += s.known; again += s.again; total += s.total;
  });
  return { known, again, total };
}

/* quizzes */
function setQuiz(w, s, t) { state.quiz[w] = { s, t, at: Date.now() }; save(); }
const getQuiz = w => state.quiz[w] || null;

/* exams — kept apart from the session quizzes */
function setExam(id, s, t) { state.exam[id] = { s, t, at: Date.now() }; save(); }
const getExam = id => state.exam[id] || null;
/* the diagnostic and the entry exam: done or not, for this student on this device */
const diagKey = part => (part === "entry" ? "ent.entrydone:" : "ent.diagdone:") + ((who() || {}).code || "");
const setDiagDone = (on, part) => { try { on ? localStorage.setItem(diagKey(part), "1") : localStorage.removeItem(diagKey(part)); } catch (e) {} };
const diagDone = part => { try { return !!localStorage.getItem(diagKey(part)); } catch (e) { return false; } };
function examPc(id) {
  const e = state.exam[id];
  return e && e.t ? Math.round(e.s / e.t * 100) : null;
}

/* form binding: data-bind="bucket.field" saves itself as you type */
function bindFields(root) {
  (root || document).querySelectorAll("[data-bind]").forEach(el2 => {
    const [bucket, field] = el2.dataset.bind.split(".");
    if (!state[bucket]) state[bucket] = {};
    const v = state[bucket][field];
    if (v !== undefined && v !== null) el2.value = v;
    const h = () => {
      state[bucket][field] = el2.value; save();
      el2.dispatchEvent(new CustomEvent("entchange", { bubbles: true }));
    };
    el2.addEventListener("input", h);
    el2.addEventListener("change", h);
  });
}

/* helpers */
const esc = s => String(s === undefined || s === null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  .replace(/"/g, "&quot;");
const num = v => {
  const n = parseFloat(String(v).replace(/[^0-9.\-]/g, ""));
  return isFinite(n) ? n : 0;
};
const qar = n => "QAR " + Math.round(n).toLocaleString("en-US");
const bizName = () => (state.biz && state.biz.name) ? state.biz.name : "my business";

function initTabs(scope) {
  (scope || document).querySelectorAll("[data-tabs]").forEach(bar => {
    const btns = [...bar.querySelectorAll("button")];
    btns.forEach(b => b.onclick = () => {
      btns.forEach(x => x.classList.toggle("on", x === b));
      btns.forEach(x => {
        const p = document.getElementById(x.dataset.pane);
        if (p) p.classList.toggle("on", x === b);
      });
      if (b.dataset.pane) window.dispatchEvent(
        new CustomEvent("paneshown", { detail: b.dataset.pane }));
    });
    if (btns.length) btns[0].click();
  });
}
function initAcc(scope) {
  (scope || document).querySelectorAll(".acc .ttl").forEach(t => {
    t.onclick = () => t.closest(".acc").classList.toggle("open");
  });
}

/* service worker */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").catch(() => {}));
}

/* scroll reveal: cards below the fold rise in as they come into view.
   Anything already on screen is left alone, and nothing hides if the
   browser lacks IntersectionObserver or the reader prefers less motion. */
(function reveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const SEL = ".sect, .card, .acc, .unit, .ex, .mat, .stat, figure.chart, .journey-card, .weekcard, .flash";
  document.documentElement.classList.add("rv-on");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
  const seen = new WeakSet();
  function scan() {
    const h = window.innerHeight;
    document.querySelectorAll(SEL).forEach(el => {
      if (seen.has(el)) return; seen.add(el);
      if (el.parentElement && el.parentElement.closest(".rv")) return;   // the parent already moves
      if (el.closest(".side, .memenu, .top, .nav")) return;
      if (el.getBoundingClientRect().top < h) return;                    // already on screen
      el.classList.add("rv"); io.observe(el);
    });
  }
  let t; const later = () => { clearTimeout(t); t = setTimeout(scan, 60); };
  document.addEventListener("DOMContentLoaded", scan);
  window.addEventListener("load", scan);
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("beforeprint", () => document.querySelectorAll(".rv").forEach(el => el.classList.add("in")));
})();
