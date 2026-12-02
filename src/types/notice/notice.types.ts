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

/**
 * 발송 이력 한 줄
 * shortcut: Swagger의 이력 응답 스키마가 다른 API와 이름이 겹쳐 깨져 있어 화면 항목 기준으로 이름을 짐작했다. 실제 응답으로 확인 필요
 */
export type SendHistory = {
  id: string;
  kind: HistoryKind;
  /** 이벤트는 "(광고)"가 붙은 제목, 자동 알림은 알림 종류 */
  title: string;
  /** 발송(예약) 시각 */
  sentAt: string;
  status: SendStatus;
  /** 예약 · 발송 전이면 null */
  successCount: number | null;
  failureCount: number | null;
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

/** 발송 · 예약 결과 (create) */
export type Broadcast = {
  broadcastId: number;
  kind: NoticeKind;
  title: string;
  /** 이벤트면 "(광고)"가 붙은 제목 */
  displayTitle: string;
  status: SendStatus;
  scheduledAt: string | null;
  recipientCount: number | null;
};

/** 받는 사람 수 (estimate). night: 21~08시 발송이라 야간 광고 동의자만 셌는지 */
export type Estimate = { count: number; night: boolean };
