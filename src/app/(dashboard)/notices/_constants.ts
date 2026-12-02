import type {
  HistoryKind,
  NoticeKind,
  NoticeScreen,
  SendStatus,
} from "@/types/notice/notice.types";

export const KIND_LABEL: Record<HistoryKind, string> = {
  NOTICE: "공지",
  EVENT: "이벤트",
  AUTO: "자동 알림",
};

export const NOTICE_KINDS: NoticeKind[] = ["NOTICE", "EVENT"];

export const SCREEN_OPTIONS: { value: NoticeScreen; label: string }[] = [
  { value: "HOME", label: "홈" },
  { value: "TODAY_ROUTE", label: "오늘의 노선" },
  { value: "TODAY_SMALLTALK", label: "오늘의 스몰토크" },
  { value: "MY_RECORD", label: "마이페이지" },
  { value: "NOTICE", label: "공지사항" },
];

export const STATUS_LABEL: Record<SendStatus, string> = {
  SCHEDULED: "예약",
  SENDING: "발송 중",
  COMPLETED: "발송 완료",
  FAILED: "발송 실패",
  CANCELED: "취소됨",
};

export const STATUS_TONE = {
  SCHEDULED: "outline",
  SENDING: "outline",
  COMPLETED: "outline",
  FAILED: "danger",
  CANCELED: "subtle",
} as const satisfies Record<SendStatus, string>;

/** 이벤트(광고성) 알림 제목 앞에 자동으로 붙는 말 */
export const AD_PREFIX = "(광고) ";

/** 기간 선택 (Swagger: 최대 92일) */
export const PERIOD_OPTIONS = [
  { value: "7", label: "최근 7일" },
  { value: "30", label: "최근 30일" },
  { value: "90", label: "최근 90일" },
  { value: "custom", label: "직접 선택" },
] as const;

export const MAX_PERIOD_DAYS = 92;

/** 이력 페이지 크기 */
export const PAGE_SIZE = 20;
