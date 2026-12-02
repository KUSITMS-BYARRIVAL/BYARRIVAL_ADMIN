import type { ArticleDetail } from "@/types/article/article.types";

import { toHistorySteps } from "../to-history-steps";

const ARTICLE = {
  state: "EXPOSED",
  collectedAt: "2026-11-10T06:12:00",
  steps: { collect: "SUCCESS", summary: "SUCCESS", quiz: "FAILED" },
  stepTimes: {
    collectedAt: null,
    summarizedAt: "2026-11-10T06:13:00",
    quizCreatedAt: null,
    exposedAt: null,
  },
  histories: [],
} as unknown as ArticleDetail;

describe("toHistorySteps", () => {
  it("끝난 시각이 있으면 시각과 결과, 없으면 결과만 적는다 (수집 시각은 기사 수집 시각으로 채운다)", () => {
    expect(toHistorySteps(ARTICLE)).toEqual([
      { label: "수집", state: "SUCCESS", time: "06:12 · 정상" },
      { label: "요약 생성", state: "SUCCESS", time: "06:13 · 정상" },
      { label: "퀴즈 생성", state: "FAILED", time: "실패" },
      { label: "노출", state: "SUCCESS", time: "정상" },
    ]);
  });

  it("노출 중이 아니면 노출 단계는 대기", () => {
    const steps = toHistorySteps({ ...ARTICLE, state: "HIDDEN" });
    expect(steps[3]).toEqual({ label: "노출", state: "WAITING", time: "대기" });
  });

  it("숨긴 기사라도 노출된 적이 있으면 노출 시각과 정상", () => {
    const steps = toHistorySteps({
      ...ARTICLE,
      state: "HIDDEN",
      stepTimes: { ...ARTICLE.stepTimes, exposedAt: "2026-11-10T07:00:00" },
    });
    expect(steps[3]).toEqual({
      label: "노출",
      state: "SUCCESS",
      time: "07:00 · 정상",
    });
  });

  it("숨김 · 복구 이력을 단계 뒤에 붙인다", () => {
    const steps = toHistorySteps({
      ...ARTICLE,
      histories: [
        {
          action: "HIDE",
          reason: "ETC",
          memo: "광고",
          adminEmail: "ops@dochak.kr",
          createdAt: "2026-11-10T09:00:00",
        },
      ],
    });
    expect(steps[4]).toEqual({
      label: "숨김",
      state: "SUCCESS",
      time: "11/10 09:00 · ops@dochak.kr",
    });
  });
});
