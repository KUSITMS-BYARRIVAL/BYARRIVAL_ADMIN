import type {
  FunnelStepName,
  MetricCondition,
} from "@/types/metric/metric.types";

export const CONDITION_LABEL: Record<MetricCondition, string> = {
  SUNNY: "맑음",
  NORMAL: "보통",
  CLOUDY: "흐림",
  RAINY: "비",
};

export const CONDITIONS = Object.keys(CONDITION_LABEL) as MetricCondition[];

export const FUNNEL_STEP_LABEL: Record<FunnelStepName, string> = {
  ROUTE_CANDIDATES_VIEW: "후보 카드 확인",
  CARD_ADD: "카드 담기",
  ROUTE_START: "출발",
  ROUTE_COMPLETE: "완주",
  QUIZ_ENTER: "퀴즈 진입",
  QUIZ_COMPLETE: "퀴즈 완료",
  ONBOARDING_NICKNAME: "닉네임",
  ONBOARDING_TRAVEL_TYPE: "이동 유형",
  ONBOARDING_COMMUTE_START: "출발 시각",
  ONBOARDING_COMMUTE_TIME: "이동 시간",
  ONBOARDING_CATEGORY: "카테고리",
  ONBOARDING_JOB: "직군",
  ONBOARDING_REGION: "지역",
  ONBOARDING_COMPLETE: "완료",
};

// 서버가 문자열로 주므로 모르는 값은 그대로 보여준다
export const PUSH_TYPE_LABEL: Record<string, string> = {
  ROUTE_READY: "오늘의 노선 준비",
  SMALLTALK: "오늘의 스몰토크",
  ROUTE_INCOMPLETE: "미완주 노선 리마인드",
  POPULAR_ARTICLE: "직군·지역 인기 기사",
  STREAK_MILESTONE: "연속 출근길 달성",
  STREAK_BREAK: "스트릭 이탈 리마인드",
  SERVICE_NOTICE: "서비스 운영 안내",
  EVENT: "이벤트",
  MARKETING_CONSENT: "마케팅 수신 동의",
};

// 앱 analytics의 권한 요청 위치(source)
export const PERMISSION_SOURCE_LABEL: Record<string, string> = {
  onboarding: "온보딩",
  profile: "마이 설정",
};

export const DATA_SOURCE = "데이터 출처 PostHog";
