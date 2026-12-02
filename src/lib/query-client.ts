import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";

import type { ApiError } from "@/types/api";

const MAX_RETRY_COUNT = 2;

// 로그인이 풀리면(401) 어느 화면에서든 로그인으로 보낸다. 로그인 화면 자신의 401(비밀번호 틀림)은 제외
function redirectIfUnauthorized(error: ApiError) {
  if (error.status === 401 && window.location.pathname !== "/login") {
    // 이전 계정의 화면 데이터(쿼리 캐시)까지 비우려고 라우터 이동 대신 새로 불러온다
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/login");
  }
}

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // 4xx는 다시 보내도 결과가 같으므로 네트워크 · 5xx만 재시도한다
        retry: (failureCount, error) =>
          failureCount < MAX_RETRY_COUNT &&
          (error.status === null || error.status >= 500),
      },
    },
    queryCache: new QueryCache({ onError: redirectIfUnauthorized }),
    mutationCache: new MutationCache({ onError: redirectIfUnauthorized }),
  });
}
