/* Builds the course data for the website.
     node tools/build.js                     course.js only
     node tools/build.js <private folder>    also quizzes and E-workbooks

   The private folder holds quiz.js and ewb.js WITH answers. It must never be
   inside this repository. The answers go only to <private folder>/answers.json
   and to the private Apps Script file. */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), docs = path.join(root, "docs");
const priv = process.argv[2];
if (priv && path.resolve(priv).startsWith(path.resolve(root))) throw new Error("The private folder must be outside the repository.");
const M = require("./content/course.js");
const BUILT = [1,2,3,4,5,6,7,8,9,10,11,12].filter(n => fs.existsSync(path.join(__dirname, "content", `s${n}.js`)));
const S = {}; BUILT.forEach(n => S[n] = require(`./content/s${n}.js`));
const strip = s => String(s).replace(/\*\*/g, "");
const pad = n => String(n).padStart(2, "0");

/* ── course.js ── */
const weeks = [], project = [], gloss = [], summary = {};
for (let n = 1; n <= 12; n++) {
  const s = S[n], l = M.later.find(x => x.n === n);
  if (s) {
    const wk = `weeks/week-${pad(n)}/`, dir = path.join(docs, wk, "slides");
    const pages = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^s\d+\.webp$/.test(f)).length : 0;
    weeks.push({ n, t: s.t, short: s.short, aim: s.aim, model: s.model, can: s.can, concepts: s.tags, module: s.module, selfq: s.selfq,
      ready: { slides: { img: wk + "slides/", pdf: wk + "slides.pdf", pages }, handout: wk + "handout.pdf", ewb: true, quiz: true },
      cards: s.concepts.map(c => ({ q: strip(c.q || `What is ${c.t.charAt(0).toLowerCase() + c.t.slice(1)}?`), a: strip((s.cardA || {})[c.t] || c.def) })) });
    Object.keys(s.cardA || {}).forEach(k => { if (!s.concepts.some(c => c.t === k)) throw new Error("no concept: " + k); });
    s.concepts.forEach(c => { if (!/^(why|case studies|what we believe|five failure|the four belong)/i.test(c.t)) gloss.push([c.t, strip(c.def), n]); });
    s.extraGloss.forEach(([a, b]) => gloss.push([a, b, n]));
    summary[n] = { big: s.big, points: s.points, remember: s.remember };
    project.push({ n, t: s.build.t, d: s.build.d });
  } else {
    weeks.push({ n, t: l.t, short: l.short, aim: l.aim, model: l.model, can: [], concepts: l.tags, module: n, cards: [] });
    project.push({ n, t: l.build[0], d: l.build[1] });
  }
}
gloss.sort((a, b) => a[0].localeCompare(b[0]));
const COURSE = { brand: M.brand, title: M.title, tagline: M.tagline, units: M.units, weeks, project, overview: M.overview };
fs.writeFileSync(path.join(docs, "course.js"),
`/* Professional Certificate in Entrepreneurship & Business Management – Level 4.
   Made by tools/build.js from tools/content/. Change the content there. */

const COURSE = ${JSON.stringify(COURSE, null, 1)};

const GLOSSARY = ${JSON.stringify(gloss, null, 0).replace(/\],\[/g, "],\n [")};

const SUMMARY = ${JSON.stringify(summary, null, 1)};
COURSE.weeks.forEach(w => { if (SUMMARY[w.n]) w.summary = SUMMARY[w.n]; });
`);
console.log("course.js:", BUILT.length, "sessions,", gloss.length, "glossary words");
if (!priv) process.exit(0);

/* ── quizzes and E-workbooks: questions to docs/, answers to the private folder ── */
const QZ = require(path.resolve(priv, "quiz.js")), WB = require(path.resolve(priv, "ewb.js"));
const ANS = { quiz: {}, ewb: {} };
/* a repeatable shuffle, so rebuilding never breaks answers already in use */
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
fs.mkdirSync(path.join(docs, "quizzes"), { recursive: true }); fs.mkdirSync(path.join(docs, "ewb"), { recursive: true });
for (const id in QZ) {
  const q = QZ[id], isN = /^\d+$/.test(id), r = rnd(7919 + [...id].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  const key = [], pub = q.q.map(([t, text, ...opts]) => {
    const order = opts.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (id === "diag") {   // only 12 stories: give A, B and C the same number of best answers
      const to = [0, 2, 1, 2, 0, 1, 1, 0, 2, 0, 1, 2][key.length], at = order.indexOf(0); [order[to], order[at]] = [order[at], order[to]];
    }
    key.push(order.indexOf(0));
    return { t, q: text, o: order.map(i => opts[i]).concat((id === "diag" || id === "entry") ? ["I do not know yet"] : []) };
  });
  const quizId = isN ? "s" + id : id, name = isN ? `Session ${id} quiz` : q.name;
  ANS.quiz[quizId] = { name, kind: isN ? "quiz" : id === "diag" || id === "entry" ? "diagnostic" : id, key, topic: q.q.map(x => x[0]), ...(id === "diag" || id === "entry" ? { dk: 3 } : {}) };
  fs.writeFileSync(path.join(docs, "quizzes", quizId + ".js"),
    `/* Questions only. The marking happens in Ms. Maria's private Apps Script. */\nwindow.QUIZ = ${JSON.stringify({ id: quizId, topics: q.topics, questions: pub }, null, 1)};\n`);
}
for (const n in WB) {
  const w = WB[n], A = { choose: {}, fill: {}, notes: {}, models: [] };
  const parts = w.parts.map(p => ({ ...p, groups: p.groups.map(g => ({ h: g.h, items: g.items.map(it => {
    const o = { ...it }; delete o.a; if (o.q === undefined) delete o.q;
    if (it.type === "choose") { o.items = it.items.map(x => x[0]);
      if (it.items.some(x => x[1] !== null)) { A.choose[it.id] = it.items.map(x => x[1]);
        it.items.forEach(x => { if (!it.options.includes(x[1])) throw new Error(`${n} ${it.id}: ${x[1]}`); }); } }
    else if (it.a) (it.type === "fill" ? A.fill : A.notes)[it.id] = it.a;
    return o; }) })) }));
  ANS.ewb[n] = A;
  fs.writeFileSync(path.join(docs, "ewb", `s${n}.js`),
    `/* Questions only. The answers come from Ms. Maria's Apps Script after the student presses Send. */\nwindow.EWB = window.EWB || {};\nwindow.EWB[${n}] = ${JSON.stringify({ title: w.title, intro: w.intro, lab: w.lab, parts }, null, 1)};\n`);
}
fs.writeFileSync(path.join(priv, "answers.json"), JSON.stringify(ANS));
const code = fs.readFileSync(path.join(root, "apps-script", "Code.gs"), "utf8");
fs.writeFileSync(path.join(priv, "PRIVATE-Apps-Script-with-answers.txt"), code +
`\n\n/* ══ THE ANSWERS: PRIVATE ══════════════════════════════════════\n   Never upload this file to GitHub. */\nvar ANSWERS = ${JSON.stringify(ANS, null, 1)};\n`);
console.log("quizzes:", Object.keys(ANS.quiz).join(" "), " E-workbooks:", Object.keys(ANS.ewb).join(" "));
