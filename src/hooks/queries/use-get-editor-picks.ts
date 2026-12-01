import { useQuery } from "@tanstack/react-query";

import { editorPickService } from "@/apis/editor-pick-service";
import type { EditorPickList } from "@/types/editor-pick/editor-pick.types";

export function useGetEditorPicks(serviceDate: string) {
  return useQuery<EditorPickList>({
    queryKey: ["editor-pick", "getEditorPicks", serviceDate],
    queryFn: () => editorPickService.getEditorPicks(serviceDate),
  });
}
