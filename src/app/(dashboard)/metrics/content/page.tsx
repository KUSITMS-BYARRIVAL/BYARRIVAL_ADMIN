import { Suspense } from "react";

import { MetricsSkeleton } from "../_components/metrics-state";
import { ContentView } from "./_components/content-view";

// ADM-S08-4 알림 · 콘텐츠
export default function MetricsContentPage() {
  return (
    <Suspense fallback={<MetricsSkeleton />}>
      <ContentView />
    </Suspense>
  );
}
