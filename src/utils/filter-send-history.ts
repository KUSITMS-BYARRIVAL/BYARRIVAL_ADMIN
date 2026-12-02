import type { HistoryKind, SendHistory } from "@/types/notice/notice.types";

/**
 * 발송 이력을 유형 · 기간(시작일 0시 ~ 종료일 끝)으로 거르고 최신순으로 정렬한다
 * kind가 null이면 전체. 예약 건은 발송 시각이 미래라 종료일과 상관없이 남긴다
 */
export function filterSendHistory(
  items: SendHistory[],
  filter: { kind: HistoryKind | null; from: Date; to: Date },
) {
  const from = new Date(filter.from);
  from.setHours(0, 0, 0, 0);
  const to = new Date(filter.to);
  to.setHours(23, 59, 59, 999);
  return items
    .filter((item) => {
      const sentAt = new Date(item.sentAt);
      return (
        (!filter.kind || item.kind === filter.kind) &&
        sentAt >= from &&
        (item.status === "SCHEDULED" || sentAt <= to)
      );
    })
    .sort((a, b) => +new Date(b.sentAt) - +new Date(a.sentAt));
}
