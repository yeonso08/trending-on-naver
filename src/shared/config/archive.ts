/**
 * 날짜별 기록(검색어 이력 DB) 스위치.
 *
 * 2026-12-21에 이력 DB(Supabase)를 없앴다. 코드는 지우지 않고 여기서만 끈다 — DB를 되살리면
 * `true`로 바꾸고 Vercel에 `POSTGRES_URL`을 다시 넣으면 된다.
 *
 * 끄면: `/daily`·`/daily/*`는 CDN에서 홈으로 보내(next.config.ts, 함수가 돌지 않는다)
 * 헤더 메뉴와 사이트맵에서 빠진다. 검색어 상세·수집 API는 `POSTGRES_URL`이 없으면
 * 원래 이력 부분만 조용히 빠지므로(shared/api/db.ts) 따로 막지 않는다.
 */
export const ARCHIVE_ENABLED = false
