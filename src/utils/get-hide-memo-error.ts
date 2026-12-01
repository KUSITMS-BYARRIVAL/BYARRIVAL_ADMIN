import type { HideReason } from "@/types/article/article.types";

/**
 * 기사 숨김 메모 검사. 사유가 "기타"(ETC)면 메모가 필수다 (공백만 있으면 없는 것으로 본다)
 * 문제가 없으면 undefined
 */
export function getHideMemoError(reason: HideReason, memo: string) {
  if (reason === "ETC" && !memo.trim()) return "메모를 입력해주세요";
  return undefined;
}
