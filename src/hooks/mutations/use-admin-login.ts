import { useMutation, useQueryClient } from "@tanstack/react-query";

import { authService } from "@/apis/auth-service";

export function useAdminLogin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: authService.login,
    onSuccess: (admin) => queryClient.setQueryData(["auth", "me"], admin),
  });
}
