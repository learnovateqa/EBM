/* ──────────────────────────────────────────────────────────────
   charts.js — small SVG chart set for this course.

   Four brand colours, far apart in lightness, always with a legend or a
   label, so colour is never the only sign. One axis only, and a tooltip.
   ────────────────────────────────────────────────────────────── */

const C = ["#113058", "#7F97B8", "#2C537F", "#CAD1E1"];
const INK = "#113058", MUTED = "#4B6D95", GRID = "#E0E4EE";
const SVGNS = "http://www.w3.org/2000/svg";

let TIP;
function tip() {
  if (!TIP) {
    TIP = document.createElement("div");
    TIP.className = "tip";
    document.body.appendChild(TIP);
  }
  return TIP;
}
function showTip(html, x, y) {
  const t = tip();
  t.innerHTML = html;
  t.classList.add("on");
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, x - w / 2)) + "px";
  t.style.top = Math.max(8, y - h - 12) + "px";
}
function hideTip() { if (TIP) TIP.classList.remove("on"); }

function el(name, attrs, parent) {
  const n = document.createElementNS(SVGNS, name);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
}
function svgIn(host, w, h) {
  host.innerHTML = "";
  const s = el("svg", {
    viewBox: `0 0 ${w} ${h}`, width: "100%",
    style: `display:block;height:auto;max-height:${Math.round(h * 1.3)}px;margin:0 auto`,
    role: "img", preserveAspectRatio: "xMidYMid meet"
  }, host);
  s.addEventListener("mouseleave", hideTip);
  return s;
}
const fmt = n => (Math.round(n * 100) / 100).toLocaleString("en-US");

function legendInto(host, names, colors) {
  if (names.length < 2) return;
  const d = document.createElement("div");
  d.className = "legend";
  d.innerHTML = names.map((n, i) =>
    `<span><i style="background:${colors[i % colors.length]}"></i>${n}</span>`).join("");
  host.appendChild(d);
}

/* ───────── donut / progress ring ───────── */
function chRing(host, pct, centre, sub) {
  const S = 132, r = 52, cx = S / 2, cy = S / 2, circ = 2 * Math.PI * r;
  const s = svgIn(host, S, S);
  pct = Math.max(0, Math.min(100, pct));
  el("circle", { cx, cy, r, fill: "none", stroke: GRID, "stroke-width": 12 }, s);
  el("circle", {
    cx, cy, r, fill: "none", stroke: C[0], "stroke-width": 12,
    "stroke-linecap": "round",
    "stroke-dasharray": `${circ * pct / 100} ${circ}`,
    transform: `rotate(-90 ${cx} ${cy})`
  }, s);
  const t = el("text", {
    x: cx, y: cy + 2, "text-anchor": "middle", fill: INK,
    "font-size": 25, "font-weight": 700, "font-family": "inherit"
  }, s);
  t.textContent = centre !== undefined ? centre : Math.round(pct) + "%";
  if (sub) {
    const u = el("text", {
      x: cx, y: cy + 21, "text-anchor": "middle", fill: MUTED,
      "font-size": 11, "font-family": "inherit"
    }, s);
    u.textContent = sub;
  }
}

/* ───────── horizontal bars ───────── */
/* opts: {data:[{k,v,c?}], unit, max, colour} */
/* on a phone the drawings are narrower, so their words stay large enough to read */
const SMALL = innerWidth < 560;
function chBars(host, opts) {
  const d = opts.data, rowH = 44, padL = opts.labelW || 120, padR = 74;
  const W = SMALL ? 380 : 520, H = d.length * rowH + 10;
  const max = opts.max || Math.max(...d.map(x => x.v), 1);
  const s = svgIn(host, W, H);
  d.forEach((row, i) => {
    const y = i * rowH + 7, bw = Math.max(2, (W - padL - padR) * (row.v / max));
    const lab = el("text", {
      x: padL - 10, y: y + 19, "text-anchor": "end", fill: INK,
      "font-size": 13.5, "font-family": "inherit"
    }, s);
    lab.textContent = row.k;
    const rect = el("rect", {
      x: padL, y, width: bw, height: 28, rx: 7,
      fill: row.c || opts.colour || C[0]
    }, s);
    const v = el("text", {
      x: padL + bw + 8, y: y + 20, fill: INK, "font-size": 15,
      "font-weight": 700, "font-family": "inherit"
    }, s);
    v.textContent = (opts.unit === "QAR" ? "" : "") + fmt(row.v) + (opts.suffix || "");
    rect.addEventListener("mousemove", e =>
      showTip(`<b>${row.k}</b><br>${(opts.unit ? opts.unit + " " : "")}${fmt(row.v)}${opts.suffix || ""}`,
              e.clientX, e.clientY));
    rect.addEventListener("mouseleave", hideTip);
  });
}

/* ───────── vertical columns, one or more series ───────── */
/* opts: {labels:[], series:[{name, values:[]}], unit, zero:true} */
function chCols(host, opts) {
  const L = opts.labels, S = opts.series, n = L.length, k = S.length;
  const W = 560, H = 260, padL = 48, padR = 12, padT = 14, padB = 34;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const all = S.flatMap(x => x.values);
  const lo = Math.min(0, ...all), hi = Math.max(0, ...all) || 1;
  const yOf = v => padT + plotH - (v - lo) / (hi - lo) * plotH;
  const s = svgIn(host, W, H);

  for (let i = 0; i <= 4; i++) {
    const v = lo + (hi - lo) * i / 4, y = yOf(v);
    el("line", { x1: padL, x2: W - padR, y1: y, y2: y, stroke: GRID, "stroke-width": 1 }, s);
    const t = el("text", {
      x: padL - 8, y: y + 4, "text-anchor": "end", fill: MUTED,
      "font-size": 11.5, "font-family": "inherit"
    }, s);
    t.textContent = fmt(v);
  }
  if (lo < 0) el("line", { x1: padL, x2: W - padR, y1: yOf(0), y2: yOf(0),
                           stroke: "#B8C3D7", "stroke-width": 1.5 }, s);

  const slot = plotW / n, gw = Math.min(30, (slot - 10) / k);
  L.forEach((lab, i) => {
    const x0 = padL + slot * i + (slot - gw * k - 2 * (k - 1)) / 2;
    S.forEach((ser, j) => {
      const v = ser.values[i], y = Math.min(yOf(v), yOf(0)), h = Math.abs(yOf(v) - yOf(0));
      const r = el("rect", {
        x: x0 + j * (gw + 2), y, width: gw, height: Math.max(2, h), rx: 4,
        fill: C[j % C.length]
      }, s);
      r.addEventListener("mousemove", e =>
        showTip(`<b>${lab}</b><br>${k > 1 ? ser.name + ": " : ""}${opts.unit ? opts.unit + " " : ""}${fmt(v)}`,
                e.clientX, e.clientY));
      r.addEventListener("mouseleave", hideTip);
    });
    const t = el("text", {
      x: padL + slot * i + slot / 2, y: H - 12, "text-anchor": "middle",
      fill: MUTED, "font-size": 11.5, "font-family": "inherit"
    }, s);
    t.textContent = lab;
  });
  legendInto(host, S.map(x => x.name), C);
}

/* ───────── line chart with crosshair ───────── */
/* opts: {labels:[], series:[{name, values:[]}], unit} */
function chLine(host, opts) {
  const L = opts.labels, S = opts.series;
  const W = 560, H = 250, padL = 50, padR = 14, padT = 14, padB = 32;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const all = S.flatMap(x => x.values);
  const lo = Math.min(0, ...all), hi = Math.max(...all, 1);
  const xOf = i => padL + (L.length === 1 ? plotW / 2 : plotW * i / (L.length - 1));
  const yOf = v => padT + plotH - (v - lo) / (hi - lo) * plotH;
  const s = svgIn(host, W, H);

  for (let i = 0; i <= 4; i++) {
    const v = lo + (hi - lo) * i / 4, y = yOf(v);
    el("line", { x1: padL, x2: W - padR, y1: y, y2: y, stroke: GRID, "stroke-width": 1 }, s);
    const t = el("text", { x: padL - 8, y: y + 4, "text-anchor": "end", fill: MUTED,
                           "font-size": 11.5, "font-family": "inherit" }, s);
    t.textContent = fmt(v);
  }
  if (lo < 0) el("line", { x1: padL, x2: W - padR, y1: yOf(0), y2: yOf(0),
                           stroke: "#B8C3D7", "stroke-width": 1.5 }, s);

  S.forEach((ser, j) => {
    const pts = ser.values.map((v, i) => `${xOf(i)},${yOf(v)}`).join(" ");
    el("polyline", { points: pts, fill: "none", stroke: C[j % C.length],
                     "stroke-width": 2, "stroke-linejoin": "round",
                     "stroke-linecap": "round" }, s);
    ser.values.forEach((v, i) => {
      el("circle", { cx: xOf(i), cy: yOf(v), r: 4.5, fill: C[j % C.length],
                     stroke: "#FFFFFF", "stroke-width": 2 }, s);
    });
  });

  L.forEach((lab, i) => {
    const t = el("text", { x: xOf(i), y: H - 10, "text-anchor": "middle", fill: MUTED,
                           "font-size": 11.5, "font-family": "inherit" }, s);
    t.textContent = lab;
  });

  const cross = el("line", { y1: padT, y2: padT + plotH, stroke: "#9DAFC9",
                             "stroke-width": 1, "stroke-dasharray": "3 3",
                             opacity: 0 }, s);
  const hit = el("rect", { x: padL, y: padT, width: plotW, height: plotH,
                           fill: "transparent" }, s);
  hit.addEventListener("mousemove", e => {
    const box = s.getBoundingClientRect();
    const rel = (e.clientX - box.left) / box.width * W;
    let i = Math.round((rel - padL) / (plotW / Math.max(1, L.length - 1)));
    i = Math.max(0, Math.min(L.length - 1, i));
    cross.setAttribute("x1", xOf(i)); cross.setAttribute("x2", xOf(i));
    cross.setAttribute("opacity", 1);
    showTip(`<b>${L[i]}</b><br>` + S.map(x =>
      `${x.name}: ${opts.unit ? opts.unit + " " : ""}${fmt(x.values[i])}`).join("<br>"),
      e.clientX, e.clientY);
  });
  hit.addEventListener("mouseleave", () => { cross.setAttribute("opacity", 0); hideTip(); });
  legendInto(host, S.map(x => x.name), C);
}

/* ───────── stacked single bar (shares of a total) ───────── */
/* opts: {parts:[{k,v}], unit} */
function chShare(host, opts) {
  const p = opts.parts, total = p.reduce((a, b) => a + b.v, 0) || 1;
  const W = 520, H = 42, s = svgIn(host, W, H);
  let x = 0;
  p.forEach((part, i) => {
    const w = (W - 2 * (p.length - 1)) * (part.v / total);
    const r = el("rect", { x, y: 6, width: Math.max(2, w), height: 24,
                           rx: i === 0 || i === p.length - 1 ? 4 : 0,
                           fill: C[i % C.length] }, s);
    r.addEventListener("mousemove", e => showTip(
      `<b>${part.k}</b><br>${opts.unit ? opts.unit + " " : ""}${fmt(part.v)} · ` +
      `${Math.round(part.v / total * 100)}%`, e.clientX, e.clientY));
    r.addEventListener("mouseleave", hideTip);
    if (w > 54) {
      const t = el("text", { x: x + w / 2, y: 22, "text-anchor": "middle", fill: i % 4 === 0 || i % 4 === 2 ? "#FFFFFF" : INK,
                             "font-size": 11.5, "font-weight": 600,
                             "font-family": "inherit" }, s);
      t.textContent = Math.round(part.v / total * 100) + "%";
    }
    x += w + 2;
  });
  legendInto(host, p.map(x2 => x2.k), C);
}

/* ───────── break-even chart ───────── */
/* opts: {price, vc, fc, maxQ, unit} */
function chBreakeven(host, opts) {
  const price = opts.price, vc = opts.vc, fc = opts.fc;
  const contrib = price - vc;
  const be = contrib > 0 ? fc / contrib : 0;
  const maxQ = opts.maxQ || Math.max(10, Math.ceil(be * 1.8 / 10) * 10);
  const W = SMALL ? 400 : 560, H = 290, padL = 58, padR = 16, padT = 16, padB = 50;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const hi = Math.max(price * maxQ, fc + vc * maxQ, 1);
  const xOf = q => padL + plotW * q / maxQ;
  const yOf = v => padT + plotH - plotH * v / hi;
  const s = svgIn(host, W, H);

  for (let i = 0; i <= 4; i++) {
    const v = hi * i / 4, y = yOf(v);
    el("line", { x1: padL, x2: W - padR, y1: y, y2: y, stroke: GRID }, s);
    const t = el("text", { x: padL - 8, y: y + 4, "text-anchor": "end", fill: MUTED,
                           "font-size": 11.5, "font-family": "inherit" }, s);
    t.textContent = fmt(Math.round(v));
  }
  /* total cost, then revenue */
  el("polyline", { points: `${xOf(0)},${yOf(fc)} ${xOf(maxQ)},${yOf(fc + vc * maxQ)}`,
                   fill: "none", stroke: C[1], "stroke-width": 4, "stroke-linecap": "round" }, s);
  el("polyline", { points: `${xOf(0)},${yOf(0)} ${xOf(maxQ)},${yOf(price * maxQ)}`,
                   fill: "none", stroke: C[0], "stroke-width": 4, "stroke-linecap": "round" }, s);
  el("line", { x1: xOf(0), x2: xOf(maxQ), y1: yOf(fc), y2: yOf(fc),
               stroke: "#B8C3D7", "stroke-width": 1, "stroke-dasharray": "4 4" }, s);

  if (be > 0 && be <= maxQ) {
    el("line", { x1: xOf(be), x2: xOf(be), y1: yOf(0), y2: yOf(price * be),
                 stroke: INK, "stroke-width": 1, "stroke-dasharray": "3 3" }, s);
    el("circle", { cx: xOf(be), cy: yOf(price * be), r: 9, fill: "#FFB627",
                   stroke: "#FFFFFF", "stroke-width": 3 }, s);
    const t = el("text", {
      x: Math.min(xOf(be) + 14, W - padR - 118), y: yOf(price * be) + 24,
      fill: INK, "font-size": 13.5, "font-weight": 600, "font-family": "inherit"
    }, s);
    t.textContent = "Break-even " + fmt(Math.ceil(be));
  }

  [0, 0.5, 1].forEach(f => {
    const q = maxQ * f;
    const t2 = el("text", { x: xOf(q), y: H - 22, "text-anchor": "middle", fill: MUTED,
                            "font-size": 11.5, "font-family": "inherit" }, s);
    t2.textContent = fmt(Math.round(q));
  });
  const xl = el("text", { x: padL + plotW / 2, y: H - 6, "text-anchor": "middle",
                          fill: MUTED, "font-size": 11, "font-family": "inherit" }, s);
  xl.textContent = "Units sold";

  const hit = el("rect", { x: padL, y: padT, width: plotW, height: plotH,
                           fill: "transparent" }, s);
  hit.addEventListener("mousemove", e => {
    const box = s.getBoundingClientRect();
    const q = Math.max(0, Math.round((e.clientX - box.left) / box.width * W - padL)
                          / plotW * maxQ);
    const rev = price * q, cost = fc + vc * q;
    showTip(`<b>${fmt(Math.round(q))} units</b><br>Revenue: ${fmt(Math.round(rev))}` +
            `<br>Total cost: ${fmt(Math.round(cost))}<br>` +
            `${rev >= cost ? "Profit" : "Loss"}: ${fmt(Math.abs(Math.round(rev - cost)))}`,
            e.clientX, e.clientY);
  });
  hit.addEventListener("mouseleave", hideTip);
  legendInto(host, ["Revenue", "Total cost"], C);
}

/* ───────── simple two-by-two matrix diagram ───────── */
/* opts: {xLab, yLab, cells:[{x,y,k,t}]}  x,y in 0|1 */
function chMatrix(host, opts) {
  const W = SMALL ? 380 : 480, H = SMALL ? 400 : 320, padL = SMALL ? 30 : 54, padB = 40, padT = 10, padR = 10;
  const w = (W - padL - padR) / 2, h = (H - padT - padB) / 2;
  const s = svgIn(host, W, H);
  /* four solid boxes, the first one is navy; the words say what each one is */
  const F = { "0,1": ["#113058", "#FFFFFF", "#CAD1E1"], "1,1": ["#CAD1E1", INK, INK], "0,0": ["#CAD1E1", INK, INK], "1,0": ["#EEF1F7", INK, INK] };
  opts.cells.forEach(c => {
    const x = padL + c.x * w, y = padT + (1 - c.y) * h, f = F[c.x + "," + c.y];
    el("rect", { x: x + 4, y: y + 4, width: w - 8, height: h - 8, rx: 16, fill: f[0] }, s);
    const k = el("text", { x: x + (SMALL ? 13 : 20), y: y + 36, fill: f[1], "font-size": SMALL ? 15.5 : 18, "font-weight": 700, "font-family": "inherit", "letter-spacing": "-.3" }, s);
    k.textContent = c.k;
    wrapText(s, c.t, x + (SMALL ? 13 : 20), y + 60, w - 36, 14.5, f[2]);
  });
  const xl = el("text", { x: padL + w, y: H - 12, "text-anchor": "middle", fill: MUTED,
                          "font-size": 11.5, "font-family": "inherit" }, s);
  xl.textContent = opts.xLab;
  const yl = el("text", { x: 16, y: padT + h, fill: MUTED, "font-size": 11.5,
                          "font-family": "inherit", "text-anchor": "middle",
                          transform: `rotate(-90 16 ${padT + h})` }, s);
  yl.textContent = opts.yLab;
}

function wrapText(s, text, x, y, maxW, size, fill) {
  const words = String(text).split(" ");
  let line = "", ln = 0;
  const per = Math.max(8, Math.floor(maxW / (size * 0.52)));
  words.forEach(wd => {
    if ((line + " " + wd).trim().length > per) {
      const t = el("text", { x, y: y + ln * (size + 3), fill, "font-size": size,
                             "font-family": "inherit" }, s);
      t.textContent = line.trim(); line = wd; ln++;
    } else line += " " + wd;
  });
  if (line.trim()) {
    const t = el("text", { x, y: y + ln * (size + 3), fill, "font-size": size,
                           "font-family": "inherit" }, s);
    t.textContent = line.trim();
  }
}

/* ───────── cycle diagram (the four jobs of management) ───────── */
function chCycle(host, items) {
  const W = SMALL ? 390 : 520, H = 390, cx = W / 2, cy = H / 2, R = 126, NR = 64;
  const s = svgIn(host, W, H);

  const mid = "cyc" + Math.random().toString(36).slice(2, 8);   /* its own name, because a hidden tab hides a shared arrowhead */
  /* the loop, with an arrowhead so the direction is visible */
  const defs = el("defs", {}, s);
  const mk = el("marker", { id: mid, viewBox: "0 0 10 10", refX: 7, refY: 5,
                            markerWidth: 4, markerHeight: 4, orient: "auto" }, defs);
  el("path", { d: "M0,0 L10,5 L0,10 z", fill: "#7F97B8" }, mk);

  items.forEach((it, i) => {
    const n = items.length;
    const a0 = -Math.PI / 2 + i * 2 * Math.PI / n;
    const a1 = -Math.PI / 2 + (i + 1) * 2 * Math.PI / n;
    const gap = NR / R + 0.12;
    const s0 = a0 + gap, s1 = a1 - gap;
    el("path", {
      d: `M ${cx + R * Math.cos(s0)} ${cy + R * Math.sin(s0)}
          A ${R} ${R} 0 0 1 ${cx + R * Math.cos(s1)} ${cy + R * Math.sin(s1)}`,
      fill: "none", stroke: "#7F97B8", "stroke-width": 4, "stroke-linecap": "round",
      "marker-end": `url(#${mid})`
    }, s);
  });

  items.forEach((it, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / items.length;
    const x = cx + R * Math.cos(a), y = cy + R * Math.sin(a);
    el("circle", { cx: x, cy: y, r: NR, fill: ["#113058", "#2C537F", "#CAD1E1", "#CAD1E1"][i % 4] }, s);
    const ink = i % 4 < 2 ? "#FFFFFF" : INK;
    const t = el("text", { x, y: y - 5, "text-anchor": "middle", fill: ink,
                           "font-size": 18, "font-weight": 700,
                           "font-family": "inherit" }, s);
    t.textContent = it.k;
    (it.q || "").split(" ").reduce((lines, word) => {
      const last = lines[lines.length - 1];
      if (last && (last + " " + word).length <= 13) lines[lines.length - 1] += " " + word;
      else lines.push(word);
      return lines;
    }, []).slice(0, 2).forEach((line, li) => {
      const q = el("text", { x, y: y + 14 + li * 15, "text-anchor": "middle",
                             fill: ink, "font-size": 12.5,
                             "font-family": "inherit" }, s);
      q.textContent = line;
    });
  });
}
