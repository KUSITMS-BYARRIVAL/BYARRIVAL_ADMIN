import { Tooltip } from "@/components/tooltip/tooltip";
import { cn } from "@/lib/cn";
import { retentionHeatClass } from "@/utils/retention-heat-class";
import { toRate } from "@/utils/to-rate";

type CohortRow = {
  /** 예: 10.05 주 · 사무·관리 · 전체 */
  label: string;
  size: number;
  /** N주 차 칸. eligible은 그 주가 끝난 사람(분모)이라 30명 미만이면 "–" */
  weeks: { eligible: number; active: number }[];
  /** 전체 행: 말풍선 없이 비율만 */
  isSummary?: boolean;
};

type CohortTableProps = {
  /** 첫 열 제목 (예: 가입 주 · 직군) */
  groupLabel: string;
  rows: CohortRow[];
};

// Figma 코호트 표: 칸이 진할수록 리텐션이 높다. 칸에 올리면 인원 · 비율 말풍선
export function CohortTable({ groupLabel, rows }: CohortTableProps) {
  const weeks = rows[0]?.weeks.length ?? 0;
  const columns = `167px 149px repeat(${weeks}, 1fr)`;

  return (
    <div role="table" className="flex flex-col gap-[3.5px] text-[12px]">
      <div
        role="row"
        className="grid h-[33px] gap-[3.5px] text-[11px] font-bold text-secondary"
        style={{ gridTemplateColumns: columns }}
      >
        <span
          role="columnheader"
          className="flex items-center bg-grey-100 pl-[9px]"
        >
          {groupLabel}
        </span>
        <span
          role="columnheader"
          className="flex items-center justify-center bg-grey-100"
        >
          가입 인원
        </span>
        {Array.from({ length: weeks }, (_, week) => (
          <span
            key={week}
            role="columnheader"
            className="flex items-center justify-center bg-grey-100"
          >
            {week + 1}주 후
          </span>
        ))}
      </div>
      {rows.map((row) => (
        <div
          key={row.label}
          role="row"
          className={cn(
            "grid h-[35px] gap-[3.5px]",
            row.isSummary && "font-bold",
          )}
          style={{ gridTemplateColumns: columns }}
        >
          <span role="cell" className="flex items-center pl-[9px]">
            {row.label}
          </span>
          <span role="cell" className="flex items-center justify-center">
            {row.size.toLocaleString()}
          </span>
          {row.weeks.map(({ eligible, active }, week) => {
            const exact = toRate(active, eligible);
            const rate = exact === null ? null : Math.round(exact);
            return (
              <span
                key={week}
                role="cell"
                className={cn(
                  "flex items-center justify-center font-medium",
                  retentionHeatClass(rate),
                )}
              >
                {rate === null ? (
                  "–"
                ) : row.isSummary ? (
                  `${rate}%`
                ) : (
                  <Tooltip
                    content={
                      <>
                        <span className="font-bold">
                          {row.label} 가입 {row.size.toLocaleString()}명
                        </span>
                        <span>
                          {week + 1}주 후 {eligible.toLocaleString()}명 중{" "}
                          {active.toLocaleString()}명 활동 ({rate}%)
                        </span>
                      </>
                    }
                  >
                    <span tabIndex={0}>{rate}%</span>
                  </Tooltip>
                )}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
