import type { SendHistory } from "@/types/notice/notice.types";

import { filterSendHistory } from "../filter-send-history";

const item = (id: string, kind: SendHistory["kind"], sentAt: string) => ({
  id,
  kind,
  title: id,
  sentAt,
  status: "COMPLETED" as const,
  successCount: 1,
  failureCount: 0,
});

const ITEMS = [
  item("old", "NOTICE", "2026-11-01T09:00:00"),
  item("new", "EVENT", "2026-11-10T23:30:00"),
  item("mid", "AUTO", "2026-11-05T09:00:00"),
];

describe("filterSendHistory", () => {
  it("전체면 모두 최신순으로", () => {
    expect(filterSendHistory(ITEMS, null).map(({ id }) => id)).toEqual([
      "new",
      "mid",
      "old",
    ]);
  });

  it("유형으로 거른다", () => {
    expect(filterSendHistory(ITEMS, "AUTO").map(({ id }) => id)).toEqual([
      "mid",
    ]);
  });
});
