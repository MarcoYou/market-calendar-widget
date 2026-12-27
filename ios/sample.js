// 그림 점검용 예시입니다. 숫자는 실제 발표치나 전망이 아니라 지어낸 값이며, 위젯에는 올라가지 않습니다.
const MONTHS = [["1월", 5], ["2월", 5], ["3월", 6], ["4월", 7], ["5월", 3], ["6월", 6]].map(([m, n], i) => ({ k: "2027-0" + (i + 1), m, n, key: m !== "2월" && m !== "5월" }));
const row = (date, cc, name, short, dn, more = {}) => ({ date, cc, name, short, dn, key: false, note: "", hit: false, now: false, ...more });
const SAMPLE = { title: "다음 일정", n: "D-1", left: 1, span: "1/13", name: "12월 소비자물가(CPI)", short: "CPI", kind: "경제지표", cc: "US", key: false, when: "1/13 수", sub: "예상 9.9%",
  rows: [row("1/14", "KR", "금융통화위원회", "금통위", "D-2"), row("1/21", "JP", "BOJ 금융정책결정회의", "BOJ 회의", "D-9"), row("1/26", "US", "FOMC 회의", "FOMC 회의", "D-14", { key: true, note: "동결 99%" }), row("2/3", "EU", "ECB 통화정책회의", "ECB 회의", "D-22"), row("2/4", "GB", "영란은행 금리 결정", "BOE 회의", "D-23")], months: MONTHS, surf: 0.4, sel: 0, kinds: [] };
const LOW = { ...SAMPLE, n: "9.8%", left: 0, now: true, hit: true, label: "발표" };
const HIGH = { ...SAMPLE, night: true, now: true, left: 0, span: "1/14", n: "D-DAY", name: "금융통화위원회", short: "금통위", kind: "통화정책", cc: "KR", when: "1/14 목", sub: "",
  rows: [row("1/13", "US", "12월 소비자물가(CPI)", "CPI", "", { note: "예상 9.9%", hit: true, value: "발표 9.8%" }), ...SAMPLE.rows.slice(1)] };
const NONE = { n: "—", left: 0, span: "", cc: "", sub: "", name: "일정 준비 중", short: "일정 준비 중", when: "", kind: "", key: false, title: "시장 일정", rows: [], months: [], kinds: [] };
