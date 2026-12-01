# 진행 상황과 다음 할 일

마지막 갱신: 2026-12-01

> 이 문서는 **현재 상태와 다음 행동**만 적습니다. 완료된 작업의 자세한 내용은
> [작업 기록](HISTORY.md), SNS·홍보 현황은 [홍보 진행 상황](marketing/PROGRESS.md)을 보세요.

## 현재 상태

- 프로덕션: https://keywi.kr
- 검색어 이력 수집·날짜별 기록·인사이트 글 20편이 운영 중입니다. 주간 리포트는
  [9월 14~20일](https://keywi.kr/articles/weekly-trending-2026-09-14)과
  [9월 21~27일](https://keywi.kr/articles/weekly-trending-2026-09-21),
  [9월 28일~10월 4일](https://keywi.kr/articles/weekly-trending-2026-09-28),
  [10월 5일~11일](https://keywi.kr/articles/weekly-trending-2026-10-05),
  [10월 12일~18일](https://keywi.kr/articles/weekly-trending-2026-10-12),
  [10월 19일~25일](https://keywi.kr/articles/weekly-trending-2026-10-19),
  [10월 26일~11월 1일](https://keywi.kr/articles/weekly-trending-2026-10-26),
  [11월 2일~8일](https://keywi.kr/articles/weekly-trending-2026-11-02),
  [11월 9일~15일](https://keywi.kr/articles/weekly-trending-2026-11-09),
  [11월 16일~22일](https://keywi.kr/articles/weekly-trending-2026-11-16),
  [11월 23일~29일](https://keywi.kr/articles/weekly-trending-2026-11-23), 월간 결산은
  [9월](https://keywi.kr/articles/monthly-trending-2026-09)과 [10월](https://keywi.kr/articles/monthly-trending-2026-10),
  [11월](https://keywi.kr/articles/monthly-trending-2026-11)을 썼습니다(11월 16일 주 이후 세 편은 12월 1일 작성·배포, PR #54).
- Search Console(12월 1일 확인, 색인 보고서는 11월 27일 기준): 색인된 페이지 79 → **77개**, "noindex 태그에 의해 제외됨" 28 → 17개,
  "발견됨 - 현재 색인이 생성되지 않음" 1,467 → 1,497개, "크롤링됨 - 현재 색인 생성 안 됨" 377 → 389개, "리디렉션이 포함된 페이지" 2개입니다.
  최근 28일 실적은 클릭 53·노출 247(11월 1일 ~ 28일)로 조금 늘었지만 **클릭은 전부 홈**이고(그 밖에는 `/keyword/*` 노출 1회씩),
  하루 노출은 평균 9회 안팎으로 목표(하루 20회)에 못 미칩니다. 3개월 기준으로는 클릭 172·노출 2,460이며 글 중에는
  `google-trends-vs-naver-datalab`(노출 288)·`naver-realtime-search-ended`(224)가 예전에 받은 노출이 남아 있습니다.
  색인을 요청한 글들은 모두 크롤링됐지만 여전히 **"크롤링됨 - 현재 색인이 생성되지 않음"**입니다(아래 1번).
  사이트 전체 평가가 낮다는 판단은 그대로입니다([조사 문서 10\~12절](SEO-INCIDENT-2026-10.md)).
- 사이트맵: 본 사이트맵(52개)과 임시 `/sitemap-keywords.xml`(1,868개)을 10월 14일 제출, 둘 다 "성공".
- AdSense: 9월 14일 첫 신청, 9월 15일 재신청 **모두 "가치가 별로 없는 콘텐츠"로 반려**(10월 2일 확인).
  원인은 사이트맵의 98%를 차지한 검색어 상세 페이지 1,899개로 보고, 10월 2일 이 페이지들을 `noindex`하고
  사이트맵에서 뺐습니다([작업 기록 1-23절](HISTORY.md)). **10월 19일 세 번째 심사를 요청했고 결과를 기다리는 중입니다.**
- Vercel 사용량(11월 19일, 10월 19일 ~ 11월 18일, **누꼬와 같은 Hobby 계정 합계**): CDN Requests **1,010,273 / 1M(초과)**,
  Fast Origin Transfer 9.28 / 10 GB. 그중 키위가 CDN Requests 61%(613K), Fast Origin Transfer 84%(7.82 GB)입니다.
  11월 2일 Firewall Bot Protection(Challenge)으로 브라우저 위장 크롤러(당시 56%)를 막아 11월 3~10일은 내려갔다가,
  11월 11일 이후 다시 올랐습니다. Bot Protection은 검증된 봇을 통과시키는데, 11월 19일 하루 통과 13.6K 중
  GPTBot 5.1K·OAI-SearchBot 1.4K·SemrushBot 886이었고 `trending-on-naver.vercel.app` 주소로도 3.9K가 들어왔습니다
  (Hobby Firewall은 최근 하루만 보여 급등 날의 구성은 직접 확인하지 못했습니다). 11월 19일 조치:
  검색어별 OG 이미지 삭제(PR #48), robots.txt로 GPTBot·SemrushBot 전체·OAI-SearchBot `/keyword/` 차단,
  검색어·날짜 페이지 CDN 60초 캐시(`Vercel-CDN-Cache-Control`, ISR Writes 안 씀), `.vercel.app` → `keywi.kr` 308.
  **11월 21일쯤 Usage의 프로젝트별 그래프와 Firewall Traffic의 User Agent 순위로 효과를 확인**합니다.
  ISR Writes는 9월 28일 이후 하루 거의 0입니다.
- 인사이트 목록은 한 페이지 10개씩 나눕니다(`/articles`, `/articles/page/2`…, 10월 14일).
- 기존 인사이트 글 9편은 사용자 확인 결과 충분합니다. 경험·의견을 추가하는 일은 **없습니다**.
- **겨울 시즌 눈 효과**(11월 24일 작업, 11월 26일 PR #52로 배포): 배경에 눈이 내리고 홈 제목·순위 카드 위에 눈이 쌓입니다.
  라이트 모드는 배경 없이 흰 화면 위에 옅은 회색빛 눈송이 + 부드러운 그림자로 내립니다(11월 26일 개정). **2월까지만** 켜지고 3월 1일부터
  코드 수정 없이 원래 화면으로 돌아갑니다. 규칙은 [CLAUDE.md](../CLAUDE.md) "겨울 시즌 효과", 결정 과정은
  [작업 기록 1-24절](HISTORY.md).

## 다음에 할 일

1. **새 글 색인 요청 — Claude, 12월 2일.** 12월 1일 `monthly-trending-2026-11`의 색인을 요청했습니다(요청 전 "Google에 아직
   알려지지 않은 URL"). 이어서 `weekly-trending-2026-11-16`을 요청하려 했지만 **"할당량 초과 — 일일 할당량을 초과"**가 떠
   막혔습니다. 다음 날 `weekly-trending-2026-11-16`·`weekly-trending-2026-11-23`을 요청합니다.
   11월 16일에 요청한 `weekly-trending-2026-11-09`는 같은 날 오전 9시 1분에 크롤링됐지만 "크롤링됨 - 현재 색인이 생성되지 않음"입니다.
   **요청하면 바로 크롤링은 되지만 색인은 거절**되는 패턴이 7주째 이어집니다.
2. **구글 색인 회복 지켜보기 — Claude, 매주(다음 12월 7일).** Search Console에서 볼 것:
   - 색인 생성 보고서: 색인된 `/keyword/*`(10월 9일 기준 75개)가 줄어 "noindex 태그에 의해 제외됨"으로 옮겨 가는지.
     11월 27일 기준 noindex 제외가 28 → 17개로 오히려 줄었습니다. 보고서에서 빠진 페이지가 어디로 갔는지 예시 목록으로 확인합니다.
     거의 0이 되면 `/sitemap-keywords.xml` 제출을 지우고 라우트도 삭제합니다([조사 문서 12절](SEO-INCIDENT-2026-10.md)).
   - 글·`/articles`가 다시 색인되는지(URL 검사), 홈 하루 노출이 20회 이상으로 돌아오는지.
   - 몇 주가 지나도 `/keyword/*` 정리 후 글 색인이 돌아오지 않으면 다른 원인(날짜별 기록 페이지의 틀 반복 등)을 봅니다.
3. **AdSense 세 번째 심사 결과 확인 — 사용자.** 10월 19일 요청. 글 색인이 회복되기 전에 넣은 신청이라
   같은 이유("가치가 별로 없는 콘텐츠")로 반려될 수 있습니다. 결과가 나오면 날짜와 사유를 알려 주세요.
   - 승인되면: 광고 단위 3개(`leaderboard`, `rectangle`, `in-feed`)를 만들어 `shared/config/adsense.ts`에 연결합니다.
   - 반려되면: 글 색인이 돌아오고 직접 쓴 글이 20편 안팎이 될 때까지 다음 신청을 미룹니다.
4. **다음 주간 리포트 — Claude, 12월 7일(월).** 11월 30일 ~ 12월 6일 기록을 지난 리포트들과 같은 로컬 스크립트 방식으로
   집계합니다. 이어 볼 것: 12월 1일 밤 U-17 월드컵 32강 한일전, 밤 9시 반 외국어 '내일 날씨'가 돌아오는지(11월 23일 주에 사라짐),
   '\~최신 뉴스 알려줘' 질문 문장(11월 12개, 30일에도 2개), 젠슨 황·엔비디아 후속, 철도노조 준법투쟁, 연말 시상식.
   **11일 수능 성적 발표**는 그다음 주(12월 7일 ~ 13일) 리포트에서 봅니다.
5. **수집 공백 원인 — Claude, 다음 작업 때.** 11월 20일 02:05 ~ 07:59 약 6시간 기록이 없습니다. 다시 생기면 곧바로
   `cron.job_run_details`(7일 보관)와 Vercel `/api/collect` 로그를 확인합니다. 지금은 로그가 지워져 원인을 못 봅니다.

6. **3월 초 눈 효과 꺼짐 확인 — Claude, 3월 1일 이후 첫 작업 때.** 홈에서 눈과 쌓인 눈이 사라졌는지 봅니다.
   다음 겨울에도 쓸지 정해서, 안 쓰면 `snowfall.tsx`·`snow-ledges.ts`와 관련 토큰·`data-snow-ledge`를 지웁니다
   (그대로 두면 11월에 다시 켜집니다).

## 이후 콘텐츠 후보

- 10월 초 노벨상 발표 주: 발표 관련 검색어 흐름
- 기록이 더 쌓이면: 요일·시간대별 순위 변화, 한 검색어의 진입부터 이탈까지

## 관리 메모

- 순위 출처는 **구글 트렌드 RSS**, 검색량 추이는 **네이버 데이터랩**입니다. 주간 리포트는
  월요일~일요일 기준으로 집계하고, 검색어가 오른 이유는 출처를 확인해 서술합니다.
- `.agents/`, `.claude/`, `skills-lock.json`은 기존의 미추적 로컬 파일입니다. 커밋 또는
  `.gitignore` 처리 여부는 아직 정하지 않았으므로 임의로 건드리지 않습니다.
- 작업·배포 규칙은 [CLAUDE.md](../CLAUDE.md), 과거 결정과 문제 해결 과정은
  [HISTORY.md](HISTORY.md)에 있습니다.

완료된 항목은 여기서 길게 누적하지 않고 작업 기록으로 옮깁니다.
