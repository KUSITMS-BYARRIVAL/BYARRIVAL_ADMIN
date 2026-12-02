import type { Broadcast, NoticeHistory } from "@/types/notice/notice.types";

import { toSendHistoryRows } from "../to-send-history-rows";

const broadcast = (overrides: Partial<Broadcast>): Broadcast => ({
  broadcastId: 1,
  kind: "NOTICE",
  target: "ALL",
  title: "점검 안내",
  displayTitle: "점검 안내",
  body: "본문",
  screen: "HOME",
  url: null,
  scheduledAt: null,
  status: "COMPLETED",
  recipientCount: 10,
  successCount: 9,
  failureCount: 1,
  startedAt: "2026-11-01T00:00:00Z",
  completedAt: "2026-11-01T00:01:00Z",
  editable: false,
  ...overrides,
});

const HISTORY: NoticeHistory = {
  from: "2026-10-12",
  to: "2026-11-10",
  manual: [
    broadcast({ broadcastId: 1 }),
    broadcast({
      broadcastId: 2,
      kind: "EVENT",
      displayTitle: "(광고) 이벤트",
      status: "SCHEDULED",
      scheduledAt: "2026-11-11T11:00:00Z",
      successCount: null,
      failureCount: null,
      startedAt: null,
      completedAt: null,
    }),
  ],
  auto: [
    {
      serviceDate: "2026-11-05",
      type: "ROUTE_READY",
      successCount: 1200,
      failureCount: 3,
      pendingCount: 0,
    },
  ],
};

describe("toSendHistoryRows", () => {
  it("수동 발송과 자동 알림을 합쳐 최신순으로 정렬한다", () => {
    expect(toSendHistoryRows(HISTORY, null).map(({ id }) => id)).toEqual([
      "manual-2",
      "auto-2026-11-05-ROUTE_READY",
      "manual-1",
    ]);
  });

  it("수동 발송은 완료 시각(KST)과 성공 · 실패, 예약은 예약 시각과 –", () => {
    const [scheduled, , sent] = toSendHistoryRows(HISTORY, null);
    expect(sent).toMatchObject({
      title: "점검 안내",
      time: "11.01 09:01",
      result: "성공 9 · 실패 1",
    });
    expect(scheduled).toMatchObject({
      title: "(광고) 이벤트",
      time: "11.11 20:00",
      status: "SCHEDULED",
      result: "–",
    });
  });

  it("자동 알림은 날짜만, 종류 이름을 제목으로, 대기가 있으면 발송 중", () => {
    const [row] = toSendHistoryRows(
      { ...HISTORY, auto: [{ ...HISTORY.auto[0], pendingCount: 5 }] },
      "AUTO",
    );
    expect(row).toMatchObject({
      kind: "AUTO",
      title: "오늘의 노선 준비",
      time: "11.05",
      status: "SENDING",
      result: "성공 1,200 · 실패 3 · 대기 5",
    });
  });

  it("유형으로 거른다", () => {
    expect(toSendHistoryRows(HISTORY, "EVENT").map(({ id }) => id)).toEqual([
      "manual-2",
    ]);
  });
});
