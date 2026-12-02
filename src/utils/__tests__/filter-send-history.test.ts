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
  item("mid", "AUTO", "2026-11-05T09:00:00"),
  item("new", "EVENT", "2026-11-10T23:30:00"),
];

describe("filterSendHistory", () => {
  it("기간 안의 이력을 최신순으로 (종료일은 그날 끝까지)", () => {
    const result = filterSendHistory(ITEMS, {
      kind: null,
      from: new Date(2026, 10, 5, 15),
      to: new Date(2026, 10, 10),
    });
    expect(result.map(({ id }) => id)).toEqual(["new", "mid"]);
  });

  it("유형으로 거른다", () => {
    const result = filterSendHistory(ITEMS, {
      kind: "AUTO",
      from: new Date(2026, 10, 1),
      to: new Date(2026, 10, 30),
    });
    expect(result.map(({ id }) => id)).toEqual(["mid"]);
  });

  it("예약 건은 종료일 뒤라도 남긴다", () => {
    const scheduled = {
      ...item("future", "EVENT", "2026-12-01T09:00:00"),
      status: "SCHEDULED" as const,
    };
    const result = filterSendHistory([...ITEMS, scheduled], {
      kind: null,
      from: new Date(2026, 10, 5),
      to: new Date(2026, 10, 10),
    });
    expect(result.map(({ id }) => id)).toEqual(["future", "new", "mid"]);
  });
});
