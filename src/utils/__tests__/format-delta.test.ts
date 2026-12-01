import { formatDelta } from "../format-delta";

describe("formatDelta", () => {
  it("증가는 ▲와 소수 첫째 자리까지 보여준다", () => {
    expect(formatDelta(12.44, "%")).toEqual({
      direction: "up",
      text: "▲ 12.4%",
    });
  });

  it("감소는 ▼와 절댓값으로 보여준다", () => {
    expect(formatDelta(-1.9, "%p")).toEqual({
      direction: "down",
      text: "▼ 1.9%p",
    });
  });

  it("변화가 0이면 방향 없이 값만 보여준다", () => {
    expect(formatDelta(0, "%")).toEqual({ direction: "none", text: "0.0%" });
  });

  it("비교할 데이터가 없으면 –", () => {
    expect(formatDelta(null, "%p")).toEqual({ direction: "none", text: "–" });
  });
});
