import type { HistoryKind, SendHistory } from "@/types/notice/notice.types";

/**
 * 발송 이력을 유형으로 거르고 최신순으로 정렬한다 (기간은 서버가 거른다)
 * kind가 null이면 전체
 */
export function filterSendHistory(
  items: SendHistory[],
  kind: HistoryKind | null,
) {
  return items
    .filter((item) => !kind || item.kind === kind)
    .sort((a, b) => +new Date(b.sentAt) - +new Date(a.sentAt));
}
