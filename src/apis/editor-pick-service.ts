import { baseApi } from "@/lib/api-client";
import type { ApiResponse } from "@/types/api";
import type {
  EditorPickItem,
  EditorPickList,
  EditorPickRequest,
  LinkableArticle,
} from "@/types/editor-pick/editor-pick.types";

// 메서드 이름은 Swagger operationId. springdoc이 붙인 중복 번호(_1 등)는 뺀다
export const editorPickService = {
  getEditorPicks: async (serviceDate: string) => {
    const res = await baseApi.get<ApiResponse<EditorPickList>>(
      "/editor-picks",
      { params: { serviceDate } },
    );
    return res.data.data;
  },
  getLinkableArticles: async (serviceDate: string) => {
    const res = await baseApi.get<ApiResponse<LinkableArticle[]>>(
      "/editor-picks/articles",
      { params: { serviceDate } },
    );
    return res.data.data;
  },
  create: async (body: EditorPickRequest) => {
    const res = await baseApi.post<ApiResponse<EditorPickItem>>(
      "/editor-picks",
      body,
    );
    return res.data.data;
  },
  update: async ({
    editorPickId,
    ...body
  }: EditorPickRequest & { editorPickId: number }) => {
    const res = await baseApi.put<ApiResponse<EditorPickItem>>(
      `/editor-picks/${editorPickId}`,
      body,
    );
    return res.data.data;
  },
  delete: async (editorPickId: number) => {
    const res = await baseApi.delete<ApiResponse<null>>(
      `/editor-picks/${editorPickId}`,
    );
    return res.data.data;
  },
};
