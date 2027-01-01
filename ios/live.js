// 마켓 캘린더: 다음 시장 일정과 남은 날(D-n)을 지하철 노선도로. 역은 그 나라 국기. 낮에는 종이, 밤에는 남색. 일정은 만든이의 일정 서버에서, 내가 더한 일정은 data.json에서 온다.
const FEED = "https://dktiuqhhujhlxampipat.supabase.co/functions/v1/stockmarket-calendar";
const DAY = 86400000, HOLD = DAY / 2, OLD = 4 * DAY;   // 나흘 넘게 새 목록을 받지 못하면 "갱신 지연"이라고 알린다
// 큰 수는 한국식으로: "7.65 M"은 765만, "75K"는 7.5만, "1.2B"는 12억
const han = t => t.replace(/(-?\d[\d,]*(?:\.\d+)?)\s?([KMBT])(?![A-Za-z가-힣])/g, (_, n, u) => { const v = parseFloat(n.replace(/,/g, "")) * { K: 1e3, M: 1e6, B: 1e9, T: 1e12 }[u], [by, tail] = Math.abs(v) >= 1e12 ? [1e12, "조"] : Math.abs(v) >= 1e8 ? [1e8, "억"] : Math.abs(v) >= 1e4 ? [1e4, "만"] : [1, ""]; return (v / by).toLocaleString("en-US", { maximumFractionDigits: 2 }) + tail; });
// 목록에서 쓸 수 있는 줄만 고른다
const eventsOf = d => (Array.isArray(d?.events) ? d.events : []).filter(e => e && typeof e.day === "string" && typeof e.name === "string").slice(0, 140)
  .map(e => ({ day: e.day, when: typeof e.when === "string" ? e.when : "", name: e.name, short: typeof e.short === "string" && e.short ? e.short : e.name, cc: typeof e.cc === "string" ? e.cc : "", kind: typeof e.kind === "string" ? e.kind : "", key: e.key === true, exp: typeof e.exp === "string" ? han(e.exp) : "" }));
// "1/26~27"의 끝 날. 날짜가 없는 "1월 중"은 시작일과 같다.
const endOf = e => { const m = /~(?:(\d+)\/)?(\d+)$/.exec(e.when), s = partsOf(e.d); return m ? Math.max(e.d, dayAt(s.year + (m[1] && +m[1] < s.month ? 1 : 0), m[1] ? +m[1] : s.month, +m[2])) : e.d; };
const view = ctx => {
  const s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), at = Date.parse(s.at ?? "");
  // 최근 3일 안에 발표된 지표: 실제값과 예상치. out은 발표된 순간
  const results = (Array.isArray(s.done) ? s.done : []).map(x => ({ ...x, d: dayOf(x.day, ctx.timeZone), at: Date.parse(x.out ?? "") })).filter(x => !isNaN(x.d) && x.d <= today && x.d >= today - 3).sort((a, b) => (b.at || b.d * DAY) - (a.at || a.d * DAY));
  const hitOf = e => results.find(x => x.d === e.d && x.name === e.name), all = (Array.isArray(s.events) ? s.events : []).map(e => ({ ...e, d: dayOf(e.day, ctx.timeZone) })).filter(e => !isNaN(e.d)).map(e => ({ ...e, end: endOf(e) }));
  // 막 나온 결과는 12시간 동안 큰 자리에 남는다: 밤 10시 반에 나온 CPI를 아침에도 크게 본다. 오늘 남은 일정이 없으면 자정까지 남는다
  const left = all.some(e => e.d === today && !hitOf(e)), hero = results.find(x => (x.at ? ctx.now >= x.at && ctx.now < x.at + HOLD : x.d === today)) ?? (left ? undefined : results.find(x => x.d === today && !(ctx.now < x.at))), mine = hero && all.find(e => hitOf(e) === hero);
  // 오늘 일정이 먼저: 오늘 시작한 것, 진행 중인 것 순서. 결과가 나온 일정은 뺀다
  const rest = all.filter(e => e.end >= today && !hitOf(e)).sort((a, b) => Math.max(a.d, today) - Math.max(b.d, today) || (a.d === today ? 0 : 1) - (b.d === today ? 0 : 1) || a.d - b.d);
  const list = hero ? [{ ...hero, when: mine?.when ?? "", hit: hero }, ...rest] : rest, done = results.filter(x => x !== hero && !(ctx.now < x.at));
  // past: 지난 발표를 날짜 순서대로. 다음 일정 뒤에 섞지 않고 따로 한 쪽에 둔다
  return { today, list, past: done.length ? results.filter(x => !(ctx.now < x.at)).reverse().map(x => ({ ...x, when: "", hit: x })) : [], next: rest, rest: hero ? rest : rest.slice(1), from: (rest[0] ?? list[0])?.d, old: ctx.now - at > OLD, months: s.months ?? [], kinds: s.kinds ?? [] };
};
// 낮 테마는 7시부터 19시까지, 그 밖은 밤 테마
const hourOf = (ms, zone) => +new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: zone }).format(new Date(ms));
const isNight = ctx => { const h = hourOf(ctx.now, ctx.timeZone); return h < 7 || h >= 19; };
const dn = (e, v) => (/월/.test(e.when ?? "") ? "미정" : e.d > v.today ? "D-" + (e.d - v.today) : "D-DAY");
const big = (e, v) => (e.hit ? e.hit.actual : dn(e, v));   // 큰 자리: 결과가 나왔으면 실제값
const md = e => (/월/.test(e.when) ? e.when : partsOf(e.d).month + "/" + partsOf(e.d).n);   // 12/23, 또는 "1월 중"
const span = e => e.when || md(e);
const dated = e => (/^\d+\/\d+$/.test(span(e)) ? span(e) + " " + "일월화수목금토"[partsOf(e.d).weekday] : span(e));

// 넘긴 쪽은 크기마다 따로, 그날만 기억한다
const PER = { medium: 3, large: 4, extraLarge: 8, extraWide: 8 };
// 국기가 나라를 말해 주니 이름 앞의 나라 글자는 뺀다. 잠금 화면은 국기가 없어 그대로 둔다.
const LAND = { KR: /^(한국|한) /, US: /^(미국|미) /, JP: /^일본 /, GB: /^영국 /, CN: /^중국 / };
const bare = (s, cc) => (LAND[cc] ? s.replace(LAND[cc], "") : s);
const forecast = t => (!t ? "" : /^(인상|동결|인하) \d+%/.test(t) ? t : "예상 " + han(t));   // 확률은 가장 높은 쪽만: "인상 83%"
// 숫자가 아니라 글로 나온 결과(의사록): 한 줄 요약. "추가 인상 우세·물가 상방 위험"에서 좁은 칸은 앞 구절만
const gistOf = x => (x?.actual === "공개" ? x.label : ""), lead = t => t.split("·")[0];
const said = x => gistOf(x) || (/(인상|동결|인하)$/.exec(x.label ?? "")?.[1] ?? "발표") + " " + x.actual;   // "발표 3.1%", 금리는 "동결 3.25%"
const monthOf = d => { const p = partsOf(d); return p.year + "-" + String(p.month).padStart(2, "0"); };   // "2027-01"
const slim = (s, f) => (f === "medium" ? s.replace("FOMC 의사록", "의사록") : s);   // 중간 칸의 좁은 줄: 국기가 있으니 "의사록"만
const hitRow = (x, f) => ({ date: md(x), cc: x.cc, name: bare(x.name, x.cc), short: slim(bare(x.short, x.cc), f), dn: "", key: x.key, note: forecast(x.expected), value: f === "medium" ? lead(said(x)) : said(x), hit: true, now: false });
// 며칠짜리 일정이 진행 중이면 시작일 대신 끝나는 날: "~1/14"
const rowOf = (v, f, e) => ({ date: e.d < v.today ? "~" + partsOf(e.end).month + "/" + partsOf(e.end).n : md(e), cc: e.cc, name: bare(e.name, e.cc), short: slim(bare(e.short, e.cc), f), dn: dn(e, v), key: e.key, note: forecast(e.exp), hit: false, now: e.d <= v.today, m: monthOf(Math.max(e.d, v.today)) });
const rowsOf = (v, f) => v.rest.map(e => rowOf(v, f, e));
// "지난" 쪽: 가장 이른 발표가 큰 역에 오고, 그 뒤로 발표와 다음 일정이 날짜 순서로 이어진다
const pastOf = (v, f, per) => { const l = v.past.slice(-per - 1); return { e: l[0], rows: [...l.slice(1).map(x => hitRow(x, f)), ...v.next.slice(0, per).map(e => rowOf(v, f, e))].slice(0, per) }; };
const pagesOf = (v, f) => Math.max(1, f === "small" ? v.list.length : Math.ceil(rowsOf(v, f).length / (PER[f] ?? 4))) + (f !== "small" && v.past.length ? 1 : 0);   // 맨 끝은 지난 발표
const SAY = ["1월 일정 보기", "2월 일정 보기", "3월 일정 보기", "4월 일정 보기", "5월 일정 보기", "6월 일정 보기", "7월 일정 보기", "8월 일정 보기", "9월 일정 보기", "10월 일정 보기", "11월 일정 보기", "12월 일정 보기"];
// 물결에서 누른 달: 그 달 일정만 보여 준다. 10분이 지나거나 이번 달을 누르면 다음 일정으로 돌아온다
const PICK = 600000;
const picked = (ctx, v) => { const p = ctx.state.picks?.[ctx.family]; return p && ctx.now < p[1] + PICK && v.from !== undefined && sixMonths(v).slice(1).some(m => m.k === p[0]) ? p[0] : ""; };
const shown = ctx => { const v = view(ctx), k = picked(ctx, v); if (!k) return { v: { ...v, rest: v.rest.slice(0, 80) }, all: v, k }; const l = v.next.filter(e => monthOf(Math.max(e.d, v.today)) === k); return { v: { ...v, list: l, rest: l.slice(1), past: [] }, all: v, k }; };
const pageOf = (ctx, v, k) => { const p = ctx.state.pages?.[ctx.family]; return p && p[1] === v.today && (p[2] ?? "") === k ? Math.min(p[0], pagesOf(v, ctx.family) - 1) : 0; };
const turn = (ctx, by) => { const { v, k } = shown(ctx), n = pagesOf(v, ctx.family); ctx.state.pages = { ...(ctx.state.pages ?? {}), [ctx.family]: [(pageOf(ctx, v, k) + by + n) % n, v.today, k] }; };

// 앞으로 6달의 물결 높이. 서버가 보낸 값이 있으면 그 값을, 없으면 목록에서 센 값을 쓴다.
const rate = l => l.filter(e => e.kind === "통화정책").reduce((a, e) => a + (e.key ? 2 : 1), 0);   // 물결 높이: 금리 회의 수. FOMC와 금통위는 두 배
const sixMonths = v => {
  const first = partsOf(v.today), counted = new Map(v.months.map(m => [m.month, m]));
  return Array.from({ length: 6 }, (_, i) => { const p = partsOf(dayAt(first.year, first.month + i, 1)), c = counted.get(p.year + "-" + String(p.month).padStart(2, "0")), mine = v.list.filter(e => partsOf(e.d).year === p.year && partsOf(e.d).month === p.month);
    return { k: p.year + "-" + String(p.month).padStart(2, "0"), m: p.month + "월", n: c ? c.n : rate(mine), key: c ? c.key : mine.some(e => e.key) }; });
};
// 서퍼의 자리: 이번 달에서 오늘이 며칠쯤인지(0은 1일, 1은 말일)
const surfOf = v => { const p = partsOf(v.today); return (p.n - 0.5) / (dayAt(p.year, p.month + 1, 1) - dayAt(p.year, p.month, 1)); };
const heroOf = (e, v) => ({ cc: e.cc, name: bare(e.name, e.cc), short: bare(e.short, e.cc), key: e.key, kind: e.kind, when: dated(e), span: span(e), left: Math.max(0, e.d - v.today), now: e.d <= v.today, ...(e.hit ? { n: e.hit.actual, hit: true, gist: gistOf(e.hit), label: gistOf(e.hit) || !e.hit.label || e.name.includes(e.hit.label) ? "발표" : e.hit.label, sub: forecast(e.hit.expected) } : { n: dn(e, v), hit: false, sub: forecast(e.exp) }) });
const boardOf = ctx => {
  const { v, all, k } = shown(ctx), f = ctx.family, page = pageOf(ctx, v, k), per = PER[f] ?? 4, n = pagesOf(v, f), past = f !== "small" && v.past.length && page === n - 1 ? pastOf(v, f, per) : null, e = past ? past.e : v.list[f === "small" ? page : 0], late = v.old ? "갱신 지연" : "", night = isNight(ctx), wide = f === "extraWide";
  const months = all.from === undefined ? [] : sixMonths(all), sel = i => Math.max(0, months.findIndex(m => m.k === i)), water = { wide, months, surf: months.length ? surfOf(all) : 0 };
  if (!e) { const none = k ? +k.slice(5) + "월 일정 없음" : ctx.state.got ? "남은 일정 없음" : "일정 준비 중"; return { night, ...water, sel: sel(k), n: "—", left: 0, span: "", cc: "", sub: "", name: none, short: none, when: "", kind: "", key: false, title: late || "시장 일정", rows: [], pg: null }; }
  const rows = rowsOf(v, f), part = past ? past.rows : f === "small" ? (v.list.length > 1 ? [v.list[(page + 1) % v.list.length]].map(n => ({ cc: n.cc, now: n.d <= v.today })) : []) : rows.slice(page * per, page * per + per);
  // 표시된 달: 누른 달, 아니면 지금 보고 있는 쪽의 달
  return { night, ...heroOf(e, v), ...water, sel: sel(k || (page && !past ? part.find(r => r.m)?.m : "")), title: late || (f === "small" && page ? "이후 일정" : "다음 일정"), pg: f !== "small" && n > 1 ? (past ? ["지난"] : [page + 1, n - (v.past.length ? 1 : 0)]) : null, rows: part, ...(past ? { gone: part.filter(r => r.hit).length } : {}) };
};

// 접속한 위젯 수를 세는 표시. 그날(한국 시각) 처음이면 day, 그 주 처음이면 week, 새로 설치했으면 new를 주소 끝에 붙인다. 누구인지 알 수 있는 값은 만들지도 보내지도 않는다
const firstOf = ctx => {
  const day = Math.floor((ctx.now + 9 * 3600000) / DAY), week = Math.floor((day + 3) / 7), seen = storage.get("seen", null), had = seen ?? (storage.get("last", null) ? [0, 0] : null);
  if (ctx.isPreview && !had) storage.set("seen", [-1, -1]);   // 미리보기는 세지 않고, 아직 새 설치로 남겨 둔다
  if (ctx.isPreview || had?.[0] === day) return { url: FEED, undo() {} };
  storage.set("seen", [day, week]);   // 크기가 다른 위젯이 동시에 받아도 한 번만 세도록 먼저 적고, 실패하면 되돌린다
  return { url: FEED + "?first=" + ["day", had?.[1] !== week && "week", !(had?.[0] >= 0) && "new"].filter(Boolean).join("-"), undo() { if (seen) storage.set("seen", seen); else storage.remove("seen"); } };
};

widget = {
  layout: 2,
  initialState: { events: [], done: [], months: [], kinds: [], at: null, got: false, pages: null, picks: null },
  refreshMinutes: 60,
  leftOut: { small: ["prev", "pick"], medium: ["pick"] },
  async load(ctx) {
    // 일정 서버(읽기 전용)에서 받는다. 연결이 안 되면 지난번에 받은 목록을 쓴다
    const first = firstOf(ctx);
    let d = null, fault = null;
    try {
      const r = await fetch(first.url);
      if (!r.ok) throw new Error("일정 서버 응답 " + r.status);
      d = await r.json();
      if (!d || !Array.isArray(d.events) || !d.events.length) throw new Error("일정 서버 형식");
      storage.set("last", d);
    } catch (e) { first.undo(); fault = e; d = storage.get("last", null); }
    // data.json은 내가 따로 넣은 일정. 날짜와 이름이 서버 일정과 같으면 내 것이 이긴다
    const mine = storage.get("data", null), own = eventsOf(mine), last = mine?.months?.length ? own.at(-1)?.day ?? "" : "", id = e => e.day + e.name, had = new Set(eventsOf(d).map(id)), taken = new Set(own.map(id));
    if (!d && !own.length) throw fault;
    const str = x => (typeof x === "string" ? x : ""), list = x => (Array.isArray(x) ? x : []);
    ctx.state.at = (mine?.months?.length && str(mine.at)) || str(d?.at) || str(mine?.at) || null;
    ctx.state.events = [...own, ...eventsOf(d).filter(e => e.day >= last && !taken.has(id(e)))].slice(0, 160);
    ctx.state.months = list(d?.months).filter(m => m && typeof m.month === "string" && typeof m.n === "number").slice(0, 12).map(m => { const more = own.filter(e => !had.has(id(e)) && e.day.startsWith(m.month)); return { month: m.month, n: m.n + rate(more), key: m.key === true || more.some(e => e.key) }; });
    const done = [...list(mine?.done), ...list(d?.done)].filter(x => x && typeof x.day === "string" && typeof x.name === "string" && typeof x.actual === "string" && x.actual);
    ctx.state.done = done.filter((x, i) => done.findIndex(y => id(y) === id(x)) === i).slice(0, 10)
      .map(x => ({ day: x.day, out: str(x.out), when: "", name: x.name, short: str(x.short) || x.name, cc: str(x.cc), kind: str(x.kind), key: x.key === true, label: str(x.label), actual: han(x.actual), expected: han(str(x.expected)), verdict: str(x.verdict) }));
    ctx.state.got = true;
  },
  actions: {
    next(ctx) { turn(ctx, 1); }, prev(ctx) { turn(ctx, -1); },
    pick(ctx, args) { const f = ctx.family, v = view(ctx), now = picked(ctx, v), back = v.from === undefined || args?.m === now || args?.m === sixMonths(v)[0].k; ctx.state.picks = { ...(ctx.state.picks ?? {}), [f]: back ? null : [args?.m, ctx.now] }; ctx.state.pages = { ...(ctx.state.pages ?? {}), [f]: null }; },
  },
  // 자정마다 다음 날로, 7시와 19시에 낮과 밤으로 넘어간다. 자료가 오래되는 순간에도 한 장.
  timeline(ctx) { const stale = Date.parse(ctx.state.at ?? "") + OLD; const mids = midnights(ctx.now), H = 3600000, turns = [mids[0].at - 24 * H, ...mids.map(m => m.at)].flatMap(m => [m + 7 * H, m + 19 * H]).filter(t => t > ctx.now && t < mids.at(-1).at).map(at => ({ at, state: {} })); return [...mids, ...turns, ...[stale, ...(ctx.state.done ?? []).flatMap(x => [Date.parse(x.out ?? ""), Date.parse(x.out ?? "") + HOLD]), ...Object.values(ctx.state.picks ?? {}).map(p => (p ? p[1] + PICK : NaN))].filter(t => t > ctx.now).map(at => ({ at, state: {} }))].sort((a, b) => a.at - b.at); },
  render(ctx) {
    const d = boardOf(ctx);
    return ZStack({ align: "topLeading", fullBleed: true, containerBackground: d.night ? "#101B33" : GROUND },
      Canvas({ key: JSON.stringify(d), label: "시장 일정판" }, (c, w, h) => picture(c, w, h, d)),
      places(ctx, d).map(({ name, index, offset, width, height }) => name === "pick" ? Button({ action: "pick", args: { m: d.months[index].k }, label: index === d.sel ? "지금 보는 달" : SAY[d.months[index].k.slice(5) - 1], offset }, Rectangle({ fill: "clear", width, height }))
        : Button({ action: name, label: name === "next" ? "다음 일정으로 넘기기" : "앞 일정으로 넘기기", offset }, Rectangle({ fill: "clear", width, height }))));
  },
  // 아이패드와 맥의 가로로 넓은 크기
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const v = view(ctx), e = v.list[0]; return VStack({ spacing: 0 }, Text(e ? (e.hit ? "발표" : "다음") : "일정", { font: 13, color: "secondary", lineLimit: 1 }), Text(e ? big(e, v) : "없음", { font: 17, weight: "bold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const v = view(ctx), e = v.list[0];
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text(e ? e.short : "마켓 캘린더", { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(e ? (e.hit ? lead(said(e.hit)) : big(e, v) + " · " + span(e)) : "남은 일정 없음", { font: 15, lineLimit: 1 }), e ? Text(gistOf(e.hit) ? "공개" : e.hit?.expected ? forecast(e.hit.expected) : e.exp ? forecast(e.exp) : e.kind, { font: 15, color: "secondary", lineLimit: 1 }) : null); },
    inline: ctx => { const v = view(ctx), e = v.list[0]; return Text(e ? e.short + " " + big(e, v) : "남은 시장 일정 없음"); },
  },
};
