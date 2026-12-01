/**
 * 스몰토크 편집 폼 필수값 검사. 공백만 있는 한마디는 없는 것으로 본다
 * 문제가 없는 필드는 undefined
 */
export function getSmalltalkErrors(articleId: string, message: string) {
  return {
    article: articleId ? undefined : "기사를 선택해주세요",
    message: message.trim() ? undefined : "한마디를 입력해주세요",
  };
}
