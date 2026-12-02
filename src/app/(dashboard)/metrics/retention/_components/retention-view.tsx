"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Card } from "@/components/card/card";
import { ChipGroup } from "@/components/chip-group/chip-group";
import { EmptyState } from "@/components/empty-state/empty-state";
import { useGetMetricRetention } from "@/hooks/queries/use-get-metric-retention";
import type {
  RetentionActivity,
  RetentionGroupBy,
  RetentionRow,
} from "@/types/metric/metric.types";
import { getMetricsRange, toPeriodDays } from "@/utils/get-metrics-range";
import { toRate } from "@/utils/to-rate";

import { CohortTable } from "../../_components/cohort-table";
import { MetricsState } from "../../_components/metrics-state";
import { MetricsToolbar } from "../../_components/metrics-toolbar";
import { StatTile } from "../../_components/stat-tile";
import { UpdatedAt } from "../../_components/updated-at";

const COHORT_BASES: { value: RetentionGroupBy; label: string }[] = [
  { value: "SIGNUP_WEEK", label: "가입 주" },
  { value: "JOB", label: "직군" },
  { value: "COMPLETION", label: "완주 경험" },
];

const ACTIVITIES: { value: RetentionActivity; label: string }[] = [
  { value: "APP_OPEN", label: "앱 접속" },
  { value: "ROUTE_START", label: "노선 출발" },
];

const TABLE_TITLE: Record<RetentionGroupBy, string> = {
  SIGNUP_WEEK: "가입 주별 리텐션",
  JOB: "직군별 리텐션",
  COMPLETION: "완주 경험별 리텐션",
};

// 가입 주별 표 맨 아래 전체 행: 주 차마다 분모(그 주가 끝난 사람)가 달라 칸별로 더한다
function toSummaryRow(rows: RetentionRow[]) {
  return {
    label: "전체",
    size: rows.reduce((sum, row) => sum + row.size, 0),
    weeks: (rows[0]?.weeks ?? []).map((_, index) => ({
      eligible: rows.reduce(
        (sum, row) => sum + (row.weeks[index]?.eligible ?? 0),
        0,
      ),
      active: rows.reduce(
        (sum, row) => sum + (row.weeks[index]?.active ?? 0),
        0,
      ),
    })),
    isSummary: true,
  };
}

// ADM-S08-3 리텐션 · 코호트: 코호트 기준 · 활동 기준 칩을 조회 조건으로 보낸다
export function RetentionView() {
  const days = toPeriodDays(useSearchParams().get("period"));
  const [groupBy, setGroupBy] = useState<RetentionGroupBy>("SIGNUP_WEEK");
  const [activity, setActivity] = useState<RetentionActivity>("APP_OPEN");
  const retention = useGetMetricRetention({
    ...getMetricsRange(days, new Date()),
    groupBy,
    activity,
  });
  const { data } = retention;
  const groupLabel = COHORT_BASES.find((b) => b.value === groupBy)?.label ?? "";

  return (
    <>
      <MetricsToolbar>
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-secondary">코호트 기준</span>
          <ChipGroup
            label="코호트 기준"
            options={COHORT_BASES}
            value={groupBy}
            onChange={setGroupBy}
          />
          {data && <UpdatedAt iso={data.updatedAt} />}
        </div>
      </MetricsToolbar>

      <div className="flex items-center gap-3">
        <span className="text-[12px] text-secondary">활동 기준</span>
        <ChipGroup
          label="활동 기준"
          options={ACTIVITIES}
          value={activity}
          onChange={setActivity}
        />
      </div>

      {!data ? (
        <MetricsState
          isPending={retention.isPending}
          onRetry={() => retention.refetch()}
        />
      ) : (
        <>
          <Card
            title={TABLE_TITLE[groupBy]}
            description="가입 기간 기준, 가입 후 N주째에 활동한 사용자 비율"
          >
            {data.rows.length > 0 ? (
              <CohortTable
                groupLabel={groupLabel}
                rows={
                  groupBy === "SIGNUP_WEEK"
                    ? [...data.rows, toSummaryRow(data.rows)]
                    : data.rows
                }
              />
            ) : (
              <EmptyState title="이 기간에 가입한 사용자가 없어요" />
            )}
          </Card>

          <Card
            title="완주 경험별 1주 후 리텐션"
            description="가입 후 1주 안에 첫 노선을 완주했는지로 비교"
          >
            <div className="flex gap-[19px]">
              {(
                [
                  ["완주 경험 있음", data.completionComparison.completed],
                  ["완주 경험 없음", data.completionComparison.notCompleted],
                ] as const
              ).map(([label, { size, retainedWeek1 }]) => {
                const rate = toRate(retainedWeek1, size);
                return (
                  <StatTile
                    key={label}
                    label={label}
                    value={rate === null ? "–" : `${Math.round(rate)}%`}
                    progress={rate ?? 0}
                  />
                );
              })}
            </div>
          </Card>
        </>
      )}
    </>
  );
}
