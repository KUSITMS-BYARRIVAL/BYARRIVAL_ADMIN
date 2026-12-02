import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/apis/auth-service";

export function useAdminLogout() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.logout,
    // 다음 사람이 이전 계정의 화면 데이터를 보지 않게 비운다
    onSuccess: () => queryClient.clear(),
  });
}
