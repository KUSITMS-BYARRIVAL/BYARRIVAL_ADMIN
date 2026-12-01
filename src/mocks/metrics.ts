// 지표 API 연결 전 퍼블리싱용 목데이터 (Figma ADM-S08 기획서 값). API를 붙이면 이 파일을 지운다

export const UPDATED_AT = "11.26 09:00 갱신 · 데이터 출처 PostHog";

/** ADM-S08 개요 */
export const KPIS = [
  { label: "신규 가입", value: "1,284", change: 12.4, unit: "%" },
  { label: "주간 활성 사용자", value: "2,931", change: 5.1, unit: "%" },
  { label: "온보딩 완료율", value: "71.8%", change: -1.9, unit: "%p" },
  { label: "노선 완주율", value: "63.4%", change: 2.6, unit: "%p" },
] as const;

// 10.28 ~ 11.26 (최근 30일)
const DAU_VALUES = [
  612, 640, 655, 701, 688, 672, 650, 633, 659, 702, 744, 768, 781, 760, 731,
  702, 690, 711, 742, 788, 812, 836, 821, 802, 770, 748, 762, 790, 803, 796,
];
export const DAILY_ACTIVE_USERS = DAU_VALUES.map((users, index) => {
  const day = new Date(2026, 9, 28 + index);
  const date = `${String(day.getMonth() + 1).padStart(2, "0")}.${String(day.getDate()).padStart(2, "0")}`;
  return { date, users };
});

export const CONDITION_RATIOS = [
  { label: "맑음", percent: 38 },
  { label: "보통", percent: 31 },
  { label: "흐림", percent: 19 },
  { label: "비", percent: 12 },
];

/** ADM-S08-2 퍼널 */
export const ROUTE_FUNNEL = [
  { label: "후보 카드 확인", users: 2410 },
  { label: "카드 담기", users: 2118 },
  { label: "출발", users: 1982 },
  { label: "완주", users: 1256 },
  { label: "퀴즈 진입", users: 938 },
  { label: "퀴즈 완료", users: 764 },
];

export const ONBOARDING_FUNNEL = [
  { label: "닉네임", users: 1640 },
  { label: "이동 유형", users: 1512 },
  { label: "출발 시각", users: 1431 },
  { label: "이동 시간", users: 1372 },
  { label: "카테고리", users: 1305 },
  { label: "직군", users: 1246 },
  { label: "지역", users: 1201 },
  { label: "완료", users: 1178 },
];

export const CONDITION_COMPLETION = [
  { label: "맑음", percent: 71 },
  { label: "보통", percent: 64 },
  { label: "흐림", percent: 58 },
  { label: "비", percent: 49 },
];

/** ADM-S08-3 리텐션 · 코호트 */
export const COHORT_BY_SIGNUP_WEEK = [
  { label: "10.05 주", size: 214, rates: [41, 33, 29, 26] },
  { label: "10.12 주", size: 186, rates: [39, 31, 27, 24] },
  { label: "10.19 주", size: 242, rates: [44, 36, 31, 28] },
  { label: "10.26 주", size: 268, rates: [46, 38, 33, null] },
  { label: "11.02 주", size: 301, rates: [48, 40, null, null] },
  { label: "11.09 주", size: 289, rates: [50, null, null, null] },
  { label: "11.16 주", size: 224, rates: [null, null, null, null] },
  { label: "평균", size: 1724, rates: [45, 37, 30, 26], isSummary: true },
];

export const COHORT_BY_JOB = [
  { label: "사무·관리", size: 402, rates: [44, 35, 29, 25] },
  { label: "IT·개발", size: 356, rates: [49, 41, 34, 30] },
  { label: "영업·마케팅", size: 298, rates: [40, 31, 26, null] },
  { label: "기타", size: 168, rates: [32, 24, null, null] },
];

// Figma에 표 예시가 없어 완주 경험별 비교(58% · 21%)에 맞춘 값
export const COHORT_BY_COMPLETION = [
  { label: "완주 경험 있음", size: 690, rates: [58, 47, 40, 35] },
  { label: "완주 경험 없음", size: 1034, rates: [21, 15, 12, 10] },
];

export const RETENTION_BY_COMPLETION = [
  { label: "완주 경험 있음", percent: 58 },
  { label: "완주 경험 없음", percent: 21 },
];

/** ADM-S08-4 알림 · 콘텐츠 */
export const PUSH_CLICKS = [
  { label: "오늘의 노선 준비", value: 412 },
  { label: "오늘의 스몰토크", value: 254 },
  { label: "미완주 노선 리마인드", value: 188 },
  { label: "직군·지역 인기 기사", value: 163 },
  { label: "연속 출근길 달성", value: 96 },
  { label: "스트릭 이탈 리마인드", value: 71 },
  { label: "서비스 운영 안내", value: 38 },
];

export const NOTIFICATION_ITEM_CLICKS = 1034;

export const PUSH_PERMISSIONS = [
  { label: "온보딩", allow: 72, deny: 20, skip: 8 },
  { label: "마이 설정", allow: 55, deny: 38, skip: 7 },
];

export const CATEGORY_CARD_ADDS = [
  { label: "경제·금융", value: 1284 },
  { label: "IT·기술", value: 1102 },
  { label: "정치·사회", value: 864 },
  { label: "과학·환경", value: 640 },
  { label: "건강·생활", value: 598 },
  { label: "스포츠", value: 455 },
  { label: "문화·예술", value: 372 },
  { label: "글로벌", value: 301 },
];

export const CONTENT_REACTIONS = [
  { label: "기사 저장", value: "1,412", note: "스몰토크 저장 604 별도" },
  { label: "스몰토크 카드 클릭", value: "2,036", note: "홈 1,310 · 목록 726" },
  { label: "공유 버튼 클릭", value: "318", note: "링크 복사 · 도착 카드" },
  { label: "오류 노출", value: "87", note: "코드별 상위는 상세에서" },
];
