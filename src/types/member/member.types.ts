/** 유형 (Swagger travelType) */
export type TravelType = "WORKER" | "STUDENT" | "ETC";

/** 가입 수단 (Swagger provider) */
export type Provider = "KAKAO" | "APPLE";

/** 정상 · 이용 제한 */
export type MemberStatus = "NORMAL" | "RESTRICTED";

/** 이용 제한 기간 */
export type RestrictionPeriod = "DAYS_3" | "DAYS_7" | "DAYS_30" | "PERMANENT";

export type Restriction = {
  restrictionId: number;
  period: RestrictionPeriod;
  reason: string;
  startsAt: string;
  /** 영구 제한이면 null */
  endsAt: string | null;
};

/**
 * 회원 목록의 한 행 · 상세
 * shortcut: Swagger의 회원 목록 · 상세 응답 스키마가 다른 API와 이름이 겹쳐 깨져 있어 화면 항목 기준으로 이름을 짐작했다. 실제 응답으로 확인 필요
 */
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
  joinedAt: string;
  /** 탑승한 적이 없으면 null */
  lastRideAt: string | null;
  /** 이동 시간 (분) */
  travelMinutes: number;
  interests: string[];
  streak: { current: number; longest: number };
  /** 이용 제한 중이 아니면 null */
  restriction: Restriction | null;
};

/** 회원 목록 요청 (getMembers). 페이지는 1부터, 페이지당 20개 */
export type MemberSearchRequest = {
  keyword?: string;
  travelType?: TravelType;
  status?: MemberStatus;
  page?: number;
};

export type MemberList = {
  members: Member[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
};

export type RestrictRequest = { period: RestrictionPeriod; reason: string };

/** 제한 · 해제 결과 */
export type RestrictionResult = {
  memberId: number;
  status: MemberStatus;
  restriction: Restriction | null;
};
