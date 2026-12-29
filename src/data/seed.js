// Seed content: the real moving-sale list (30 items) from the user's
// "귀국 짐 정리" doc. Everything here is editable from /#/admin.

export const DEFAULT_SETTINGS = {
  title: '무빙세일',
  subtitle: '정든 물건, 좋은 곳으로',
  intro:
    '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연 · 반려동물 없는 4인 가족(초등 저학년 2)이 깨끗하게 사용한 물건입니다. 1.22 전 픽업 날짜 협의 가능 (일부 품목은 22일 픽업만 가능).',
  pickupArea: 'Vienna / Tysons, VA (22182)',
  pickupStart: '',
  pickupEnd: '2027-01-22',
  largePickupStart: '',
  largePickupEnd: '',
  pickupOnly: true,
  smokeFree: true,
  paymentMethods: 'Zelle / Venmo',
  kakaoUrl: 'https://open.kakao.com/o/sc4i4AZi',
  contactEmail: '',
  // Admin login is checked by the server (ADMIN_PIN / api/state.js); no PIN is
  // kept in the bundle. This field is only a fallback for a local copy run
  // without the API.
  pin: '',
}

// [no, title, category, art scene, photo count, heavy pickup window]
const RAW = [
  [2, '티테이블', '가구', 'dining', 2, false],
  [5, '골프채 (여성용 1세트)', '스포츠', 'golf', 2, false],
  [6, 'TV', '가전', 'tv', 3, true],
  [7, '프린터', '가전', 'printer', 2, false],
  [10, '이케아 1인 테이블 · 의자', '대형가구', 'dining', 3, true],
  [11, '이케아 식탁', '대형가구', 'dining', 3, true],
  [12, '큰 조명 (3개)', '조명', 'lamp', 2, false],
  [14, '이케아 KALLAX 2×2 책꽂이', '대형가구', 'books', 2, true],
  [19, '커피머신', '주방가전', 'coffee', 2, false],
  [20, '꽃병', '인테리어', 'vase', 2, false],
  [46, '블라스코프 원목 3인용 소파 (무료 나눔)', '대형가구', 'box', 0, true],
  [21, '주방용품', '주방', 'kitchen', 2, false],
  [22, '티팟 (2개)', '주방', 'kitchen', 2, false],
  [23, '카펫청소기', '생활가전', 'vacuum', 2, false],
  [24, 'LG 무선청소기', '생활가전', 'vacuum', 2, false],
  [25, '이케아 어린이의자 (2개)', '유아/가구', 'kids', 2, false],
  [27, '다이슨 에어랩', '뷰티가전', 'box', 2, false],
  [28, '이케아 2층침대', '대형가구', 'bed', 3, true],
  [29, '속옷 수납 플라스틱 3단', '수납', 'shelf', 2, false],
  [30, '한샘 4단 랙', '수납', 'shelf', 2, false],
  [31, '협탁 (2개)', '가구', 'dining', 2, true],
  [32, '퀸침대 매트리스', '대형가구', 'bed', 3, true],
  [35, '옷걸이', '생활용품', 'hanger', 2, false],
  [38, '원목 X-백 식탁의자 (4개)', '가구', 'dining', 0, false],
  [39, '콜맨 접이식 캠핑의자 2개', '스포츠', 'box', 0, false],
  [44, 'Lodge 12인치 주물 스킬렛 (10SK)', '주방', 'kitchen', 0, false],
  [45, '크리스마스 트리 에나멜 주물 냄비 (더치오븐)', '주방', 'kitchen', 0, false],
]

const CAR_DESCRIPTION = `2018년식 Honda HR-V LX AWD, 현재 주행거리 81,833마일입니다 (2026-12-29 기준). 1월 22일 전후 인도 시점에는 약 83,000마일이 될 예정입니다.

[구매 및 운행 이력]
• 2025년 6월 구매 (2025-07-16 VA 타이틀 등록 기준 50,944 mi) → 약 30,900 mi 운행
• 보유 중 무사고

[주요 정비 이력]
• 2025-08-06 (53,390 mi) / 2025-12-04 (61,386 mi): 오일·필터 및 오일류 점검
• 2026-04-09 (70,147 mi): 오일·필터 교체 및 냉각수 플러시
• 2026-10-21 (77,073 mi): 합성유 오일·필터, 엔진/캐빈 에어필터 교체

가격 $13,500 (네고 가능)입니다. 시승과 명의 이전은 픽업 기간(1/17~1/22) 중 일정을 맞춰 진행합니다. 방문 전에 원하시는 시간을 문의로 알려 주세요.`

const TABLE_DESCRIPTION = `IKEA EKEDALEN 화이트 확장형 식탁입니다. 평소엔 4인용으로, 손님이 오면 하단 숨은 상판을 당겨 6인용으로 넓혀 쓸 수 있습니다.

[구성 안내]
• 식탁 본체 (상태 양호)
• 원하시면 사진 속 갈색 원목 의자 4개 무료로 함께 드립니다 (사용감 많음)

[주요 스펙 (IKEA EKEDALEN)]
• 크기: 길이 120 cm (확장 시 180 cm) × 폭 80 cm × 높이 75 cm (47¼" / 70⅞" × 31½" × 29½")
• 다리가 모서리에 고정된 구조라 확장 시에도 의자 배치가 편합니다

• 참고 신품가: 약 $299 (식탁 단품)

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const HAY_TABLE_DESCRIPTION = `덴마크 디자인 브랜드 HAY의 대표 스테디셀러, 토마스 벤첸(Thomas Bentzen) 디자인의 DLM (Don't Leave Me) 포터블 사이드/테이블입니다. 상판 중앙의 손잡이를 잡고 침대 옆·소파 옆 등 원하는 공간으로 가볍게 들고 옮길 수 있고, 세 개의 기울어진 다리가 의외로 단단하게 받쳐 줍니다.

[주요 스펙]
• 소재: 파우더 코팅 스틸 (크림 화이트)
• 구조: 상판 일체형 손잡이 · 3각 다리 · 완제품 (조립 불필요)
• 용도: 침대·소파 옆 사이드 테이블, 커피 테이블 대용

[상태]
• 상판 등에 생활 사용감과 스크래치가 있습니다 (사진 3 참고)
• 사용감으로 인한 약간의 변색(누리끼리해짐)이 있어 가격을 $30로 낮췄습니다
• 구조적으로 튼튼하고 사용에 전혀 문제없습니다
• 참고 신품가: 미국 리테일 약 $195~$243 (한국 정품 약 30만 원대)`

const KIDS_CHAIR_DESCRIPTION = `이케아 POÄNG 어린이용 암체어 2개입니다. 자작나무 프레임에 사파리 동물 패턴 쿠션이며, 커버는 분리해서 세탁기 세탁이 가능합니다. 팔걸이에 작은 스티커 2개 외 전체적으로 깔끔합니다.

[주요 스펙 (IKEA POÄNG Kid's)]
• 권장 연령: 만 3~6세
• 크기: 폭 47 × 깊이 56 × 높이 68 cm (좌석 높이 24 cm)

• 참고 신품가: 개당 $69.99 (2개 약 $140)

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const GYM_BALL_DESCRIPTION = `홈트레이닝·스트레칭용 짐볼입니다. 사용에 따른 생활 스크래치가 있으나 바람 빠짐이나 기능 이상은 없습니다.

• 참고 신품가: 약 $18`

const XBACK_CHAIR_DESCRIPTION = `크림 화이트 프레임과 원목 좌판 투톤 디자인의 X-백 식탁의자 4개 세트입니다. 튼튼하고 전체적으로 깔끔합니다.

[실측 사이즈]
• 전체 높이: 약 108 cm (42.5")
• 좌석 높이: 약 47 cm (18.5")
• 좌석 깊이: 약 52 cm (20.5")

• 참고 신품가: 약 $280 (4개 세트 기준)`

const TV_DESCRIPTION = `삼성 55인치 커브드 4K UHD 스마트 TV (모델명 UN55KU650DF, 2016년 8월 제조)입니다. 스탠드, 전원 케이블, 한국어 표기 삼성 정품 리모컨(AA59-00598A) 모두 함께 드립니다.

[주요 스펙]
• 화면: 55인치 커브드 4K UHD (3840 × 2160)
• 연결 단자: HDMI × 3 (ARC 지원) · USB × 2 · Optical 광출력 · LAN · Component/AV · 안테나
• 전원: AC 110–120V ~ 50/60Hz (193W)
• 참고 출시가: 약 $999

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).`

const COFFEE_DESCRIPTION = `월마트 Mainstays 12컵 드립 커피머신(모델명 MS402550614-06)입니다. 유리 포트에 사용감(물때 등)이 있어 저렴하게 올립니다.

[주요 스펙]
• 용량: 최대 12컵 유리 카라페 · 추출 중 잠시 따를 수 있는 Pause & Serve 지원
• 전원: 120V 60Hz 900W
• 참고 신품가: 약 $15`

const CAMP_CHAIR_DESCRIPTION = `콜맨(Coleman) 알루미늄 프레임 접이식 하이백 메쉬 캠핑의자 2개입니다. 야외 사용감(천 변색 및 좌석 메쉬 부분 작은 해짐/흠집)이 많아 2개 일괄로 저렴하게 드립니다.`

const PRINTER_DESCRIPTION = `Brother 흑백 레이저 복합기 (HL-L2390DW)입니다.

[구성 및 상태]
• 2026년 11월 토너 교체 완료 (바로 사용 가능)
• 미개봉 새 토너 1개 + pen+GEAR 레터지 500매(20lb, 92 Bright) 1통 함께 드립니다

[주요 스펙]
• 기능: 흑백 레이저 인쇄 · 복사 · 컬러 평판 스캔 (3-in-1)
• 인쇄 속도: 최대 32 ppm · 자동 양면 인쇄(Duplex) 지원
• 연결: Wi-Fi 무선 / Apple AirPrint / 모바일 인쇄 / USB 2.0
• 급지: 250매 대용량 용지함 · 호환 토너 TN-730 / TN-760
• 크기/무게: 16.1" × 15.7" × 10.7" (약 41 × 40 × 27 cm) · 22.7 lb (약 10.3 kg)

• 참고 신품가: $189.99 (추가 토너·레터지 별도)`

const RUG_DESCRIPTION = `이케아 SKOGSDUVA 그린 하이파일 러그입니다. (품번 405.782.78 · 2024-09-24 제조)

[주요 스펙 (IKEA SKOGSDUVA)]
• 크기: 133 × 160 cm (4'4" × 5'3")
• 소재: 100% 폴리에스터 파일 · 합성고무 뒷면
• 색상: 그린

[상태]
• 생활 사용감 있음

• 참고 신품가: IKEA 미국 정가 $69.99

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const VACUUM_DESCRIPTION = `LG 코드제로 A9 무선청소기입니다. 미국 110V 정품 전원 어댑터를 포함해 바로 사용하실 수 있습니다.

[구성품]
• 본체 (Smart Inverter Motor)
• 바닥 스탠드형 충전 거치대
• 배터리 2개 (여분 배터리 2021-05-20 제조 포함)
• 틈새 노즐 · 2-in-1 콤비네이션 브러시 · 액세서리 홀더

[상태]
• 헤드·거치대 등에 사용감이 있으나 정상 작동합니다
• 2021년식 배터리 연식 및 사용감을 감안해 가격을 낮춰 책정했습니다`

const DYSON_DESCRIPTION = `다이슨 슈퍼소닉(Dyson Supersonic) 헤어드라이어 레드/니켈 모델입니다 (미국 110V 정품 ALCI 안전 플러그).

[구성품]
• 드라이어 본체
• 정품 마그네틱 스탠드 거치대
• 노즐 2종 (스무딩 노즐 · 스타일링 콘센트레이터)

[상태]
• 링 테두리에 미세한 페인트 벗겨짐이 있습니다
• 스탠드에 생활 사용감이 있습니다
• 작동은 잘 되며, 전원선 보호 비닐이 그대로 남아 있습니다

• 참고 신품가: 스탠드 포함 약 $429~$499`

const DESK_SET_DESCRIPTION = `이케아(IKEA) LINNMON 화이트 1인 책상과 파스텔블루 의자 세트입니다. (신품 세트 참고가 약 $90)

[특징 및 구성]
• 책상: IKEA LINNMON 화이트 상판 + 화이트 스틸 다리 (라벨 확인)
• 의자: 파스텔블루 쉘 + 화이트 스틸 프레임 의자 1개
• 아이 공부방이나 재택용 서브 책상으로 딱 좋은 크기입니다.

[상태]
• 기능·구조 튼튼하며 사용에 문제 없습니다.
• 책상 상판 가운데 작은 스티커/까짐 자국과 앞면 모서리 연필 자국 등 생활 사용감이 있어 가격에 반영했습니다(사진 참고).

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const FLOOR_LAMP_DESCRIPTION = `이케아 스타일 플로어 스탠드 조명 총 3개입니다. (미국 120V, 모두 정상 점등 확인)
• 2구 스탠드(상단 업라이트 + 하단 독서등): 실버 1개, 블랙 1개
• 1구 업라이트 스탠드: 블랙 1개
개별 구매(개당 $8) 또는 3개 일괄($20) 모두 가능합니다.`

const KETTLE_DESCRIPTION = `COSORI 1.7L 투명 유리 전기 주전자(미국 120V)입니다. 작동 정상이며 생활 사용감 감안해 저렴히 올립니다.`

const SHARK_VACUUM_DESCRIPTION = `미국 인기 카펫·마루 겸용 유선 진공청소기 Shark Navigator Lift-Away Professional(모델 NV356E V5, 미국 120V/1200W)입니다. (Amazon 신품가 $199.99)
• HEPA 필터 · Anti-Allergen Complete Seal 적용
• 본체 분리형(Lift-Away)으로 계단·소파·구석 청소 편리
• 카펫 브러시롤 ON/OFF 전환 가능 (마루·카펫 모두 사용)
• 미개봉 새 여분 필터 2개(Dttery) 함께 드립니다.`

const GOLF_SET_DESCRIPTION = `여성용 골프 입문 풀세트(클럽 10개 + Black Clover 캐디백)입니다.

[구성]
• 드라이버: TaylorMade RBZ HL (+ 강아지 인형 헤드커버)
• 우드·유틸리티: Delta Lady Pro 3번(19°)·4번(20°)·5번(25°)·6번(30°)
• 아이언: Delta Lady Pro 7·9·P·S (그라파이트 샤프트)
• 퍼터: DSD JP-300 (+ 커버)
• 가방: Black Clover 캐디백 (+ 골프우산)

[상태]
• 그립·헤드·가방 전반적으로 깔끔하며 바로 라운딩·연습 가능합니다.`

const HOWIZ_DRAWER_DESCRIPTION = `한샘 하우즈(HANSSEM HOWIZ) 패브릭 텍스처 크림 아이보리 4단 서랍장입니다. 틈새·아이방 수납에 활용하기 좋고 서랍 레일·안팎 상태 모두 매우 깨끗합니다. 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드려요.`

const ALEX_CABINET_DESCRIPTION = `이케아(IKEA) ALEX 도어형 수납장 화이트 2개입니다. (신품가 개당 약 $80) 내부 높이 조절 선반과 뒷면 전선 홀이 있어 침대 협탁·책상 옆 수납장으로 쓰기 좋으며 상태 아주 깨끗합니다. 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드려요.

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const LODGE_SKILLET_DESCRIPTION = `미국 정품 롯지(Lodge) 12인치 무쇠 주물팬(모델 10SK, Made in USA)입니다.

[특징 및 상태]
• 시즈닝이 아주 잘 들여서 바로 스테이크·전·오븐 요리 쓰기 좋습니다.
• 손잡이 실리콘/패브릭 커버 포함, 묵직하고 평생 쓰는 제품입니다.`

const DUTCH_OVEN_DESCRIPTION = `다크 그린 컬러에 크리스마스 트리 양각 뚜껑과 골드 손잡이가 포인트인 에나멜 주물 냄비(더치오븐)입니다.

[특징 및 상태]
• 내부 아이보리 에나멜 코팅에 긁힘이나 착색 없이 거의 새 제품처럼 깨끗합니다.
• 찌개·스튜·수육 등 보온이 필요한 요리에 좋고 테이블에 그대로 올려도 예쁩니다.`

const VASE_DESCRIPTION = `2025년산 이케아 유리 꽃병 2개 세트(오렌지 버블 505.837.12, 투명 플루티드 PÅDRAG 104.709.91)입니다. 거의 새 것처럼 깨끗합니다.

• 마지막 사진 2장은 제품 참고용 IKEA 공식 이미지입니다.`

const SOFA_DESCRIPTION = `원목 프레임이 튼튼하고 예쁜 블라스코프(blåskov) 3인용 패브릭 소파입니다. 쿠션 옆면 솔기 뜯어진 부분이 있어 소파 커버를 씌우거나 수선해 쓰실 분께 무료로 나눕니다. 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드리며 2인 방문을 권장합니다.`

const STERILITE_CART_DESCRIPTION = `Sterilite 와이드 3단 서랍장(모델 2930, 55.6 × 38.7 × 65.1cm)입니다. 반투명 서랍 3칸 모두 여닫힘 부드럽고 안팎 깨끗합니다.`

const QUEEN_BED_SET_DESCRIPTION = `코스트코 퀸사이즈 매트리스, 하단 박스스프링(모서리 보호캡 포함), 바퀴형 블랙 스틸 프레임, 사진상 침대 커버까지 모두 포함된 일괄 풀세트입니다. 직접 픽업(1/22(금) 픽업만 가능) 조건이며, 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드립니다 (2인 방문 권장).`

const KURA_BED_DESCRIPTION = `이케아(IKEA) 인기 키즈 침대 KURA(쿠라) 트윈 리버서블 2층 침대입니다. (프레임 신품가 $299) 위아래로 뒤집어 로프트/저상형으로 모두 활용 가능하며, 매트리스와 사진상 침대 커버까지 함께 드립니다. 직접 분해/픽업(1/22(금) 픽업만 가능) 조건이며, 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드립니다 (2인 방문 권장).

• 마지막 사진은 제품 구조·크기 참고용 IKEA 공식 이미지입니다.`

const KALLAX_SHELF_DESCRIPTION = `이케아(IKEA) KALLAX 2×2 칸 책꽂이(블랙브라운) 단품입니다.

[중요] 사진 속 책과 물건은 포함되지 않습니다. 책꽂이 단품만 판매합니다.

[주요 스펙 (IKEA KALLAX 2×2)]
• 크기: 77 × 77 × 39 cm (칸 4개)
• 색상: 블랙브라운
• 벽에 걸거나 바닥에 세워 두는 두 가지 방식 모두 가능합니다

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).

• 마지막 사진 2장은 제품 구조·색상 참고용 IKEA 공식 이미지입니다.`

// Photos live in public/ (copied to the site root at build time). BASE_URL keeps
// the paths working both on Vercel (root) and GitHub Pages (sub-path).
const photo = (path) => `${import.meta.env.BASE_URL}${path}`

// Owner-written listing updates. `rev` bumps when the content below changes so a
// returning visitor's saved copy picks it up once (see lib/storage.js).
const ITEM_UPDATES = {
  itm_001: {
    rev: 5,
    title: '2018 Honda HR-V LX (81,833 mi)',
    category: '차량',
    price: 13500,
    originalPrice: null,
    priceNote: '네고 가능 · 1/22 전후 인도 시점 약 83,000 mi 예상',
    artCount: 0,
    images: [
      photo('items/itm_001/1.jpg'),
      photo('items/itm_001/2.jpg'),
      photo('items/itm_001/3.jpg'),
      photo('items/itm_001/4.jpg'),
      photo('items/itm_001/5.jpg'),
    ],
    description: CAR_DESCRIPTION,
  },
  itm_002: {
    rev: 3,
    title: 'HAY DLM (Don\'t Leave Me) 사이드 테이블',
    category: '가구',
    price: 20,
    originalPrice: null,
    priceNote: '덴마크 디자인 브랜드 HAY · 사용감·변색 있음',
    artCount: 0,
    images: [
      photo('items/itm_002/1.jpg'),
      photo('items/itm_002/2.jpg'),
      photo('items/itm_002/3.jpg'),
    ],
    description: HAY_TABLE_DESCRIPTION,
  },
  itm_005: {
    rev: 4,
    title: '여성용 골프채 풀세트 (TaylorMade RBZ + 캐디백)',
    price: 70,
    originalPrice: null,
    priceNote: '드라이버+우드/유틸4+아이언4+퍼터+캐디백 일괄',
    artCount: 0,
    images: [
      photo('items/itm_005/5.jpg'),
      photo('items/itm_005/6.jpg'),
      photo('items/itm_005/1.jpg'),
      photo('items/itm_005/2.jpg'),
      photo('items/itm_005/3.jpg'),
      photo('items/itm_005/4.jpg'),
    ],
    description: GOLF_SET_DESCRIPTION,
  },
  itm_006: {
    rev: 5,
    title: '삼성 55인치 커브드 4K UHD 스마트 TV (UN55KU650DF)',
    price: 40,
    originalPrice: null,
    priceNote: '스탠드 · 한국어 삼성 리모컨 · 전원선 포함',
    artCount: 0,
    images: [
      photo('items/itm_006/1.jpg'),
      photo('items/itm_006/2.jpg'),
      photo('items/itm_006/3.jpg'),
      photo('items/itm_006/4.jpg'),
    ],
    description: TV_DESCRIPTION,
  },
  itm_007: {
    rev: 5,
    title: 'Brother 흑백 레이저 복합기 (HL-L2390DW)',
    category: '가전',
    price: 50,
    originalPrice: null,
    priceNote: '11월 토너 교체 · 미개봉 새 토너 1개 · 레터지 500매 포함 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    art: 'printer',
    artCount: 0,
    images: [
      photo('items/itm_007/1.jpg'),
      photo('items/itm_007/2.jpg'),
      photo('items/itm_007/3.jpg'),
      photo('items/itm_007/4.jpg'),
    ],
    description: PRINTER_DESCRIPTION,
  },
  itm_010: {
    rev: 3,
    title: '이케아 LINNMON 1인 책상 · 의자 세트',
    category: '대형가구',
    price: 25,
    originalPrice: null,
    priceNote: '책상(LINNMON) + 의자 세트 일괄',
    artCount: 0,
    images: [
      photo('items/itm_010/2.jpg'),
      photo('items/itm_010/1.jpg'),
      photo('items/itm_010/4.jpg'),
      photo('items/itm_010/3.jpg'),
      photo('items/itm_010/5.jpg'),
      photo('items/itm_010/ikea-1.jpg'),
    ],
    description: DESK_SET_DESCRIPTION,
  },
  itm_011: {
    rev: 6,
    title: '이케아 4~6인 확장형 식탁 (EKEDALEN · 의자 4개 무료 포함)',
    price: 70,
    originalPrice: null,
    priceNote: '원하시면 사진 속 원목 의자 4개 무료 포함 (사용감 있음) · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [
      photo('items/itm_011/1.jpg'),
      photo('items/itm_011/2.jpg'),
      photo('items/itm_011/3.jpg'),
      photo('items/itm_011/ikea-1.jpg'),
    ],
    description: TABLE_DESCRIPTION,
  },
  itm_012: {
    rev: 4,
    title: '이케아 플로어 스탠드 조명 (3개)',
    price: 10,
    originalPrice: null,
    priceNote: '3개 일괄 $10 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [
      photo('items/itm_012/1.jpg'),
      photo('items/itm_012/2.jpg'),
      photo('items/itm_012/3.jpg'),
      photo('items/itm_012/4.jpg'),
      photo('items/itm_012/5.jpg'),
    ],
    description: FLOOR_LAMP_DESCRIPTION,
  },
  itm_014: {
    rev: 1,
    title: '이케아 KALLAX 2×2 책꽂이 (블랙브라운)',
    category: '대형가구',
    price: 15,
    originalPrice: null,
    priceNote: '책꽂이 단품 (사진 속 책·물품 제외)',
    artCount: 0,
    images: [
      photo('items/itm_014/1.jpg'),
      photo('items/itm_014/2.jpg'),
      photo('items/itm_014/ikea-1.jpg'),
      photo('items/itm_014/ikea-2.jpg'),
    ],
    description: KALLAX_SHELF_DESCRIPTION,
  },
  itm_019: {
    rev: 2,
    title: '월마트 Mainstays 12컵 드립 커피머신',
    price: 5,
    originalPrice: null,
    priceNote: '사용감 있음 · 12컵 유리 포트',
    artCount: 0,
    images: [
      photo('items/itm_019/1.jpg'),
      photo('items/itm_019/2.jpg'),
      photo('items/itm_019/3.jpg'),
    ],
    description: COFFEE_DESCRIPTION,
  },
  itm_022: {
    rev: 1,
    title: 'COSORI 1.7L 유리 전기포트 (미국 120V)',
    price: 8,
    originalPrice: null,
    priceNote: '미국 120V · 1.7L 대용량',
    artCount: 0,
    images: [photo('items/itm_022/1.jpg')],
    description: KETTLE_DESCRIPTION,
  },
  itm_023: {
    rev: 1,
    title: 'Shark 내비게이터 리프트어웨이 프로페셔널 청소기 (NV356E)',
    price: 45,
    originalPrice: null,
    priceNote: '새 여분 필터 2팩 포함 · 카펫/마루 겸용',
    artCount: 0,
    images: [
      photo('items/itm_023/1.jpg'),
      photo('items/itm_023/2.jpg'),
      photo('items/itm_023/3.jpg'),
    ],
    description: SHARK_VACUUM_DESCRIPTION,
  },
  itm_024: {
    rev: 2,
    title: 'LG 코드제로 A9 무선청소기 (배터리 2개 · 스탠드 포함)',
    category: '생활가전',
    price: 70,
    originalPrice: null,
    priceNote: '배터리 2개 · 충전 스탠드 포함 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [
      photo('items/itm_024/1.jpg'),
      photo('items/itm_024/2.jpg'),
      photo('items/itm_024/3.jpg'),
    ],
    description: VACUUM_DESCRIPTION,
  },
  itm_025: {
    rev: 5,
    title: '이케아 POÄNG 어린이 암체어 (2개)',
    price: 20,
    originalPrice: null,
    priceNote: '2개 일괄 $20 (개당 $10 · 1개만 구매 시 $12)',
    artCount: 0,
    images: [
      photo('items/itm_025/1.jpg'),
      photo('items/itm_025/2.jpg'),
      photo('items/itm_025/ikea-1.jpg'),
    ],
    description: KIDS_CHAIR_DESCRIPTION,
  },
  itm_027: {
    rev: 3,
    title: '다이슨 슈퍼소닉 헤어드라이어 (스탠드 · 노즐 2개 포함)',
    category: '뷰티가전',
    price: 70,
    originalPrice: null,
    priceNote: '미국 110V · 정품 마그네틱 스탠드 · 노즐 2개 포함',
    artCount: 0,
    images: [
      photo('items/itm_027/2.jpg'),
      photo('items/itm_027/1.jpg'),
      photo('items/itm_027/3.jpg'),
    ],
    description: DYSON_DESCRIPTION,
  },
  itm_028: {
    rev: 4,
    title: '이케아 KURA(쿠라) 2층 리버서블 침대 (매트리스 포함)',
    price: 100,
    originalPrice: null,
    priceNote: '매트리스·침대커버 포함 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [
      photo('items/itm_028/1.jpg'),
      photo('items/itm_028/2.jpg'),
      photo('items/itm_028/ikea-1.jpg'),
    ],
    description: KURA_BED_DESCRIPTION,
  },
  itm_029: {
    rev: 2,
    title: 'Sterilite 와이드 3단 서랍장',
    price: 5,
    originalPrice: null,
    priceNote: '55.6 × 38.7 × 65.1cm · 깨끗',
    artCount: 0,
    images: [
      photo('items/itm_029/1.jpg'),
      photo('items/itm_029/2.jpg'),
      photo('items/itm_029/3.jpg'),
    ],
    description: STERILITE_CART_DESCRIPTION,
  },
  itm_030: {
    rev: 2,
    title: '한샘 하우즈(HANSSEM HOWIZ) 4단 서랍장',
    price: 10,
    originalPrice: null,
    priceNote: '한샘 정품 · 크림 아이보리',
    artCount: 0,
    images: [photo('items/itm_030/1.jpg'), photo('items/itm_030/2.jpg')],
    description: HOWIZ_DRAWER_DESCRIPTION,
  },
  itm_031: {
    rev: 4,
    title: '이케아 ALEX 도어 수납장 / 협탁 (2개)',
    price: 15,
    originalPrice: null,
    priceNote: '2개 일괄 $15',
    artCount: 0,
    images: [
      photo('items/itm_031/3.jpg'),
      photo('items/itm_031/2.jpg'),
      photo('items/itm_031/1.jpg'),
      photo('items/itm_031/ikea-1.jpg'),
    ],
    description: ALEX_CABINET_DESCRIPTION,
  },
  itm_032: {
    rev: 3,
    title: '코스트코 퀸사이즈 침대 풀세트 (매트리스+박스+프레임)',
    price: 50,
    originalPrice: null,
    priceNote: '매트리스·박스스프링·스틸프레임·커버 일괄 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [photo('items/itm_032/1.jpg'), photo('items/itm_032/2.jpg')],
    description: QUEEN_BED_SET_DESCRIPTION,
  },
  itm_034: {
    rev: 3,
    title: '짐볼 (그레이)',
    price: 3,
    originalPrice: null,
    priceNote: '생활 스크래치 있음',
    artCount: 0,
    images: [photo('items/itm_034/1.jpg')],
    description: GYM_BALL_DESCRIPTION,
  },
  itm_038: {
    rev: 4,
    category: '가구',
    title: '원목 X-백 식탁의자 (4개 세트)',
    price: 10,
    originalPrice: null,
    priceNote: '4개 일괄 $10',
    artCount: 0,
    images: [
      photo('items/itm_038/1.jpg'),
      photo('items/itm_038/2.jpg'),
      photo('items/itm_038/3.jpg'),
      photo('items/itm_038/4.jpg'),
    ],
    description: XBACK_CHAIR_DESCRIPTION,
  },
  itm_039: {
    rev: 2,
    title: '콜맨(Coleman) 접이식 캠핑의자 2개',
    category: '스포츠',
    price: 5,
    originalPrice: null,
    priceNote: '2개 일괄 $5 (사용감 많음)',
    artCount: 0,
    images: [photo('items/itm_039/1.jpg'), photo('items/itm_039/2.jpg')],
    description: CAMP_CHAIR_DESCRIPTION,
  },
  itm_041: {
    rev: 2,
    title: '이케아 SKOGSDUVA 하이파일 러그 (133×160cm)',
    category: '인테리어',
    price: 15,
    originalPrice: null,
    priceNote: '품번 405.782.78 · 2024년 9월 제조 · 사용감 있음',
    artCount: 0,
    images: [
      photo('items/itm_041/1.jpg'),
      photo('items/itm_041/2.jpg'),
      photo('items/itm_041/ikea-1.jpg'),
    ],
    description: RUG_DESCRIPTION,
  },
  itm_044: {
    rev: 1,
    title: 'Lodge 12인치 주물 스킬렛 (10SK)',
    category: '주방',
    price: 15,
    originalPrice: null,
    priceNote: 'Made in USA · 시즈닝 완료',
    artCount: 0,
    images: [
      photo('items/itm_044/1.jpg'),
      photo('items/itm_044/2.jpg'),
      photo('items/itm_044/3.jpg'),
    ],
    description: LODGE_SKILLET_DESCRIPTION,
  },
  itm_045: {
    rev: 3,
    title: '크리스마스 트리 에나멜 주물 냄비 (더치오븐)',
    category: '주방',
    price: 5,
    originalPrice: null,
    priceNote: '골드 노브 · 내부 코팅 깨끗',
    artCount: 0,
    images: [
      photo('items/itm_045/1.jpg'),
      photo('items/itm_045/2.jpg'),
      photo('items/itm_045/3.jpg'),
    ],
    description: DUTCH_OVEN_DESCRIPTION,
  },
  itm_020: {
    rev: 3,
    title: '이케아 유리 꽃병 2개 (505.837.12 · PÅDRAG)',
    price: 5,
    originalPrice: null,
    priceNote: '2개 일괄 $5',
    artCount: 0,
    images: [
      photo('items/itm_020/1.jpg'),
      photo('items/itm_020/2.jpg'),
      photo('items/itm_020/3.jpg'),
      photo('items/itm_020/ikea-1.jpg'),
      photo('items/itm_020/ikea-2.jpg'),
    ],
    description: VASE_DESCRIPTION,
  },
  itm_046: {
    rev: 2,
    title: '블라스코프(blåskov) 원목 3인용 소파 (무료 나눔)',
    category: '대형가구',
    price: 0,
    originalPrice: null,
    priceNote: '무료 나눔 · 1/22(금) 픽업',
    pickupStart: '2027-01-22',
    pickupEnd: '2027-01-22',
    artCount: 0,
    images: [
      photo('items/itm_046/1.jpg'),
      photo('items/itm_046/2.jpg'),
      photo('items/itm_046/3.jpg'),
    ],
    description: SOFA_DESCRIPTION,
  },
}

export const seedItems = RAW.map(([no, title, category, art, artCount, large]) => {
  const base = {
    id: `itm_${String(no).padStart(3, '0')}`,
    no,
    title,
    category,
    price: null,
    originalPrice: null,
    priceNote: '',
    status: 'selling',
    art,
    artCount,
    images: [],
    views: 0,
    pickupStart: null,
    pickupEnd: null,
    createdAt: '2026-11-30',
    description: '',
    rev: 0,
  }
  return { ...base, ...(ITEM_UPDATES[base.id] || {}) }
})

// Listings the owner pulled from the sale after they had already been seeded.
// A returning visitor's saved copy drops these on the next visit, and the
// append step below never re-adds them.
export const REMOVED_SEED_IDS = [
  'itm_003', 'itm_008', 'itm_016', 'itm_017', 'itm_026', 'itm_037', 'itm_042',
  'itm_004', 'itm_015', 'itm_018', 'itm_033', 'itm_036', 'itm_040', 'itm_043', 'itm_047',
  'itm_009',
  'itm_013',
  'itm_048',
  'itm_001',
  'itm_034',
  'itm_041',
]

// Bumped whenever seed.js gains a brand-new listing (not just edits), so a
// returning visitor's localStorage copy also receives items it never saw.
// Entries appended this way must carry a `rev` (see ITEM_UPDATES).
export const SEED_VERSION = 27

export function seedData() {
  return {
    version: 2,
    seedVersion: SEED_VERSION,
    updatedAt: new Date().toISOString(),
    settings: { ...DEFAULT_SETTINGS },
    removedSeedIds: [...REMOVED_SEED_IDS],
    items: seedItems.map((item) => ({ ...item, images: [...(item.images || [])] })),
  }
}
