import { Card } from "@/components/card/card";
import { ProgressBar } from "@/components/progress-bar/progress-bar";
import {
  CONDITION_RATIOS,
  DAILY_ACTIVE_USERS,
  KPIS,
  UPDATED_AT,
} from "@/mocks/metrics";

import { DailyActiveChart } from "./_components/daily-active-chart";
import { KpiCard } from "./_components/kpi-card";
import { MetricsToolbar } from "./_components/metrics-toolbar";

// ADM-S08 개요
// shortcut: 목데이터라 기간을 바꿔도 값이 그대로다. 로딩 · 실패 · 표본 부족 상태는 API 연동 때 붙인다
export default function MetricsOverviewPage() {
  return (
    <>
      <MetricsToolbar>
        <p className="text-[11px] text-tertiary">{UPDATED_AT}</p>
      </MetricsToolbar>

      <div className="flex gap-4">
        {KPIS.map((kpi) => (
          <KpiCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            change={kpi.change}
            unit={kpi.unit}
            comparison="직전 30일 대비"
          />
        ))}
      </div>

      <div className="flex items-start gap-4">
        <Card title="일별 활성 사용자" className="w-[688px] shrink-0">
          <DailyActiveChart data={DAILY_ACTIVE_USERS} />
        </Card>
        <Card
          title="컨디션 선택 비율"
          description="마지막에 고른 값 기준"
          className="min-w-0 flex-1"
        >
          <ul className="flex flex-col gap-3">
            {CONDITION_RATIOS.map(({ label, percent }) => (
              <li key={label} className="flex items-center gap-3 text-[12px]">
                <span className="w-8 shrink-0 text-secondary">{label}</span>
                <ProgressBar value={percent} label={label} className="flex-1" />
                <span className="w-9 shrink-0 text-right font-medium">
                  {percent}%
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
