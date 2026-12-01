"use client";

import { useState } from "react";

import { Card } from "@/components/card/card";
import { ChipGroup } from "@/components/chip-group/chip-group";
import {
  CONDITION_COMPLETION,
  ONBOARDING_FUNNEL,
  ROUTE_FUNNEL,
} from "@/mocks/metrics";

import { FunnelTable } from "../../_components/funnel-table";
import { MetricsToolbar } from "../../_components/metrics-toolbar";
import { StatTile } from "../../_components/stat-tile";

const FUNNEL_TYPES = [
  { value: "route", label: "출근길 노선" },
  { value: "onboarding", label: "온보딩" },
] as const;

const CONDITIONS = [
  { value: "all", label: "전체" },
  { value: "sunny", label: "맑음" },
  { value: "normal", label: "보통" },
  { value: "cloudy", label: "흐림" },
  { value: "rainy", label: "비" },
] as const;

type FunnelType = (typeof FUNNEL_TYPES)[number]["value"];
type Condition = (typeof CONDITIONS)[number]["value"];

// ADM-S08-2 퍼널: 유형 · 컨디션 칩에 따라 표가 바뀐다
// shortcut: 목데이터라 컨디션 · 기간을 바꿔도 수치는 그대로다. API 연동 때 칩 값을 조회 조건으로 넘긴다
export function FunnelView() {
  const [type, setType] = useState<FunnelType>("route");
  const [condition, setCondition] = useState<Condition>("all");
  const isRoute = type === "route";

  return (
    <>
      <MetricsToolbar>
        <ChipGroup
          label="퍼널 유형"
          options={[...FUNNEL_TYPES]}
          value={type}
          onChange={setType}
        />
      </MetricsToolbar>

      {/* 컨디션은 노선 출발(route_start) 이후에만 있어 출근길 노선 퍼널에서만 고른다 */}
      {isRoute && (
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-secondary">컨디션</span>
          <ChipGroup
            label="컨디션"
            options={[...CONDITIONS]}
            value={condition}
            onChange={setCondition}
          />
          {condition !== "all" && (
            <span className="text-[11px] text-tertiary">
              후보 카드 확인 · 카드 담기 단계는 컨디션이 없어 전체 기준으로 표시
            </span>
          )}
        </div>
      )}

      <Card
        title={isRoute ? "출근길 노선 퍼널" : "온보딩 퍼널"}
        description={
          isRoute
            ? "노선(route_id) 기준, 단계마다 사용자 수"
            : "화면 진입 → 완료 이벤트 기준"
        }
      >
        <FunnelTable steps={isRoute ? ROUTE_FUNNEL : ONBOARDING_FUNNEL} />
      </Card>

      {isRoute && (
        <Card title="컨디션별 완주율">
          <div className="flex gap-[19px]">
            {CONDITION_COMPLETION.map(({ label, percent }) => (
              <StatTile
                key={label}
                label={label}
                value={`${percent}%`}
                progress={percent}
              />
            ))}
          </div>
        </Card>
      )}
    </>
  );
}
