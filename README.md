# 2027 시장 캘린더

국내외 주식시장 주요 일정을 보여 주는 Claude 위젯입니다. 다음 일정까지 며칠 남았는지 아이폰 홈 화면에서 지하철 노선도로 봅니다.

![작은 크기와 중간 크기 위젯](images/preview.png)

## 설치

아래 한 줄을 복사해서 Claude 앱의 새 채팅에 붙여 넣으세요. 나머지는 Claude가 합니다.

```
https://github.com/MarcoYou/market-calendar-widget 를 받아서 INSTALL.md대로 내 아이폰 위젯으로 만들어줘
```

위젯이 만들어졌다고 하면 홈 화면에 올립니다.

1. Claude 앱을 한 번 엽니다.
2. 홈 화면을 길게 누르고 **편집 → 위젯 추가 → Claude**를 고릅니다.
3. 옆으로 넘겨 **Widgets**에서 원하는 크기를 추가합니다.
4. **선택**을 누르고 "2027 시장 캘린더"를 고릅니다.

**필요한 것**

- iOS 26.4 또는 iPadOS 26.4 이상, 최신 Claude 앱
- Claude Pro, Max, Ultra 요금제 (위젯은 [베타 기능](https://support.claude.com/en/articles/18999074)이고, 만들 때 사용량이 듭니다)
- 안드로이드는 지원하지 않습니다

## 화면 읽는 법

![큰 크기, 아주 큰 크기, 밤 테마](images/sizes.png)

- **큰 역**은 다음 일정, **작은 역**은 그 뒤 일정입니다. 국기는 어느 나라 일정인지 나타냅니다.
- **오늘** 역은 일정이 다가올수록 다음 역에 가까워집니다.
- **주황색 이름**은 핵심 일정입니다.
- 큰 크기의 **물결**은 앞으로 여섯 달의 월별 일정 수입니다.
- 아침 7시와 저녁 7시에 낮 테마와 밤 테마가 바뀝니다.
- 화살표를 누르면 다음 일정으로 넘어갑니다. 잠금 화면에도 넣을 수 있습니다.

아주 큰 크기는 아이패드나 iOS 27 아이폰에서만 됩니다.

## 들어 있는 일정

2027년 일정 64개입니다. 2026년 12월 23일 기준입니다.

| 일정 | 개수 | 출처 |
|---|---:|---|
| 미국 고용보고서, 소비자물가(CPI) | 24 | [미국 노동통계국](https://www.bls.gov/schedule/2027/home.htm) |
| 미국 FOMC | 8 | [연방준비제도](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm) |
| ECB 통화정책회의 | 8 | [유럽중앙은행](https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html) |
| BOJ 금융정책결정회의 | 8 | [일본은행](https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm) |
| 영란은행 금리 결정 | 8 | [영란은행](https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates) |
| 한국 금융통화위원회 | 8 | [언론 보도](https://biz.sbs.co.kr/amp/article/20000343023) |

이 일정은 저절로 갱신되지 않습니다. 아래처럼 Claude에게 말해서 고치세요.

## 내 것으로 바꾸기

위젯을 만든 채팅에서 말하면 됩니다.

| 하고 싶은 것 | 이렇게 말하세요 |
|---|---|
| 일정 추가 | "3월 20일에 우리 회사 주총 넣어줘" |
| 예상치 표시 | "이번 CPI 예상치 3.1%로 표시해줘" |
| 일정 최신화 | "공식 사이트 확인해서 일정 업데이트해줘" |
| 자동 최신화 | "매주 월요일마다 자동으로 업데이트해줘" |
| 디자인 변경 | "노선 색을 파란색으로 바꿔줘" |

자동 최신화는 본인 Claude 계정의 예약 작업으로 돌고, 본인 사용량을 씁니다.

## 안 될 때

- **위젯 목록에 Claude가 없어요.** Claude 앱 아이콘을 길게 눌러 "Face ID 필요 안 함"으로 바꾸고 앱을 한 번 연 뒤 다시 찾아보세요.
- **Claude는 있는데 Widgets가 없어요.** iOS와 Claude 앱을 업데이트하세요.
- **"갱신 지연"이 떠요.** 일정을 100일 넘게 고치지 않았다는 뜻입니다. "일정 업데이트해줘"라고 말하세요.
- **고친 내용이 안 보여요.** 반영에 한 시간쯤 걸릴 수 있습니다. Claude 앱은 일주일에 한 번은 열어 주세요.
- **Claude가 저장소를 못 받아요.** 이 페이지의 **Code → Download ZIP**으로 받은 파일을 채팅에 첨부하고 같은 말을 하세요.

잘못된 날짜나 오류는 [Issues](https://github.com/MarcoYou/market-calendar-widget/issues)에 남겨 주세요.

## 유의 사항

- 일정은 예고 없이 바뀔 수 있습니다. 중요한 날짜는 출처에서 다시 확인하세요.
- 정보 제공용이며 투자 권유가 아닙니다.
- Anthropic이 만들거나 보증한 위젯이 아닙니다.

## 라이선스

[MIT 라이선스](LICENSE)입니다. 저작권 표시만 남기면 자유롭게 쓰고, 고치고, 나눌 수 있습니다.

만든 사람: 유건호 ([@MarcoYou](https://github.com/MarcoYou))

---

**English:** An iPhone Home Screen widget for Claude that shows the days left until the next major market event (FOMC, ECB, BOJ, BoE, Bank of Korea, US CPI and jobs) as a subway map. The widget's text is in Korean. To install it, paste this into the Claude app: `Get https://github.com/MarcoYou/market-calendar-widget and make it my iPhone widget, following INSTALL.md`. Requires iOS 26.4 or later and a Claude Pro, Max or Ultra plan. MIT License.
