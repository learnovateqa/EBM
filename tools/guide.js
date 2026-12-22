/* Makes docs/guide/map.js: which slide shows which concept, so the teacher's guide can open it.
   Follows the slide order in tools/deck.js and stops if the count is not the same as the real deck.  node tools/guide.js */
const fs = require("fs"), D = __dirname + "/../docs/";
const out = {};
for (let n = 1; n <= 12; n++) {
  const s = require("./content/s" + n + ".js"); global.window = global.window || {}; require(D + "guide/g" + n + ".js");
  const g = window.GUIDE[n], bad = m => { throw new Error("Session " + n + ": " + m); };
  let i = 3;
  const parts = s.parts.map((p, pi) => {
    const o = { t: p.t, s: ++i, c: [] };
    s.concepts.forEach((c, k) => { if (c.p === pi + 1) { o.c.push([k, c.t, ++i]); if (c.tbl) i++; } });
    if (s.turns[pi + 1]) { o.q = s.turns[pi + 1]; o.qs = ++i; }
    return o; });
  const m = { parts, weak: ++i, mist: ++i };
  if (s.tools) m.tools = ++i;
  m.build = ++i; m.sum = ++i; m.last = ++i; m.title = "Project Build " + n + ": " + s.build.t;
  const real = fs.readdirSync(D + `weeks/week-${String(n).padStart(2, "0")}/slides`).filter(f => /webp$/.test(f)).length;
  if (i !== real) bad(`${i} slides counted, ${real} found`);
  if (g.c.length !== s.concepts.length) bad("concept notes do not match");
  if (g.turn.length !== s.parts.length) bad("part notes do not match");
  if (g.key.some(k => !s.concepts[k - 1])) bad("wrong key number");
  g.c.forEach((c, k) => { if (c.length < 4 || c.slice(0, 4).some(x => !x) || (c[4] && !["o", "h", "x", "w"].every(q => c[4][q]))) bad("note " + (k + 1) + " is not complete"); });
  out[n] = m;
}
fs.writeFileSync(D + "guide/map.js", "/* made by tools/guide.js */\nwindow.GMAP = " + JSON.stringify(out) + ";\n");
console.log("guide ok:", Object.values(window.GUIDE).reduce((a, g) => a + g.c.length, 0), "concepts,", Object.values(window.GUIDE).reduce((a, g) => a + g.c.filter(c => c[4]).length, 0), "with steps");
