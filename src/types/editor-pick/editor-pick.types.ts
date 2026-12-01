/** 노출 중 · 수정함(운영자가 저장) · 숨김(연결 기사가 숨겨짐) */
export type SmalltalkStatus = "visible" | "edited" | "hidden";

export type Smalltalk = {
  id: string;
  /** 예: 엘리베이터에서. 직접 추가한 것은 null */
  situation: string | null;
  article: { id: string; title: string };
  /** 건네는 한마디 (40자 이내) */
  message: string;
  status: SmalltalkStatus;
  /** RSS 수집 후 자동 생성됐으면 true, 직접 추가했으면 false */
  isGenerated: boolean;
};

/** 편집 폼에서 저장하는 값 */
export type SmalltalkInput = Pick<Smalltalk, "article" | "message">;
