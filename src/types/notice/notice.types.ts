/** 알림 유형 (Swagger kind) */
export type NoticeKind = "NOTICE" | "EVENT";

/** 누르면 이동할 화면 (Swagger screen). NOTICE(공지사항)는 https 주소가 필요하다 */
export type NoticeScreen =
  "HOME" | "TODAY_ROUTE" | "TODAY_SMALLTALK" | "MY_RECORD" | "NOTICE";

/** 발송 상태 (Swagger status) */
export type SendStatus =
  "SCHEDULED" | "SENDING" | "COMPLETED" | "FAILED" | "CANCELED";

/** 이력 유형: 수동 발송(공지 · 이벤트) 또는 자동 알림 */
export type HistoryKind = NoticeKind | "AUTO";

/** 자동 알림 종류 (Swagger AutoHistory.type) */
export type AutoNoticeType =
  | "ROUTE_READY"
  | "ROUTE_INCOMPLETE"
  | "STREAK_MILESTONE"
  | "SMALLTALK"
  | "STREAK_BREAK"
  | "POPULAR_ARTICLE"
  | "SERVICE_NOTICE"
  | "EVENT"
  | "MARKETING_CONSENT"
  | "TEST";

/** 자동 알림 이력: 서비스일 · 종류별 건수 (최근 30일만 남는다) */
export type AutoHistory = {
  serviceDate: string;
  type: AutoNoticeType;
  successCount: number;
  failureCount: number;
  pendingCount: number;
};

/** 발송 이력 (history). 수동 발송은 건별, 자동 알림은 서비스일 · 종류별 */
export type NoticeHistory = {
  from: string;
  to: string;
  manual: Broadcast[];
  auto: AutoHistory[];
};

/** 이력 표의 한 줄 (수동 · 자동을 합친 것) */
export type SendHistoryRow = {
  id: string;
  kind: HistoryKind;
  title: string;
  /** 표에 쓰는 발송 일시. 모르면 "–" */
  time: string;
  /** 최신순 정렬용 (ms) */
  sortAt: number;
  status: SendStatus;
  /** 결과가 없으면 "–" */
  result: string;
};

/** 발송 · 예약 요청 (create). scheduledAt이 없으면 즉시 */
export type NoticeRequest = {
  kind: NoticeKind;
  target: NoticeTarget;
  title: string;
  body: string;
  screen: NoticeScreen;
  url?: string;
  scheduledAt?: string;
};

/** 받는 사람 (화면에 고르는 칸이 없어 ALL만 쓴다) */
export type NoticeTarget = "ALL" | "WORKER" | "STUDENT" | "ETC";

/** 테스트 발송 요청 (sendTest) */
export type NoticeTestRequest = Omit<NoticeRequest, "scheduledAt" | "target">;

/** 수동 발송 한 건 (create 결과 · 이력의 manual) */
export type Broadcast = {
  broadcastId: number;
  kind: NoticeKind;
  target: NoticeTarget;
  title: string;
  /** 이벤트면 "(광고)"가 붙은 제목 */
  displayTitle: string;
  body: string;
  screen: NoticeScreen;
  url: string | null;
  scheduledAt: string | null;
  status: SendStatus;
  recipientCount: number | null;
  /** 발송 전이면 null */
  successCount: number | null;
  failureCount: number | null;
  startedAt: string | null;
  completedAt: string | null;
  editable: boolean;
};

/** 받는 사람 수 (estimate). night: 21~08시 발송이라 야간 광고 동의자만 셌는지 */
export type Estimate = { count: number; night: boolean };
