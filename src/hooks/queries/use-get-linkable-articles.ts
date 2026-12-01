import { useQuery } from "@tanstack/react-query";

import { editorPickService } from "@/apis/editor-pick-service";
import type { LinkableArticle } from "@/types/editor-pick/editor-pick.types";

export function useGetLinkableArticles(serviceDate: string) {
  return useQuery<LinkableArticle[]>({
    queryKey: ["editor-pick", "getLinkableArticles", serviceDate],
    queryFn: () => editorPickService.getLinkableArticles(serviceDate),
  });
}
