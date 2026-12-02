import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { metricService } from "@/apis/metric-service";
import type {
  MetricPeriod,
  MetricEngagement,
} from "@/types/metric/metric.types";

export function useGetMetricEngagement(params: MetricPeriod) {
  return useQuery<MetricEngagement>({
    queryKey: ["metric", "engagement", params],
    queryFn: () => metricService.engagement(params),
    // 기간 · 칩을 바꾸는 동안 화면이 비지 않게 이전 값을 보여준다
    placeholderData: keepPreviousData,
  });
}
