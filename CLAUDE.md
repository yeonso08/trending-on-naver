# CLAUDE.md

이 저장소에서 작업할 때 참고할 가이드입니다.

## 프로젝트 개요

**키위 (Keywi)** — 실시간 검색어 순위와 검색어 트렌드 분석을 보여주는 Next.js 앱.

- 좌: **구글 트렌드 RSS**(`trends.google.co.kr/trending/rss?geo=KR`) 기반 실시간 인기 검색어 목록. 항목을 누르면 네이버 검색 결과로 이동.
- 우: **네이버 데이터랩 검색어 트렌드 API** 기반 키워드 검색량 추이 차트.

> 레포·Vercel 프로젝트 이름에는 아직 "naver"가 남아 있지만, 실시간 순위 데이터 출처는 구글 트렌드입니다. 화면 텍스트를 고칠 때 헷갈리지 말 것.

배포: Vercel (`@vercel/analytics`, `@vercel/speed-insights` 사용 중).
원격: https://github.com/yeonso08/trending-on-naver

## 브랜드

서비스명은 **키위**, 로마자 표기는 **`Keywi`**입니다. `Kiwi`가 아닙니다.

"키워드 순위"를 줄인 이름인데, 로마자를 `keywi`로 적으면 철자에 `key`가 남아 어원이 스스로
드러나고 과일 `kiwi`·기존 키위 브랜드들(키위플러스, 키위웍스, 키위디스크 등)과 검색 결과가
갈립니다. **표기를 `kiwi`로 되돌리지 마세요.** 그러면 두 이점이 한꺼번에 사라집니다.

⚠️ **이름이 세 군데에서 서로 다릅니다. 헷갈리지 마세요.**

| 대상            | 값                                              |
| --------------- | ----------------------------------------------- |
| 서비스 브랜드   | 키위 / Keywi                                    |
| GitHub 레포     | `trending-on-naver` (안 바꿨음)                 |
| Vercel 프로젝트 | `trending-on-naver` (안 바꿨음 — CLI 인자로 씀) |
| 도메인          | **`keywi.kr`** (2026-08-28 연결 완료)           |

- **정식 주소는 apex(`https://keywi.kr`)입니다.** `www.keywi.kr`과 `http://`는 둘 다 308로
  이쪽에 합쳐집니다. `SITE.url`이 `metadataBase`를 타고 canonical·sitemap·OG를 전부 결정하므로,
  여기를 www로 적으면 canonical이 리다이렉트되는 주소를 가리켜 색인이 꼬입니다.
- DNS는 가비아에 두고 A/CNAME만 Vercel로 넘깁니다(네임서버 위임 아님). 가비아 DNS 관리는
  **CNAME 값 끝에 마침표가 필수**입니다 — 해외 등록기관과 규칙이 반대라 헷갈리기 쉽습니다.
- 색 규칙: **`--brand`(키위 그린)와 `--brand-flesh`(과육 톤)는 로고·아이덴티티 전용,
  `--heat`(오렌지)는 순위·실시간 등 데이터 표시 전용.** 섞으면 차트에서 브랜드색과
  데이터색이 구분되지 않습니다.
- 심볼은 **지평선 위로 떠오른 반단면**입니다. 키위 단면이면서 부채꼴 차트로 읽힙니다.
  **과육 · 부챗살 · 씨앗이 톤을 달리하는 세 겹 구조**이고, 이 톤 차이가 인상을 만듭니다.
  한 번 그린/흰색 두 색으로 줄여 네거티브로 파내 봤는데 훨씬 딱딱해져서 되돌렸습니다.
  선을 굵게 하거나 층을 줄이지 마세요.
- **배경 타일(둥근 초록 사각형)은 없습니다.** 심볼만 배경 위에 얹습니다. 화면에서는
  `KEYWI_TOKENS`가 CSS 변수를 물고 있어 다크 모드를 따라가고, 정적 SVG는 `KEYWI_STATIC`
  리터럴을 씁니다. `icon.svg`에는 `prefers-color-scheme` 스타일을 심어 다크 탭에서도 버팁니다.
- ⚠️ **`apple-icon.tsx`만 예외적으로 배경을 깝니다.** iOS는 투명 픽셀을 검게 칠하므로
  배경 없는 애플 아이콘은 검은 사각형이 됩니다. 초록 타일 대신 앱 표면색(`#FDFCFB`)을 씁니다.
- 도형 수치는 `src/shared/ui/brand/keywi-geometry.ts` 한 곳에만 있고, 화면용 컴포넌트
  (`keywi-mark.tsx`)와 애플 아이콘(`app/apple-icon.tsx`)이 그걸 함께 읽습니다.
  `public/brand/*.svg`와 `app/icon.svg`는 같은 수치로 뽑아낸 산출물이라 도형을 고치면
  함께 다시 만들어야 합니다.
- OG 이미지는 `app/opengraph-image.tsx`(홈) 한 장을 `ImageResponse`로 그리고, 빌드 때 한 번
  구워집니다. 공용 설정은 `shared/model/og.ts`. 검색어 상세는 `generateMetadata`에서 이 카드를
  `images`로 직접 겁니다.

  ⚠️ **검색어별 OG 라우트(`keyword/[keyword]/opengraph-image.tsx`)를 되살리지 마세요.**
  요청마다 그리는 이미지라 크롤러가 검색어 페이지를 열 때마다 함수가 돌았고, 2026-11-19에
  계정(누꼬와 같은 Hobby 계정) Fast Origin Transfer 한도 10GB 중 7.8GB를 이 프로젝트가 썼습니다.
  한도는 계정 전체에 걸리므로 넘기면 다른 프로젝트까지 멈출 수 있습니다.

  ⚠️ **`ImageResponse`(satori)는 woff2를 읽지 못합니다.** 화면용 서브셋 92개가 전부
  woff2라 여기서는 못 씁니다. OG 전용으로 `public/fonts/pretendard/og/`에 통짜 woff
  두 벌(Bold·Regular, 각 1.1MB)을 따로 둡니다. 서버에서만 읽히고 브라우저로는 안 나갑니다.
  폰트를 안 넘기면 한글이 전부 두부(□□□)가 됩니다.

  ⚠️ **페이지가 `openGraph`를 정의하면 상위의 파일 기반 `opengraph-image`가 통째로 빠집니다**
  (얕은 병합). 그래서 검색어 상세는 `images`를 직접 겁니다. 구글 RSS의 `topic.picture`는
  gstatic 핫링크에 폭이 수백 px뿐이라 `summary_large_image`에 맞지 않습니다. 다시 넣지 마세요.

## 겨울 시즌 효과 (눈)

11월\~2월(KST)에만 켜지는 계절 장식입니다. **3월 1일이 되면 코드 수정 없이 저절로 꺼지고 원래 화면으로
돌아갑니다**(다음 11월에 다시 켜짐). 결정 과정과 시도했다 버린 안은 [작업 기록 1-24절](docs/HISTORY.md).

- 기간은 `src/shared/ui/snowfall.tsx`의 `SNOW_MONTHS` 한 곳에서 정합니다. 날짜는 KST로 판단합니다.
  '동작 줄이기' 설정이면 아예 켜지지 않습니다.
- **라이트 모드는 배경 없이 흰 페이지 위에 내립니다.** 순백은 흰 배경에 묻히므로 눈송이를 아주 옅은 회색빛
  (`--snow`)으로 칠하고, 아래로 부드러운 그림자(`--snow-shadow*`, 좁게·살짝 아래로)를 번져 입체감으로 형태를 잡습니다.
  쌓인 눈도 같은 처리(`--snow-pile*`, 글자 위 눈 포함 `--snow-pile-glow-text: 1`). 그림자를 넓게 번지거나 투명도를
  낮추면 흐린 회색 점(먼지)이 됩니다.
- 켜져 있는 동안 `<html>`에 `data-snow`가 붙습니다. 배경·제목 색은 바꾸지 않습니다.
- 쌓이는 눈: `data-snow-ledge="text"`(글자 줄 맨 위에 직선) / `"box"`(상자 윗변). 지금은 홈 제목(`h1`)과
  순위 카드 래퍼에만 있습니다. 로직은 `src/shared/ui/snow-ledges.ts`.
- **산타 제설차**: 카드 윗변(최대치의 30%)이나 제목 글자 줄 위(50%, `PLOW_AT`)에 눈이 쌓이면 산타가 탄 빨간 오픈카 제설차가
  왼쪽→오른쪽으로 달리며 눈을 밀어내고(날 앞에 둔덕), 끝에서 눈덩이를 떨어뜨린 뒤 사라집니다. 쉬는 시간 20초 뒤 다시 쌓이면 또 옵니다.
  받침면이 화면에 보이고 그 위로 헤더까지 차가 들어갈 때만 출발합니다. 제목 위는 공간이 좁아 차를 줄입니다(데스크톱 0.6배, 모바일 약 0.4배).
  ⚠️ **차는 한 대이고, 두 곳을 동시에 치우지 않습니다**(사용자 요청). 기준을 넘은 곳 중 **가장 오래 안 치운 곳**부터 갑니다 —
  많이 쌓인 순으로 고르면 금방 차는 제목만 계속 치우고 카드는 영영 못 갑니다(실제로 그랬음).
  글자 위는 최대 높이가 작아(약 7px) 눈송이 하나가 쌓는 양을 최대 높이에 비례해 줄입니다(`Ledge.gain`). 안 그러면 한 송이로 최대치까지 솟아
  제설차가 지나간 자리가 곧바로 다시 덮인 것처럼 보입니다. 로직은 `src/shared/ui/snow-plow.ts`, 그림(SVG)은 `santa-plow.tsx`.
  산타 빨강·강철 회색은 그림 전용 리터럴 색입니다.
- 색 규칙: 눈·하늘은 `--snow*` 토큰 전용입니다. **브랜드 그린(`--brand`)이나 데이터 오렌지(`--heat`)를 쓰지 마세요.**
  순위 숫자·실시간 점은 시즌 중에도 오렌지 그대로입니다.
- ⚠️ 라이트 모드에서 **이미 퇴짜 맞은 안**을 다시 꺼내지 마세요: 파란/회색 동그라미 눈(물방울무늬),
  눈송이 테두리처럼 보이는 딱딱한 그림자(지금의 부드러운 그림자는 사용자 요청), 눈 결정(❄) 모양, 번진 회색 눈(먼지처럼 보임), 진한 하늘(위쪽 `88%`, 촌스러움), 배경 깔기 전부(옅은 하늘, 어두운 밤하늘 무대 — 우주 같음, 설산 풍경 — 사용자는 배경 없이 흰 화면을 원함),
  제목 뒤 흰 바탕, 제목 크리스마스 레드, 글자 획마다 쌓이는 눈, 회색 그늘 넣은 쌓인 눈.
- ⚠️ 쌓인 눈 위치는 **웹 폰트가 다 받아진 뒤** 글자를 오프스크린 캔버스에 그려 잽니다. 대체 폰트로 재면 눈이
  글자 위에 떠 버립니다(`document.fonts.check`·`loadingdone`으로 처리). 홈은 `loading.tsx` 뒤에 스트리밍되므로
  쌓일 자리는 1초마다 다시 찾습니다.
- ⚠️ **눈 그리기 effect에 `resolvedTheme`을 의존성으로 걸지 마세요.** 테마를 바꿀 때마다 쌓인 눈·제설차가 초기화되고,
  next-themes가 `<html>` 클래스를 자식 effect보다 **늦게** 바꿔서 이전 테마 색을 읽습니다(다크→라이트에서 순백 눈이 흰 화면에 묻혀 안 보였음).
  색 토큰은 `MutationObserver`로 `<html>` 클래스가 실제로 바뀐 뒤 다시 읽습니다.
- 확인할 때: 탭이 백그라운드면 그리기를 멈추므로, 자동화 브라우저 캡처가 비어 보이면 한 번 더 찍으세요.

## 명령어

패키지 매니저는 **pnpm**. npm/yarn 쓰지 말 것.

⚠️ **로컬은 pnpm 11인데 Vercel은 pnpm 9를 씁니다**(프로젝트 생성 시점 기준). 의존성이나 빌드 설정을 건드렸다면 배포 전에 Vercel과 같은 조건으로 확인하세요.

```bash
npx pnpm@9 install --frozen-lockfile   # 통과해야 배포됨
```

```bash
pnpm dev      # next dev --turbopack
pnpm build    # 배포 전 반드시 통과 확인
pnpm start
pnpm lint     # next lint --fix
pnpm format   # prettier --write
```

## 환경 변수

`.env.local`이 레포에 없습니다(gitignore). 트렌드 차트를 로컬에서 쓰려면 필요:

```
# NAVER API HUB (권장 — 이관 후 방식)
NAVER_API_HUB_KEY_ID=   # 콘솔의 Client ID     → X-NCP-APIGW-API-KEY-ID
NAVER_API_HUB_KEY=      # 콘솔의 Client Secret → X-NCP-APIGW-API-KEY

# 구 개발자센터 방식 (2027-06-30까지). 위 키가 없을 때만 사용됨
NAVER_CLIENT_ID=
NAVER_CLIENT_SECRET=
```

둘 다 없으면 `/api/trends`가 503을 반환하고 차트만 동작하지 않습니다. 실시간 검색어 목록은 키 없이도 동작합니다.

검색어 이력(Supabase)은 Vercel Marketplace 연동이 `POSTGRES_URL` 등을 **Production/Preview/Development 전부에** 등록합니다. 로컬에는 `.env.local`에 직접 합쳐 두었습니다.

```
POSTGRES_URL=               # Supavisor 트랜잭션 풀러(6543). 앱이 쓰는 값
POSTGRES_URL_NON_POOLING=   # 직접 연결(5432). 마이그레이션 적용용
CRON_SECRET=                # POST /api/collect 인증. Supabase Vault의 keywi_cron_secret과 같은 값
```

`POSTGRES_URL`이 없으면 이력 기록·조회만 조용히 빠지고(상세 페이지는 순위권 검색어만) 나머지는 동작합니다.

⚠️ **2026-12-21에 이력 DB(Supabase)를 없앴습니다**(Vercel 요금 절감). Vercel의 `POSTGRES_URL`을 지웠고, 날짜별 기록은
`src/shared/config/archive.ts`의 `ARCHIVE_ENABLED = false` 한 곳에서 끕니다 — `/daily*`는 홈으로 307, 메뉴·사이트맵에서 빠집니다.
코드는 지우지 않았습니다. 되살리려면 DB를 만들고 `POSTGRES_URL`을 다시 넣은 뒤 스위치를 `true`로 바꿉니다.
같은 날 Vercel 프로젝트의 **Fluid Compute를 켰습니다**(꺼져 있어 함수가 기다리는 시간까지 Function Duration으로 청구됐다).

⚠️ **`vercel env pull`을 그냥 실행하지 마세요.** Development 환경 값만 받아 `.env.local`을 덮어쓰는데, 네이버 키는 Production/Preview에만 등록돼 있어 로컬 키가 사라집니다.

AdSense는 별도입니다. **없어도 사이트는 정상 동작하며 광고 관련 요소가 아예 렌더되지 않습니다.**

```
NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-0000000000000000
```

`ca-pub-`으로 시작하지 않으면 무효로 봅니다. 이 값이 있어야 `<head>`의 AdSense 스크립트와
`/ads.txt`가 나갑니다. 실제 광고 지면은 `shared/config/adsense.ts`의 `ADSENSE_SLOTS`까지
채워야 렌더됩니다 — 광고 단위 ID는 승인 후 콘솔에서 만듭니다.

## 배포 (Vercel)

프로덕션: https://keywi.kr

**환경 변수는 Vercel 프로젝트 설정에도 등록해야 합니다.** `.env.local`은 로컬 전용이라, 없으면 배포본에서 차트만 조용히 사라집니다(`/api/trends`가 503).

배포에서 실제로 겪은 함정들:

1. **`pnpm-workspace.yaml`을 커밋하지 마세요.** `allowBuilds`만 담긴 pnpm 11의 로컬 산출물인데, pnpm 9는 이 파일이 있으면 워크스페이스 선언으로 보고 `packages` 필드를 요구해 install 단계에서 죽습니다 (`ERROR packages field missing or empty`). `.gitignore`에 넣어 두었습니다.
2. **Vercel은 취약한 Next.js 버전의 배포를 차단합니다.** 빌드는 `Build Completed`까지 정상으로 끝나고 그 다음 `Deploying outputs...` 단계에서 실패하므로, 빌드 로그만 보면 원인을 못 찾습니다. 로그 마지막 줄을 확인하세요.

   ```
   Vulnerable version of Next.js detected, please update immediately.
   ```

   `pnpm audit`으로 필요한 최소 버전을 확인하고 올리면 됩니다.

   ⚠️ **Vercel Firewall에서 Bot Protection(Challenge)을 켜 두었습니다**(2026-11-02, 키위 프로젝트만). 브라우저로 위장한
   데이터센터 크롤러가 `/keyword/*`를 하루 1만 건 넘게 긁어 Hobby CDN Requests 한도(월 100만)의 92%를 썼기 때문입니다.
   검증된 봇(Googlebot·네이버·OAI-SearchBot 등)은 통과하고, AI Bots 차단은 AEO 때문에 꺼 둡니다.
   **커스텀 규칙 `Allow collect cron`(`/api/collect` → Bypass)을 지우지 마세요.** Supabase `pg_net` 요청은 브라우저가 아니라
   이 규칙이 없으면 챌린지(429)에 걸려 순위 수집이 멈춥니다. 같은 이유로 Top IP `54.221.71.105`(수집 cron)를 IP 차단하지 마세요.
   `curl`로 사이트를 확인하면 이제 429 "Vercel Security Checkpoint"가 나옵니다. 정상이며, 확인은 브라우저나 Search Console 실제 URL 테스트로 합니다.

3. **배포 로그는 CLI로 봅니다.** GitHub 체크에는 성공/실패만 나옵니다.

   ```bash
   npx vercel login                       # 최초 1회
   npx vercel ls trending-on-naver        # 배포 목록과 상태
   npx vercel inspect <배포URL> --logs    # 전체 로그
   ```

## 아키텍처 (FSD, Feature-Sliced Design)

```
src/
  app/        Next.js App Router
    /                    실시간 검색어 순위 (요청마다 렌더)
    /analysis            검색어 트렌드 분석 (데이터랩)
    /keyword/[keyword]   검색어 상세 — 기록 해석 문장 + 관련 뉴스 + 30일 추이 (요청마다 렌더)
    /daily               최근 7일 요약(날마다 가장 오래 머문 검색어) + 연·월을 고르는 날짜 선택 달력 (요청마다 렌더)
    /daily/[date]        하루 동안 순위에 오른 검색어 — 요약 문장 + 최고 순위·체류 시간 (요청마다 렌더)
    /articles            인사이트(직접 쓴 글) 목록 (빌드 때 한 번, force-static). 글이 없으면 noindex
    /articles/[slug]     글 상세 (SSG·재생성 없음, dynamicParams=false — 없는 주소는 진짜 404)
    /articles/page/[page]  목록 2페이지부터 (한 페이지 10개, SSG). 1페이지는 /articles뿐이라 /articles/page/1은 404
    /about /privacy /terms   정적 문서 (AdSense 심사에 필요)
    sitemap.ts robots.ts     SEO
    sitemap-keywords.xml     임시 — /keyword/* noindex 재크롤링 유도용 (알려진 이슈 4번)
    api/trends           네이버 데이터랩 프록시 (POST)
    api/trending         실시간 검색어 JSON (GET) — 열린 탭 폴링용
    api/collect          검색어 이력 수집 (POST, CRON_SECRET) — Supabase pg_cron이 1분마다 호출
  widgets/    페이지 단위 조합 (site-header, site-footer, trends-dashboard, trending-searches, article-list, archive-calendar)
  features/   기능 단위 (trend-analysis, trending-list, keyword-detail)
  entities/   도메인 모델 + 데이터 조회 (trending, article)
  shared/     config/site.ts, types/, lib/format.ts, ui/ (ad-slot, prose, article-prose)
  components/ shadcn/ui 컴포넌트 + theme-provider, mode-toggle
  lib/        cn() 유틸
content/
  articles/   글 원본 마크다운 (<slug>.md). 작성 규칙은 content/articles/README.md
```

- 슬라이스 내부는 `ui/`, `model/`로 나눕니다.
- import 경로는 `@/*` alias (→ `src/*`).
- 의존 방향: app → widgets → features → entities → shared. 역방향 import 금지.
- `src/components/ui/*`는 shadcn/ui 생성물이므로 직접 수정 최소화 (재생성 시 덮어써짐).

### 데이터 흐름

- **실시간 검색어**: `entities/trending/api/get-trending-topics.ts`가 구글 RSS를 fetch → `fast-xml-parser`로 파싱. 목록과 업데이트 시각이 함께 필요하면 `getTrendingSnapshot()`(`{ topics, fetchedAt }`), 목록만이면 `getTrendingTopics()`. fetch는 `cache: 'no-store'`이고 모듈 메모리에 30초 캐시한다(아래 "ISR Writes 한도" 참고). 페이지가 아니라 이 모듈이 유일한 진입점이므로 새 화면에서도 여기를 쓴다.
- **기록 해석·날짜별 기록**: `entities/trending/api/keyword-archive.ts`(`getKeywordRankedMinutes`, `getDailyRanking`, `listArchiveDates`)가 스냅샷을 구간으로 펼쳐 체류 시간을 계산한다. 스냅샷 하나는 다음 스냅샷까지 유효하되 `checked_at + 2분`에서 끊는다(수집이 멈춘 구간을 순위권으로 치지 않게). 문장은 `features/keyword-detail/model/build-keyword-insight.ts`가 만든다. 날짜 경계는 KST, 포맷 유틸은 `shared/lib/format.ts`.
- RSS는 제목·시각 외에 **검색량(`ht:approx_traffic`), 썸네일, 관련 뉴스 목록**까지 준다. 상세 페이지 콘텐츠가 전부 여기서 나온다.
- **글**: `entities/article/api/get-articles.ts`가 `content/articles/*.md`를 읽어 `gray-matter`로 frontmatter(`title`·`description`·`date` 필수)를 검사하고 `marked`로 HTML을 만든다. 형식 오류는 파일 이름과 함께 던져 **빌드를 멈춘다**. `draft: true`는 `NODE_ENV !== 'production'`에서만 보인다.
  - **글이 0개면 헤더 '인사이트' 메뉴(주소 `/articles`)·사이트맵 항목을 빼고 `/articles`는 noindex.** 빈 페이지가 미완성으로 보이지 않게 — `AdSlot`과 같은 원칙. `SiteHeader`(async 서버 컴포넌트)가 `listArticles()`로 판단해 `NavLinks`에 `links`를 넘긴다.
  - ⚠️ 헤더가 레이아웃에 있어 **동적 라우트(홈 등)도 런타임에 글 폴더를 읽는다.** `next.config.ts`의 `outputFileTracingIncludes`로 `content/articles/**`를 번들에 넣었다. 빠지면 배포본에서만 '인사이트' 메뉴가 사라진다.
  - 글은 레포에 커밋되는 신뢰된 원본이라 HTML을 새니타이즈하지 않는다. 외부 입력을 이 경로로 넣지 말 것.
  - ⚠️ 마크다운 본문의 물결표는 숫자 사이든 글자 사이든(`1\~2분`, `중순\~11월`) 모두 이스케이프한다. 한 줄에 `~`가 두 개면 Prettier가 GFM 취소선으로 보고 `~~`로 바꿔 사이 글자에 취소선이 그어진다(2026-09-14 실제로 발생). frontmatter는 평문으로 찍히므로 이스케이프하지 않는다.
- **검색어 이력**: Supabase `pg_cron` → `POST /api/collect` → `entities/trending/api/keyword-history.ts`의 `recordSnapshot`이 Supabase Postgres에 기록. 스키마는 `db/migrations/`(001 테이블, 002 수집 cron, 003 cron 로그 7일 정리). `/keyword/[keyword]`·OG 이미지는 순위권이 아니면 `getKeywordRecord`로 DB 기록을 읽는다. DB 클라이언트는 `shared/api/db.ts`(`postgres` 드라이버, 서버 전용).
  - **홈은 DB를 읽지 않는다.** DB 장애가 실시간 순위 표시를 막지 않게 RSS만 쓴다.
  - ⚠️ jsonb 파라미터는 `${JSON.stringify(x)}::text::jsonb`로 넘긴다. `::jsonb`만 붙이면 postgres.js가 한 번 더 인코딩해 배열 대신 문자열 스칼라가 저장된다.
  - 마이그레이션은 Supabase CLI 없이 SQL Editor(또는 `POSTGRES_URL_NON_POOLING`)로 적용한다. `002`의 토큰은 파일에 적지 말고 Vault(`keywi_cron_secret`)에 둔다.
- **트렌드 분석**: `TrendsDashboard`(클라이언트) → `POST /api/trends` → 서버에서 네이버 API 호출. 클라이언트에 API 키가 노출되지 않도록 반드시 라우트 핸들러 경유.

#### 실시간 검색어 캐시와 ISR Writes 한도

⚠️ **Vercel은 ISR 재생성과 fetch 데이터 캐시 쓰기를 모두 ISR Writes(8KB 단위)로 셉니다. Hobby 한도는 월 20만입니다.**
예전에는 RSS fetch에 `revalidate: 60`을 걸어 데이터 캐시를 썼고, 사이드바가 붙은 페이지들이 그 때문에 1분 주기 ISR로
돌았습니다. 1분 수집(RSS 약 20KB = 3 units × 1,440회/일)과 페이지 재생성만으로 **월 약 32만 units를 써서 한도를
넘겼습니다**(2026-09-28, 12시간에 5.4K units 실측). 방문자 수와 무관하게 나가는 비용입니다. 그래서 지금은 이렇게 합니다.

1. **RSS는 데이터 캐시에 넣지 않습니다.** `getTrendingSnapshot()`이 `cache: 'no-store'`로 받아 모듈 메모리에 30초
   들고 있고, 동시 요청은 진행 중인 조회 하나를 함께 기다립니다. 메모리는 과금되지 않고 Fluid Compute가 인스턴스를
   재사용하므로 구글 호출도 묶입니다. **`revalidate`를 다시 붙이지 마세요.**
2. **RSS를 읽는 라우트는 `dynamic = 'force-dynamic'`을 명시합니다**(홈, `/analysis`, `/keyword/*`와 그 OG 이미지,
   `/daily/*`, 사이트맵(날짜별 기록을 읽음), `/api/trending`, `/api/collect`). 메모리 캐시가 맞으면 fetch가 없어서 Next가 동적 렌더를
   감지하지 못합니다. 빠뜨리면 빌드 때 정적으로 굳거나 ISR로 잡힙니다. 새 라우트를 추가할 때도 마찬가지입니다.
3. **예외로 `/articles`와 `/articles/[slug]`는 `force-static`입니다.** 글은 배포 때만 바뀌므로 빌드 때 한 번 만들고
   다시 만들지 않습니다. 사이드바 순위는 빌드 시점 값으로 그려지고 아래 4번이 곧바로 최신으로 바꿉니다.
4. **`TrendingSearches`의 클라이언트 갱신** — 마운트 즉시 한 번, 이후 60초마다 `GET /api/trending`을 호출합니다.
   정적 페이지의 사이드바나 뒤로 가기로 복원된 화면도 곧바로 최신이 되고, 열어 둔 탭은 새로고침 없이 갱신됩니다.
   탭이 백그라운드면(`document.hidden`) 건너뛰고, 다시 보이면 즉시 한 번 갱신합니다.

동적 렌더라서 상세·날짜별 페이지는 **Supabase가 멈추면 같이 멈춥니다**(캐시된 옛 페이지로 버틸 수 없음). 대신 순위는
최대 30초 안쪽으로 최신입니다. ISR로 되돌리고 싶다면 주기를 1분이 아니라 시간 단위로 잡고 ISR Writes를 먼저 계산하세요.

`getKeywordTrend`의 `unstable_cache`(TTL 6시간)도 ISR Writes를 쓰지만 검색어당 하루 4회라 비중이 작습니다.

구글 RSS 자체는 **약 10분마다 목록을 바꾸고 1\~2분 뒤 순위·검색량을 한 번 더 고치는 일이 잦습니다**(2026-09-14, 30초 간격 25분 실측: 09:35 → 09:43 → 09:44 보정 → 09:53 → 09:55 보정).

⚠️ **GitHub Actions 예약 작업으로 캐시를 데우는 방식은 쓰지 마세요.** 예전에 `*/10`으로 홈페이지를 `curl`했지만 GitHub가 무료 예약 작업을 부하에 따라 미뤄 실제로는 2\~5시간에 한 번 돌았습니다(2026-09-14 실행 기록으로 확인). 정확한 주기가 필요한 작업은 Supabase `pg_cron`으로 돌립니다.

- 화면의 "○○ 업데이트"는 **구글이 그 목록을 응답한 시각(`fetchedAt`, 응답의 `Date` 헤더)**입니다. **렌더 시각(`new Date()`)을 쓰지 마세요** — 메모리 캐시에서 꺼낸 목록은 렌더 시각보다 최대 30초 묵어 있습니다. RSS의 `pubDate`(그 검색어가 트렌드에 오른 시각)도 아닙니다.
- `TrendingSearches`는 `compact` prop이 있습니다. 300px 사이드바(`/analysis`, `/keyword/[keyword]`, `/daily`, `/daily/[date]`, `/articles`, `/articles/[slug]`)에서는 켜서 썸네일과 인피드 광고를 뺍니다. 뒤의 네 페이지는 `widgets/trending-searches/ui/trending-sidebar-layout.tsx`(`TrendingSidebarLayout`)로 감쌉니다.
- 헤더 메뉴는 실시간 순위·트렌드 분석·날짜별 기록·인사이트 네 개입니다. 서비스 소개(`/about`)는 푸터에서만 링크합니다.

## 코드 스타일

`.prettierrc` 기준 — 세미콜론 없음, 홑따옴표, 2칸 들여쓰기, printWidth 100, trailingComma es5.

- ESLint에 `import/order` 규칙(그룹 간 개행 + 알파벳 정렬)이 있습니다.
- UI 텍스트는 전부 한국어.
- 커밋 메시지는 기존 관례를 따름: `feat : 내용`, `design : 내용`, `fix : 내용` (타입과 콜론 사이 공백 있음, 한국어 본문).

## 알려진 이슈 / 주의사항

1. **파일명은 kebab-case입니다.** 대부분 정리됐습니다(`trend-chart.tsx`, `search-form.tsx`, `trends-dashboard.tsx`). 남은 PascalCase가 보이면 손대는 김에 함께 바꾸세요.
2. **날짜·시각을 화면에 찍을 때는 `timeZone: 'Asia/Seoul'`을 반드시 명시하세요.** 서버(Vercel 서버리스)는 UTC로 돌기 때문에 타임존 없이 `Intl.DateTimeFormat`을 쓰면 9시간 어긋난 시각이 나갑니다. 로컬(KST)에서는 멀쩡해 보여서 발견이 어렵습니다.
   시각에 **오전/오후를 `Intl`에 맡기지 마세요.** Vercel 서버의 `ko-KR` 포맷은 `PM`을 찍고 브라우저는 `오후`를 찍어, 클라이언트 컴포넌트는 하이드레이션 오류(React #418)가 나고 서버 문장엔 영어가 섞였습니다(2026-10-19). `shared/lib/format.ts`의 `formatKstDateTime`·`formatKstUpdatedAt`을 쓰세요.
3. **`/keyword/[keyword]`는 한 번이라도 순위권에 오른 검색어를 렌더합니다.** 지금 순위권이면 RSS, 아니면 Supabase의 `keywords` 기록("최고 N위 · 날짜까지 순위권")을 씁니다. 이력은 2026-09-14 수집 시작 이후만 있으므로 그 전에 내려간 검색어는 not-found입니다.
4. **`/keyword/*`는 전부 `noindex, follow`이고 사이트맵에도 없습니다.** 검색어만 바뀌고 틀이 같은 페이지가 1,900개(사이트맵의 98%)라 AdSense가 "가치가 별로 없는 콘텐츠"로 두 번 반려했습니다(2026-09-14, 2026-10-02). Search Console 5주 실적에서 이 페이지들의 클릭은 76건 중 5건뿐이었습니다. 페이지는 열려 있어 홈·날짜별 기록에서 들어갈 수 있습니다. **색인을 다시 켜지 마세요.** 검색 유입은 홈·글·날짜별 기록으로 받습니다.
   ⚠️ **`/sitemap-keywords.xml`은 임시입니다**(2026-10-14). noindex를 구글이 빨리 확인하도록 10월 2일 전에 알려진 `/keyword/*` 1,868개를 담아 Search Console에 따로 제출했습니다. 색인을 켜는 게 아닙니다. 색인된 `/keyword/*`가 거의 없어지면 제출을 지우고 `src/app/sitemap-keywords.xml/`도 지웁니다. 본 사이트맵·robots.txt에는 넣지 마세요.
5. **한 번도 순위에 오르지 않은 검색어는 soft 404입니다.** `notFound()`를 호출하지만 루트 `loading.tsx` 때문에 스트리밍이 먼저 시작돼 HTTP 상태가 200으로 나갑니다(Next.js의 알려진 동작). `generateMetadata`가 `noindex, nofollow`를 붙이므로 색인되지는 않습니다. `dynamicParams = false`로 바꾸면 진짜 404가 되지만, 그러면 빌드 이후 새로 뜬 검색어가 전부 404가 되므로 쓰면 안 됩니다.
6. **`AdSlot`은 설정이 없으면 아무것도 렌더하지 않습니다.** 예전에는 점선 자리표시자를 그렸는데 그대로 배포되면 미완성으로 보여서 걷어냈습니다. `NEXT_PUBLIC_ADSENSE_CLIENT`와 해당 지면의 `ADSENSE_SLOTS` 값이 **둘 다** 있어야 지면이 나옵니다. 지면 크기는 미리 잡아 두었으므로 광고가 들어와도 레이아웃 시프트가 없습니다.
7. **`/ads.txt`는 정적 파일이 아니라 라우트입니다.** 게시자 ID에서 만들어 내므로 `public/`에 같은 이름의 파일을 두지 마세요 — 충돌합니다. ID가 없으면 404를 반환합니다.
8. **AdSense 스크립트를 `next/script`로 바꾸지 마세요.** `afterInteractive` 전략은 `<head>`에 preload 링크만 남기고 실제 `<script>`를 하이드레이션 후 JS로 주입합니다. 구글은 스니펫을 `<head>`에 두라고 안내하고, JS를 실행하지 않는 크롤러는 그 태그를 보지 못합니다. `layout.tsx`에서 평범한 `<script>`로 직접 찍습니다.
9. **자동 광고는 끈 채로 둡니다.** 수동 광고 단위로 갑니다 — `AdSlot`이 지면 높이를 미리 확보해 레이아웃 시프트를 막는데, 자동 광고를 켜면 그 설계가 무의미해지고 지면이 중복됩니다. 배경은 `docs/HISTORY.md` 1-16절에 있습니다.
10. **`.next` 캐시가 소스 변경을 반영하지 못하는 경우가 있습니다.** 화면이 예전 그대로면 `rm -rf .next` 후 다시 빌드하세요.
11. **`generateStaticParams`에는 인코딩하지 않은 원본 문자열을 넘겨야 합니다.** Next.js가 URL 인코딩을 담당하므로 `encodeURIComponent`한 값을 넘기면 이중 인코딩됩니다. 렌더 시점에 `decodeURIComponent`를 한 번 해도 `%EA%B0%84...`가 남아 검색어 매칭에 실패하고, 한글 검색어 페이지가 전부 not-found로 프리렌더됩니다. 라틴 문자 검색어(`mlb`)만 멀쩡해서 눈치채기 어렵습니다. `TrendingTopic.slug`는 **링크 전용**입니다.
12. **`next.config.ts`의 `htmlLimitedBots`를 지우지 마세요.** Next.js 15.2+는 동적 렌더 페이지의 title·canonical·robots를
    `<body>` 중간에 스트리밍하는데, 기본 봇 목록에 일반 `Googlebot`이 없어 구글이 받는 HTML에서 canonical이 body에
    놓였습니다(구글은 body의 canonical을 무시). URL 검사 도구(`Google-InspectionTool`)는 목록에 있어 정상으로 보이므로
    검사로는 못 잡습니다. 조사 기록은 [docs/SEO-INCIDENT-2026-10.md](docs/SEO-INCIDENT-2026-10.md). 확인은 `curl -A "Googlebot/2.1"`로 `</head>` 앞에 태그가 있는지 봅니다. 2026-10-05 추가.

## 폰트

**Pretendard Variable**(SIL OFL 1.1, 상업적 이용 가능)을 **자체 호스팅**합니다.

- 실물: `public/fonts/pretendard/` — 동적 서브셋 92개 woff2 (+ `OFL.txt`)
- `@font-face` 선언: `src/app/fonts.css` (각 `unicode-range` 보유), `layout.tsx`에서 import되어 CSS 번들에 포함
- Tailwind `fontFamily.sans`가 Pretendard를 가리키고, `globals.css`의 `body`에 `font-sans` 적용

전체 variable 파일은 2MB라 통짜로 쓰지 않습니다. 서브셋 방식이면 브라우저가 `unicode-range`를 보고 실제 필요한 조각만 받습니다 — 메인 페이지 기준 **8개 / 약 206KB**.

`layout.tsx`의 `PRELOADED_FONT_SUBSETS`는 사용 빈도 상위 3개(91, 90, 89 — 라틴 + 최빈 한글)를 preload합니다. Pretendard는 빈도가 높은 글리프일수록 뒤쪽 인덱스에 배치합니다.

폰트를 바꿀 일이 생기면 `public/fonts/`와 `src/app/fonts.css`를 함께 교체해야 합니다. `next/font`는 `unicode-range`를 지원하지 않아 쓰지 않았습니다.

## 데이터 소스와 라이선스 (영리 서비스 전제)

이 프로젝트는 광고 수익을 목표로 하므로 데이터 출처의 이용 조건이 중요합니다.

### 네이버 — NAVER API HUB로 이관됨

2026년 6월 25일 **NAVER API HUB**(네이버클라우드 플랫폼)가 출시되면서 developers.naver.com의 검색 API·검색어 트렌드·쇼핑인사이트가 이관됐습니다. 구 개발자센터 방식은 **2027년 6월 30일**까지만 동작합니다.

공식 문서: https://api.ncloud-docs.com/docs/naver-api-hub-search-trend

|           | 구 방식                                            | NAVER API HUB                                                      |
| --------- | -------------------------------------------------- | ------------------------------------------------------------------ |
| URL       | `POST https://openapi.naver.com/v1/datalab/search` | `POST https://naverapihub.apigw.ntruss.com/search-trend/v1/search` |
| 인증 헤더 | `X-Naver-Client-Id` / `X-Naver-Client-Secret`      | `X-NCP-APIGW-API-KEY-ID` / `X-NCP-APIGW-API-KEY`                   |

**요청·응답 바디는 두 방식이 완전히 같습니다.** 그래서 `shared/api/naver-datalab.ts`가 엔드포인트와 헤더만 갈아끼우는 식으로 양쪽을 모두 지원합니다. API HUB 키(`NAVER_API_HUB_KEY_ID`)가 있으면 그쪽을 먼저 쓰고, 없으면 구 방식으로 넘어갑니다. 이관이 끝나면 구 방식 분기를 지우면 됩니다.

- 검색어 트렌드 요금 (공식 요금표 기준):
  - `0 ~ 30,000건` — 0원 (**기본 무료 제공**)
  - `30,001 ~ 50,000건` — 0원 (**한시적 무료 제공**. 구간 자체는 '유료'로 분류되어 있어 언젠가 과금될 수 있음)
  - 콘솔에 보이는 "당월 50,000회"는 이 둘을 합친 값입니다. **안정적으로 기댈 수 있는 무료치는 30,000건으로 잡는 편이 안전합니다.**
- 문서상 429는 "하루 허용량 초과"로 설명되어 있어 월 한도와 별개로 일 한도가 있을 수 있습니다.
- 검색어 상세 페이지의 추이는 **서버에서 `getKeywordTrend`(`unstable_cache`, TTL 6시간)로 조회**합니다. 검색어 하나당 하루 최대 4회로 호출이 묶이므로 페이지뷰가 늘어도 쿼터가 비례해서 늘지 않습니다. 클라이언트에서 `/api/trends`를 부르지 마세요.
- `/api/trends` 라우트는 이제 `/analysis`의 사용자 직접 조회에만 쓰입니다. 사람이 버튼을 눌러야 호출되므로 자연히 상한이 있습니다.
- `device` 값은 `pc` / `mo`입니다 (`m`이 아닙니다 — 과거 코드의 버그였음)

### 구글 트렌드 — 공식 RSS 피드 (문제 없음)

`trends.google.co.kr/trending/rss?geo=KR`은 **Google 트렌드가 공식적으로 제공하는 내보내기 형식**입니다. 실시간 인기 페이지의 `내보내기` 메뉴에 CSV·클립보드와 나란히 `RSS 피드` 항목이 있고, 그 항목이 정확히 이 URL로 연결됩니다.

- 브라우저 User-Agent 위장은 불필요합니다. 없어도 정상 응답합니다 (제거 완료).
- Google 데이터를 재사용할 때는 **출처 표기가 요구됩니다.** 랭킹 위젯 하단과 사이트 푸터에 표기해 두었으니 지우지 마세요.
- 참고: 실시간 인기(Trending Now)에는 **임베드 위젯이 제공되지 않습니다.** 임베드는 `탐색(Explore)`의 키워드 관심도 차트에만 있습니다.

## 현재 작업 방향

### 키위 홍보 담당 역할

사용자는 **Claude를 키위(Keywi)의 홍보 담당자로 지정했습니다.** 홍보 관련 작업에서는 이 역할을 이어받아 콘텐츠 기획부터 제작·운영 기록까지 담당합니다.

- 홍보 작업을 시작할 때 **[docs/marketing/PROGRESS.md](docs/marketing/PROGRESS.md)** 를 먼저 확인하고, 작업 후 진행 상황을 갱신합니다.
- 담당 범위: 네이버 블로그·Threads·인스타그램의 계정 소개, 프로필·게시 이미지, 첫 게시글과 후속 콘텐츠, 게시 일정, 성과 정리 및 개선 제안.
- 계정 말투는 사용자가 선택한 **친근한 존댓말 — 쉽게 설명하는 트렌드 가이드**입니다.
- 기존 Keywi 브랜드와 데이터 출처를 지키고, 자료 제작 완료와 실제 계정 개설·게시 완료를 구분해 기록합니다.
- 역할 지정 자체를 외부 게시·메시지 전송의 포괄적 허가로 해석하지 않습니다. 실제 외부 작업은 사용자가 요청한 범위에서 진행합니다.

### 서비스 개발

방치했던 프로젝트를 영리 서비스로 되살리는 중입니다 (주간 방문자 ~30명).

진행 상황과 다음 할 일은 **[docs/PROGRESS.md](docs/PROGRESS.md)** 에 정리해 두었습니다. 작업을 시작하기 전에 그 문서부터 확인하세요.
