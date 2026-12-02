import { getNoticeErrors } from "../get-notice-errors";

const NOW = new Date("2026-11-10T12:00:00+09:00");
const VALID = {
  title: "도착까지 이용 안내",
  isNoticeScreen: false,
  url: "",
  scheduledAt: null,
};

describe("getNoticeErrors", () => {
  it("문제가 없으면 모두 undefined", () => {
    expect(getNoticeErrors(VALID, NOW)).toEqual({
      title: undefined,
      url: undefined,
      scheduledAt: undefined,
    });
  });

  it("제목이 20자를 넘으면 안내", () => {
    expect(
      getNoticeErrors({ ...VALID, title: "가".repeat(21) }, NOW).title,
    ).toBe("제목은 20자까지 입력할 수 있어요");
    expect(
      getNoticeErrors({ ...VALID, title: "가".repeat(20) }, NOW).title,
    ).toBeUndefined();
  });

  it("공지사항 화면은 https 주소만 통과", () => {
    const errorOf = (url: string) =>
      getNoticeErrors({ ...VALID, isNoticeScreen: true, url }, NOW).url;
    expect(errorOf("")).toBe("https://로 시작하는 주소를 입력해 주세요");
    expect(errorOf("http://dochak.kr")).toBeDefined();
    expect(errorOf("https:///notice")).toBeDefined();
    expect(errorOf("https://")).toBeDefined();
    expect(errorOf(" https://dochak.kr/notice/1 ")).toBeUndefined();
  });

  it("예약 시각이 지금이거나 지났으면 안내", () => {
    expect(
      getNoticeErrors({ ...VALID, scheduledAt: NOW }, NOW).scheduledAt,
    ).toBe("현재 이후 시각을 선택해 주세요");
    expect(
      getNoticeErrors(
        { ...VALID, scheduledAt: new Date("2026-11-10T12:10:00+09:00") },
        NOW,
      ).scheduledAt,
    ).toBeUndefined();
  });
});
