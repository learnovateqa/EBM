/* Makes the slides and the handout of each session from tools/content/sN.js.
     NODE_PATH=$(npm root -g) node tools/render.js 1 2 3        (needs Playwright) */
const fs = require("fs"), path = require("path"), { chromium } = require("playwright");
const { execFileSync } = require("child_process");
const docs = path.join(__dirname, "..", "docs"), M = require("./content/course.js");
const f = w => "data:font/woff2;base64," + fs.readFileSync(path.join(docs, "fonts", `poppins-${w}.woff2`)).toString("base64");
const FONT = [400, 500, 600, 700].map(w => `@font-face{font-family:Poppins;font-weight:${w};src:url(${f(w)}) format("woff2")}`).join("");
const e = s => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/made-up/g, `<span style="white-space:nowrap">made-up</span>`);
const table = (t, cls = "") => `<table class="${cls}"><tr>${t.h.map(x => `<th>${e(x)}</th>`).join("")}</tr>${t.r.map(r => `<tr>${r.map(x => `<td>${e(x)}</td>`).join("")}</tr>`).join("")}</table>`;
const pad = n => String(n).padStart(2, "0");
const unitOf = n => M.units.find(u => u.weeks.includes(n));

/* the twelve building blocks, one column for each unit; this session is the accent colour */
const blocks = n => `<div class="blk">${M.units.map(u => `<div>${[...u.weeks].reverse().map(k => `<i class="${k === n ? "now" : k < n ? "did" : ""}">${k}</i>`).join("")}</div>`).join("")}</div>`;
const BCSS = `.blk{display:grid;grid-template-columns:repeat(4,1fr);gap:.12em;align-items:end}.blk div{display:grid;gap:.12em}.blk i{font-style:normal;font-weight:700;height:1.35em;border-radius:.22em;background:#2C537F;color:#CAD1E1;display:grid;place-items:center}.blk .did{background:#7F97B8;color:#113058}.blk .now{background:#FFB627;color:#113058}`;

/* ═════ slides ═════ */
const SCSS = `${FONT}${BCSS}*{box-sizing:border-box;margin:0;padding:0}body{font-family:Poppins;color:#113058}
.s{width:1280px;height:720px;padding:48px 60px 62px;position:relative;overflow:hidden;background:#fff;page-break-after:always;display:flex;flex-direction:column}
.s.n{background:#113058;color:#fff}.s.p{background:#CAD1E1}
.top{font-size:18px;font-weight:600;color:#2C537F;margin-bottom:14px}.n .top{color:#CAD1E1}.p .top{color:#113058}
h1{font-size:78px;line-height:1.02;font-weight:700;letter-spacing:-.045em}h2{font-size:50px;line-height:1.06;font-weight:700;letter-spacing:-.035em;margin-bottom:26px}
.f{position:absolute;left:60px;right:60px;bottom:22px;display:flex;justify-content:space-between;font-size:15px;color:#2C537F}.n .f{color:#CAD1E1}.p .f{color:#113058}
p,li,td,th{font-size:24px;line-height:1.4}.k{display:block;font-size:17px;font-weight:600;color:#2C537F;margin-bottom:3px}.p .k{color:#2C537F}
.g{display:grid;gap:16px}.b{background:#EEF1F7;border-radius:20px;padding:20px 24px}.p .b{background:#fff}
.two{display:grid;grid-template-columns:380px 1fr;gap:52px;flex:1;min-height:0}.lft{display:flex;flex-direction:column}.lft h2{font-size:46px;hyphens:manual;overflow-wrap:break-word}
.remb{margin-top:auto;background:#113058;color:#fff;border-radius:20px;padding:22px 24px}.remb p{font-size:24px;font-weight:600;line-height:1.32}.remb .k{color:#FFB627}
.defn{font-size:31px;line-height:1.32;font-weight:600;letter-spacing:-.015em}.rgt{display:flex;flex-direction:column;gap:24px}.rgt .b{margin-top:auto}
table{border-collapse:collapse;width:100%}td,th{text-align:left;padding:12px 18px 12px 0;border-bottom:1.5px solid #CAD1E1;vertical-align:top}th{font-weight:600;font-size:18px;color:#2C537F;border-bottom:3px solid #113058}td:first-child{font-weight:700}
ul,ol{padding-left:32px}li{margin:11px 0}li::marker{font-weight:700}.big{font-size:50px;line-height:1.2;font-weight:700;letter-spacing:-.03em;max-width:1050px}
.num{font-size:330px;line-height:.8;font-weight:700;letter-spacing:-.07em;color:#FFB627}
.x{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center}`;
/* text that does not fit is made a little smaller, never cut */
const FIT = `document.querySelectorAll(".s").forEach(s=>{let z=1;const x=s.querySelector(".fit");if(!x)return;
 while(x.scrollHeight>x.clientHeight+1&&z>.62){z-=.02;x.style.zoom=z}s.dataset.z=z.toFixed(2);if(x.scrollHeight>x.clientHeight+1)s.dataset.over=1})`;
function slides(s) {
  const u = unitOf(s.n), out = []; let i = 0;
  const S = (cls, top, body) => out.push(`<section class="s ${cls}">${top ? `<div class="top">${top}</div>` : ""}<div class="fit" style="flex:1;min-height:0;display:flex;flex-direction:column">${body}</div>
    <div class="f"><span>Entrepreneurship · Session ${s.n} · Ms. Maria</span><span>${++i}</span></div></section>`);
  S("n", `Diploma in Entrepreneurship – Level 4 · ${u.n}: ${u.t}`, `<div style="display:grid;grid-template-columns:1fr 380px;gap:50px;flex:1;align-items:center"><div><p style="font-size:30px;font-weight:600;color:#CAD1E1;margin-bottom:16px">Session ${s.n}</p><h1>${e(s.t)}</h1><p style="margin-top:28px;font-size:26px;color:#CAD1E1">${e(s.aim)}</p></div><div style="font-size:54px">${blocks(s.n)}</div></div>`);
  S("", "Today", `<h2>By the end of this session, you can</h2><ol>${s.can.map(c => `<li>${e(c)}</li>`).join("")}</ol>`);
  S("p", "Where we are", `<h2>Previous · Today · Next</h2><div class="g" style="grid-template-columns:1fr 1fr 1fr"><div class="b"><span class="k">Previous</span><p>${e(s.prev)}</p></div><div class="b" style="background:#113058;color:#fff"><span class="k" style="color:#CAD1E1">Today</span><p>${e(s.big)}</p></div><div class="b"><span class="k">Next</span><p>${e(nextOf(s.n))}</p></div></div>
    <div class="b" style="margin-top:16px"><span class="k">Our two hours</span><p>60 minutes lesson · 15 minutes break · 45 minutes activity</p></div>`);
  s.parts.forEach((p, pi) => {
    S("n", `Part ${pi + 1} of ${s.parts.length}`, `<div style="display:grid;grid-template-columns:270px 1fr;gap:40px;flex:1;align-items:center"><div class="num">${pi + 1}</div><div><h1>${e(p.t)}</h1><p style="margin-top:24px;font-size:28px;color:#CAD1E1">${e(p.d)}</p></div></div>`);
    s.concepts.filter(c => c.p === pi + 1).forEach(c => {
      const top = `Part ${pi + 1} · ${e(p.t)}`;
      S("", top, `<div class="two"><div class="lft"><h2>${e(c.t)}</h2><div class="remb"><span class="k">Remember</span><p>${e(c.rem)}</p></div></div>
        <div class="rgt"><div><span class="k">Definition${c.book ? ", from the course book" : ""}</span><p class="defn">${e(c.def)}</p></div><div><span class="k">In simple words</span><p>${e(c.simple)}</p></div><div class="b"><span class="k">Example</span><p>${e(c.ex)}</p></div></div></div>`);
      if (c.tbl) S("", top, `<h2>${e(c.t)}</h2>${table(c.tbl)}`);
    });
    if (s.turns[pi + 1]) S("p", "Your turn · 2 minutes with a partner", `<div class="x"><p class="big">${e(s.turns[pi + 1])}</p></div>`);
  });
  S("", "Make it better", `<h2>Weak or strong?</h2><table><tr><th></th><th>Weak</th><th>Strong</th></tr>${s.weak.map(w => `<tr><td>${e(w[0])}</td><td>${e(w[1])}</td><td>${e(w[3])}</td></tr>`).join("")}</table>`);
  S("", "Be careful", `<h2>Common mistakes</h2>${table({ h: ["Mistake", "Better"], r: s.mistakes })}`);
  S("p", "After the break · 45 minutes", `<h2>Project Build ${s.n}: ${e(s.build.t)}</h2><p style="font-size:27px;margin-bottom:18px">${e(s.build.d)}</p><div class="b"><span class="k">Check before you finish</span><ul>${s.check.map(c => `<li>${e(c)}</li>`).join("")}</ul></div>`);
  S("", "Summary", `<h2>${e(s.big)}</h2><table>${s.points.map(([a, b]) => `<tr><td style="width:240px">${e(a)}</td><td>${e(b)}</td></tr>`).join("")}</table>`);
  S("n", "Before you go", `<div class="x"><p class="big">${e(s.remember)}</p><ul style="margin-top:34px;color:#CAD1E1"><li>Finish your exit ticket.</li><li>Press Send in your E-workbook. Then the answers open.</li><li>Do the practice quiz. Send a screenshot of your score to Ms. Maria.</li></ul></div>`);
  return out;
}
const nextOf = n => { const x = [1, 2, 3].includes(n + 1) || fs.existsSync(path.join(__dirname, "content", `s${n + 1}.js`)) ? require(`./content/s${n + 1}.js`) : M.later.find(l => l.n === n + 1);
  return x ? `Session ${n + 1}: ${x.t}. ${x.aim}` : "Your business is ready to launch."; };

/* ═════ handout: A4, Poppins, nothing smaller than 11pt ═════ */
const HCSS = `${FONT}${BCSS}*{box-sizing:border-box}@page{size:A4;margin:18mm 17mm 20mm;@bottom-right{content:counter(page);font-family:Poppins;font-size:11pt;color:#2C537F}@bottom-left{content:'Entrepreneurship · Session SNUM · Ms. Maria';font-family:Poppins;font-size:11pt;color:#2C537F}}@page:first{margin:0;@bottom-right{content:none}@bottom-left{content:none}}
body{font-family:Poppins;font-size:11pt;line-height:1.5;color:#113058;margin:0}
.cover{width:210mm;height:296mm;background:#113058;color:#fff;padding:26mm 20mm;display:flex;flex-direction:column;page-break-after:always}
.cover .no{font-size:88pt;font-weight:700;line-height:1;color:#CAD1E1}.cover h1{font-size:38pt;line-height:1.05;letter-spacing:-.04em;margin:0 0 6mm;max-width:150mm}.cover p{margin:0 0 2mm}.cover .in{margin-top:auto;border-top:1px solid #7F97B8;padding-top:6mm}
h2{font-size:21pt;line-height:1.15;letter-spacing:-.03em;margin:0 0 3mm;break-after:avoid}h3{font-size:15pt;letter-spacing:-.02em;margin:0 0 2mm;break-after:avoid}
.sec{margin-bottom:8mm}.part{break-before:page}.ph{background:#113058;color:#fff;border-radius:5mm;padding:7mm;margin-bottom:8mm;display:grid;grid-template-columns:auto 1fr;gap:7mm;align-items:center}.ph u{text-decoration:none;font-size:52pt;font-weight:700;line-height:.9;color:#FFB627;letter-spacing:-.05em}.ph h2{margin:0 0 1mm}.ph p{margin:0;color:#CAD1E1}
.c{margin-bottom:8mm}.keep{break-inside:avoid}.def{background:#EEF1F7;border-radius:3mm;padding:3.5mm 5mm;font-weight:500;margin:0 0 2.5mm;break-inside:avoid}
.k{font-weight:700;color:#2C537F}.l{margin:0 0 2mm;break-inside:avoid}.rem{border:0;background:#CAD1E1;border-radius:3mm;padding:2mm 4mm;margin:2.5mm 0 0;break-inside:avoid}
table{border-collapse:collapse;width:100%;margin:2mm 0 3mm}td,th{border:0;border-bottom:1px solid #CAD1E1;padding:2mm 4mm 2mm 0;text-align:left;vertical-align:top;font-size:11pt}th{color:#2C537F;border-bottom:2px solid #113058;font-weight:600}tr,.c table{break-inside:avoid}thead{display:table-header-group}
ul,ol{margin:0;padding-left:6mm}li{margin:1mm 0}.turn{background:#113058;color:#fff;border-radius:3mm;padding:3mm 4mm;break-inside:avoid;margin-bottom:6mm}.box{list-style:none;padding:0}.box li::before{content:"☐ "}`;
function handout(s) {
  const u = unitOf(s.n); let n = 0;
  const g = s.extraGloss.concat(s.concepts.filter(c => c.book && !/^(why|case|what we|the four belong|five)/i.test(c.t)).map(c => [c.t, c.def])).sort((a, b) => a[0].localeCompare(b[0]));
  return `<!doctype html><html lang="en"><meta charset="utf-8"><title>Session ${s.n} Handout: ${e(s.t)}</title><style>${HCSS.replace('SNUM', s.n)}</style><body>
<div class="cover"><p>Diploma in Entrepreneurship – Level 4 · ${u.n}: ${u.t}</p><div style="margin:14mm 0 16mm;width:104mm;font-size:34pt">${blocks(s.n)}</div><p style="font-size:14pt;font-weight:600;color:#CAD1E1">Session ${s.n}</p><h1>${e(s.t)}</h1><p style="font-size:13pt;color:#CAD1E1">${e(s.aim)}</p>
<div class="in"><p><b>What is inside</b></p>${s.parts.map((p, i) => `<p>Part ${i + 1} · ${e(p.t)}</p>`).join("")}<p style="margin-top:8mm">Ms. Maria · Learnovate Qatar</p></div></div>
<div class="sec"><h2>How to use this handout</h2><p style="margin:0">Read one part at a time. Learn the definition first, then read the simple words and the example. Businesses and numbers marked “made-up” are for teaching only. Definitions marked “course book” keep the words of your course book.</p></div>
<div class="sec"><h2>Where we are</h2><table><tr><th>Previous</th><th>Today</th><th>Next</th></tr><tr><td>${e(s.prev)}</td><td>${e(s.big)}</td><td>${e(nextOf(s.n))}</td></tr></table></div>
<div class="sec"><h2>By the end, you can</h2><ul>${s.can.map(c => `<li>${e(c)}</li>`).join("")}</ul></div>
${s.parts.map((p, pi) => `<div class="part"><div class="ph"><u>${pi + 1}</u><div><h2>${e(p.t)}</h2><p>${e(p.d)}</p></div></div>
 ${s.concepts.filter(c => c.p === pi + 1).map(c => `<div class="c"><div class="keep"><h3>${++n}. ${e(c.t)}</h3><div class="def"><span class="k">Definition${c.book ? " (course book)" : ""}:</span> ${e(c.def)}</div></div>
  <p class="l"><span class="k">In simple words:</span> ${e(c.simple)}</p><p class="l"><span class="k">When you use it:</span> ${e(c.use)}</p><p class="l"><span class="k">Example:</span> ${e(c.ex)}</p>${c.tbl ? table(c.tbl) : ""}<p class="l"><span class="k">Be careful:</span> ${e(c.careful)}</p><div class="rem"><b>Remember:</b> ${e(c.rem)}</div></div>`).join("")}
 ${s.turns[pi + 1] ? `<div class="turn"><b>Your turn.</b> ${e(s.turns[pi + 1])}</div>` : ""}</div>`).join("")}
<div class="part sec"><h2>Weak and strong examples</h2>${s.weak.map(w => `<div class="keep"><h3>${e(w[0])}</h3><table><tr><td><b>Weak:</b> ${e(w[1])}</td><td>${e(w[2])}</td></tr><tr><td><b>Strong:</b> ${e(w[3])}</td><td>${e(w[4])}</td></tr></table></div>`).join("")}</div>
<div class="sec"><h2>Common mistakes</h2>${table({ h: ["Mistake", "Better"], r: s.mistakes })}</div>
<div class="sec keep"><h2>Project Build ${s.n}: ${e(s.build.t)}</h2><p>${e(s.build.d)} Do it in Part 5 of your E-workbook.</p><h3>Check before you send</h3><ul class="box">${s.check.map(c => `<li>${e(c)}</li>`).join("")}</ul></div>
<div class="sec keep"><h2>Summary</h2><p><b>${e(s.big)}</b></p><table>${s.points.map(([a, b]) => `<tr><td style="width:42mm"><b>${e(a)}</b></td><td>${e(b)}</td></tr>`).join("")}</table><div class="rem"><b>Remember:</b> ${e(s.remember)}</div></div>
<div class="sec"><h2>Quick self-check</h2><p>Say each answer aloud. Then look back and check.</p><ol>${s.selfq.map(q => `<li>${e(q)}</li>`).join("")}</ol></div>
<div class="sec"><h2>Words to know</h2>${table({ h: ["Word", "Meaning"], r: g })}</div>
<p>${n < 12 ? "See you in the next session." : "You have finished the course. Now open your business."} <b>Ms. Maria</b></p></body></html>`;
}

(async () => {
  const b = await chromium.launch();
  for (const n of process.argv.slice(2).map(Number)) {
    const s = require(`./content/s${n}.js`), wk = path.join(docs, "weeks", `week-${pad(n)}`), dir = path.join(wk, "slides");
    fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
    const list = slides(s), pg = await b.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.25 });
    await pg.setContent(`<!doctype html><html lang="en"><title>Session ${n}: ${e(s.t)}</title><style>${SCSS}</style><body>${list.join("")}</body></html>`);
    await pg.evaluate(() => document.fonts.ready); await pg.evaluate(FIT);
    const z = await pg.$$eval(".s", x => x.map((q, i) => [i + 1, q.dataset.z, q.dataset.over]).filter(q => q[1] && (+q[1] < .85 || q[2])));
    const els = await pg.$$(".s");
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(dir, `s${String(i + 1).padStart(3, "0")}.jpg`), type: "jpeg", quality: 82 });
    await pg.pdf({ path: path.join(wk, "slides.pdf"), width: "1280px", height: "720px", printBackground: true });
    const h = await b.newPage(); await h.setContent(handout(s)); await h.evaluate(() => document.fonts.ready);
    const small = await h.evaluate(() => [...document.querySelectorAll("body *")].filter(x => x.childNodes.length && [...x.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 14.66).length);
    await h.pdf({ path: path.join(wk, "handout.pdf"), format: "A4", printBackground: true, preferCSSPageSize: true, displayHeaderFooter: false });
    console.log(`session ${n}: ${els.length} slides; shrunk below 85%: ${JSON.stringify(z)}; handout text under 11pt: ${small}`);
  }
  await b.close();
})();
