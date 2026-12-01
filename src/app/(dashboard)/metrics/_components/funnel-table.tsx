import { cn } from "@/lib/cn";
import { toFunnelRows, type FunnelStep } from "@/utils/to-funnel-rows";

const COLUMNS =
  "grid grid-cols-[181px_1fr_93px_79px] items-center gap-[14px] px-[9px]";

// Figma 퍼널 표: 단계 · 사용자 수 막대 · 전 단계 대비 · 이탈. 이탈이 가장 큰 단계를 주황 · 빨강으로 강조
export function FunnelTable({ steps }: { steps: FunnelStep[] }) {
  const rows = toFunnelRows(steps);
  return (
    <div role="table" className="flex flex-col">
      <div
        role="row"
        className={cn(
          COLUMNS,
          "rounded-[5px] bg-grey-100 py-[7px] text-[11px] font-bold text-secondary",
        )}
      >
        <span role="columnheader">단계</span>
        <span role="columnheader">사용자 수</span>
        <span role="columnheader">전 단계 대비</span>
        <span role="columnheader">이탈</span>
      </div>
      {rows.map((row) => (
        <div
          key={row.label}
          role="row"
          className={cn(COLUMNS, "h-[33px] text-[12px]")}
        >
          <span role="cell">{row.label}</span>
          <span role="cell" className="flex items-center gap-[7px]">
            <span
              className={cn(
                "h-[21px] rounded-[5px] bg-green-400",
                row.isWorst && "bg-orange-400",
              )}
              // 수치를 오른쪽에 둘 자리를 남기도록 최대 87%
              style={{ width: `${row.ratio * 87}%` }}
            />
            <span className="font-medium">{row.users.toLocaleString()}</span>
          </span>
          <span
            role="cell"
            className={cn(row.isWorst && "font-bold text-danger")}
          >
            {row.conversion === null ? "–" : `${row.conversion}%`}
          </span>
          <span
            role="cell"
            className={cn(
              "text-tertiary",
              row.isWorst && "font-bold text-danger",
            )}
          >
            {row.drop === null ? "–" : `${row.drop}%`}
          </span>
        </div>
      ))}
    </div>
  );
}
