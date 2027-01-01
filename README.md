<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="images/logo-dark.svg"><img src="images/logo-light.svg" width="112" alt="마켓 캘린더 로고"></picture></p>

<h1 align="center">마켓 캘린더 위젯</h1>

<p align="center">애널리스트가 만든 국내외 주식시장 일정 위젯</p>

<p align="center">
  <a href="README.md"><img alt="iOS용 보기" src="https://img.shields.io/badge/iOS-DE6A41?style=for-the-badge&logo=apple&logoColor=white"></a>
  <a href="README.android.md"><img alt="안드로이드용 보기" src="https://img.shields.io/badge/Android-8A7A70?style=for-the-badge&logo=android&logoColor=white"></a>
</p>

<p align="center"><sub>iOS 26.4 이상 · Claude Pro, Max, Ultra</sub></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/hero-dark.png">
  <img alt="위젯 모음: 작은 크기, 중간 크기, 큰 크기, 아주 큰 크기, 잠금 화면, 낮 테마와 밤 테마. 아주 큰 크기는 핸드폰 홈 화면에 놓인 모습이다. 다음 일정까지 남은 날이 지하철 노선도로 보인다" src="images/hero-light.png">
</picture>

<p align="center"><sub>실제 일정을 2027년 1월 4일 기준으로 그린 그림입니다(일부 칸은 다른 날). 예상치는 2026년 12월 27일 추정치입니다. 노선 두께는 실제 위젯보다 조금 강조했습니다.</sub></p>

## <img src="images/stop.svg" height="20" alt=""> 설치

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/steps-dark.png">
  <img alt="1 한 줄 복사, 2 Claude에 붙여 넣기, 3 홈 화면에 추가" src="images/steps-light.png">
</picture>

```
https://github.com/MarcoYou/market-calendar-widget 를 받아서 INSTALL.md대로 내 아이폰 위젯으로 만들고, 홈 화면에 놓는 순서도 사진으로 보여줘
```

위젯이 만들어지면 아이폰의 Claude 앱에서 그 채팅을 열고, 위젯 카드에 **검토**나 **허용**이 보이면 누르세요. 일정 서버에서 일정을 받아 오는 데 필요합니다. 그다음 홈 화면에 이 순서로 놓으면 됩니다. 같은 사진과 설명을 Claude가 채팅에서도 보여 줍니다.

<p align="center">
<img src="images/guide/ios-1.jpg" width="32%" alt="1. 홈 화면 빈 곳을 길게 누르고, 왼쪽 위 붓 모양 버튼을 누른다">
<img src="images/guide/ios-2.jpg" width="32%" alt="2. 메뉴에서 위젯 추가를 누른다">
<img src="images/guide/ios-3.jpg" width="32%" alt="3. 검색 칸에 Claude를 쓰고 목록에서 Claude를 누른다">
<br><br>
<img src="images/guide/ios-4.jpg" width="32%" alt="4. 제목이 위젯인 화면까지 왼쪽으로 밀고, 위젯 추가를 누른다">
<img src="images/guide/ios-5.jpg" width="32%" alt="5. 마켓 캘린더가 안 보이면 위젯을 길게 눌러 위젯 편집을 누른다">
<img src="images/guide/ios-6.jpg" width="32%" alt="6. 위젯 이름을 눌러 목록에서 마켓 캘린더 by 유건호를 고른다">
</p>

1번의 붓 모양 버튼은 iOS 버전에 따라 **편집**이라고 적혀 있기도 합니다. 4번까지 하고 마켓 캘린더가 바로 보이면 **5번과 6번은 건너뛰세요.**

- **추천 크기:** **아주 큰 크기**(일정 9개)를 가장 추천하고, 그다음은 **큰 크기**(일정 5개)입니다. 둘 다 금리 회의가 몰린 달까지 한눈에 보입니다. 아주 큰 크기는 iOS 27 아이폰과 아이패드에서 됩니다.
- **아이패드와 맥:** 아주 큰 크기가 **가로로 넓은 모양**으로 나옵니다. 왼쪽에 다음 일정과 물결, 오른쪽에 이어지는 일정이 놓이고, 일정 수는 9개로 같습니다.
- **크기 바꾸기:** 위젯을 길게 눌러 메뉴 맨 위의 네모 그림을 고릅니다.
- **잠금 화면:** 잠금 화면을 길게 눌러 **사용자화**를 누르고, Claude의 **위젯**을 넣은 뒤 그것을 눌러 마켓 캘린더를 고릅니다.

> [!NOTE]
> iOS 26.4 이상과 Claude Pro, Max, Ultra 요금제가 필요합니다. 위젯은 Claude의 [베타 기능](https://support.claude.com/en/articles/18999074)이고, 만들 때 사용량이 듭니다. 안드로이드 폰이라면 [안드로이드용](README.android.md)을 보세요.

## <img src="images/stop.svg" height="20" alt=""> 읽는 법

| 표시 | 뜻 |
|---|---|
| **국기가 든 큰 역** | 다음 일정. 옆의 D-숫자가 남은 날입니다 |
| **열차** | 오늘. 일정이 다가올수록 다음 역에 가까워지고, 결과가 나온 날에는 그 역에 서 있습니다 |
| **작은 역** | 그 뒤에 이어지는 일정 |
| **주황색 이름** | 핵심 일정 (FOMC, 금융통화위원회) |
| **미정** | 날짜가 아직 발표되지 않은 일정 |
| **예상 칩** | 예상치. 발표되면 그 앞에 실제값이 붙습니다 |
| **물결** | 앞으로 여섯 달의 금리 회의. 높을수록 회의가 많은 달입니다. FOMC, 금통위, ECB, BOJ, 영란은행을 세고, FOMC와 금통위는 두 배로 칩니다 |
| **서퍼** | 오늘의 위치. 물결은 늘 이번 달부터 시작하고, 서퍼는 그 안에서 하루에 조금씩 오른쪽으로 갑니다. 금리 회의가 많은 달에는 높은 물결을 탑니다 |
| **물결의 달 이름** | 지금 보는 달이 진하게 표시됩니다. 다른 달을 누르면 위쪽이 그 달 일정으로 바뀝니다. 이번 달을 누르거나 10분이 지나면 다음 일정으로 돌아옵니다 |
| **화살표와 1/10** | 다음 일정으로 넘기기. 숫자는 지금 몇 번째 쪽인지이고, 넘기면 주황색이 됩니다. 다음 날이 되면 첫 쪽으로 돌아옵니다 |
| **지난** | 첫 쪽에서 왼쪽 화살표를 누르면 최근 사흘 안에 발표된 결과가 날짜 순서대로 나옵니다. 오늘 나온 결과는 첫 쪽에 크게 보이고, 오늘 남은 일정이 있으면 12시간 뒤 그 일정으로 바뀝니다 |

<img alt="같은 일정의 3일 전, 하루 전, 당일 모습을 낮 테마와 밤 테마로 비교한 그림. 오늘을 나타내는 열차가 다음 역에 가까워지다가 당일에 역으로 들어오고, D-DAY 글자가 주황색이 된다" src="images/days.png">

오늘을 나타내는 **열차**가 매일 다음 역으로 다가가고, 당일에는 역으로 들어오면서 **D-DAY**가 주황색으로 바뀝니다. 핵심 일정은 처음부터 주황색입니다.

<img alt="처음 화면과 2월을 눌렀을 때를 낮 테마와 밤 테마로 비교한 그림. 2월을 누르면 2월 이름이 진해지고 목록이 2월 일정으로 바뀐다" src="images/months.png">

물결 안의 **달 이름을 누르면** 그 달 일정만 모아 봅니다. 큰 크기와 아주 큰 크기에서 됩니다. 그림은 아이패드와 맥에서 보이는 가로로 넓은 모양입니다.

<img alt="같은 위젯의 낮 테마와 밤 테마. 낮에는 미색 종이, 밤에는 남색 바탕" src="images/themes.png">

낮 테마와 밤 테마는 아침 7시와 저녁 7시에 바뀝니다.

## <img src="images/stop.svg" height="20" alt=""> 지원 일정

2027년 국내외 시장 일정 약 200개입니다. 일정 서버에서 한 시간마다 받아 오므로 **새 일정과 바뀐 날짜가 저절로 반영됩니다.**

| | 일정 | 출처 |
|:-:|---|---|
| <img src="images/flags/us.png" width="30" alt="미국"> | 고용보고서, 소비자물가(CPI), 생산자물가(PPI), JOLTS | [미국 노동통계국](https://www.bls.gov/schedule/2027/home.htm) |
| <img src="images/flags/us.png" width="30" alt="미국"> | GDP, 개인소득·지출(PCE), 소매판매, 내구재 주문 | [미국 예산관리국](https://www.whitehouse.gov/wp-content/uploads/2026/10/FY2027-PFEI.pdf) |
| <img src="images/flags/us.png" width="30" alt="미국"> | FOMC | [연방준비제도](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261112a.htm) |
| <img src="images/flags/kr.png" width="30" alt="한국"> | 금융통화위원회 | [언론 보도](https://biz.sbs.co.kr/amp/article/20000343023) |
| <img src="images/flags/kr.png" width="30" alt="한국"> | 수출입동향 | [산업통상부](https://www.motir.go.kr/kor/article/ATCL3f49a5a8c) |
| <img src="images/flags/kr.png" width="30" alt="한국"> | 소비자물가동향, 산업활동동향 (발표 계획이 나온 달까지) | [국가데이터처](https://mods.go.kr/menu.es?mid=a10305000000) |
| <img src="images/flags/kr.png" width="30" alt="한국"> | 선물·옵션 만기, 코스피200 정기변경 | 한국거래소 [선물 안내](https://open.krx.co.kr/contents/OPN/01/01040201/OPN01040201.jsp), [지수 방법론](https://global.krx.co.kr/contents/GLB/02/0205/0205020300/GLB0205020300.jsp) |
| <img src="images/flags/eu.png" width="30" alt="유럽연합"> | ECB 통화정책회의 | [유럽중앙은행](https://www.ecb.europa.eu/press/calendars/mgcgc/html/index.en.html) |
| <img src="images/flags/jp.png" width="30" alt="일본"> | BOJ 금융정책결정회의, 단칸 | 일본은행 [회의](https://www.boj.or.jp/en/mopo/mpmsche_minu/index.htm), [통계](https://www.boj.or.jp/en/statistics/outline/index.htm) |
| <img src="images/flags/gb.png" width="30" alt="영국"> | 영란은행 금리 결정 | [영란은행](https://www.bankofengland.co.uk/monetary-policy/upcoming-mpc-dates) |
| <img src="images/flags/cn.png" width="30" alt="중국"> | 양회, 당대회, 중앙경제공작회의 | [중국 정부망](https://www.gov.cn/yaowen/liebiao/202512/content_7052938.htm), [인민망](https://cpc.people.com.cn/n1/2026/1030/c64094-40824306.html), [신화통신](https://www.news.cn/politics/20261210/9b680b6d894b41ca8417ce2331720095/c.html) |
| 지&#8288;수 | MSCI 한국지수, S&P500·나스닥100 변경 | [MSCI](https://www.msci.com/eqb/pressreleases/archive/ir_dates.pdf), [나스닥](https://indexes.nasdaqomx.com/docs/methodology_NDX.pdf) |
| 행&#8288;사 | G7·G20 정상회의, OPEC+, 선거, CES, MWC, 학회 등 | 각 주최 기관, 언론 보도 |

날짜가 아직 발표되지 않은 일정은 지난 개최 시기를 근거로 "6월 중"처럼 달만 쓰고, D-숫자 대신 **미정**으로 표시합니다.

예상치는 미국 물가(CPI, PCE)와 GDP에만 나옵니다. 증권사 설문이 아니라 [클리블랜드 연은](https://www.clevelandfed.org/indicators-and-data/inflation-nowcasting)과 [애틀랜타 연은](https://www.atlantafed.org/cqer/research/gdpnow)이 모형으로 계산한 추정치입니다.

## <img src="images/stop.svg" height="20" alt=""> 커스터마이징

위젯을 만든 채팅에서 말하면 Claude가 고칩니다.

| 하고 싶은 것 | 이렇게 말하세요 |
|---|---|
| 내 일정 추가 | "3월 20일에 우리 회사 주총 넣어줘" |
| 예상치 직접 넣기 | "이번 CPI 예상치 3.1%로 표시해줘" |
| 디자인 변경 | "노선 색을 파란색으로 바꿔줘" |
| 새 버전 받기 | "이 저장소의 최신 버전으로 바꿔줘" |

내가 넣은 일정은 내 위젯에만 보이고, 서버 일정과 함께 표시됩니다. 고친 뒤 위젯 카드에 **업데이트**가 보이면 눌러 주세요.

## <img src="images/stop.svg" height="20" alt=""> 문제 해결

<details>
<summary>위젯 목록에 Claude가 없어요</summary>

Claude 앱이 Face ID로 잠겨 있으면 목록에 나오지 않습니다. 앱 아이콘을 길게 눌러 "Face ID 필요 안 함"으로 바꾸고, 앱을 한 번 연 뒤 다시 찾아보세요. 이때 Claude 채팅의 잠금도 함께 풀립니다.
</details>

<details>
<summary>Claude는 있는데 "위젯" 화면이 없어요</summary>

왼쪽으로 끝까지 밀어 보세요. 뒤쪽에 있습니다. 그래도 없으면 iOS와 Claude 앱을 업데이트하세요.
</details>

<details>
<summary>위젯은 놓았는데 일정이 안 나와요</summary>

채팅의 위젯 카드를 눌러 **검토**나 **허용**이 남아 있는지 확인하고, Claude 앱을 한 번 열어 주세요.
</details>

<details>
<summary>"갱신 지연"이 떠요</summary>

나흘 넘게 일정 서버에서 새 목록을 받지 못했다는 뜻입니다. 인터넷 연결을 확인하고 Claude 앱을 한 번 열어 주세요. 계속되면 [Issues](https://github.com/MarcoYou/market-calendar-widget/issues)에 알려 주세요.
</details>

<details>
<summary>위젯 대신 "이 크기 추가 요청하기"가 떠요</summary>

그 크기가 없는 예전 버전이라는 뜻입니다. 위젯을 만든 채팅에 이 페이지 주소와 함께 "최신 버전으로 바꿔줘"라고 말하고, 위젯 카드에 **업데이트**가 보이면 누르세요. 가로로 넓은 크기는 2026년 12월 27일 버전부터 들어 있습니다.
</details>

<details>
<summary>고친 내용이 안 보여요</summary>

채팅의 위젯 카드에 **업데이트**가 보이면 누르세요. 누르기 전에는 예전 그대로 보입니다. 반영에 한 시간쯤 걸릴 수 있습니다. Claude 앱은 일주일에 한 번은 열어 주세요.
</details>

<details>
<summary>Claude가 저장소를 못 받아요</summary>

이 페이지의 **Code → Download ZIP**으로 받은 파일을 채팅에 첨부하고 같은 말을 하세요.
</details>

**그래도 안 되거나 날짜가 틀렸다면** 위젯을 만든 채팅에 "날짜가 틀렸어", "위젯이 이상해"처럼 말하세요. Claude가 먼저 고쳐 보고, 안 되면 제작자에게 보낼 신고 글을 써 줍니다. 확인하고 등록만 누르시면 됩니다(GitHub 계정 필요). 새 채팅이라면 이 페이지 주소를 함께 붙여 넣으세요.

직접 쓰시려면 [여기](https://github.com/MarcoYou/market-calendar-widget/issues/new?template=problem.yml)에 남겨 주세요.

## <img src="images/stop.svg" height="20" alt=""> 유의 사항 및 라이선스

- 개인 프로젝트이며 소속 회사와 무관합니다.
- 일정은 예고 없이 바뀔 수 있습니다. 중요한 날짜는 출처에서 다시 확인하세요.
- 정보 제공용이며 투자 권유가 아닙니다.
- 위젯은 일정을 받으려고 제작자의 일정 서버에 접속합니다. 사용자가 넣은 일정이나 개인 정보는 보내지 않으며, 일반 웹사이트처럼 접속 기록은 남을 수 있습니다. 쓰이는 위젯 수를 세려고 "오늘 첫 접속", "이번 주 첫 접속", "새 설치" 표시를 함께 보냅니다. 기기 고유번호는 만들거나 보내지 않습니다.
- 일정 서버는 무료로 운영하며, 예고 없이 바뀌거나 멈출 수 있습니다.
- Anthropic이 만들거나 보증한 위젯이 아닙니다.
- Apple과 iOS는 Apple Inc.의, Android는 Google LLC의 상표입니다.
- 코드는 [MIT 라이선스](LICENSE)입니다. 저작권 표시만 남기면 자유롭게 쓰고, 고치고, 나눌 수 있습니다. 일정과 예상치 자료는 각 출처의 이용 조건을 따릅니다.

<p align="center"><br>마음에 드셨다면 오른쪽 위 ⭐ <b>Star</b>를 눌러 주세요.</p>

<p align="center">created by <a href="https://github.com/MarcoYou">유건호</a></p>
