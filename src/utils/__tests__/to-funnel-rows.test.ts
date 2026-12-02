import { toFunnelRows } from "../to-funnel-rows";

const STEPS = [
  { label: "후보 카드 확인", users: 2410 },
  { label: "카드 담기", users: 2118 },
  { label: "출발", users: 1992 },
  { label: "완주", users: 1256 },
];

describe("toFunnelRows", () => {
  it("전 단계 대비 전환율과 이탈을 계산한다", () => {
    const rows = toFunnelRows(STEPS);
    expect(rows.map((row) => [row.conversion, row.drop])).toEqual([
      [null, null],
      [88, -12],
      [94, -6],
      [63, -37],
    ]);
  });

  it("막대 길이는 첫 단계 대비 비율이다", () => {
    const rows = toFunnelRows(STEPS);
    expect(rows[0].ratio).toBe(1);
    expect(rows[3].ratio).toBeCloseTo(1256 / 2410);
  });

  it("이탈이 가장 큰 단계 하나만 강조한다", () => {
    const rows = toFunnelRows(STEPS);
    expect(rows.filter((row) => row.isWorst).map((row) => row.label)).toEqual([
      "완주",
    ]);
  });

  it("첫 단계가 30명 미만이면 비율을 모두 비우고 강조하지 않는다", () => {
    const rows = toFunnelRows([
      { label: "닉네임", users: 29 },
      { label: "이동 유형", users: 10 },
    ]);
    expect(rows.every((row) => row.conversion === null)).toBe(true);
    expect(rows.some((row) => row.isWorst)).toBe(false);
  });

  it("직전 단계가 30명 미만이면 그 다음 단계 비율만 비운다", () => {
    const rows = toFunnelRows([
      { label: "출발", users: 100 },
      { label: "완주", users: 10 },
      { label: "퀴즈 진입", users: 3 },
    ]);
    expect(rows.map((row) => row.conversion)).toEqual([null, 10, null]);
  });

  it("단계가 없으면 빈 배열", () => {
    expect(toFunnelRows([])).toEqual([]);
  });
});
