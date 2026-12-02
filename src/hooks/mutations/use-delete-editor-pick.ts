import { useMutation, useQueryClient } from "@tanstack/react-query";

import { editorPickService } from "@/apis/editor-pick-service";

export function useDeleteEditorPick() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editorPickService.delete,
    // 목록과 연결할 수 있는 기사(이미 쓴 기사는 빠짐)가 함께 바뀐다
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["editor-pick"] }),
  });
}
