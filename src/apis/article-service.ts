import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type {
  ArticleDetail,
  ArticleFilters,
  ArticleList,
  ArticleSearchRequest,
  BatchRefresh,
  BulkResult,
  HideRequest,
  RegenerateResult,
  VisibilityResult,
} from "@/types/article/article.types";

// 메서드 이름은 Swagger operationId. springdoc이 붙인 중복 번호(_1 등)는 뺀다
export const articleService = {
  getArticles: async (params: ArticleSearchRequest) => {
    const res = await baseApi.get<ApiResponse<ArticleList>>("/articles", {
      params,
    });
    return res.data.data;
  },
  getArticle: async (articleId: number) => {
    const res = await baseApi.get<ApiResponse<ArticleDetail>>(
      `/articles/${articleId}`,
    );
    return res.data.data;
  },
  getFilters: async () => {
    const res =
      await baseApi.get<ApiResponse<ArticleFilters>>("/articles/filters");
    return res.data.data;
  },
  hide: async ({ articleId, ...body }: HideRequest & { articleId: number }) => {
    const res = await baseApi.post<ApiResponse<VisibilityResult>>(
      `/articles/${articleId}/hide`,
      body,
    );
    return res.data.data;
  },
  restore: async (articleId: number) => {
    const res = await baseApi.post<ApiResponse<VisibilityResult>>(
      `/articles/${articleId}/restore`,
    );
    return res.data.data;
  },
  hideAll: async (body: HideRequest & { articleIds: number[] }) => {
    const res = await baseApi.post<ApiResponse<BulkResult>>(
      "/articles/bulk-hide",
      body,
    );
    return res.data.data;
  },
  restoreAll: async (articleIds: number[]) => {
    const res = await baseApi.post<ApiResponse<BulkResult>>(
      "/articles/bulk-restore",
      { articleIds },
    );
    return res.data.data;
  },
  regenerateSummary: async (articleId: number) => {
    const res = await baseApi.post<ApiResponse<RegenerateResult>>(
      `/articles/${articleId}/regenerate/summary`,
      undefined,
      // AI를 불러 수십 초까지 걸린다 (Swagger 설명)
      { timeout: 90000 },
    );
    return res.data.data;
  },
  getRefreshStatus: async () => {
    const res =
      await baseApi.get<ApiResponse<BatchRefresh>>("/articles/refresh");
    return res.data.data;
  },
  refresh: async () => {
    const res =
      await baseApi.post<ApiResponse<BatchRefresh>>("/articles/refresh");
    return res.data.data;
  },
};
