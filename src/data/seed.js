// Seed content: the real moving-sale list (37 items) from the user's
// "귀국 짐 정리" doc. Everything here is editable from /#/admin.

export const DEFAULT_SETTINGS = {
  title: '무빙세일',
  subtitle: '정든 물건, 좋은 곳으로',
  intro:
    '2027년 1월, 가족이 한국으로 돌아갑니다. 그동안 정들어 함께한 물건들을 좋은 분께 넘기려 합니다. 모든 물건은 비흡연·반려동물 없는 집에서 사용했습니다.',
  pickupArea: 'Vienna / Tysons, VA (22182)',
  pickupStart: '2027-01-17',
  pickupEnd: '2027-01-26',
  largePickupStart: '2027-01-23',
  largePickupEnd: '2027-01-26',
  pickupOnly: true,
  smokeFree: true,
  paymentMethods: 'Zelle / Venmo',
  kakaoUrl: '',
  contactEmail: '',
  pin: '1234',
}

// [no, title, category, art scene, photo count, heavy pickup window]
const RAW = [
  [1, '2018 Honda HR-V LX (80,500 mi)', '차량', 'car', 4, false],
  [2, '티테이블', '가구', 'dining', 2, false],
  [3, '이케아 신발랙 (4개)', '수납', 'shelf', 2, false],
  [4, '다리미판 · 다리미 · 스팀다리미', '생활가전', 'iron', 2, false],
  [5, '골프채 (여성용 1세트)', '스포츠', 'golf', 2, false],
  [6, 'TV', '가전', 'tv', 3, true],
  [7, '프린터', '가전', 'printer', 2, false],
  [8, '책', '도서', 'books', 3, false],
  [9, '이케아 빨래랙 (2개)', '수납', 'shelf', 2, false],
  [10, '이케아 1인 테이블 · 의자', '대형가구', 'dining', 3, true],
  [11, '이케아 식탁', '대형가구', 'dining', 3, true],
  [12, '큰 조명 (3개)', '조명', 'lamp', 2, false],
  [13, '작은 스탠드 (1개)', '조명', 'lamp', 2, false],
  [14, '책꽂이', '대형가구', 'books', 2, true],
  [15, '피아노', '대형/악기', 'piano', 3, true],
  [16, '인스턴트팟', '주방가전', 'pot', 2, false],
  [17, '전자레인지', '주방가전', 'appliance', 2, false],
  [18, '밥통 (2개)', '주방가전', 'pot', 2, false],
  [19, '커피머신', '주방가전', 'coffee', 2, false],
  [20, '꽃병', '인테리어', 'vase', 2, false],
  [21, '주방용품', '주방', 'kitchen', 2, false],
  [22, '티팟 (2개)', '주방', 'kitchen', 2, false],
  [23, '카펫청소기', '생활가전', 'vacuum', 2, false],
  [24, 'LG 무선청소기', '생활가전', 'vacuum', 2, false],
  [25, '이케아 어린이의자 (2개)', '유아/가구', 'kids', 2, false],
  [26, '장난감', '유아/완구', 'kids', 3, false],
  [27, '다이슨 에어랩', '뷰티가전', 'box', 2, false],
  [28, '이케아 2층침대', '대형가구', 'bed', 3, true],
  [29, '속옷 수납 플라스틱 3단', '수납', 'shelf', 2, false],
  [30, '한샘 4단 랙', '수납', 'shelf', 2, false],
  [31, '협탁 (2개)', '가구', 'dining', 2, true],
  [32, '퀸침대 매트리스', '대형가구', 'bed', 3, true],
  [33, '가습기', '생활가전', 'appliance', 2, false],
  [34, '짐볼', '스포츠', 'ball', 2, false],
  [35, '옷걸이', '생활용품', 'hanger', 2, false],
  [36, '자전거 (2대)', '스포츠', 'bike', 3, false],
  [37, '헬멧 (2개)', '스포츠', 'box', 2, false],
]

const CAR_DESCRIPTION = `2018년식 Honda HR-V LX AWD, 현재 주행거리 약 80,500마일입니다.

[구매 및 운행 이력]
• 2025년 6월 구매 (2025-07-16 VA 타이틀 등록 기준 50,944 mi) → 약 29,500 mi 운행
• 보유 중 무사고 · 비흡연 · 반려동물 없는 가정 운행
• Carfax 기준 미조치 리콜 0건 · VA 등록 2027-07-31까지 유효

[주요 정비 이력 (Carfax 확인)]
• 2025-08-06 (53,390 mi) / 2025-12-04 (61,386 mi): 오일·필터 및 오일류 점검
• 2026-03-14 (66,301 mi): VA 안전검사(Safety Inspection) 통과 (~2027년 3월 유효)
• 2026-04-09 (70,147 mi): 오일·필터 교체 및 냉각수 플러시
• 2026-10-21 (77,073 mi): 합성유 오일·필터, 엔진/캐빈 에어필터 교체

참고 시세 약 $13,500. 시승과 명의 이전은 픽업 기간(1/17~1/26) 중 일정을 맞춰 진행합니다. 방문 전에 원하시는 시간을 문의로 알려 주세요.`

export const seedItems = RAW.map(([no, title, category, art, artCount, large]) => ({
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
}))

export function seedData() {
  return {
    version: 2,
    updatedAt: new Date().toISOString(),
    settings: { ...DEFAULT_SETTINGS },
    items: seedItems.map((item) => ({ ...item, images: [...item.images] })),
  }
}
