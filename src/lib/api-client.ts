import axios from "axios";

import { toApiError } from "@/types/api";

export const baseApi = axios.create({
  // 같은 주소로 요청하면 next.config의 rewrites가 API 서버로 넘긴다 (쿠키도 같은 주소라 자동으로 실린다)
  baseURL: "/api/admin",
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

baseApi.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject(toApiError(error)),
);
