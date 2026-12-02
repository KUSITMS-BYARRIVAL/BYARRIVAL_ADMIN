import type {
  MemberStatus,
  Provider,
  RestrictionPeriod,
  TravelType,
} from "@/types/member/member.types";

export const TRAVEL_TYPE_LABEL: Record<TravelType, string> = {
  WORKER: "직장인",
  STUDENT: "학생",
  ETC: "기타",
};

export const PROVIDER_LABEL: Record<Provider, string> = {
  KAKAO: "카카오",
  APPLE: "Apple",
};

export const STATUS_LABEL: Record<MemberStatus, string> = {
  NORMAL: "정상",
  RESTRICTED: "이용 제한",
};

export const STATUS_TONE = {
  NORMAL: "brand",
  RESTRICTED: "danger",
} as const satisfies Record<MemberStatus, string>;

export const RESTRICTION_PERIODS: {
  value: RestrictionPeriod;
  label: string;
}[] = [
  { value: "DAYS_3", label: "3일" },
  { value: "DAYS_7", label: "7일" },
  { value: "DAYS_30", label: "30일" },
  { value: "PERMANENT", label: "영구" },
];

/** Swagger 제한 사유 maxLength */
export const RESTRICTION_REASON_MAX = 100;

/** 서버와 같은 페이지 크기 */
export const PAGE_SIZE = 20;
