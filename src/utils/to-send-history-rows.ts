import type {
  AutoNoticeType,
  HistoryKind,
  NoticeHistory,
  SendHistoryRow,
} from "@/types/notice/notice.types";

import { formatNoticeTime } from "./format-notice-time";

const AUTO_TITLE: Record<AutoNoticeType, string> = {
  ROUTE_READY: "오늘의 노선 준비",
  ROUTE_INCOMPLETE: "노선 미완료",
  STREAK_MILESTONE: "연속 기록 달성",
  SMALLTALK: "스몰토크",
  STREAK_BREAK: "연속 기록 끊김",
  POPULAR_ARTICLE: "인기 기사",
  SERVICE_NOTICE: "서비스 공지",
  EVENT: "이벤트",
  MARKETING_CONSENT: "마케팅 수신 동의",
  TEST: "테스트",
};

const toResult = (success: number, failure: number, pending = 0) =>
  `성공 ${success.toLocaleString()} · 실패 ${failure.toLocaleString()}` +
  (pending ? ` · 대기 ${pending.toLocaleString()}` : "");

/**
 * 발송 이력 응답 → 표의 줄. 수동 발송과 자동 알림을 합쳐 유형으로 거르고 최신순으로 정렬한다 (기간은 서버가 거른다)
 * kind가 null이면 전체
 */
export function toSendHistoryRows(
  history: NoticeHistory,
  kind: HistoryKind | null,
): SendHistoryRow[] {
  const manual = history.manual.map((item): SendHistoryRow => {
    // 끝났으면 완료 시각, 보내는 중이면 시작 시각, 예약이면 예약 시각
    const at = item.completedAt ?? item.startedAt ?? item.scheduledAt;
    return {
      id: `manual-${item.broadcastId}`,
      kind: item.kind,
      title: item.displayTitle,
      time: at ? formatNoticeTime(new Date(at), "list") : "–",
      sortAt: at ? Date.parse(at) : 0,
      status: item.status,
      result:
        item.successCount === null
          ? "–"
          : toResult(item.successCount, item.failureCount ?? 0),
    };
  });
  // 자동 알림은 서비스일(KST)별로 묶여 와서 시각 없이 날짜만 적는다
  const auto = history.auto.map((item): SendHistoryRow => {
    const day = new Date(`${item.serviceDate}T00:00:00+09:00`);
    return {
      id: `auto-${item.serviceDate}-${item.type}`,
      kind: "AUTO",
      title: AUTO_TITLE[item.type],
      time: formatNoticeTime(day, "day"),
      sortAt: day.getTime(),
      status: item.pendingCount ? "SENDING" : "COMPLETED",
      result: toResult(item.successCount, item.failureCount, item.pendingCount),
    };
  });

  return [...manual, ...auto]
    .filter((row) => !kind || row.kind === kind)
    .sort((a, b) => b.sortAt - a.sortAt);
}
