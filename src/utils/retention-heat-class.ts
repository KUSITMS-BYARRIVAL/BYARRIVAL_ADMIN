/**
 * 리텐션 칸 배경 — 비율이 높을수록 진한 초록 (Figma 코호트 표 기준 구간)
 * 아직 집계되지 않은 칸(null)은 회색
 */
export function retentionHeatClass(rate: number | null) {
  if (rate === null) return "bg-grey-100";
  if (rate >= 50) return "bg-green-opacity-500";
  if (rate >= 45) return "bg-green-opacity-400";
  if (rate >= 40) return "bg-green-opacity-300";
  if (rate >= 30) return "bg-green-opacity-200";
  return "bg-green-opacity-100";
}
