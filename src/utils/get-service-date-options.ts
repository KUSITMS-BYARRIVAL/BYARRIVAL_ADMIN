const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];
const DAY_MS = 24 * 60 * 60 * 1000;
// 노출일은 서버 기준(KST). 서버 렌더링(UTC 등)과 브라우저가 같은 날짜를 내도록 시간대를 고정한다
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 시각 → 한국 날짜의 노출일 형식 (YYYY-MM-DD) */
export function toServiceDate(date: Date) {
  return new Date(date.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);
}

/** 오늘(KST) 기준 노출일 선택지 (기본 어제 ~ 모레). 라벨 예: 11월 11일(수) 노출분 */
export function getServiceDateOptions(now: Date, offsets = [-1, 0, 1, 2]) {
  return offsets.map((offset) => {
    const kst = new Date(now.getTime() + KST_OFFSET_MS + offset * DAY_MS);
    return {
      value: kst.toISOString().slice(0, 10),
      label: `${kst.getUTCMonth() + 1}월 ${kst.getUTCDate()}일(${WEEKDAYS[kst.getUTCDay()]}) 노출분`,
    };
  });
}
