/** Swagger 알림 제목 · 본문 maxLength */
export const NOTICE_TITLE_MAX = 20;
export const NOTICE_BODY_MAX = 60;

/**
 * 알림 작성 폼 검사. 문제가 없는 필드는 undefined
 * - 제목이 20자를 넘으면 안내 (붙여넣기 등으로 넘칠 수 있다)
 * - 공지사항 화면은 https 주소가 필요하다
 * - 예약 시각은 지금보다 뒤여야 한다
 */
export function getNoticeErrors(
  input: {
    title: string;
    isNoticeScreen: boolean;
    url: string;
    scheduledAt: Date | null;
  },
  now: Date,
) {
  return {
    title:
      input.title.length > NOTICE_TITLE_MAX
        ? `제목은 ${NOTICE_TITLE_MAX}자까지 입력할 수 있어요`
        : undefined,
    url:
      input.isNoticeScreen && !/^https:\/\/\S+$/.test(input.url.trim())
        ? "https://로 시작하는 주소를 입력해 주세요"
        : undefined,
    scheduledAt:
      input.scheduledAt && input.scheduledAt <= now
        ? "현재 이후 시각을 선택해 주세요"
        : undefined,
  };
}
