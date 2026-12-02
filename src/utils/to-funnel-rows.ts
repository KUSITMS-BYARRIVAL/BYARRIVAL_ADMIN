/** 이보다 적으면 비율이 흔들려 "–"로 표시한다 (기획: 표본 30명 미만) */
export const MIN_SAMPLE = 30;

export type FunnelStep = { label: string; users: number };

export type FunnelRow = FunnelStep & {
  /** 첫 단계 대비 막대 길이 (0 ~ 1) */
  ratio: number;
  /** 전 단계 대비 전환율 (%). 첫 단계 · 직전 단계가 표본 부족이면 null */
  conversion: number | null;
  /** 이탈률 (%, 음수). 첫 단계 · 표본 부족이면 null */
  drop: number | null;
  /** 이탈이 가장 큰 단계 */
  isWorst: boolean;
};

export function toFunnelRows(steps: FunnelStep[]): FunnelRow[] {
  const first = steps[0]?.users ?? 0;

  const rows = steps.map((step, index) => {
    const prev = steps[index - 1]?.users;
    // 분모(직전 단계)가 표본 미만이면 비율이 흔들려 비운다
    const conversion =
      prev !== undefined && prev >= MIN_SAMPLE
        ? Math.round((step.users / prev) * 100)
        : null;
    return {
      ...step,
      ratio: first ? step.users / first : 0,
      conversion,
      drop: conversion === null ? null : conversion - 100,
      isWorst: false,
    };
  });

  const worst = rows.reduce<FunnelRow | null>(
    (min, row) =>
      row.drop !== null && (min === null || row.drop < (min.drop ?? 0))
        ? row
        : min,
    null,
  );
  if (worst && worst.drop !== null && worst.drop < 0) worst.isWorst = true;
  return rows;
}
