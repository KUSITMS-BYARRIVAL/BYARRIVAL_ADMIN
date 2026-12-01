/** 노출 중 · 수정함(운영자가 저장) · 숨김 */
export type EditorPickStatus = "EXPOSED" | "EDITED" | "HIDDEN";

export type PickArticle = {
  articleId: number;
  title: string;
  pressName: string;
  categoryName: string;
  serviceDate: string;
  available: boolean;
  linkUrl: string;
};

export type EditorPickItem = {
  editorPickId: number;
  order: number;
  /** 건네는 한마디 (40자 이내) */
  hook: string;
  status: EditorPickStatus;
  hidden: boolean;
  /** 노출일 (YYYY-MM-DD) */
  serviceDate: string;
  article: PickArticle;
  /** shortcut: 자동 생성 · 직접 추가를 가르는 필드가 없어 생성자로 짐작한다. 백엔드에 필드 요청 */
  createdBy: string | null;
  editedAt: string | null;
  editedBy: string | null;
};

export type EditorPickList = {
  serviceDate: string;
  /** 지난 노출일이면 false — 추가 · 수정 · 삭제 불가 */
  editable: boolean;
  picks: EditorPickItem[];
};

export type LinkableArticle = {
  articleId: number;
  title: string;
  pressName: string;
  categoryName: string;
  serviceDate: string;
};

/** 직접 추가 · 수정 요청 */
export type EditorPickRequest = {
  serviceDate: string;
  articleId: number;
  hook: string;
};
