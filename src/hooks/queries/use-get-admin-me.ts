import { useQuery } from "@tanstack/react-query";

import { authService } from "@/apis/auth-service";
import type { AdminResponse } from "@/types/auth/auth.types";

export function useGetAdminMe() {
  return useQuery<AdminResponse>({
    queryKey: ["auth", "me"],
    queryFn: authService.me,
  });
}
