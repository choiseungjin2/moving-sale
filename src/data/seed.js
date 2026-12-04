// Seed content: the real moving-sale list (42 items) from the user's
// "귀국 짐 정리" doc. Everything here is editable from /#/admin.

export const DEFAULT_SETTINGS = {
  title: '무빙세일',
  subtitle: '정든 물건, 좋은 곳으로',
  intro:
    '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연 · 반려동물 없는 4인 가족(초등 저학년 2)이 깨끗하게 사용한 물건입니다.',
  pickupArea: 'Vienna / Tysons, VA (22182)',
  pickupStart: '2027-01-17',
  pickupEnd: '2027-01-26',
  largePickupStart: '2027-01-23',
  largePickupEnd: '2027-01-26',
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
  [1, '2018 Honda HR-V LX (80,500 mi)', '차량', 'car', 4, false],
  [2, '티테이블', '가구', 'dining', 2, false],
  [4, '다리미판 · 다리미 · 스팀다리미', '생활가전', 'iron', 2, false],
  [5, '골프채 (여성용 1세트)', '스포츠', 'golf', 2, false],
  [6, 'TV', '가전', 'tv', 3, true],
  [7, '프린터', '가전', 'printer', 2, false],
  [9, '이케아 빨래랙 (2개)', '수납', 'shelf', 2, false],
  [10, '이케아 1인 테이블 · 의자', '대형가구', 'dining', 3, true],
  [11, '이케아 식탁', '대형가구', 'dining', 3, true],
  [12, '큰 조명 (3개)', '조명', 'lamp', 2, false],
  [13, '작은 스탠드 (1개)', '조명', 'lamp', 2, false],
  [14, '책꽂이', '대형가구', 'books', 2, true],
  [15, '피아노', '대형/악기', 'piano', 3, true],
  [18, '밥통 (2개)', '주방가전', 'pot', 2, false],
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
  [33, '가습기', '생활가전', 'appliance', 2, false],
  [34, '짐볼', '스포츠', 'ball', 2, false],
  [35, '옷걸이', '생활용품', 'hanger', 2, false],
  [36, 'OUTROAD 어린이 접이식 자전거 2대 풀세트', '스포츠', 'bike', 0, false],
  [38, '원목 X-백 식탁의자 (4개)', '가구', 'dining', 0, false],
  [39, '콜맨 접이식 캠핑의자 2개', '스포츠', 'box', 0, false],
  [40, '마이크로 맥시 디럭스 킥보드 2대', '유아/완구', 'kids', 0, false],
  [41, '이케아 SKOGSDUVA 하이파일 러그 (133×160cm)', '인테리어', 'box', 0, false],
  [43, 'Snow Buddies 36인치 눈썰매 (2개)', '스포츠', 'box', 3, false],
  [44, 'Lodge 12인치 주물 스킬렛 (10SK)', '주방', 'kitchen', 0, false],
  [45, '크리스마스 트리 에나멜 주물 냄비 (더치오븐)', '주방', 'kitchen', 0, false],
  [47, '쿠쿠 6인용 전기압력밥솥 (CRP-P0609S)', '주방가전', 'pot', 0, false],
  [48, 'Conair 1875W 헤어드라이어', '뷰티가전', 'box', 0, false],
]

const CAR_DESCRIPTION = `2018년식 Honda HR-V LX AWD, 현재 주행거리 약 80,500마일입니다.

[구매 및 운행 이력]
• 2025년 6월 구매 (2025-07-16 VA 타이틀 등록 기준 50,944 mi) → 약 29,500 mi 운행
• 보유 중 무사고
• Carfax 기준 미조치 리콜 0건 · VA 등록 2027-07-31까지 유효

[주요 정비 이력 (Carfax 확인)]
• 2025-08-06 (53,390 mi) / 2025-12-04 (61,386 mi): 오일·필터 및 오일류 점검
• 2026-03-14 (66,301 mi): VA 안전검사(Safety Inspection) 통과 (~2027년 3월 유효)
• 2026-04-09 (70,147 mi): 오일·필터 교체 및 냉각수 플러시
• 2026-10-21 (77,073 mi): 합성유 오일·필터, 엔진/캐빈 에어필터 교체

참고 시세 약 $13,500. 시승과 명의 이전은 픽업 기간(1/17~1/26) 중 일정을 맞춰 진행합니다. 방문 전에 원하시는 시간을 문의로 알려 주세요.`

const TABLE_DESCRIPTION = `IKEA EKEDALEN 화이트 확장형 식탁입니다. 평소엔 4인용으로, 손님이 오면 하단 숨은 상판을 당겨 6인용으로 넓혀 쓸 수 있습니다.

[구성 안내]
• 식탁 본체 (상태 양호)
• 원하시면 사진 속 갈색 원목 의자 4개 무료로 함께 드립니다 (사용감 많음)

[주요 스펙 (IKEA EKEDALEN)]
• 크기: 길이 120 cm (확장 시 180 cm) × 폭 80 cm × 높이 75 cm (47¼" / 70⅞" × 31½" × 29½")
• 다리가 모서리에 고정된 구조라 확장 시에도 의자 배치가 편합니다

• 참고 신품가: 약 $299 (식탁 단품)

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).`

const HAY_TABLE_DESCRIPTION = `덴마크 디자인 브랜드 HAY의 대표 스테디셀러, 토마스 벤첸(Thomas Bentzen) 디자인의 DLM (Don't Leave Me) 포터블 사이드/테이블입니다. 상판 중앙의 손잡이를 잡고 침대 옆·소파 옆 등 원하는 공간으로 가볍게 들고 옮길 수 있고, 세 개의 기울어진 다리가 의외로 단단하게 받쳐 줍니다.

[주요 스펙]
• 소재: 파우더 코팅 스틸 (크림 화이트)
• 구조: 상판 일체형 손잡이 · 3각 다리 · 완제품 (조립 불필요)
• 용도: 침대·소파 옆 사이드 테이블, 커피 테이블 대용

[상태]
• 상판 등에 생활 사용감과 스크래치가 있습니다 (사진 3 참고)
• 구조적으로 튼튼하고 사용에 전혀 문제없습니다
• 참고 신품가: 미국 리테일 약 $195~$243 (한국 정품 약 30만 원대)`

const PIANO_DESCRIPTION = `Donner DDP-60 88건반 디지털 피아노(라이트 오크 우드)입니다. 전용 벤치 의자까지 함께 드립니다.

• 구성품: 피아노 본체 · 전용 벤치 의자 · 3페달 유닛(소프트/소스테누토/서스테인) · 정품 110V 전원 어댑터

[주요 스펙 (Donner DDP-60)]
• 건반: 88건반 풀사이즈 세미웨이티드 (터치 감응)
• 음원: 128동시발음 · 128가지 음색 · 83가지 리듬 · 47곡 데모 · 8가지 리버브
• 기능: 내장 30W (15W × 2) 스테레오 스피커 · 메트로놈 · 녹음 · 듀얼 모드
• 연결: 3페달 유닛 · 헤드폰 단자 · USB-MIDI · AUX IN
• 크기/무게: 51.8" × 11.6" × 30.1" (약 131.5 × 29.5 × 76.4 cm) · 약 18.5 kg

• 참고 신품가: 약 $400 (본체 기준, 의자 별도)

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).`

const KIDS_CHAIR_DESCRIPTION = `이케아 POÄNG 어린이용 암체어 2개입니다. 자작나무 프레임에 사파리 동물 패턴 쿠션이며, 커버는 분리해서 세탁기 세탁이 가능합니다. 팔걸이에 작은 스티커 2개 외 전체적으로 깔끔합니다.

[주요 스펙 (IKEA POÄNG Kid's)]
• 권장 연령: 만 3~6세
• 크기: 폭 47 × 깊이 56 × 높이 68 cm (좌석 높이 24 cm)

• 참고 신품가: 개당 $69.99 (2개 약 $140)`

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

const KICKBOARD_DESCRIPTION = `스위스 마이크로(Micro) 맥시 디럭스 3륜 킥보드 2대(틸 블루 / 코랄 레드)입니다. 사용감은 있으나 주행·브레이크 모두 정상 작동합니다.

[주요 스펙 (Micro Maxi Deluxe)]
• 추천 연령/하중: 유치원~초등 저학년 (만 5~12세) · 최대 하중 50kg (110lb)
• 핸들 높이 조절 가능 (약 67~91cm) · 린투스티어(체중 이동 조향) 3륜 구조
• 참고 신품가: 대당 $139.99 (2대 약 $280)`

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

• 참고 신품가: IKEA 미국 정가 $69.99`

const VACUUM_DESCRIPTION = `LG 코드제로 A9 무선청소기입니다. 미국 110V 정품 전원 어댑터를 포함해 바로 사용하실 수 있습니다.

[구성품]
• 본체 (Smart Inverter Motor)
• 바닥 스탠드형 충전 거치대
• 배터리 2개 (여분 배터리 2021-05-20 제조 포함)
• 미사용 비닐 포장 미니 파워/침구 브러시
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

const IRON_DESCRIPTION = `이케아(IKEA) 다리미판, Sunbeam Turbo Steam Master Professional 다리미(모델명 GCSBCS-212, 미국 120V / 1500W), Conair 핸디 스팀다리미(미국 120V) 3종 일괄 세트입니다.

[특징 및 구성]
• 이케아 다리미판 (기하학 패턴 커버)
• Sunbeam 스팀 다리미 (스테인리스 열판 · Fabric Select)
• Conair 핸디 스팀다리미 (외출 전 주름 정리용)
• 모두 미국 120V 표준 플러그

[상태]
• 전반적으로 깔끔하고 모두 정상 작동합니다.`

const DESK_SET_DESCRIPTION = `이케아(IKEA) LINNMON 화이트 1인 책상과 파스텔블루 의자 세트입니다. (신품 세트 참고가 약 $90)

[특징 및 구성]
• 책상: IKEA LINNMON 화이트 상판 + 화이트 스틸 다리 (라벨 확인)
• 의자: 파스텔블루 쉘 + 화이트 스틸 프레임 의자 1개
• 아이 공부방이나 재택용 서브 책상으로 딱 좋은 크기입니다.

[상태]
• 기능·구조 튼튼하며 사용에 문제 없습니다.
• 책상 상판 가운데 작은 스티커/까짐 자국과 앞면 모서리 연필 자국 등 생활 사용감이 있어 가격에 반영했습니다(사진 참고).

[픽업 안내]
• 3층(엘리베이터 없음 · 계단 이동)입니다. 픽업 시 함께 내려드려요 (2인 방문 권장).`

const HUMIDIFIER_DESCRIPTION = `물을 끓여 내보내는 위생적인 Livatro 가열식 스팀 가습기 (LVHD3001W, 미국 120V / 500W)입니다.

[주요 스펙]
• 모델명: LVHD3001W (2020년 11월 제조)
• 가습량: 3.0L / 12h
• 차일드락 · 타이머 · 가습량 조절 터치 버튼
• 미국 120V 표준 플러그

[상태]
• 외관 깔끔하며 정상 작동합니다. (2020년식 연식 감안해 가격 책정)`

const FLOOR_LAMP_DESCRIPTION = `이케아 스타일 플로어 스탠드 조명 총 3개입니다. (미국 120V, 모두 정상 점등 확인)
• 2구 스탠드(상단 업라이트 + 하단 독서등): 실버 1개, 블랙 1개
• 1구 업라이트 스탠드: 블랙 1개
개별 구매(개당 $8) 또는 3개 일괄($20) 모두 가능합니다.`

const DESK_LAMP_DESCRIPTION = `아이 책상이나 침대 협탁에 두기 좋은 스카이블루 컬러 구즈넥 스탠드입니다. 상단 로터리 스위치로 켜고 끄며 정상 점등 확인했습니다.`

const RICE_COOKER_DESCRIPTION = `쿠쿠(CUCKOO) 6인용 IH 전기압력밥솥(모델 CRP-HF0610F, 미국 120V 정식 모델)입니다.

[특징 및 상태]
• 변압기 없이 미국 콘센트에 바로 꽂아 쓰는 120V 제품입니다.
• 내솥 코팅 벗겨짐 없이 깨끗하며 정상 작동합니다(외관 생활 사용감 있음).`

const CUCKOO_P0609S_DESCRIPTION = `CUCKOO 6인용 고압 전기압력밥솥(모델 CRP-P0609S, 블랙/코퍼)입니다. 변압기 없이 미국 콘센트(120V/60Hz, 890W)에 바로 꽂아 쓰는 정품이며 한국산입니다. (Amazon 신품가 $248.42)
• 6인용(생쌀 기준 6컵 / 취사 시 약 12컵), 한국어/영어/중국어 음성 안내
• 백미·쾌속·잡곡·현미·죽·누룽지·찜·자동세척 등 12가지 메뉴 + 예약 취사
• 분리형 스테인리스 내커버 (세척 편리)
• 정상 작동하며 내솥·내커버 등 전반적인 사용감은 사진 그대로입니다.`

const CONAIR_DRYER_DESCRIPTION = `Conair 1875W 유선 헤어드라이어(블랙)입니다. 미국 120V 정품(ALCI 누전차단 안전플러그 적용)이며 정상 작동합니다. (신품가 $15~$20)
• 풍량 HIGH / OFF / LOW 조절 + 쿨샷(Cool Shot) 버튼
• 집중 노즐 2개 포함 (본체 장착 1개 + 여분 1개)`

const KETTLE_DESCRIPTION = `COSORI 1.7L 투명 유리 전기 주전자(미국 120V)입니다. 작동 정상이며 생활 사용감 감안해 저렴히 올립니다.`

const SHARK_VACUUM_DESCRIPTION = `미국 인기 카펫·마루 겸용 유선 진공청소기 Shark Navigator Lift-Away Professional(모델 NV356E V5, 미국 120V/1200W)입니다. (Amazon 신품가 $199.99)
• HEPA 필터 · Anti-Allergen Complete Seal 적용
• 본체 분리형(Lift-Away)으로 계단·소파·구석 청소 편리
• 카펫 브러시롤 ON/OFF 전환 가능 (마루·카펫 모두 사용)
• 미개봉 새 여분 필터 2개(Dttery) 함께 드립니다.`

const DRYING_RACK_DESCRIPTION = `이케아(IKEA) JÄLL 접이식 스탠드 빨래건조대 화이트 2개입니다. 접어서 보관하기 좋고 상태 깨끗합니다.`

const BIKE_SET_DESCRIPTION = `Max4out 어린이 접이식 자전거 2대(파랑 · 핑크)와 함께 쓰던 헬멧·펌프·자물쇠까지 한 번에 드리는 풀세트입니다. 프레임 데칼은 OUTROAD로 들어가 있습니다.

[구성품]
① 어린이 접이식 자전거 2대
• 핑크: Max4out 18인치 접이식 (구매가 $109.98)
• 파랑: Max4out 18인치 접이식 (구매가 $79.99)
• 두 대 모두 동일한 18인치 사이즈 · 초등 저학년용
• 벨 · 반사판 · 핸드 브레이크 장착
• 접이식 프레임이라 차량 트렁크에 적재하기 편합니다
② 4자리 번호 케이블 자물쇠 1개
③ Schwinn 자전거 헬멧 2개 (퍼플/바이올렛)
• 뒤쪽 다이얼로 머리 둘레 핏 조절 · 겉면과 내부 폼 깨끗합니다
④ Schwinn Cyclone Max 고압 플로어 펌프 (SW79761TG)
• 제품 택 포함 새 상품급 · 최대 160 PSI
• 슈레더·프레스타 듀얼 헤드 및 압력 게이지

[상태]
• 실물 상태는 사진과 같으며 생활 사용감이 있습니다

• 참고 신품가: 자전거 2대 구매가 $189.97 ($109.98 + $79.99) · 헬멧·펌프·자물쇠 포함 약 $240 이상`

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

const ALEX_CABINET_DESCRIPTION = `이케아(IKEA) ALEX 도어형 수납장 화이트 2개입니다. (신품가 개당 약 $80) 내부 높이 조절 선반과 뒷면 전선 홀이 있어 침대 협탁·책상 옆 수납장으로 쓰기 좋으며 상태 아주 깨끗합니다. 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드려요.`

const SLED_DESCRIPTION = `코스트코 Snow Buddies 36인치(약 91cm) 폼 눈썰매 2개(펭귄·레서판다)입니다. 바닥 비닐/라벨 그대로 붙어 있는 거의 새 제품이며 손잡이·끌줄 모두 튼튼합니다(3세 이상, 최대 68kg).`

const LODGE_SKILLET_DESCRIPTION = `미국 정품 롯지(Lodge) 12인치 무쇠 주물팬(모델 10SK, Made in USA)입니다.

[특징 및 상태]
• 시즈닝이 아주 잘 들여서 바로 스테이크·전·오븐 요리 쓰기 좋습니다.
• 손잡이 실리콘/패브릭 커버 포함, 묵직하고 평생 쓰는 제품입니다.`

const DUTCH_OVEN_DESCRIPTION = `다크 그린 컬러에 크리스마스 트리 양각 뚜껑과 골드 손잡이가 포인트인 에나멜 주물 냄비(더치오븐)입니다.

[특징 및 상태]
• 내부 아이보리 에나멜 코팅에 긁힘이나 착색 없이 거의 새 제품처럼 깨끗합니다.
• 찌개·스튜·수육 등 보온이 필요한 요리에 좋고 테이블에 그대로 올려도 예쁩니다.`

const VASE_DESCRIPTION = `2025년산 이케아 유리 꽃병 2개 세트(오렌지 버블 505.837.12, 투명 플루티드 PÅDRAG 104.709.91)입니다. 거의 새 것처럼 깨끗합니다.`

const SOFA_DESCRIPTION = `원목 프레임이 튼튼하고 예쁜 블라스코프(blåskov) 3인용 패브릭 소파입니다. 쿠션 옆면 솔기 뜯어진 부분이 있어 소파 커버를 씌우거나 수선해 쓰실 분께 무료로 나눕니다. 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드리며 2인 방문을 권장합니다.`

const STERILITE_CART_DESCRIPTION = `Sterilite 와이드 3단 서랍장(모델 2930, 55.6 × 38.7 × 65.1cm)입니다. 반투명 서랍 3칸 모두 여닫힘 부드럽고 안팎 깨끗합니다.`

const QUEEN_BED_SET_DESCRIPTION = `코스트코 퀸사이즈 매트리스, 하단 박스스프링(모서리 보호캡 포함), 바퀴형 블랙 스틸 프레임, 사진상 침대 커버까지 모두 포함된 일괄 풀세트입니다. 직접 픽업(1/23~1/26) 조건이며, 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드립니다 (2인 방문 권장).`

const KURA_BED_DESCRIPTION = `이케아(IKEA) 인기 키즈 침대 KURA(쿠라) 트윈 리버서블 2층 침대입니다. (프레임 신품가 $299) 위아래로 뒤집어 로프트/저상형으로 모두 활용 가능하며, 매트리스와 사진상 침대 커버까지 함께 드립니다. 직접 분해/픽업(1/23~1/26) 조건이며, 3층(엘리베이터 없음 · 계단 이동)이라 픽업 시 함께 내려드립니다 (2인 방문 권장).`

// Photos live in public/ (copied to the site root at build time). BASE_URL keeps
// the paths working both on Vercel (root) and GitHub Pages (sub-path).
const photo = (path) => `${import.meta.env.BASE_URL}${path}`

// Owner-written listing updates. `rev` bumps when the content below changes so a
// returning visitor's saved copy picks it up once (see lib/storage.js).
const ITEM_UPDATES = {
  itm_002: {
    rev: 1,
    title: 'HAY DLM (Don\'t Leave Me) 사이드 테이블',
    category: '가구',
    price: 80,
    originalPrice: null,
    priceNote: '덴마크 디자인 브랜드 HAY · 사용감 있음',
    artCount: 0,
    images: [
      photo('items/itm_002/1.jpg'),
      photo('items/itm_002/2.jpg'),
      photo('items/itm_002/3.jpg'),
    ],
    description: HAY_TABLE_DESCRIPTION,
  },
  itm_004: {
    rev: 2,
    title: '이케아 다리미판 · Sunbeam 다리미 · Conair 스팀다리미 (3종)',
    category: '생활가전',
    price: 15,
    originalPrice: null,
    priceNote: '미국 120V · 다리미판(이케아) + 스팀다리미 2종 일괄',
    artCount: 0,
    images: [
      photo('items/itm_004/1.jpg'),
      photo('items/itm_004/2.jpg'),
      photo('items/itm_004/3.jpg'),
      photo('items/itm_004/4.jpg'),
    ],
    description: IRON_DESCRIPTION,
  },
  itm_005: {
    rev: 2,
    title: '여성용 골프채 풀세트 (TaylorMade RBZ + 캐디백)',
    price: 140,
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
    rev: 4,
    title: '삼성 55인치 커브드 4K UHD 스마트 TV (UN55KU650DF)',
    price: 50,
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
    rev: 3,
    title: 'Brother 흑백 레이저 복합기 (HL-L2390DW)',
    category: '가전',
    price: 55,
    originalPrice: null,
    priceNote: '11월 토너 교체 · 미개봉 새 토너 1개 · 레터지 500매 포함',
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
    rev: 2,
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
    ],
    description: DESK_SET_DESCRIPTION,
  },
  itm_011: {
    rev: 4,
    title: '이케아 4~6인 확장형 식탁 (EKEDALEN · 의자 4개 무료 포함)',
    price: 55,
    originalPrice: null,
    priceNote: '원하시면 사진 속 원목 의자 4개 무료 포함 (사용감 있음)',
    artCount: 0,
    images: [
      photo('items/itm_011/1.jpg'),
      photo('items/itm_011/2.jpg'),
      photo('items/itm_011/3.jpg'),
    ],
    description: TABLE_DESCRIPTION,
  },
  itm_009: {
    rev: 2,
    title: '이케아 JÄLL 접이식 빨래건조대 (2개)',
    price: 10,
    originalPrice: null,
    priceNote: '개당 $6 · 2개 일괄 $10',
    artCount: 0,
    images: [photo('items/itm_009/1.jpg'), photo('items/itm_009/2.jpg')],
    description: DRYING_RACK_DESCRIPTION,
  },
  itm_012: {
    rev: 3,
    title: '이케아 플로어 스탠드 조명 (3개)',
    price: 20,
    originalPrice: null,
    priceNote: '개당 $8 · 3개 일괄 $20',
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
  itm_013: {
    rev: 1,
    title: '스카이블루 구즈넥 책상 스탠드',
    price: 5,
    originalPrice: null,
    priceNote: '미국 120V · 각도 조절 가능',
    artCount: 0,
    images: [photo('items/itm_013/1.jpg'), photo('items/itm_013/2.jpg')],
    description: DESK_LAMP_DESCRIPTION,
  },
  itm_015: {
    rev: 6,
    title: 'Donner DDP-60 88건반 전자피아노 (전용 의자 포함)',
    price: 100,
    originalPrice: null,
    priceNote: '전용 벤치 의자 · 3페달 유닛 포함',
    artCount: 0,
    images: [
      photo('items/itm_015/4.jpg'),
      photo('items/itm_015/1.jpg'),
      photo('items/itm_015/2.jpg'),
      photo('items/itm_015/3.jpg'),
      photo('items/itm_015/5.jpg'),
    ],
    description: PIANO_DESCRIPTION,
  },
  itm_018: {
    rev: 1,
    title: '쿠쿠 IH 6인용 전기압력밥솥 (CRP-HF0610F)',
    price: 65,
    originalPrice: null,
    priceNote: '미국 120V · IH 압력 · 내솥 깨끗',
    artCount: 0,
    images: [photo('items/itm_018/1.jpg'), photo('items/itm_018/2.jpg')],
    description: RICE_COOKER_DESCRIPTION,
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
    rev: 1,
    title: 'LG 코드제로 A9 무선청소기 (배터리 2개 · 스탠드 포함)',
    category: '생활가전',
    price: 95,
    originalPrice: null,
    priceNote: '배터리 2개 · 충전 스탠드 · 미사용 침구브러시 포함',
    artCount: 0,
    images: [
      photo('items/itm_024/1.jpg'),
      photo('items/itm_024/2.jpg'),
      photo('items/itm_024/3.jpg'),
      photo('items/itm_024/4.jpg'),
    ],
    description: VACUUM_DESCRIPTION,
  },
  itm_025: {
    rev: 4,
    title: '이케아 POÄNG 어린이 암체어 (2개)',
    price: 20,
    originalPrice: null,
    priceNote: '2개 일괄 $20 (개당 $10 · 1개만 구매 시 $12)',
    artCount: 0,
    images: [photo('items/itm_025/1.jpg'), photo('items/itm_025/2.jpg')],
    description: KIDS_CHAIR_DESCRIPTION,
  },
  itm_027: {
    rev: 2,
    title: '다이슨 슈퍼소닉 헤어드라이어 (스탠드 · 노즐 2개 포함)',
    category: '뷰티가전',
    price: 125,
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
    rev: 1,
    title: '이케아 KURA(쿠라) 2층 리버서블 침대 (매트리스 포함)',
    price: 120,
    originalPrice: null,
    priceNote: '매트리스·침대커버 포함 · 대형 픽업(1/23~26)',
    artCount: 0,
    images: [photo('items/itm_028/1.jpg'), photo('items/itm_028/2.jpg')],
    description: KURA_BED_DESCRIPTION,
  },
  itm_029: {
    rev: 1,
    title: 'Sterilite 와이드 3단 서랍장',
    price: 8,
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
    rev: 1,
    title: '한샘 하우즈(HANSSEM HOWIZ) 4단 서랍장',
    price: 25,
    originalPrice: null,
    priceNote: '한샘 정품 · 크림 아이보리',
    artCount: 0,
    images: [photo('items/itm_030/1.jpg'), photo('items/itm_030/2.jpg')],
    description: HOWIZ_DRAWER_DESCRIPTION,
  },
  itm_031: {
    rev: 2,
    title: '이케아 ALEX 도어 수납장 / 협탁 (2개)',
    price: 35,
    originalPrice: null,
    priceNote: '개당 $20 · 2개 일괄 $35',
    artCount: 0,
    images: [
      photo('items/itm_031/3.jpg'),
      photo('items/itm_031/2.jpg'),
      photo('items/itm_031/1.jpg'),
    ],
    description: ALEX_CABINET_DESCRIPTION,
  },
  itm_032: {
    rev: 1,
    title: '코스트코 퀸사이즈 침대 풀세트 (매트리스+박스+프레임)',
    price: 90,
    originalPrice: null,
    priceNote: '매트리스·박스스프링·스틸프레임·커버 일괄',
    artCount: 0,
    images: [photo('items/itm_032/1.jpg'), photo('items/itm_032/2.jpg')],
    description: QUEEN_BED_SET_DESCRIPTION,
  },
  itm_033: {
    rev: 1,
    title: 'Livatro 가열식 스팀 가습기 (LVHD3001W)',
    category: '생활가전',
    price: 20,
    originalPrice: null,
    priceNote: '미국 120V · 가열식(스팀) · 3.0L/12h',
    artCount: 0,
    images: [photo('items/itm_033/1.jpg'), photo('items/itm_033/2.jpg')],
    description: HUMIDIFIER_DESCRIPTION,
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
  itm_036: {
    rev: 2,
    title: 'OUTROAD 어린이 접이식 자전거 2대 풀세트 (헬멧·펌프·자물쇠)',
    category: '스포츠',
    price: 75,
    originalPrice: null,
    priceNote: '자전거 2대 + 헬멧 2개 + 펌프 + 자물쇠 일괄 $75',
    artCount: 0,
    images: [
      photo('items/itm_036/1.jpg'),
      photo('items/itm_036/2.jpg'),
      photo('items/itm_036/3.jpg'),
      photo('items/itm_036/4.jpg'),
      photo('items/itm_036/5.jpg'),
      photo('items/itm_036/6.jpg'),
      photo('items/itm_036/7.jpg'),
      photo('items/itm_036/8.jpg'),
      photo('items/itm_036/9.jpg'),
    ],
    description: BIKE_SET_DESCRIPTION,
  },
  itm_038: {
    rev: 3,
    category: '가구',
    title: '원목 X-백 식탁의자 (4개 세트)',
    price: 20,
    originalPrice: null,
    priceNote: '4개 일괄 $20 (개당 $5)',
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
  itm_040: {
    rev: 3,
    title: '마이크로 맥시 디럭스(Micro Maxi Deluxe) 킥보드 2대',
    category: '유아/완구',
    price: 70,
    originalPrice: null,
    priceNote: '개당 $35 · 2대 일괄 $70',
    artCount: 0,
    images: [
      photo('items/itm_040/1.jpg'),
      photo('items/itm_040/2.jpg'),
      photo('items/itm_040/3.jpg'),
    ],
    description: KICKBOARD_DESCRIPTION,
  },
  itm_041: {
    rev: 1,
    title: '이케아 SKOGSDUVA 하이파일 러그 (133×160cm)',
    category: '인테리어',
    price: 15,
    originalPrice: null,
    priceNote: '품번 405.782.78 · 2024년 9월 제조 · 사용감 있음',
    artCount: 0,
    images: [photo('items/itm_041/1.jpg'), photo('items/itm_041/2.jpg')],
    description: RUG_DESCRIPTION,
  },
  itm_043: {
    rev: 1,
    title: 'Snow Buddies 36인치 눈썰매 (2개)',
    category: '스포츠',
    price: 15,
    originalPrice: null,
    priceNote: '개당 $8 · 2개 일괄 $15',
    artCount: 0,
    images: [
      photo('items/itm_043/1.jpg'),
      photo('items/itm_043/2.jpg'),
      photo('items/itm_043/3.jpg'),
    ],
    description: SLED_DESCRIPTION,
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
    rev: 1,
    title: '크리스마스 트리 에나멜 주물 냄비 (더치오븐)',
    category: '주방',
    price: 15,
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
    rev: 1,
    title: '이케아 유리 꽃병 2개 (505.837.12 · PÅDRAG)',
    price: 8,
    originalPrice: null,
    priceNote: '개당 $5 · 2개 일괄 $8',
    artCount: 0,
    images: [
      photo('items/itm_020/1.jpg'),
      photo('items/itm_020/2.jpg'),
      photo('items/itm_020/3.jpg'),
    ],
    description: VASE_DESCRIPTION,
  },
  itm_046: {
    rev: 1,
    title: '블라스코프(blåskov) 원목 3인용 소파 (무료 나눔)',
    category: '대형가구',
    price: 0,
    originalPrice: null,
    priceNote: '무료 나눔 · 대형 픽업(1/23~26)',
    artCount: 0,
    images: [
      photo('items/itm_046/1.jpg'),
      photo('items/itm_046/2.jpg'),
      photo('items/itm_046/3.jpg'),
    ],
    description: SOFA_DESCRIPTION,
  },
  itm_047: {
    rev: 1,
    title: '쿠쿠 6인용 전기압력밥솥 (CRP-P0609S)',
    category: '주방가전',
    price: 45,
    originalPrice: null,
    priceNote: '미국 120V 정품 · 6인용(한국산)',
    artCount: 0,
    images: [
      photo('items/itm_047/1.jpg'),
      photo('items/itm_047/2.jpg'),
      photo('items/itm_047/3.jpg'),
      photo('items/itm_047/4.jpg'),
    ],
    description: CUCKOO_P0609S_DESCRIPTION,
  },
  itm_048: {
    rev: 1,
    title: 'Conair 1875W 헤어드라이어',
    category: '뷰티가전',
    price: 5,
    originalPrice: null,
    priceNote: '미국 120V · 집중 노즐 2개 포함',
    artCount: 0,
    images: [photo('items/itm_048/1.jpg')],
    description: CONAIR_DRYER_DESCRIPTION,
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
    priceNote: no === 1 ? '참고 시세 $13,500' : '',
    status: 'selling',
    art,
    artCount,
    images: [],
    views: 0,
    pickupStart: large ? '2027-01-23' : null,
    pickupEnd: large ? '2027-01-26' : null,
    createdAt: '2026-11-30',
    description: no === 1 ? CAR_DESCRIPTION : '',
    rev: no === 1 ? 1 : 0,
  }
  return { ...base, ...(ITEM_UPDATES[base.id] || {}) }
})

// Listings the owner pulled from the sale after they had already been seeded.
// A returning visitor's saved copy drops these on the next visit, and the
// append step below never re-adds them.
export const REMOVED_SEED_IDS = ['itm_003', 'itm_008', 'itm_016', 'itm_017', 'itm_026', 'itm_037', 'itm_042']

// Bumped whenever seed.js gains a brand-new listing (not just edits), so a
// returning visitor's localStorage copy also receives items it never saw.
// Entries appended this way must carry a `rev` (see ITEM_UPDATES).
export const SEED_VERSION = 15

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
