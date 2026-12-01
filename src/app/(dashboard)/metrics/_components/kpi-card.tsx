import { cn } from "@/lib/cn";
import { formatDelta } from "@/utils/format-delta";

type KpiCardProps = {
  label: string;
  /** 표시할 값 (예: 1,284 · 71.8%). 표본 부족이면 "–" */
  value: string;
  /** 직전 동일 기간 대비 증감. 비교할 데이터가 없으면 null */
  change: number | null;
  unit: "%" | "%p";
  /** 예: 직전 30일 대비 */
  comparison: string;
};

const DELTA_COLOR = {
  up: "text-brand",
  down: "text-danger",
  none: "text-tertiary",
};

// Figma kpi: 지표 이름 · 값 · 증감
export function KpiCard({
  label,
  value,
  change,
  unit,
  comparison,
}: KpiCardProps) {
  const delta = formatDelta(change, unit);
  return (
    <div className="flex flex-1 flex-col gap-1.5 rounded-md border border-grey-200 bg-white px-[19px] py-[17px]">
      <p className="text-[12px] text-secondary">{label}</p>
      <p className="text-[30px] leading-tight font-bold">{value}</p>
      <p
        className={cn("text-[11px] font-medium", DELTA_COLOR[delta.direction])}
      >
        {delta.direction === "none" && change === null
          ? "– 비교할 데이터가 없어요"
          : `${delta.text} ${comparison}`}
      </p>
    </div>
  );
}
