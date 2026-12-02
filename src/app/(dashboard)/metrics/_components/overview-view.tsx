"use client";

import { useSearchParams } from "next/navigation";

import { Card } from "@/components/card/card";
import { ProgressBar } from "@/components/progress-bar/progress-bar";
import { useGetMetricOverview } from "@/hooks/queries/use-get-metric-overview";
import type { MetricOverview } from "@/types/metric/metric.types";
import { getMetricsRange, toPeriodDays } from "@/utils/get-metrics-range";
import { toChange, toRate } from "@/utils/to-rate";

import { CONDITION_LABEL, CONDITIONS } from "../_constants";
import { CollectingNotice } from "./collecting-notice";
import { DailyActiveChart } from "./daily-active-chart";
import { KpiCard } from "./kpi-card";
import { MetricsState } from "./metrics-state";
import { MetricsToolbar } from "./metrics-toolbar";
import { UpdatedAt } from "./updated-at";

const formatRate = (rate: number | null) =>
  rate === null ? "–" : `${rate.toFixed(1)}%`;

// 비율 지표: 이번 · 앞 기간 둘 다 표본이 있어야 %p 증감을 낸다
function toRateKpi(
  part: number,
  total: number,
  prevPart: number | null,
  prevTotal: number | null,
) {
  const rate = toRate(part, total);
  const previous = toRate(prevPart, prevTotal);
  return {
    rate,
    change: rate !== null && previous !== null ? rate - previous : null,
  };
}

function toKpis({ kpis }: MetricOverview) {
  const { newSignups, weeklyActiveUsers, onboarding, routeCompletion } = kpis;
  const onboardingRate = toRateKpi(
    onboarding.completed,
    onboarding.entered,
    onboarding.previousCompleted,
    onboarding.previousEntered,
  );
  const routeRate = toRateKpi(
    routeCompletion.completed,
    routeCompletion.started,
    routeCompletion.previousCompleted,
    routeCompletion.previousStarted,
  );
  return [
    {
      label: "신규 가입",
      value: newSignups.value.toLocaleString(),
      change: toChange(newSignups.value, newSignups.previous),
      unit: "%",
    },
    {
      label: "주간 활성 사용자",
      value: weeklyActiveUsers.value.toLocaleString(),
      change: toChange(weeklyActiveUsers.value, weeklyActiveUsers.previous),
      unit: "%",
    },
    {
      label: "온보딩 완료율",
      value: formatRate(onboardingRate.rate),
      change: onboardingRate.change,
      unit: "%p",
      isCollecting: onboardingRate.rate === null,
    },
    {
      label: "노선 완주율",
      value: formatRate(routeRate.rate),
      change: routeRate.change,
      unit: "%p",
      isCollecting: routeRate.rate === null,
    },
  ] as const;
}

// ADM-S08 개요
export function OverviewView() {
  const days = toPeriodDays(useSearchParams().get("period"));
  const overview = useGetMetricOverview(getMetricsRange(days, new Date()));
  const { data } = overview;

  if (!data) {
    return (
      <>
        <MetricsToolbar />
        <MetricsState
          isPending={overview.isPending}
          onRetry={() => overview.refetch()}
        />
      </>
    );
  }

  const kpis = toKpis(data);
  const collecting = kpis.filter(
    (kpi) => "isCollecting" in kpi && kpi.isCollecting,
  );
  const conditionTotal = data.conditions.reduce((sum, c) => sum + c.users, 0);
  const isWeekly = data.dailyActiveUsers.interval === "WEEK";

  return (
    <>
      <MetricsToolbar>
        <UpdatedAt iso={data.updatedAt} />
      </MetricsToolbar>

      <div className="flex gap-4">
        {kpis.map((kpi) => (
          <KpiCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            unit={kpi.unit}
            comparison={`직전 ${days}일 대비`}
          />
        ))}
      </div>
      {collecting.length > 0 && (
        <CollectingNotice metrics={collecting.map((kpi) => kpi.label)} />
      )}

      <div className="flex items-start gap-4">
        <Card
          title={isWeekly ? "주별 활성 사용자" : "일별 활성 사용자"}
          className="w-[688px] shrink-0"
        >
          <DailyActiveChart
            data={data.dailyActiveUsers.points.map(({ date, users }) => ({
              // yyyy-MM-dd → MM.dd
              date: date.slice(5).replace("-", "."),
              users,
            }))}
          />
        </Card>
        <Card
          title="컨디션 선택 비율"
          description="마지막에 고른 값 기준"
          className="min-w-0 flex-1"
        >
          <ul className="flex flex-col gap-3">
            {CONDITIONS.map((condition) => {
              const label = CONDITION_LABEL[condition];
              const users =
                data.conditions.find((c) => c.condition === condition)?.users ??
                0;
              const rate = toRate(users, conditionTotal);
              return (
                <li
                  key={condition}
                  className="flex items-center gap-3 text-[12px]"
                >
                  <span className="w-8 shrink-0 text-secondary">{label}</span>
                  <ProgressBar
                    value={rate ?? 0}
                    label={label}
                    className="flex-1"
                  />
                  <span className="w-9 shrink-0 text-right font-medium">
                    {rate === null ? "–" : `${Math.round(rate)}%`}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>
    </>
  );
}
