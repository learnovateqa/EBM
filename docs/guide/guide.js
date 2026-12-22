/* Teacher's guide: shared pieces for guide.html and for the notes under the slides */
const gLoad = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const guideData = async n => { await Promise.all([gLoad("guide/map.js"), gLoad(`guide/g${n}.js`)]); return { g: window.GUIDE[n], m: window.GMAP[n] }; };
/* the note of one concept */
const gNote = c => { const f = c[4];
  return `<div class="gn"><h4>The idea behind it</h4><p>${esc(c[0])}</p>
    <h4>A way to explain it</h4><p>${esc(c[1])}</p>
    ${f ? `<div class="gfw"><h4>How to use it, step by step</h4><ol>${f.h.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
      <h4>Worked example</h4><p>${esc(f.x)}</p><h4>Be careful</h4><p>${esc(f.w)}</p><h4>Where it comes from</h4><p>${esc(f.o)}</p></div>` : ""}
    <h4>A student may ask</h4><p class="gq">${esc(c[2])}</p><p>${esc(c[3])}</p></div>`; };
/* what the teacher needs while one slide is on the screen */
function slideNote({ g, m }, i) {
  if (i <= 3) return ["Start of the class", `<div class="gn"><h4>The idea of this session</h4><p>${esc(g.big)}</p><h4>Open with this</h4><p>${esc(g.hook)}</p></div>`];
  if (i >= m.build) return i === m.build ? [m.title, `<div class="gn"><ul>${g.build.map(x => `<li>${esc(x)}</li>`).join("")}</ul><h4>If a student is slow</h4><p>${esc(g.slow)}</p><h4>If a student is fast</h4><p>${esc(g.fast)}</p></div>`]
    : ["End of the class", `<div class="gn"><h4>Before the next class</h4><p>${esc(g.next)}</p></div>`];
  if (i >= m.weak) return [i === m.weak ? "Weak or strong?" : i === m.mist ? "Common mistakes" : "Tools for today", `<div class="gn"><p>${i === m.weak ? "Cover the strong side. Let pairs repair the weak sentence first. Then compare." : i === m.mist ? "Ask who has thought this before. Raise your own hand first, so it feels safe." : "Open the tool for one minute on the big screen. Students try it in the activity."}</p></div>`];
  const pi = m.parts.reduce((a, p, k) => i >= p.s ? k : a, 0), p = m.parts[pi];
  if (i === p.qs) return ["Your turn", `<div class="gn"><h4>Listen for</h4><p>${esc(g.turn[pi])}</p></div>`];
  if (i === p.s) return [`Part ${pi + 1}: ${p.t}`, `<div class="gn"><p>Ask the class what they already know about this. Take two answers, then go on.</p></div>`];
  const c = p.c.filter(x => x[2] <= i).pop();
  return [c[1], gNote(g.c[c[0]])];
}
