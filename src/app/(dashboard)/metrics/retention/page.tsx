import { Suspense } from "react";

import { MetricsSkeleton } from "../_components/metrics-state";
import { RetentionView } from "./_components/retention-view";

// ADM-S08-3 리텐션 · 코호트
export default function MetricsRetentionPage() {
  return (
    <Suspense fallback={<MetricsSkeleton />}>
      <RetentionView />
    </Suspense>
  );
}
