import { Suspense } from "react";

import { MetricsSkeleton } from "./_components/metrics-state";
import { OverviewView } from "./_components/overview-view";

// ADM-S08 개요. 기간(?period)은 요청 때 정해져 미리 그릴 수 없으므로 Suspense가 필요하다
export default function MetricsOverviewPage() {
  return (
    <Suspense fallback={<MetricsSkeleton />}>
      <OverviewView />
    </Suspense>
  );
}
