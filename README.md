<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg"><img src="images/logo-light.svg" width="112" alt="주식시장 캘린더 로고"></picture></p>

<h1 align="center">주식시장 캘린더 위젯</h1>

<p align="center">국내외 주식시장 주요 일정을 보여 주는 Claude 위젯</p>

<p align="center">
  <a href="README.md"><img alt="iOS용 보기" src="https://img.shields.io/badge/iOS-DE6A41?style=for-the-badge&logo=apple&logoColor=white"></a>
  <a href="README.android.md"><img alt="안드로이드용 보기" src="https://img.shields.io/badge/Android-8A7A70?style=for-the-badge&logo=android&logoColor=white"></a>
</p>

<p align="center"><sub>iOS 26.4 이상 · Claude Pro, Max, Ultra</sub></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/hero-dark.png">
  <img alt="위젯 모음: 작은 크기, 중간 크기, 큰 크기, 아주 큰 크기, 잠금 화면, 낮 테마와 밤 테마. 다음 일정까지 남은 날이 지하철 노선도로 보인다" src="images/hero-light.png">
</picture>

<p align="center"><sub>날짜는 실제 일정이고, 예상치 3.1%는 표시 방법을 보여 주는 예시입니다.</sub></p>

## <img src="images/stop.svg" height="20" alt=""> 설치

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/steps-dark.png">
  <img alt="1 한 줄 복사, 2 Claude에 붙여 넣기, 3 홈 화면에 추가" src="images/steps-light.png">
</picture>

```
https://github.com/MarcoYou/market-calendar-widget 를 받아서 INSTALL.md대로 내 아이폰 위젯으로 만들어줘
```

위젯이 만들어지면 Claude 앱을 한 번 열고, 홈 화면을 길게 눌러 **편집 → 위젯 추가 → Claude → Widgets**를 넣으세요. **선택**을 눌러 "주식시장 캘린더"를 고르면 끝입니다.

> [!NOTE]
> iOS 26.4 이상과 Claude Pro, Max, Ultra 요금제가 필요합니다. 위젯은 Claude의 [베타 기능](https://support.claude.com/en/articles/18999074)이고, 만들 때 사용량이 듭니다. 안드로이드 폰이라면 [안드로이드용](README.android.md)을 보세요.

## <img src="images/stop.svg" height="20" alt=""> 읽는 법

| 표시 | 뜻 |
|---|---|
| **국기가 든 큰 역** | 다음 일정. 옆의 D-숫자가 남은 날입니다 |
| **오늘** 역 | 일정이 다가올수록 다음 역에 가까워집니다 |
| **작은 역** | 그 뒤에 이어지는 일정 |
| **주황색 이름** | 핵심 일정 |
| **예상 칩** | 시장 예상치. 발표되면 그 앞에 실제값이 붙습니다 |
| **물결** | 앞으로 여섯 달의 월별 일정 수 |
| **화살표** | 다음 일정으로 넘기기 |

낮 테마와 밤 테마는 아침 7시와 저녁 7시에 바뀝니다. 아주 큰 크기는 아이패드나 iOS 27 아이폰에서만 됩니다.

## <img src="images/stop.svg" height="20" alt=""> 지원 일정

2027년 일정 64개입니다. 2026년 12월 23일 기준이며 저절로 갱신되지는 않습니다.

| | 일정 | 개수 | 출처 |
|:-:|---|--:|---|
| <img src="images/flags/us.png" width="30" alt="미국"> | 고용보고서, 소비자물가(CPI) | 24 | [미국 노동통계국](https://www.bls.gov/schedule/2027/home.htm) |
| <img src="images/flags/us.png" width="30" alt="미국"> | FOMC | 8 | [연방준비제도](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm) |
| <img src="images/flags/kr.png" width="30" alt="한국"> | 금융통화위원회 | 8 | [언론 보도](https://biz.sbs.co.kr/amp/article/20000343023) |
| <img src="images/flags/eu.png" width="30" alt="유럽연합"> | ECB 통화정책회의 | 8 | [유럽중앙은행](https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html) |
| <img src="images/flags/jp.png" width="30" alt="일본"> | BOJ 금융정책결정회의 | 8 | [일본은행](https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm) |
| <img src="images/flags/gb.png" width="30" alt="영국"> | 영란은행 금리 결정 | 8 | [영란은행](https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates) |

## <img src="images/stop.svg" height="20" alt=""> 커스터마이징

위젯을 만든 채팅에서 말하면 Claude가 고칩니다.

| 하고 싶은 것 | 이렇게 말하세요 |
|---|---|
| 일정 추가 | "3월 20일에 우리 회사 주총 넣어줘" |
| 예상치 표시 | "이번 CPI 예상치 3.1%로 표시해줘" |
| 일정 최신화 | "공식 사이트 확인해서 일정 업데이트해줘" |
| 자동 최신화 | "매주 월요일마다 자동으로 업데이트해줘" |
| 디자인 변경 | "노선 색을 파란색으로 바꿔줘" |

자동 최신화는 본인 Claude 계정의 예약 작업으로 돌고, 본인 사용량을 씁니다.

## <img src="images/stop.svg" height="20" alt=""> 문제 해결

<details>
<summary>위젯 목록에 Claude가 없어요</summary>

Claude 앱 아이콘을 길게 눌러 "Face ID 필요 안 함"으로 바꾸고, 앱을 한 번 연 뒤 다시 찾아보세요.
</details>

<details>
<summary>Claude는 있는데 Widgets가 없어요</summary>

iOS와 Claude 앱을 업데이트하세요.
</details>

<details>
<summary>"갱신 지연"이 떠요</summary>

일정을 100일 넘게 고치지 않았다는 뜻입니다. "일정 업데이트해줘"라고 말하세요.
</details>

<details>
<summary>고친 내용이 안 보여요</summary>

반영에 한 시간쯤 걸릴 수 있습니다. Claude 앱은 일주일에 한 번은 열어 주세요.
</details>

<details>
<summary>Claude가 저장소를 못 받아요</summary>

이 페이지의 **Code → Download ZIP**으로 받은 파일을 채팅에 첨부하고 같은 말을 하세요.
</details>

잘못된 날짜나 오류는 [Issues](https://github.com/MarcoYou/market-calendar-widget/issues)에 남겨 주세요.

## <img src="images/stop.svg" height="20" alt=""> 유의 사항 및 라이선스

- 개인 프로젝트이며 소속 회사와 무관합니다.
- 일정은 예고 없이 바뀔 수 있습니다. 중요한 날짜는 출처에서 다시 확인하세요.
- 정보 제공용이며 투자 권유가 아닙니다.
- Anthropic이 만들거나 보증한 위젯이 아닙니다.
- Apple과 iOS는 Apple Inc.의, Android는 Google LLC의 상표입니다.
- [MIT 라이선스](LICENSE)입니다. 저작권 표시만 남기면 자유롭게 쓰고, 고치고, 나눌 수 있습니다.

<details>
<summary><b>English</b></summary>

An iPhone Home Screen widget for Claude that shows the days left until the next major market event (FOMC, ECB, BOJ, BoE, Bank of Korea, US CPI and jobs) as a subway map. The widget's text is in Korean.

To install it, paste this into the Claude app:

```
Get https://github.com/MarcoYou/market-calendar-widget and make it my iPhone widget, following INSTALL.md
```

Requires iOS 26.4 or later and a Claude Pro, Max or Ultra plan. This is a personal project, not affiliated with the author's employer or Anthropic, and not investment advice. MIT License.
</details>

<p align="center"><br>created by <a href="https://github.com/MarcoYou">유건호</a></p>
