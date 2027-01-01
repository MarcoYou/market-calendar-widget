// 마켓 캘린더 위젯 · Copyright (c) 2026 유건호 (MarcoYou) · MIT License · https://github.com/MarcoYou/market-calendar-widget
// A subway map on paper: the line runs from today to the next event (the big stop) and on to the ones after it.
// The next stop holds the flag of its country; the later stops are dots inside the line, with a small flag beside the date.
// By day it is printed on warm paper, by night the same map glows on navy with the rest of the network faint behind it.
// The river at the foot is as high as each month has events.
const GROUND = "#FBF2E2";
const star = (c, x, y, r, a = -Math.PI / 2) => { c.beginPath(); for (let i = 0; i < 10; i++) { const q = i % 2 ? r * 0.382 : r, t = a + (i * Math.PI) / 5; c.lineTo(x + q * Math.cos(t), y + q * Math.sin(t)); } c.closePath(); c.fill(); };
const box = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
const CR = "#FFFCF6", P = { red: "#CF3B32", blue: "#2B4680", ink: "#2A1B15", white: CR, gold: "#F6C04A", globe: "#4C949D" };
const dot = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const dots = (c, r, list, f = P.white) => { c.fillStyle = f; list.forEach(p => dot(c, p[0], p[1], r)); };
const ln = (c, x1, y1, x2, y2, w, f) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
const taegeuk = (c, R) => { c.save(); c.rotate(Math.atan(2 / 3)); const h = (x, q, a, b, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, 0, q, a, b); c.fill(); }; h(0, R, 0, 7, P.blue); h(0, R, Math.PI, 2 * Math.PI, P.red); h(-R / 2, R / 2, 0, 7, P.red); h(R / 2, R / 2, 0, 7, P.blue); c.restore(); };
// simplified flags: X is half the width, 1 for the round one in the next stop, 1.5 for the small one in the list; half the height is 1
const FLAGS = {
  US(c, X) { for (let i = 0; i < 7; i++) box(c, -X, -1 + (i * 2) / 7, 2 * X, 2 / 7 + 0.01, i % 2 ? P.white : P.red); const w = X * 0.9 + 0.1; box(c, -X, -1, w, 8 / 7, P.blue); if (X > 1) dots(c, 0.12, [0, 1, 2].flatMap(i => [0, 1].map(j => [-X + (w * (i + 0.5)) / 3, -1 + (8 / 7) * (j + 0.5) / 2]))); else dots(c, 0.105, [[-0.64, -0.34], [-0.4, -0.62], [-0.4, -0.1], [-0.14, -0.72], [-0.14, -0.34]]); },
  KR(c, X) { box(c, -X, -1, 2 * X, 2, P.white); taegeuk(c, X > 1 ? 0.54 : 0.52); const at = X > 1 ? 0.88 : 0.68; [[-1, -1], [1, 1], [1, -1], [-1, 1]].forEach(([a, b]) => { c.save(); c.rotate(X > 1 ? Math.atan2(b * 2, a * 3) : Math.atan2(b * 0.78, a)); c.fillStyle = P.ink; c.fillRect(at, X > 1 ? -0.26 : -0.2, X > 1 ? 0.26 : 0.17, X > 1 ? 0.52 : 0.4); c.restore(); }); },
  JP(c, X) { box(c, -X, -1, 2 * X, 2, P.white); dots(c, 0.58, [[0, 0]], P.red); },
  EU(c, X) { box(c, -X, -1, 2 * X, 2, P.blue); dots(c, X > 1 ? 0.12 : 0.105, Array.from({ length: X > 1 ? 8 : 10 }, (_, i, n = X > 1 ? 8 : 10) => [0.61 * Math.sin((i * 2 * Math.PI) / n), -0.61 * Math.cos((i * 2 * Math.PI) / n)]), P.gold); },
  GB(c, X) { box(c, -X, -1, 2 * X, 2, P.blue); ln(c, -X, -1, X, 1, 0.28, P.white); ln(c, -X, 1, X, -1, 0.28, P.white); ln(c, 0, -1, 0, 1, 0.68, P.white); ln(c, -X, 0, X, 0, 0.68, P.white); ln(c, 0, -1, 0, 1, 0.37, P.red); ln(c, -X, 0, X, 0, 0.37, P.red); },
  CN(c, X) { box(c, -X, -1, 2 * X, 2, P.red); c.fillStyle = P.gold; const o = X > 1 ? -0.53 : 0; star(c, -0.22 + o, X > 1 ? -0.18 : -0.04, 0.52); dots(c, 0.1, [[0.4, -0.52], [0.6, -0.16], [0.44, 0.24]].map(p => [p[0] + o, p[1] - (X > 1 ? 0.14 : 0)]), P.gold); },
  FR(c, X) { box(c, -X, -1, X * 0.67, 2, P.blue); box(c, -X * 0.34, -1, X * 0.68, 2, P.white); box(c, X * 0.34, -1, X * 0.67, 2, P.red); },
  TW(c, X) { box(c, -X, -1, 2 * X, 2, P.red); box(c, -X, -1, X + 0.03, 1.04, P.blue); dots(c, 0.25, [[X > 1 ? -0.75 : -0.38, X > 1 ? -0.47 : -0.38]]); },
  GLOBAL(c, X) { box(c, -X, -1, 2 * X, 2, P.globe); c.strokeStyle = P.white; c.lineWidth = 0.13; const r = X > 1 ? 0.68 : 1; c.beginPath(); if (X > 1) c.arc(0, 0, r, 0, 7); c.moveTo(-r, 0); c.lineTo(r, 0); c.moveTo(r * 0.46, 0); c.ellipse(0, 0, r * 0.46, r, 0, 0, 7); c.stroke(); },
};
// paints one flag, or two split by a slant ("US,CN"), into the shape that is clipped already
const flag = (c, x, y, k, X, code) => { const two = code.split(","); c.translate(x, y); c.scale(k, k); (FLAGS[two[0]] ?? FLAGS.GLOBAL)(c, X); if (two[1]) { c.beginPath(); c.moveTo(0.6, -1.1); c.lineTo(X + 0.1, -1.1); c.lineTo(X + 0.1, 1.1); c.lineTo(-0.6, 1.1); c.closePath(); c.clip(); c.translate(0.2 * X, 0); (FLAGS[two[1]] ?? FLAGS.GLOBAL)(c, X); } };
// the small flag in the list
const chip = (c, x, y, h, code) => { if (!code) return; const w = h * 1.5, shape = () => { c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 2.6); }; c.save(); shape(); c.clip(); flag(c, x, y, h / 2, 1.5, code); c.restore(); if (!T.net) { c.strokeStyle = "rgba(42,27,21,0.22)"; c.lineWidth = 0.8; shape(); c.stroke(); } };
const rings = (c, x, y, ...a) => { for (let i = 0; i < a.length; i += 2) disc(c, x, y, a[i], a[i + 1]); };
// the next stop: the flag in an orange ring, thick on the day itself
const nextStop = (c, x, y, code, now) => { if (!code) return rings(c, x, y, 17, T.line, 14, CR, 11, T.line, 7.6, CR); raised(c, x, y, now ? 18.6 : 17, T.line); punched(c, x, y, now ? 13.6 : 14.3, CR); const r = now ? 12.5 : 12.9; c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); flag(c, x, y, r, 1, code); c.restore(); };
// a later stop: a dot inside the line; a target when it is today's too
const dotStop = (c, x, y, now) => (now ? rings(c, x, y, 9.6, T.line, 7.2, CR, 4, T.line) : punched(c, x, y, 4.2, CR));
// today is a train of the same paper that runs along the line: its edge below, a lit upper rim, the stripe in the line's color
const body = (c, d) => { c.beginPath(); c.moveTo(-10, -8 + d); c.lineTo(5, -8 + d); c.quadraticCurveTo(11.5, -7.4 + d, 12.8, 2 + d); c.quadraticCurveTo(13, 6.4 + d, 9.2, 6.4 + d); c.lineTo(-10, 6.4 + d); c.quadraticCurveTo(-13, 6.4 + d, -13, 3.6 + d); c.lineTo(-13, -5 + d); c.quadraticCurveTo(-13, -8 + d, -10, -8 + d); c.closePath(); };
const fade = (c, y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const TRAIN = { day: ["#7A5C4C", "#4A3429", "#2A1B15", "#130A06", "#FFFCF6", "#DFCFB6", "#F08A5E"], night: ["#FFFFFF", "#FFF6E9", "#E9D9C2", "#B49A7C", "#1A2747", "#3B4F80", "#F07A4F"] };
const todayStop = (c, x, y, tilt) => {
  const [rim, top, low, edge, glass, shine, stripe] = TRAIN[T.net ? "night" : "day"]; c.save(); c.translate(x, y - 1); if (tilt) c.rotate((tilt * Math.PI) / 4);
  c.save(); soften(c, 3.5, 1.8, T.net ? 0.55 : 0.36); c.fillStyle = edge; body(c, 2); c.fill(); c.restore(); c.fillStyle = edge; body(c, 1); c.fill(); c.fillStyle = fade(c, -8, 6.4, top, low); body(c, 0); c.fill();
  c.save(); body(c, 0); c.clip(); c.strokeStyle = rim; c.lineWidth = 1.8; c.beginPath(); c.moveTo(-13, -8); c.lineTo(5, -8); c.quadraticCurveTo(11.5, -7.4, 12.8, 2); c.stroke(); c.fillStyle = stripe; c.fillRect(-13, 2.7, 26, 1.8); c.restore();
  c.fillStyle = fade(c, -5, -1.5, shine, glass); [-10.2, -4.6].forEach(p => { c.beginPath(); c.roundRect(p, -4.9, 4.4, 5, 1.1); c.fill(); });
  c.beginPath(); c.moveTo(1.2, -4.9); c.lineTo(5, -4.9); c.quadraticCurveTo(8.4, -4.2, 9.3, 0.1); c.lineTo(1.2, 0.1); c.closePath(); c.fill(); c.restore();
};
// the same train from right above, for where the line runs down: a lead car with a long nose and the car behind it, each turned as the line turns
const shell = (c, lead) => { c.beginPath(); if (lead) { c.moveTo(-5, -9); c.lineTo(5, -9); c.quadraticCurveTo(6.6, -9, 6.6, -7.2); c.lineTo(6.6, 1.5); c.bezierCurveTo(6.6, 7, 4, 11.4, 0, 11.4); c.bezierCurveTo(-4, 11.4, -6.6, 7, -6.6, 1.5); c.lineTo(-6.6, -7.2); c.quadraticCurveTo(-6.6, -9, -5, -9); } else c.roundRect(-6.6, -8.5, 13.2, 17, 2); c.closePath(); };
const car = (c, x, y, turn, lead) => {
  const night = !!T.net, [rim, top, low, edge, glass, shine, stripe] = TRAIN[night ? "night" : "day"], at = (dx, dy, f) => { c.save(); c.translate(x + dx, y + dy); c.rotate(turn); f(); c.restore(); };
  c.save(); soften(c, 3.5, 1.8, night ? 0.55 : 0.36); at(0.8, 1.8, () => { c.fillStyle = edge; shell(c, lead); c.fill(); }); c.restore(); at(0.5, 1, () => { c.fillStyle = edge; shell(c, lead); c.fill(); });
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
const pullIn = (c, d, x, y, at) => { if (d.now && d.gone === undefined) at ? topTrain(c, [...at, [x, y]], -28.5) : todayStop(c, x - 17, y, 0); };
// on the page of past results the train stands between what is out and what comes next: gone counts the results below the big stop
const stand = (c, d, x, y, pitch, at) => { if (d.gone !== undefined) car(c, ...(d.gone ? [x, y + (d.gone - 0.5) * pitch - 1, 0] : at), true); };
const MAKER = "created by 유건호";
const LIGHT = { ground: GROUND, line: "#DE6A41", side: "#A2401F", ring: "#2A1B15", hole: "#FFFFFF", ink: "#2A1B15", soft: "#806656", date: "#BD4A25", hot: "#C24A22", river: "#BBD9DC", crest: "#8FBFC6", onRiver: "#2F5560", deep: "#A6CCD1", chip: "#EFDFC6", chipInk: "#6A4F40", net: "" };
const NIGHT = { ground: "#101B33", line: "#F07A4F", side: "#A9482A", ring: "#FFF6E9", hole: "#101B33", ink: "#FFF6E9", soft: "#A3B0D0", date: "#FFA680", hot: "#FF9468", river: "#1D4068", crest: "#3B6FA3", onRiver: "#C9DBF0", deep: "#275582", chip: "#26375F", chipInk: "#CBD6EE", net: "#1C2A4C" };
let T = LIGHT;
const late = d => d.title === "갱신 지연";
// the train runs along the line to the next event: 14 days or more away it stands at the start, 1 day away beside the flag
function today(c, d, y, x0, x1, bend = 0, R = 1) {
  const far = Math.min(14, Math.max(1, d.left)), way = (x1 - x0 + bend * 1.414) * (1 - (far - 1) / 13), flat = Math.min(way, x1 - x0), dip = (way - flat) / 1.414, x = x0 + flat + dip, cy = y + dip, goes = d.left > 0;
  if (goes) dip > 3 ? topTrain(c, [[x0 - 60, y], ...curve(x1 + 2, y, R), [x1 + 2 + R, y + R + 40]], x1 + 60 - x0 + dip * 1.414) : todayStop(c, x, cy);
  if (late(d)) word(c, d.title, x0 - 13, y + 23, 12, T.date, "left", 60);
  else if (d.hit) word(c, d.label || "발표됨", x0 - 13, y + 23, 12, T.soft, "left", 80);
  else if (goes) word(c, "오늘", dip > 3 ? x1 - 11 + R * Math.sin((dip * 1.414) / R) : x - 12, dip > 3 ? y + 15 + R * (1 - Math.cos((dip * 1.414) / R)) : y + 23, 12, T.soft, dip > 3 ? "right" : "left", 40);
}
function small(c, w, h, d) { bg(c, w, h, d); track(c, [[-14, 34], [132, 34], [132, 180]], T.line, 12, 40); today(c, d, 34, 30, 90, 19, 40); nextStop(c, 132, 84, d.cc, d.now); pullIn(c, d, 132, 84, [[0, 34], ...curve(92, 34, 40)]); if (d.rows.length) dotStop(c, 132, 132, d.rows[0].now);
  word(c, d.n, 16, 106, 43, heroInk(d), "left", 93, 800); word(c, d.short, 17, 128, 15, d.key ? T.hot : T.ink, "left", 100); metaLine(c, d, 17, 147, 105, 12); }
function medium(c, w, h, d) { if (d.wide) return wideBoard(c, d); bg(c, w, h, d); track(c, [[-14, 34], [186, 34], [186, 180]], T.line, 12, 22); today(c, d, 34, 30, 88); nextStop(c, 118, 34, d.cc, d.now); pullIn(c, d, 118, 34);
  word(c, d.n, 16, 106, 46, heroInk(d), "left", 150, 800); word(c, d.name, 17, 128, 15, d.key ? T.hot : T.ink, "left", 152); const m = meta(d, 1), full = d.sub && m && wide(c, m, "600 12px system-ui") + 17 + wide(c, d.sub, "700 12px system-ui") > 154, at = 25 + wide(c, d.name, "700 15px system-ui"); if (full && at + 45 < 172) word(c, m, at, 128, 12, T.soft, "left", 172 - at, 600); metaLine(c, full ? { ...d, hit: true } : d, 17, 147, 150, 12, 1);
  d.rows.slice(0, 3).forEach((r, i) => { const y = 64 + i * 32; dotStop(c, 186, y, r.now); const up = r.note || r.hit ? -4 : 0; chip(c, 207, y + up, 11.6, r.cc); word(c, r.date, 218, y + 5 + up, 13, T.date, "left", 36, 800); word(c, r.short, 259, y + 5 + up, 14, r.key ? T.hot : T.ink, "left", 67); if (r.note || r.hit) result(c, r, 259, y + 12.5, 71, [218, 198]); }); stand(c, d, 186, 64, 32, [179.6, 40.4, -0.79]); flip(c, d, w - 40, 34, 68); }
function sheet(c, w, d, n, pitch) { track(c, [[-14, 32], [314, 32], [314, 130], [34, 130], [34, 620]], T.line, 12, 26); today(c, d, 32, 30, 280); nextStop(c, 312, 80, d.cc, d.now); pullIn(c, d, 312, 80, [[0, 32], ...curve(288, 32, 26)]); headline(c, d, 97); flip(c, d, 270, 108); const y = pitch > 34 ? 167 : 165; stops(c, w, d, 34, y, pitch, n); stand(c, d, 34, y, pitch, [41.6, 137.6, 0.79]); }
// the wide board of an iPad or a Mac, 742x358, laid into the frame of medium: the next stop over the water at the left, the line runs down between the two halves, the coming stops at its right
const WIDE = 342 / 742, LIFT = 3.27;
function wideBoard(c, d) {
  const w = 742, h = 358, x = 371; c.scale(WIDE, WIDE); c.translate(0, -LIFT); bg(c, w, h, d);
  c.save(); c.beginPath(); c.rect(-14, -14, x + 14, h + 28); c.clip(); river(c, 365, 206, 152, d, 28, 1.4); c.restore();
  track(c, [[-14, 34], [x, 34], [x, h + 20]], T.line, 12, 26); today(c, d, 34, 30, 268); nextStop(c, 304, 34, d.cc, d.now); pullIn(c, d, 304, 34);
  word(c, d.n, 19, 116, 58, heroInk(d), "left", 212, 800); word(c, d.name, 21, 146, 19, d.key ? T.hot : T.ink, "left", 330); metaLine(c, d, 21, 168, 330, 13.5, 1); flip(c, d, 334, 98, 68);
  stops(c, w, d, x, 68, 36.4, 8); stand(c, d, x, 68, 36.4, [x - 7.6, 41.6, -0.79]);
}
function large(c, w, h, d) { bg(c, w, h, d); river(c, w, 280, 78, d); sheet(c, w, d, 4, 33); }
function tall(c, w, h, d) { bg(c, w, h, d); river(c, w, 446, 108, d); sheet(c, w, d, 8, 36.4); }

const word = (c, s, x, y, size, color, align = "left", max = 300, weight = 700) => { c.font = `${weight} ${size}px system-ui`; c.textAlign = align; c.textBaseline = "alphabetic"; c.fillStyle = color; c.fillText(s, x, y, max); };
const arrow = (c, x, y, dir = 1) => { c.strokeStyle = T.ink; c.lineWidth = 2.4; c.lineCap = "round"; c.lineJoin = "round"; c.beginPath(); c.moveTo(x - 3 * dir, y - 6); c.lineTo(x + 3 * dir, y); c.lineTo(x - 3 * dir, y + 6); c.stroke(); };
// 몇 번째 쪽인지: 첫 쪽은 옅게, 넘기면 주황. 지난 발표 쪽은 "지난"
const flip = (c, d, x, y, gap = 62) => { if (d.pg) { arrow(c, x - gap, y, -1); arrow(c, x, y, 1); word(c, d.pg.join("/"), x - gap / 2, y + 4.8, 13, d.pg.length < 2 || d.pg[0] > 1 ? T.hot : T.soft, "center", 42); } };
const disc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const band = (c, p, color, lw, r = 16) => { c.strokeStyle = color; c.lineWidth = lw; c.lineCap = "butt"; c.lineJoin = "round"; c.beginPath(); c.moveTo(...p[0]); for (let i = 1; i < p.length - 1; i++) c.arcTo(...p[i], ...p[i + 1], r); c.lineTo(...p.at(-1)); c.stroke(); };
// the line is cut from thick paper: a soft shadow, its edge to the lower right, then the flat top
const EDGE = 1.9, soften = (c, blur, y, a) => { c.shadowColor = `rgba(${T.net ? "0,0,0" : "70,32,12"},${a})`; c.shadowBlur = blur; c.shadowOffsetX = 0.8; c.shadowOffsetY = y; };
const side = f => (f === T.line ? T.side : f === CR ? "#D9C7AC" : f === T.ring && !T.net ? "#0F0805" : "#0A1122");
const track = (c, p, color, lw, r = 16) => { if (color !== T.line) return band(c, p, color, lw, r); c.save(); c.translate(EDGE * 0.42, EDGE); soften(c, 4, 2, T.net ? 0.5 : 0.26); band(c, p, T.side, lw, r); c.restore(); c.save(); c.translate(EDGE * 0.21, EDGE / 2); band(c, p, T.side, lw, r); c.restore(); band(c, p, color, lw, r); };
// a round of the same paper, laid on the line
const raised = (c, x, y, r, f) => { const e = r > 12 ? 1.7 : 1.2; c.save(); soften(c, 3.5, 1.6, T.net ? 0.55 : 0.32); disc(c, x + e * 0.42, y + e, r, side(f)); c.restore(); disc(c, x + e * 0.2, y + e / 2, r, side(f)); disc(c, x, y, r, f); };
// a hole punched in it: the upper rim throws a thin shade
const punched = (c, x, y, r, f) => { disc(c, x, y, r, T.net && f !== CR ? "#050A17" : "#C9B295"); c.save(); c.beginPath(); c.arc(x, y, r, 0, 7); c.clip(); const q = r > 10 ? 0.45 : 1; disc(c, x + r * 0.1 * q, y + r * 0.24 * q, r, f); c.restore(); };
const lines = (c, s, size, max) => { c.font = `700 ${size}px system-ui`; if (c.measureText(s).width <= max || !s.includes(" ")) return [s]; let b = null; for (let i = 1; i < s.length; i++) if (s[i] === " ") { const l = [s.slice(0, i), s.slice(i + 1)], k = Math.max(...l.map(t => c.measureText(t).width)); if (!b || k <= b.k) b = { k, l }; } return b.l; };
const bg = (c, w, h, d) => { T = d.night ? NIGHT : LIGHT; c.fillStyle = T.ground; c.fillRect(-14, -14, w + 28, h + 28); if (T.net) network(c, w, h); };
// the rest of the night's network, faint, clear of the words
function network(c, w, h) {
  [[[-14, 13], [w * 0.3, 13], [w * 0.3 + 30, -17]], [[w * 0.52, -14], [w * 0.52 + 27, 13], [w + 14, 13]], [[w - 14, -10], [w - 14, h + 14]]].forEach(p => track(c, p, T.net, 5, 12));
  [[w * 0.12, 13], [w - 14, 13]].forEach(p => { disc(c, p[0], p[1], 5, "#33456F"); disc(c, p[0], p[1], 2.5, T.ground); });
}
const heroInk = d => (d.key || d.hit || d.now ? T.hot : T.ink);
const meta = (d, long) => (d.sub ? (d.hit || (!long && (d.span + d.sub).length > 12) ? "" : long ? d.when : d.span) : long ? [d.when, d.kind].filter(Boolean).join(" · ") : d.when);

// a stop of the coming events: date, name, days left; the forecast or the result under the name
// the forecast in a small chip: (x, y) is its left edge and middle; a real result stands before it as an orange number
const pill = (c, t, x, y, max, size = 12) => { if (!t) return; const h = size + 3, p = 6; c.font = `700 ${size}px system-ui`; const over = () => c.measureText(t).width + 2 * p > max + 4; if (over()) t = t.replace(" · ", " "); if (over()) t = t.replace(/^예상 (?=[가-힣])/, ""); if (over()) t = t.replace(/^(\S+ \d+%) .+$/, "$1"); const w = Math.min(max, c.measureText(t).width + 2 * p); c.fillStyle = T.chip; c.beginPath(); c.roundRect(x, y - h / 2, w, h, h / 2); c.fill(); word(c, t, x + w / 2, y + size * 0.36, size, T.chipInk, "center", w - 5); };
const wide = (c, t, f) => { c.font = f; return c.measureText(t).width; };
// the second line of a stop: what came out, then the forecast. Too long for its column, it starts under the date or the flag (x0)
const result = (c, r, x, y, max, x0 = []) => { const v = r.hit ? wide(c, r.value, "800 12.5px system-ui") + 6 : 0, need = v + (r.note ? wide(c, r.note, "700 12px system-ui") + 12 : 0), end = x + max, left = [x, ...x0].find(at => end - at + (r.hit ? 4 : 8) >= need) ?? x0.at(-1) ?? x; if (r.hit) word(c, r.value, left, y + 4.5, 12.5, T.hot, "left", end - left, 800); pill(c, r.note, left + v, y, end - left - v); };
// the date of the big event, and its forecast chip after it
const metaLine = (c, d, x, y, max, size, long) => { if (d.gist) return word(c, wide(c, d.gist, `700 ${size}px system-ui`) > max * 1.08 ? d.gist.split("·")[0] : d.gist, x, y, size, T.ink, "left", max); const m = meta(d, long); if (m) { word(c, m, x, y, size, T.soft, "left", max, 600); c.font = `600 ${size}px system-ui`; } const a = m ? Math.min(max, c.measureText(m).width) + 7 : 0; pill(c, d.sub, x + a, y - size * 0.36, max - a); };
function stops(c, w, d, x, y, pitch, n) {
  d.rows.slice(0, n).forEach((r, i) => { const cy = y + i * pitch, up = r.note || r.hit ? (pitch > 34 ? -6 : -5) : 0;
    dotStop(c, x, cy, r.now); chip(c, x + 25, cy + up, 12, r.cc);
    word(c, r.date, x + 38, cy + 5 + up, 13.5, T.date, "left", 38, 800);
    word(c, wide(c, r.name, "700 14px system-ui") > 1.12 * (w - 62 - (x + 84)) ? r.name.replace(/ \([^)]*\)$/, "") : r.name, x + 84, cy + 5 + up, 14, r.key ? T.hot : T.ink, "left", w - 62 - (x + 84));
    if (r.note || r.hit) result(c, r, x + 83, cy + (pitch > 34 ? 12.5 : 12), 175);
    word(c, r.dn, w - 17, cy + 5, 13, T.soft, "right", 44, 600); });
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
function river(c, w, y, h, d, x0 = 58, s = h > 90 ? 1.15 : 0.92) {
  if (!d.months.length) return;
  const cw = (w - 12 - x0) / d.months.length, top = Math.max(...d.months.map(m => m.n), 1), up = m => y + h - 46 - (m.n / top) * (h - (h > 90 ? 54 : 57)), X = i => x0 + cw * (i + 0.5), P = [[-14, up(d.months[0]) + 4], ...d.months.map((m, i) => [X(i), up(m)]), [w + 14, up(d.months.at(-1)) + 3]];
  c.beginPath(); c.moveTo(-14, y + h + 2); c.lineTo(...P[0]); for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], m = (a[0] + b[0]) / 2; c.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } c.lineTo(w + 14, y + h + 2); c.closePath(); c.fillStyle = T.river; c.fill();
  c.save(); c.clip(); c.fillStyle = T.deep; c.fillRect(X(d.sel) - cw / 2, y - 20, cw, h + 40); c.restore();
  c.strokeStyle = T.crest; c.lineWidth = 2; c.beginPath(); c.moveTo(...P[0]); for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], m = (a[0] + b[0]) / 2; c.bezierCurveTo(m, a[1], m, b[1], b[0], b[1]); } c.stroke();
  surfer(c, P, x0 + cw * d.surf, s);
  d.months.forEach((m, i) => { const at = y + h - (h > 90 ? 17 : 16), on = i === d.sel; if (on) { c.fillStyle = T.onRiver; c.beginPath(); c.roundRect(X(i) - 18, at - 13.4, 36, 18, 9); c.fill(); } word(c, m.m, X(i), at, 12, on ? T.ground : T.onRiver, "center", cw - 2, on ? 800 : 600); });
  // the maker's imprint, in the water at the right edge, in line with the days left
  word(c, MAKER, w - 17, Math.max(Math.max(...d.months.slice(-3).map(up)) + 14, y + h - (h > 90 ? 44 : 36)), 11, T.onRiver, "right", 3 * cw, 600);
}
function headline(c, d, y) { word(c, d.n, 16, y, 46, heroInk(d), "left", 112, 800); const l = lines(c, d.name, 16, 174); l.forEach((s, i) => word(c, s, 138, y - (l.length < 2 ? 17 : 24) + i * 18, 16, d.key ? T.hot : T.ink, "left", 148)); metaLine(c, d, 17, y + 19.5, 164, 12.5, 1); }

function places(frame, d) {
  if (frame === "small") return d.rows.length ? [{ name: "next", x: 12, y: 40, w: 138, h: 110 }] : [];
  const [x, y] = d.wide ? [[244, 312], 76] : frame === "medium" ? [[204, 287], 12] : [[176, 258], 86], water = d.wide ? [28, 365, 358] : [58, 342, frame === "tall" ? 554 : 358], cw = (water[1] - 12 - water[0]) / 6;
  const at = [...(d.pg ? [{ name: "prev", x: x[0], y, w: 44, h: 44 }, { name: "next", x: x[1], y, w: 44, h: 44 }] : []), ...(d.wide || frame !== "medium" ? d.months.map((m, i) => ({ name: "pick", index: i, x: water[0] + cw * i, y: water[2] - (d.wide ? 58 : 53), w: cw, h: 45 })) : [])];
  return d.wide ? at.map(p => ({ ...p, x: p.x * WIDE, y: (p.y - LIFT) * WIDE, w: p.w * WIDE, h: p.h * WIDE })) : at;
}
