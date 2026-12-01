export type Delta = {
  direction: "up" | "down" | "none";
  text: string;
};

/**
 * 직전 동일 기간 대비 증감 표시. 비율 지표는 %p, 수 지표는 %
 * 비교할 데이터가 없으면(null) "–"
 */
export function formatDelta(change: number | null, unit: "%" | "%p"): Delta {
  if (change === null) return { direction: "none", text: "–" };
  const value = `${Math.abs(change).toFixed(1)}${unit}`;
  if (change > 0) return { direction: "up", text: `▲ ${value}` };
  if (change < 0) return { direction: "down", text: `▼ ${value}` };
  return { direction: "none", text: value };
}
