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

export type JobGroup = { code: string; name: string };

export type MemberRegion = { sidoName: string; sigunguName: string };

/** 회원 목록의 한 행 (AdminMemberItem) */
export type Member = {
  memberId: number;
  nickname: string;
  provider: Provider;
  travelType: TravelType;
  joinedAt: string;
  /** 온보딩 전이면 null */
  jobGroup: JobGroup | null;
  region: MemberRegion | null;
  status: MemberStatus;
};

/** 제한 · 해제 이력 (해제 전이면 active) */
export type RestrictionHistory = Restriction & {
  restrictedBy: string;
  releasedAt: string | null;
  releasedBy: string | null;
  active: boolean;
};

/** 회원 상세 (AdminMemberDetail) */
export type MemberDetail = Member & {
  onboardingCompleted: boolean;
  /** 탑승한 적이 없으면 null */
  lastRideAt: string | null;
  /** 기본 이동 시간 (분). 온보딩 전이면 null */
  defaultCommuteMinutes: number | null;
  interestCategories: string[];
  streak: { current: number; longest: number };
  /** 이용 제한 중이 아니면 null */
  restriction: Restriction | null;
  restrictionHistory: RestrictionHistory[];
};

/** 회원 목록 요청 (getMembers). 페이지는 1부터, 페이지당 20개. keyword는 닉네임 · 회원번호 (최대 30자) */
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

/** 제한 · 해제 결과. 상세를 다시 부르지 않고 이걸로 화면을 고친다 (상세 조회는 열람 기록이 남는다) */
export type RestrictionResult = Pick<
  MemberDetail,
  "memberId" | "status" | "restriction" | "restrictionHistory"
>;
