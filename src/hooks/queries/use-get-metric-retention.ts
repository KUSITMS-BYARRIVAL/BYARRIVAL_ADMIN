import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { metricService } from "@/apis/metric-service";
import type {
  MetricRetentionRequest,
  MetricRetention,
} from "@/types/metric/metric.types";

export function useGetMetricRetention(params: MetricRetentionRequest) {
  return useQuery<MetricRetention>({
    queryKey: ["metric", "retention", params],
    queryFn: () => metricService.retention(params),
    // 기간 · 칩을 바꾸는 동안 화면이 비지 않게 이전 값을 보여준다
    placeholderData: keepPreviousData,
  });
}
