/** 유형 (Swagger travelType) */
export type TravelType = "WORKER" | "STUDENT" | "ETC";

/** 가입 수단 (Swagger provider) */
export type Provider = "KAKAO" | "APPLE";

/** 정상 · 이용 제한 */
export type MemberStatus = "NORMAL" | "RESTRICTED";

/** 이용 제한 기간 */
export type RestrictionPeriod = "DAYS_3" | "DAYS_7" | "DAYS_30" | "PERMANENT";

export type Member = {
  memberId: number;
  nickname: string;
  provider: Provider;
  travelType: TravelType;
  /** 최대 2개 */
  jobGroups: string[];
  /** 예: 서울 강남구 */
  region: string;
  status: MemberStatus;
};

export type MemberDetail = Member & {
  /** 예: 2026.09.21 */
  joinedAt: string;
  /** 예: 오늘 07:58. 탑승한 적이 없으면 null */
  lastRideAt: string | null;
  /** 이동 시간 (분) */
  travelMinutes: number;
  interests: string[];
  streak: { current: number; longest: number };
  /** 이용 제한 중이면 종료 시각 (영구면 null) */
  restrictionEndsAt: string | null;
};
