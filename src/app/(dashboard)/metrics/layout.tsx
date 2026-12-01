import type { Metadata } from "next";
import { Suspense } from "react";

import { PageHeader } from "@/components/page-header/page-header";

import { MetricsTabs, MetricsTabsFallback } from "./_components/metrics-tabs";

export const metadata: Metadata = {
  title: "지표 | 도착까지 어드민",
};

// ADM-S08 지표 대시보드 공통: 제목 · 탭. 탭마다 페이지가 있다
export default function MetricsLayout({ children }: LayoutProps<"/metrics">) {
  return (
    <div className="flex flex-col">
      <PageHeader breadcrumb={["지표"]} title="지표 대시보드" />
      {/* 첫 탭 글자를 제목과 맞추려고 탭 안쪽 여백만큼 왼쪽으로 뺀다 */}
      <div className="mt-2.5 -ml-4">
        <Suspense fallback={<MetricsTabsFallback />}>
          <MetricsTabs />
        </Suspense>
      </div>
      <div className="mt-3 flex flex-col gap-4">{children}</div>
    </div>
  );
}
