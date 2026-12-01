import type { SmalltalkStatus } from "@/types/editor-pick/editor-pick.types";

export const STATUS_LABEL: Record<SmalltalkStatus, string> = {
  visible: "노출 중",
  edited: "수정함",
  hidden: "숨김",
};

export const STATUS_TONE = {
  visible: "brand",
  edited: "neutral",
  hidden: "muted",
} as const satisfies Record<SmalltalkStatus, string>;

/** 건네는 한마디 최대 글자 수 */
export const MESSAGE_MAX = 40;
