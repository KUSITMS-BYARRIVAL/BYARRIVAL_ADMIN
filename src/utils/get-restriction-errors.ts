/**
 * 이용 제한 필수값 검사 (기간 · 사유). 공백만 있는 사유는 없는 것으로 본다
 * 문제가 없는 필드는 undefined
 */
export function getRestrictionErrors(period: string, reason: string) {
  return {
    period: period ? undefined : "기간을 선택해주세요",
    reason: reason.trim() ? undefined : "사유를 입력해주세요",
  };
}
