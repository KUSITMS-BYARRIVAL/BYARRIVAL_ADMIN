import { cn } from "@/lib/cn";

type ProgressBarProps = {
  /** 0 ~ 100. 범위를 벗어나면 잘라낸다 */
  value: number;
  /** 스크린리더가 막대를 구분하는 이름 (예: 맑음) */
  label: string;
  /** 바탕(높이 · 색) — 기본은 흰 카드 위 회색 바탕 */
  className?: string;
  /** 채움 색 — 기본 green-400, 강조할 때 bg-orange-400 등 */
  fillClassName?: string;
};

// Figma 가로 막대: 컨디션 비율 · 완주율 등
export function ProgressBar({
  value,
  label,
  className,
  fillClassName,
}: ProgressBarProps) {
  const percent = Math.min(100, Math.max(0, value));
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "h-3 w-full overflow-hidden rounded-[5px] bg-grey-100",
        className,
      )}
    >
      <div
        className={cn("h-full rounded-[5px] bg-green-400", fillClassName)}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
