import { useMutation } from "@tanstack/react-query";

import { noticeService } from "@/apis/notice-service";

export function useSendTestNotice() {
  return useMutation({ mutationFn: noticeService.sendTest });
}
