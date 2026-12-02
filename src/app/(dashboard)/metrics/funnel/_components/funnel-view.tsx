"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Card } from "@/components/card/card";
import { ChipGroup } from "@/components/chip-group/chip-group";
import { useGetMetricFunnel } from "@/hooks/queries/use-get-metric-funnel";
import type { FunnelType, MetricCondition } from "@/types/metric/metric.types";
import { getMetricsRange, toPeriodDays } from "@/utils/get-metrics-range";
import { toRate } from "@/utils/to-rate";

import { FunnelTable } from "../../_components/funnel-table";
import { MetricsState } from "../../_components/metrics-state";
import { MetricsToolbar } from "../../_components/metrics-toolbar";
import { StatTile } from "../../_components/stat-tile";
import { UpdatedAt } from "../../_components/updated-at";
import {
  CONDITION_LABEL,
  CONDITIONS,
  FUNNEL_STEP_LABEL,
} from "../../_constants";

const FUNNEL_TYPES: { value: FunnelType; label: string }[] = [
  { value: "ROUTE", label: "출근길 노선" },
  { value: "ONBOARDING", label: "온보딩" },
];

const CONDITION_OPTIONS: { value: MetricCondition | "ALL"; label: string }[] = [
  { value: "ALL", label: "전체" },
  ...CONDITIONS.map((value) => ({ value, label: CONDITION_LABEL[value] })),
];

// ADM-S08-2 퍼널: 유형 · 컨디션 칩을 조회 조건으로 보낸다
export function FunnelView() {
  const days = toPeriodDays(useSearchParams().get("period"));
  const [type, setType] = useState<FunnelType>("ROUTE");
  const [condition, setCondition] = useState<MetricCondition | "ALL">("ALL");
  const isRoute = type === "ROUTE";
  const funnel = useGetMetricFunnel({
    ...getMetricsRange(days, new Date()),
    type,
    // 컨디션은 출근길 노선 퍼널에서만 쓴다
    condition: isRoute ? condition : "ALL",
  });
  const { data } = funnel;

  return (
    <>
      <MetricsToolbar>
        <div className="flex items-center gap-3">
          <ChipGroup
            label="퍼널 유형"
            options={FUNNEL_TYPES}
            value={type}
            onChange={setType}
          />
          {data && <UpdatedAt iso={data.updatedAt} />}
        </div>
      </MetricsToolbar>

      {/* 컨디션은 노선 출발(route_start) 이후에만 있어 출근길 노선 퍼널에서만 고른다 */}
      {isRoute && (
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-secondary">컨디션</span>
          <ChipGroup
            label="컨디션"
            options={CONDITION_OPTIONS}
            value={condition}
            onChange={setCondition}
          />
          {condition !== "ALL" && (
            <span className="text-[11px] text-tertiary">
              후보 카드 확인 · 카드 담기 단계는 컨디션이 없어 전체 기준으로 표시
            </span>
          )}
        </div>
      )}

      {!data ? (
        <MetricsState
          isPending={funnel.isPending}
          onRetry={() => funnel.refetch()}
        />
      ) : (
        <>
          <Card
            title={isRoute ? "출근길 노선 퍼널" : "온보딩 퍼널"}
            description={
              isRoute
                ? "노선(route_id) 기준, 단계마다 사용자 수"
                : "화면 진입 → 완료 이벤트 기준"
            }
          >
            <FunnelTable
              steps={data.steps.map(({ step, users }) => ({
                label: FUNNEL_STEP_LABEL[step],
                users,
              }))}
            />
          </Card>

          {isRoute && (
            <Card title="컨디션별 완주율">
              <div className="flex gap-[19px]">
                {CONDITIONS.map((value) => {
                  const item = data.conditionCompletion.find(
                    (c) => c.condition === value,
                  );
                  const rate = toRate(item?.completed ?? 0, item?.started ?? 0);
                  return (
                    <StatTile
                      key={value}
                      label={CONDITION_LABEL[value]}
                      value={rate === null ? "–" : `${Math.round(rate)}%`}
                      progress={rate ?? 0}
                    />
                  );
                })}
              </div>
            </Card>
          )}
        </>
      )}
    </>
  );
}
