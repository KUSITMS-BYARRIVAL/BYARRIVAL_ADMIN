"use client";

import { useState } from "react";

import { Card } from "@/components/card/card";
import { ChipGroup } from "@/components/chip-group/chip-group";
import {
  COHORT_BY_COMPLETION,
  COHORT_BY_JOB,
  COHORT_BY_SIGNUP_WEEK,
  RETENTION_BY_COMPLETION,
} from "@/mocks/metrics";

import { CohortTable } from "../../_components/cohort-table";
import { MetricsToolbar } from "../../_components/metrics-toolbar";
import { StatTile } from "../../_components/stat-tile";

const COHORT_BASES = [
  { value: "signup-week", label: "가입 주" },
  { value: "job", label: "직군" },
  { value: "completion", label: "완주 경험" },
] as const;

const ACTIVITIES = [
  { value: "app-open", label: "앱 접속" },
  { value: "route-start", label: "노선 출발" },
] as const;

type CohortBase = (typeof COHORT_BASES)[number]["value"];
type Activity = (typeof ACTIVITIES)[number]["value"];

// 코호트 기준별 표 제목 · 첫 열 제목 · 행
const COHORT_TABLES = {
  "signup-week": {
    title: "가입 주별 리텐션",
    groupLabel: "가입 주",
    rows: COHORT_BY_SIGNUP_WEEK,
  },
  job: { title: "직군별 리텐션", groupLabel: "직군", rows: COHORT_BY_JOB },
  completion: {
    title: "완주 경험별 리텐션",
    groupLabel: "완주 경험",
    rows: COHORT_BY_COMPLETION,
  },
};

// ADM-S08-3 리텐션 · 코호트: 코호트 기준 칩에 따라 표의 행이 바뀐다
// shortcut: 목데이터라 활동 기준 · 기간을 바꿔도 수치는 그대로다. API 연동 때 조회 조건으로 넘긴다
export function RetentionView() {
  const [base, setBase] = useState<CohortBase>("signup-week");
  const [activity, setActivity] = useState<Activity>("app-open");
  const table = COHORT_TABLES[base];

  return (
    <>
      <MetricsToolbar>
        <div className="flex items-center gap-3">
          <span className="text-[12px] text-secondary">코호트 기준</span>
          <ChipGroup
            label="코호트 기준"
            options={[...COHORT_BASES]}
            value={base}
            onChange={setBase}
          />
        </div>
      </MetricsToolbar>

      <div className="flex items-center gap-3">
        <span className="text-[12px] text-secondary">활동 기준</span>
        <ChipGroup
          label="활동 기준"
          options={[...ACTIVITIES]}
          value={activity}
          onChange={setActivity}
        />
      </div>

      <Card
        title={table.title}
        description="가입 후 N주째에 활동한 사용자 비율"
      >
        <CohortTable groupLabel={table.groupLabel} rows={table.rows} />
      </Card>

      <Card
        title="완주 경험별 1주 후 리텐션"
        description="가입 후 1주 안에 첫 노선을 완주했는지로 비교"
      >
        <div className="flex gap-[19px]">
          {RETENTION_BY_COMPLETION.map(({ label, percent }) => (
            <StatTile
              key={label}
              label={label}
              value={`${percent}%`}
              progress={percent}
            />
          ))}
        </div>
      </Card>
    </>
  );
}
