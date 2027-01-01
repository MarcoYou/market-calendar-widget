// 마켓 캘린더 위젯 · Copyright (c) 2026 유건호 (MarcoYou) · MIT License · https://github.com/MarcoYou/market-calendar-widget
// The subway map of the market, for Android. The line runs from today to the next event (the big stop) and on to the ones after it.
// The next stop holds a letter for its country; the later stops are dots inside the line. Day: warm paper. Night: the same map on navy.
// The river at the foot of the large frame is as high as each month has events.
// Frames: small, wide, tall, large and flat; w is fixed, h varies, so rows and river are placed from h.
// Type: heavy sans numerals in the orange or the ink of the map, small labels in a softer brown.
// The ground runs 40 past the edges; taps are the two arrows of the map.
const GROUND = "#FBF2E2";
const CR = "#FFFCF6";
const LETTER = { US: "미", KR: "한", JP: "일", EU: "유", GB: "영", CN: "중", FR: "프", TW: "대", GLOBAL: "세" };
const letters = code => (code ? code.split(",").slice(0, 2).map(x => LETTER[x] ?? "세").join("") : "");
const word = (c, s, x, y, size, color, align = "left", max = 300, weight = 700) => { c.font = `${weight} ${size}px sans-serif`; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = color; c.fillText(s, x, y, max); };
const arrow = (c, x, y, dir = 1) => { c.strokeStyle = T.ink; c.lineWidth = 2.4; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(x - 3 * dir, y - 6); c.lineTo(x + 3 * dir, y); c.lineTo(x - 3 * dir, y + 6); c.stroke(); };
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const band = (c, p, color, lw, r = 16) => { c.strokeStyle = color; c.lineWidth = lw; c.lineCap = "butt"; c.lineJoin = "round"; c.beginPath(); c.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) c.arcTo(...p[i], ...p[i + 1], r); c.lineTo(...p.at(-1)); c.stroke(); };
const lines = (c, s, size, max) => { c.font = `700 ${size}px system-ui`; if (c.measureText(s).width <= max || !s.includes(" ")) return [s]; let b = null; for (let i = 1; i < s.length; i++) if (s[i] === " ") { const l = [s.slice(0, i), s.slice(i + 1)], k = Math.max(...l.map(t => c.measureText(t).width)); if (!b || k <= b.k) b = { k, l }; } return b.l; };
// an arrow in a thin ring, so that a finger sees a button
const knob = (c, x, y, dir) => { c.strokeStyle = T.soft; c.lineWidth = 1.7; c.beginPath(); c.arc(x, y, 14, 0, 7); c.stroke(); c.save(); c.translate(x, y); c.scale(0.88, 0.88); arrow(c, 0.6 * dir, 0, dir); c.restore(); };
// which page this is: soft on the first, orange once turned
const count = (c, d, x, y) => word(c, d.page === d.own ? "지난" : d.page + 1 + "/" + d.own, x, y + 4.4, 12.5, d.page ? T.hot : T.soft, "center", 38);
const flip = (c, d, x, y, gap) => { if (d.pages > 1) { knob(c, x - gap, y, -1); knob(c, x, y, 1); count(c, d, x - gap / 2, y); } };
const bg = (c, w, h, d) => { T = d.night ? NIGHT : LIGHT; c.fillStyle = T.ground; c.fillRect(-44, -44, w + 88, h + 88); if (T.net) network(c, w, h); };
// the rest of the night's network, faint, clear of the words
function network(c, w, h) {
  [[[-14, 13], [w * 0.3, 13], [w * 0.3 + 30, -17]], [[w * 0.52, -14], [w * 0.52 + 27, 13], [w + 14, 13]], [[w - 7, -10], [w - 7, h + 14]]].forEach(p => track(c, p, T.net, 5, 12));
  [[w * 0.12, 13], [w - 7, 13]].forEach(p => { disc(c, p[0], p[1], 5, "#33456F"); disc(c, p[0], p[1], 2.5, T.ground); });
}
const LIGHT = { ground: GROUND, line: "#DE6A41", side: "#A2401F", ring: "#2A1B15", hole: "#FFFFFF", ink: "#2A1B15", soft: "#806656", date: "#BD4A25", hot: "#C24A22", river: "#BBD9DC", crest: "#8FBFC6", onRiver: "#2F5560", deep: "#A6CCD1", chip: "#EFDFC6", chipInk: "#6A4F40", net: "", tag: "#2A1B15", tagInk: "#FFF6E9" };
const NIGHT = { ground: "#101B33", line: "#F07A4F", side: "#A9482A", ring: "#FFF6E9", hole: "#101B33", ink: "#FFF6E9", soft: "#A3B0D0", date: "#FFA680", hot: "#FF9468", river: "#1D4068", crest: "#3B6FA3", onRiver: "#C9DBF0", deep: "#275582", chip: "#26375F", chipInk: "#CBD6EE", net: "#1C2A4C", tag: "#FFF6E9", tagInk: "#101B33" };
let T = LIGHT;
const rings = (c, x, y, ...a) => { for (let i = 0; i < a.length; i += 2) disc(c, x, y, a[i], a[i + 1]); };
// the next stop: the letter of its country in an orange ring, thick on the day itself
// the line is cut from thick paper: a soft shadow, its edge to the lower right, then the flat top
const EDGE = 1.9, soften = (c, blur, y, a) => { c.shadowColor = `rgba(${T.net ? "0,0,0" : "70,32,12"},${a})`; c.shadowBlur = blur; c.shadowOffsetX = 0.8; c.shadowOffsetY = y; };
const side = f => (f === T.line ? T.side : f === CR ? "#D9C7AC" : f === T.ring && !T.net ? "#0F0805" : "#0A1122");
const track = (c, p, color, lw, r = 16) => { if (color !== T.line) return band(c, p, color, lw, r); c.save(); c.translate(EDGE * 0.42, EDGE); soften(c, 4, 2, T.net ? 0.5 : 0.26); band(c, p, T.side, lw, r); c.restore(); c.save(); c.translate(EDGE * 0.21, EDGE / 2); band(c, p, T.side, lw, r); c.restore(); band(c, p, color, lw, r); };
// a round of the same paper, laid on the line
const raised = (c, x, y, r, f) => { const e = r > 12 ? 1.7 : 1.2; c.save(); if (r > 12) soften(c, 3.5, 1.6, T.net ? 0.55 : 0.32); disc(c, x + e * 0.42, y + e, r, side(f)); c.restore(); disc(c, x + e * 0.2, y + e / 2, r, side(f)); disc(c, x, y, r, f); };
// a hole punched in it: the upper rim throws a thin shade
const punched = (c, x, y, r, f) => { disc(c, x, y, r, T.net && f !== CR ? "#050A17" : "#C9B295"); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); const q = r > 10 ? 0.45 : 1; disc(c, x + r * 0.1 * q, y + r * 0.24 * q, r, f); c.restore(); };
const nextStop = (c, x, y, code, now) => { const s = letters(code), r = now ? 19.5 : 18; raised(c, x, y, r, T.line); punched(c, x, y, now ? 13.6 : 14, CR); if (s) word(c, s, x, y + (s.length > 1 ? 4.6 : 6), s.length > 1 ? 13 : 17, "#2A1B15", "center", 25, 800); else rings(c, x, y, 11, T.line, 7.6, CR); };
const dotStop = (c, x, y, now) => (now ? rings(c, x, y, 9.6, T.line, 7.2, CR, 4, T.line) : punched(c, x, y, 4.2, CR));
// today is a train of the same paper that runs along the line: its edge below, a lit upper rim, the stripe in the line's color
const body = (c, d) => { c.beginPath(); c.moveTo(-10, -8 + d); c.lineTo(5, -8 + d); c.quadraticCurveTo(11.5, -7.4 + d, 12.8, 2 + d); c.quadraticCurveTo(13, 6.4 + d, 9.2, 6.4 + d); c.lineTo(-10, 6.4 + d); c.quadraticCurveTo(-13, 6.4 + d, -13, 3.6 + d); c.lineTo(-13, -5 + d); c.quadraticCurveTo(-13, -8 + d, -10, -8 + d); c.closePath(); };
const fade = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const TRAIN = { day: ["#7A5C4C", "#4A3429", "#2A1B15", "#130A06", "#FFFCF6", "#DFCFB6", "#F08A5E"], night: ["#FFFFFF", "#FFF6E9", "#E9D9C2", "#B49A7C", "#1A2747", "#3B4F80", "#F07A4F"] };
const todayStop = (c, x, y, tilt) => {
  const [rim, top, low, edge, glass, shine, stripe] = TRAIN[T.net ? "night" : "day"]; c.save(); c.translate(x, y - 1); if (tilt) c.rotate((tilt * Math.PI) / 4);
  c.fillStyle = edge; body(c, 2); c.fill(); c.fillStyle = edge; body(c, 1); c.fill(); c.fillStyle = fade(c, -8, 6.4, top, low); body(c, 0); c.fill();
  c.save(); body(c, 0); c.clip(); c.strokeStyle = rim; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-13, -8); c.lineTo(5, -8); c.quadraticCurveTo(11.5, -7.4, 12.8, 2); c.stroke(); c.fillStyle = stripe; c.fillRect(-13, 2.7, 26, 1.8); c.restore();
  c.fillStyle = fade(c, -5, -1.5, shine, glass); [-10.2, -4.6].forEach(p => { c.beginPath(); c.roundRect(p, -4.9, 4.4, 5, 1.1); c.fill(); });
  c.beginPath(); c.moveTo(1.2, -4.9); c.lineTo(5, -4.9); c.quadraticCurveTo(8.4, -4.2, 9.3, 0.1); c.lineTo(1.2, 0.1); c.closePath(); c.fill(); c.restore();
};
// the same train from right above, for where the line runs down: a lead car with a long nose and the car behind it, each turned as the line turns
const shell = (c, lead) => { c.beginPath(); if (lead) { c.moveTo(-5, -9); c.lineTo(5, -9); c.quadraticCurveTo(6.6, -9, 6.6, -7.2); c.lineTo(6.6, 1.5); c.bezierCurveTo(6.6, 7, 4, 11.4, 0, 11.4); c.bezierCurveTo(-4, 11.4, -6.6, 7, -6.6, 1.5); c.lineTo(-6.6, -7.2); c.quadraticCurveTo(-6.6, -9, -5, -9); } else c.roundRect(-6.6, -8.5, 13.2, 17, 2); c.closePath(); };
const car = (c, x, y, turn, lead) => {
  const night = !!T.net, [rim, top, low, edge, glass, shine, stripe] = TRAIN[night ? "night" : "day"], at = (dx, dy, f) => { c.save(); c.translate(x + dx, y + dy); c.rotate(turn); f(); c.restore(); };
  at(0.8, 1.9, () => { c.fillStyle = edge; shell(c, lead); c.fill(); }); at(0.5, 1, () => { c.fillStyle = edge; shell(c, lead); c.fill(); });
  at(0, 0, () => {
    const g = c.createLinearGradient(-6.6, 0, 6.6, 0); g.addColorStop(0, low); g.addColorStop(0.5, night ? "#FFFFFF" : "#6B4E40"); g.addColorStop(1, low); c.fillStyle = g; shell(c, lead); c.fill();
    // the line's color runs along both sides and meets at the nose
    c.save(); shell(c, lead); c.clip(); c.strokeStyle = stripe; c.lineWidth = 4; shell(c, lead); c.stroke(); if (!lead) { c.fillStyle = g; c.fillRect(-4.6, -9, 9.2, 18); } else { c.fillStyle = g; c.fillRect(-4.6, -9.5, 9.2, 3); } c.strokeStyle = night ? rim : low; c.lineWidth = 1.5; shell(c, lead); c.stroke(); c.restore();
    const box = (w, t, h, f) => { c.fillStyle = f; c.beginPath(); c.roundRect(-w, t, 2 * w, h, 1); c.fill(); }, vent = night ? "#CDBB9E" : "#1C110C";
    if (lead) { box(2.7, -6.4, 5, vent); c.fillStyle = glass; c.beginPath(); c.moveTo(-4, 2.6); c.quadraticCurveTo(0, 0.9, 4, 2.6); c.quadraticCurveTo(3.9, 5, 2.7, 6.7); c.quadraticCurveTo(0, 7.7, -2.7, 6.7); c.quadraticCurveTo(-3.9, 5, -4, 2.6); c.closePath(); c.fill(); }
    else { box(2.7, -5.8, 4.6, vent); box(2.7, 1.2, 4.6, vent); }
  });
};
// the quarter turn of the line from level to down: it leaves the level line at (x, y)
const curve = (x, y, r) => Array.from({ length: 13 }, (_, i) => [x + r * Math.sin((i * Math.PI) / 24), y + r * (1 - Math.cos((i * Math.PI) / 24))]);
// the cars stand on the line p at the distance s from its start, or from its end if s is below 0
const topTrain = (c, p, s, n = 2) => {
  if (s < 0) s += p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
  const on = q => { let i = 1, l = 0; for (; i < p.length; i++) { l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (q <= l || i === p.length - 1) break; q -= l; } const a = p[i - 1], b = p[i]; return [a[0] + ((b[0] - a[0]) * q) / l, a[1] + ((b[1] - a[1]) * q) / l]; };
  for (let k = n - 1; k >= 0; k--) { const m = s - k * 20.3, a = on(m - 6), b = on(m + 6), dx = b[0] - a[0], dy = b[1] - a[1]; car(c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.atan2(-dx, dy), !k); if (k) { const j = on(m + 10); disc(c, j[0], j[1], 2.6, T.net ? "#8C7A60" : "#0B0604"); } }
};
// on the day itself the train comes in just before the flag: from the side on a level line, from above where the line runs down
const pullIn = (c, d, x, y, at) => { if (d.dday && d.gone === undefined) at ? topTrain(c, [...at, [x, y]], -28.5) : todayStop(c, x - 22, y, 0); };
// on the page of past results the train stands between what is out and what comes next: gone counts the results below the big stop
const stand = (c, d, x, y, pitch, at) => { if (d.gone !== undefined) car(c, ...(d.gone ? [x, y + (d.gone - 0.5) * pitch - 1, 0] : at), true); };
// the small country tag in the list
const chip = (c, x, y, code) => { const s = letters(code); if (!s) return; const w = s.length > 1 ? 30 : 20; c.fillStyle = T.tag; c.beginPath(); c.roundRect(x - w / 2, y - 9, w, 18, 5); c.fill(); word(c, s, x, y + 4.7, 13, T.tagInk, "center", w - 3, 800); };
const MAKER = "created by 유건호";
// today's stop walks along the line to the next event: 14 days or more away it stands at the start, 1 day away beside the stop
function today(c, d, y, x0, x1, bend = 0, R = 1) {
  const far = Math.min(14, Math.max(1, d.left)), way = (x1 - x0 + bend * 1.414) * (1 - (far - 1) / 13), flat = Math.min(way, x1 - x0), dip = (way - flat) / 1.414, x = x0 + flat + dip, cy = y + dip, goes = d.left > 0;
  if (goes) dip > 3 ? topTrain(c, [[x0 - 60, y], ...curve(x1 + 2, y, R), [x1 + 2 + R, y + R + 40]], x1 + 60 - x0 + dip * 1.414) : todayStop(c, x, cy);
  if (d.late) word(c, d.late, 17, y + 24, 13, T.date, "left", 60);
  else if (d.hit) word(c, d.label || "발표됨", 17, y + 24, 13, T.soft, "left", 80);
  else if (goes) word(c, "오늘", dip > 3 ? x1 - 11 + R * Math.sin((dip * 1.414) / R) : Math.max(17, x - 13), dip > 3 ? y + 15 + R * (1 - Math.cos((dip * 1.414) / R)) : y + 24, 13, T.soft, dip > 3 ? "right" : "left", 40);
}
const heroInk = d => (d.key || d.hit || d.dday ? T.hot : T.ink);
const wide_ = (c, t, f) => { c.font = f; return c.measureText(t).width; };
// the forecast in a small chip: (x, y) is its left edge and middle
const pill = (c, t, x, y, max, size = 13) => { if (!t) return; const h = size + 4, p = 7; if (wide_(c, t, `700 ${size}px sans-serif`) + 2 * p > max + 2) t = t.replace(/^예상 /, ""); const w = Math.min(max, wide_(c, t, `700 ${size}px sans-serif`) + 2 * p); c.fillStyle = T.chip; c.beginPath(); c.roundRect(x, y - h / 2, w, h, h / 2); c.fill(); word(c, t, x + w / 2, y + size * 0.36, size, T.chipInk, "center", w - 6); };
// the line under a name: its date and kind, or the date and the forecast
const metaLine = (c, d, x, y, max, long) => { let m = d.hit ? "" : d.sub ? (long ? d.when : d.span) : long ? [d.when, d.kind].filter(Boolean).join(" · ") : d.when; if (m && d.sub && wide_(c, m, "600 13px sans-serif") + wide_(c, d.sub, "700 13px sans-serif") + 21 > max + 2) m = m.split("~")[0]; if (m) word(c, m, x, y, 13, T.soft, "left", max, 600); const a = m ? Math.min(max, wide_(c, m, "600 13px sans-serif")) + 7 : 0; if (max - a > 34) pill(c, d.sub, x + a, y - 4.7, max - a); };
// what came out, then the forecast, under the name of a stop
const result = (c, r, x, y, max) => { const v = r.hit ? Math.min(max, wide_(c, r.value, "800 13px sans-serif")) + 7 : 0; if (r.hit) word(c, r.value, x, y + 4.7, 13, T.hot, "left", max, 800); if (max - v > 40) pill(c, r.note, x + v, y, max - v, 12.5); };

function small(c, w, h, d) {
  bg(c, w, h, d); const low = h - 162, X = 136, cy = 78 + low * 0.4;
  track(c, [[-44, 34], [X, 34], [X, h + 44]], T.line, 12, 44); today(c, d, 34, 26, X - 46, 18, 44); nextStop(c, X, cy + 6, d.cc, d.dday); pullIn(c, d, X, cy + 6, [[0, 34], ...curve(X - 44, 34, 44)]); if (d.pages > 1) { dotStop(c, X, h - 28, false); knob(c, w - 27, 27, 1); }
  word(c, d.n, 16, h - 55, 42, heroInk(d), "left", 98, 800); word(c, d.short, 17, h - 34, 15, d.key ? T.hot : T.ink, "left", 104); metaLine(c, d, 17, h - 16, 110);
}
function wide(c, w, h, d) {
  bg(c, w, h, d); const X = 171, last = d.rows[2], roomy = (h - 102) / 2 > 34, foot = roomy && (last?.note || last?.hit) ? 34 : 24, gap = Math.min(40, (h - 68 - foot) / 2), y0 = h - foot - 2 * gap;
  track(c, [[-44, 34], [X, 34], [X, h + 44]], T.line, 12, 22); today(c, d, 34, 28, 79); nextStop(c, 110, 34, d.cc, d.dday); pullIn(c, d, 110, 34); flip(c, d, w - 34, 34, 70);
  word(c, d.n, 16, h - 56, 44, heroInk(d), "left", 145, 800); word(c, d.name, 17, h - 34, 15, d.key ? T.hot : T.ink, "left", 145); metaLine(c, d, 17, h - 15, 145, 1);
  d.rows.slice(0, 3).forEach((r, i) => { const y = y0 + i * gap, more = roomy && (r.hit || r.note), nw = wide_(c, r.short, "700 13px sans-serif"), val = !more && r.hit ? r.value.replace(/^발표 /, "").replace("공개", "") : "", up = more ? -8 : 0; dotStop(c, X, y, r.now); chip(c, 195.5, y + up, r.cc); word(c, r.date, 210, y + 5 + up, 13, T.date, "left", 36, 800); word(c, r.short, 248, y + 5 + up, wide_(c, r.short, "700 14px sans-serif") > w - 264 ? 13 : 14, r.key ? T.hot : T.ink, "left", w - 264); if (more) result(c, r, 187, y + 9.5, w - 16 - 187); if (val) word(c, val, 248 + Math.min(nw, 48) + 4, y + 5, 12.5, T.hot, "left", w - 10 - 252 - Math.min(nw, 48), 800); });
  stand(c, d, X, y0, gap, [X - 6.4, 40.4, -0.79]);
}
// small's stop on top, then the line turns back and runs down the later ones
function tall(c, w, h, d) {
  bg(c, w, h, d); const X = 136, Y = 190, n = d.rows.length, gap = n > 1 ? Math.min(44, (h - 26 - 222) / (n - 1)) : 0;
  track(c, [[-44, 34], [X, 34], [X, 110]], T.line, 12, 44); track(c, [[X, 100], [X, Y], [26, Y], [26, h + 44]], T.line, 12, 26); today(c, d, 34, 26, X - 46, 18, 44); nextStop(c, X, 86, d.cc, d.dday); pullIn(c, d, X, 86, [[0, 34], ...curve(X - 44, 34, 44)]); if (d.pages > 1) { knob(c, w - 27, 27, 1); count(c, d, w - 32, 205); }
  word(c, d.n, 16, 112, 42, heroInk(d), "left", 98, 800); word(c, d.short, 17, 134, 15, d.key ? T.hot : T.ink, "left", 104); metaLine(c, d, 17, 153, 108);
  d.rows.forEach((r, i) => { const y = 224 + i * gap; dotStop(c, 26, y, r.now); word(c, r.date, 41, y + 5, 13, T.date, "left", 35, 800); word(c, r.short, 79, y + 5, 14, r.key ? T.hot : T.ink, "left", w - 16 - 79); });
  stand(c, d, 26, 224, gap, [33.6, 197.6, 0.79]);
}
function large(c, w, h, d) {
  bg(c, w, h, d); river(c, w, h - 78, 78, d); const n = d.rows.length, gap = n > 1 ? Math.min(42, (h - 98 - 166) / (n - 1)) : 0;
  track(c, [[-44, 32], [312, 32], [312, 130], [34, 130], [34, h + 44]], T.line, 12, 26); today(c, d, 32, 28, 278); nextStop(c, 310, 80, d.cc, d.dday); pullIn(c, d, 310, 80, [[0, 32], ...curve(286, 32, 26)]); flip(c, d, 270, 107, 70);
  word(c, d.n, 16, 97, 45, heroInk(d), "left", 108, 800); const l = lines(c, d.name, 16, 161); l.forEach((s, i) => word(c, s, 136, 97 - (l.length < 2 ? 17 : 29) + i * 18, 16, d.key ? T.hot : T.ink, "left", 147)); metaLine(c, d, 17, 117, 176, 1);
  d.rows.forEach((r, i) => { const y = 166 + i * gap, up = r.note || r.hit ? -6 : 0; dotStop(c, 34, y, r.now); chip(c, 59, y + up, r.cc); word(c, r.date, 75, y + 5 + up, 13.5, T.date, "left", 38, 800); word(c, wide_(c, r.name, "700 14px sans-serif") > 1.08 * (w - 64 - 118) ? r.name.replace(/ \([^)]*\)$/, "") : r.name, 118, y + 5 + up, 14, r.key ? T.hot : T.ink, "left", w - 64 - 118); if (r.note || r.hit) result(c, r, 117, y + 12, 165); word(c, r.dn, w - 17, y + 5, 13, T.soft, "right", 44, 600); });
  stand(c, d, 34, 166, gap, [41.6, 137.6, 0.79]);
}
function flat(c, w, h, d) {
  bg(c, w, h, d); track(c, [[-44, 22], [w / 2, 22], [w + 44, 22]], T.line, 10); nextStop(c, 150, 24, d.cc, d.dday); pullIn(c, d, 150, 23); if (d.left > 0) { const x = 26 + 88 * (1 - (Math.min(14, Math.max(1, d.left)) - 1) / 13); todayStop(c, x, 22); }
  word(c, d.n, 16, 78, 38, heroInk(d), "left", 92, 800); word(c, d.short, 116, 62, 15, d.key ? T.hot : T.ink, "left", 88); metaLine(c, d, 116, 80, 88); if (d.pages > 1) knob(c, w - 34, 62, 1);
}
// a small surfer of paper rides the water where today is: early in the month at the left of its name, late at the right; the board tilts with the wave
function surfer(c, P, at, s) {
  const i = Math.max(0, P.findIndex((p, k) => k && p[0] >= at) - 1), a = P[i], b = P[i + 1], m = (a[0] + b[0]) / 2, of = (t, p, q, r, u) => (1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * q + 3 * (1 - t) * t * t * r + t ** 3 * u;
  let lo = 0, hi = 1; for (let k = 0; k < 24; k++) { const t = (lo + hi) / 2; if (of(t, a[0], m, m, b[0]) < at) lo = t; else hi = t; }
  const y = t => of(t, a[1], a[1], b[1], b[1]), x = t => of(t, a[0], m, m, b[0]), t0 = Math.max(0, lo - 0.05), t1 = Math.min(1, lo + 0.05), lean = Math.max(-0.4, Math.min(0.4, Math.atan2(y(t1) - y(t0), x(t1) - x(t0))));
  const limb = (w, f, ...p) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(p[0], p[1]); for (let k = 2; k < p.length; k += 2) c.lineTo(p[k], p[k + 1]); c.stroke(); };
  c.save(); c.translate(at, y(lo) - 0.6 * s); c.rotate(lean - 0.07); c.scale(s, s); c.lineCap = "round"; c.lineJoin = "round";
  // the spray behind, the board (its edge, then its top), the rider
  [[-13.6, -2.8, 1], [-15.8, -4.9, 0.8], [-12.6, -5.8, 0.6]].forEach(p => disc(c, ...p, T.crest));
  const board = (d, f) => { c.fillStyle = f; c.beginPath(); c.moveTo(-11, d - 1.2); c.quadraticCurveTo(0, d + 3.4, 9, d + 0.2); c.quadraticCurveTo(11.6, d - 1, 12.6, d - 3); c.quadraticCurveTo(6, d - 1.2, -11, d - 1.2); c.closePath(); c.fill(); };
  board(0.9, T.side); board(0, T.line);
  limb(2.5, T.ring, -5.2, -2, -5.4, -5.2, -1.6, -6.8); limb(2.5, T.ring, 4.4, -1.8, 4, -5.4, -1.2, -7); limb(3.2, T.ring, -1.2, -7.4, 1, -11); limb(1.8, T.ring, 0.8, -11.2, 5, -9.8, 7.6, -11); limb(1.8, T.ring, 0.6, -11.2, -3.4, -11.4, -5.4, -13.4);
  disc(c, 2.7, -14.6, 2.3, T.ring); c.restore();
}
// the river: the month that is on show stands in darker water, its name on a tab. The higher the water, the more rate decisions in that month (FOMC and the Bank of Korea count double). No numbers: they read as an indicator's value
function river(c, w, y, h, d) {
  if (!d.months.length) return;
  const x0 = 58, cw = (w - 12 - x0) / d.months.length, top = Math.max(...d.months.map(m => m.n), 1), up = m => y + h - 46 - (m.n / top) * (h - (h > 90 ? 54 : 57)), X = i => x0 + cw * (i + 0.5), P = [[-44, up(d.months[0]) + 4], ...d.months.map((m, i) => [X(i), up(m)]), [w + 44, up(d.months.at(-1)) + 3]];
  c.beginPath(); c.moveTo(-44, y + h + 44); c.lineTo(...P[0]); for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], m = (a[0] + b[0]) / 2; c.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } c.lineTo(w + 44, y + h + 44); c.closePath(); c.fillStyle = T.river; c.fill();
  c.save(); c.clip(); c.fillStyle = T.deep; c.fillRect(X(d.sel) - cw / 2, y - 20, cw, h + 64); c.restore();
  c.strokeStyle = T.crest; c.lineWidth = 2; c.beginPath(); c.moveTo(...P[0]); for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], m = (a[0] + b[0]) / 2; c.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } c.stroke();
  surfer(c, P, x0 + cw * d.surf, h > 90 ? 1.15 : 0.92);
  d.months.forEach((m, i) => { const at = y + h - 17, on = i === d.sel; if (on) { c.fillStyle = T.onRiver; c.beginPath(); c.roundRect(X(i) - 18, at - 13.4, 36, 18, 9); c.fill(); } word(c, m.m, X(i), at, 12, on ? T.ground : T.onRiver, "center", cw - 2, on ? 800 : 600); });
  // the maker's imprint, in the water at the right edge, in line with the days left
  word(c, MAKER, w - 17, Math.max(Math.max(...d.months.slice(-3).map(up)) + 14, y + h - (h > 90 ? 44 : 35)), 12, T.onRiver, "right", 3 * cw, 600);
}

function places(frame, w, h, d) {
  const water = frame === "large" ? d.months.map((m, i) => ({ name: "pick", index: i, x: 58 + ((w - 70) / 6) * i, y: h - 56, w: (w - 70) / 6, h: 48 })) : [];
  if (d.pages < 2) return water;
  if (frame === "small" || frame === "tall") return [{ name: "next", x: w - 58, y: 10, w: 48, h: 48 }];
  if (frame === "flat") return [{ name: "next", x: w - 58, y: 38, w: 48, h: 48 }];
  const [x, y] = frame === "wide" ? [w - 58, 10] : [246, 84];
  return [{ name: "next", x, y, w: 48, h: 48 }, { name: "prev", x: x - 70, y, w: 48, h: 48 }, ...water];
}
