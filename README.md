# 무빙세일 (Moving Sale)

Vienna / Tysons(22182)에서 2027년 1월 한국으로 이사하며 정리하는 물건을 소개하는 사이트입니다.
Next.js 없이 **Vite + React + Tailwind CSS**로 만든 정적 사이트라 GitHub Pages, Vercel, Netlify 어디에나 올릴 수 있습니다.

- 목록: 상태 필터(전체·판매중·예약중·판매완료), 검색, 4:3 카드 그리드
- 상세: 사진 슬라이드(썸네일), 설명, 픽업 기간·지역, 결제 수단, 문의 시트(오픈카톡·문구 복사·링크 복사)
- 관리자(`/#/admin`): PIN 잠금, 매물 추가·수정·삭제, 상태 변경, 픽업 기간/사이트 설정, JSON 내보내기·불러오기
- 데이터: 매물은 브라우저 `localStorage`(JSON 백업), 예약·대기·일괄 양도 신청은 서버(Upstash Redis) 공유

## 시작하기

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기 (http://localhost:4321)
```

Node 20+ 를 권장합니다.

## 관리자

- 주소: `/#/admin`
- PIN: 서버에서만 검증합니다(`ADMIN_PIN` 환경 변수, 없으면 `api/state.js`의 `DEFAULT_ADMIN_PIN`). 프론트 번들에는 PIN이 들어가지 않습니다.
- 처음 방문하면 샘플 목록 41건(실제 무빙세일 목록)이 자동으로 들어갑니다. `데이터` 탭에서 초기화하거나 JSON으로 복원할 수 있습니다.

### 자주 쓰는 작업

| 하고 싶은 것 | 위치 |
| --- | --- |
| 가격 입력 (지금은 대부분 "가격 문의") | 매물 관리 → 연필 아이콘 → 판매가 |
| 판매중 → 예약중 → 판매완료 | 매물 관리 → 각 줄의 상태 선택 |
| 픽업 기간 바꾸기 (전체) | 기본 설정 → 픽업 안내 → 일반/대형 가구 기간 |
| 특정 매물만 픽업 기간 다르게 | 매물 수정 → 픽업 기간 → 직접 지정 |
| 카카오톡 오픈채팅 링크 넣기 | 기본 설정 → 문의 · 결제 → 오픈채팅 URL |
| 백업 / 다른 기기로 옮기기 | 데이터 → JSON 내려받기 / 불러오기 |

> 오픈채팅 URL이 비어 있으면 문의 시트에 "링크 준비 중" 안내가 대신 표시됩니다.

## 배포

### Vercel
1. 이 폴더를 GitHub 저장소에 올립니다.
2. Vercel에서 **New Project → Import** 후 그대로 배포합니다. (`Vite` 자동 감지, 빌드 `npm run build`, 출력 `dist`)

### GitHub Pages
1. 저장소 → Settings → Pages → Source 를 **GitHub Actions** 로 설정합니다.
2. 포함된 `.github/workflows/deploy.yml` 이 push 시 자동으로 빌드·배포합니다.
3. `vite.config.js` 의 `base: './'` 덕분에 하위 경로(`/repo-name/`)에서도 그대로 동작합니다.

## 구조

```
src/
  App.jsx                 해시 라우팅 (#/, #/item/:id, #/admin), 공유 상태 폴링, 예약·대기·일괄양도 신청
  components/
    HomePage.jsx          헤더·히어로·일괄 양도 배너·필터바·카드 그리드
    ItemDetail.jsx        상세 모달(사진 슬라이드, 안내, 예약/대기 폼)
    ContactSheet.jsx      문의 시트(오픈채팅/복사/안내)
    AdminPage.jsx         PIN 잠금, 매물 편집, 예약·대기·일괄양도 관리, 설정, JSON 관리
    ItemArt.jsx           외부 이미지 없이 쓰는 SVG 일러스트 17종
    ui.jsx                아이콘·배지·모달·토스트·폼 요소
  data/seed.js            초기 매물 + 기본 설정
  lib/sale.js             상태·가격·날짜·픽업 표기 유틸
  lib/storage.js          localStorage 저장, JSON 내보내기/불러오기, 클립보드
  lib/api.js              /api/state 클라이언트 (예약·대기·일괄양도)
api/
  state.js                Vercel 서버리스 함수 — Upstash Redis(무료)에 공유 상태 저장
```

## 실시간 예약 · 대기 · 일괄 양도

예약·대기·일괄 양도 신청은 서버(`/api/state`)에 저장되어 모든 방문자가 같은 상태를 봅니다.
매물 정보(제목·가격·사진)는 계속 `src/data/seed.js` + 관리자 화면이 담당합니다.

- `GET /api/state` — 공개: 품목별 `status`(`available|reserved|sold`), `waitlistCount`만 노출 (연락처 비공개)
- `GET /api/state` + `X-Admin-Pin` — 관리자: 예약자·대기자 이름/연락처, 일괄 양도 신청 목록
- `POST /api/state`
  - `{ action: 'reserve', itemId, name, contact, note }` → 이미 예약중이면 `409`
  - `{ action: 'waitlist', itemId, name, contact, note }`
  - `{ action: 'bulk_request', bundleType: 'household'|'with_car', name, contact, note }`
  - 관리자(`adminPin`): `promote_waitlist` · `cancel_reservation` · `mark_sold` · `reopen` · `remove_bulk` · `complete_bulk` · `reset_item`

### 환경 변수
Vercel Marketplace에서 Upstash for Redis(무료)를 프로젝트에 Connect하면 자동 주입됩니다.

- `KV_REST_API_URL` / `KV_REST_API_TOKEN` (또는 `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN`)
- `ADMIN_PIN` (선택) — 관리자 PIN 검증에 사용하는 서버 값(미설정 시 `api/state.js`의 `DEFAULT_ADMIN_PIN`)

### 사진에 대해
샘플은 외부 이미지 대신 SVG 일러스트(`ItemArt`)를 씁니다. 실제 사진이 생기면 관리자에서 **사진 URL** 을 한 줄에 하나씩 넣으면 일러스트 뒤에 함께 표시되고, 장수 배지와 슬라이드에 자동 반영됩니다.

### 나중에 백엔드 붙이기
예약·대기·일괄양도는 이미 `lib/api.js` → `api/state.js`(Redis)로 분리되어 있어, 매물 목록까지 서버로 옮기려면 `lib/storage.js` 의 `loadData`/`saveData` 를 같은 방식으로 바꾸면 됩니다.
