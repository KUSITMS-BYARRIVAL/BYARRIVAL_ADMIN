import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { metricService } from "@/apis/metric-service";
import type { MetricPeriod, MetricOverview } from "@/types/metric/metric.types";

export function useGetMetricOverview(params: MetricPeriod) {
  return useQuery<MetricOverview>({
    queryKey: ["metric", "overview", params],
    queryFn: () => metricService.overview(params),
    // 기간 · 칩을 바꾸는 동안 화면이 비지 않게 이전 값을 보여준다
    placeholderData: keepPreviousData,
  });
}
