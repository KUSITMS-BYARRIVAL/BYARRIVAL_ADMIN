import type { EditorPickStatus } from "@/types/editor-pick/editor-pick.types";

export const STATUS_LABEL: Record<EditorPickStatus, string> = {
  EXPOSED: "노출 중",
  EDITED: "수정함",
  HIDDEN: "숨김",
};

export const STATUS_TONE = {
  EXPOSED: "brand",
  EDITED: "neutral",
  HIDDEN: "muted",
} as const satisfies Record<EditorPickStatus, string>;

/** 건네는 한마디 최대 글자 수 */
export const MESSAGE_MAX = 40;
