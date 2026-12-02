import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type {
  MetricEngagement,
  MetricFunnel,
  MetricFunnelRequest,
  MetricOverview,
  MetricPeriod,
  MetricRetention,
  MetricRetentionRequest,
} from "@/types/metric/metric.types";

// 메서드 이름은 Swagger operationId
export const metricService = {
  overview: async (params: MetricPeriod) => {
    const res = await baseApi.get<ApiResponse<MetricOverview>>(
      "/metrics/overview",
      { params },
    );
    return res.data.data;
  },
  funnel: async (params: MetricFunnelRequest) => {
    const res = await baseApi.get<ApiResponse<MetricFunnel>>(
      "/metrics/funnel",
      { params },
    );
    return res.data.data;
  },
  retention: async (params: MetricRetentionRequest) => {
    const res = await baseApi.get<ApiResponse<MetricRetention>>(
      "/metrics/retention",
      { params },
    );
    return res.data.data;
  },
  engagement: async (params: MetricPeriod) => {
    const res = await baseApi.get<ApiResponse<MetricEngagement>>(
      "/metrics/engagement",
      { params },
    );
    return res.data.data;
  },
};
