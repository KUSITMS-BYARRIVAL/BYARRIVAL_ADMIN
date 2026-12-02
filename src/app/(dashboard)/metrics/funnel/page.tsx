import { Suspense } from "react";

import { MetricsSkeleton } from "../_components/metrics-state";
import { FunnelView } from "./_components/funnel-view";

// ADM-S08-2 퍼널
export default function MetricsFunnelPage() {
  return (
    <Suspense fallback={<MetricsSkeleton />}>
      <FunnelView />
    </Suspense>
  );
}
