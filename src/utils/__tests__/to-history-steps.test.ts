import type { ArticleDetail } from "@/types/article/article.types";

import { toHistorySteps } from "../to-history-steps";

const ARTICLE = {
  state: "EXPOSED",
  collectedAt: "2026-11-10T06:12:00",
  steps: { collect: "SUCCESS", summary: "SUCCESS", quiz: "FAILED" },
  histories: [],
} as unknown as ArticleDetail;

describe("toHistorySteps", () => {
  it("수집은 시각과 결과, 나머지 단계는 결과만 적는다", () => {
    expect(toHistorySteps(ARTICLE)).toEqual([
      { label: "수집", state: "SUCCESS", time: "06:12 · 정상" },
      { label: "요약 생성", state: "SUCCESS", time: "정상" },
      { label: "퀴즈 생성", state: "FAILED", time: "실패" },
      { label: "노출", state: "SUCCESS", time: "정상" },
    ]);
  });

  it("노출 중이 아니면 노출 단계는 대기", () => {
    const steps = toHistorySteps({ ...ARTICLE, state: "HIDDEN" });
    expect(steps[3]).toEqual({ label: "노출", state: "WAITING", time: "대기" });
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
