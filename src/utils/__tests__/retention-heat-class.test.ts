import { retentionHeatClass } from "../retention-heat-class";

describe("retentionHeatClass", () => {
  it.each([
    [29, "bg-green-opacity-100"],
    [30, "bg-green-opacity-200"],
    [39, "bg-green-opacity-200"],
    [40, "bg-green-opacity-300"],
    [44, "bg-green-opacity-300"],
    [45, "bg-green-opacity-400"],
    [49, "bg-green-opacity-400"],
    [50, "bg-green-opacity-500"],
  ])("%i%%는 %s", (rate, expected) => {
    expect(retentionHeatClass(rate)).toBe(expected);
  });

  it("아직 집계되지 않은 칸(null)은 회색", () => {
    expect(retentionHeatClass(null)).toBe("bg-grey-100");
  });
});
