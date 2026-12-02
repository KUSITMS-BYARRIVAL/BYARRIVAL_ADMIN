import type { ArticleDetail, StepStatus } from "@/types/article/article.types";

import { formatDateTime } from "./format-date-time";

const NOTE: Record<StepStatus, string> = {
  SUCCESS: "정상",
  FAILED: "실패",
  WAITING: "대기",
  SKIPPED: "건너뜀",
};

const ACTION_LABEL = { HIDE: "숨김", RESTORE: "복구" } as const;

/**
 * 기사 상세 → 처리 이력 (수집 → 요약 생성 → 퀴즈 생성 → 노출, 이어서 숨김 · 복구 이력)
 * 단계가 끝난 시각이 있으면 "시각 · 결과", 없으면 결과만 적는다
 */
export function toHistorySteps(article: ArticleDetail) {
  const { stepTimes } = article;
  // 노출됐다가 숨긴 기사도 노출 단계는 끝난 것으로 본다
  const exposed: StepStatus =
    article.state === "EXPOSED" || stepTimes.exposedAt ? "SUCCESS" : "WAITING";
  const steps = [
    {
      label: "수집",
      state: article.steps.collect,
      at: stepTimes.collectedAt ?? article.collectedAt,
    },
    {
      label: "요약 생성",
      state: article.steps.summary,
      at: stepTimes.summarizedAt,
    },
    {
      label: "퀴즈 생성",
      state: article.steps.quiz,
      at: stepTimes.quizCreatedAt,
    },
    { label: "노출", state: exposed, at: stepTimes.exposedAt },
  ].map(({ label, state, at }) => ({
    label,
    state,
    time: at ? `${formatDateTime(at, "time")} · ${NOTE[state]}` : NOTE[state],
  }));

  const histories = article.histories.map((history) => ({
    label: ACTION_LABEL[history.action],
    state: "SUCCESS" as const,
    time: `${formatDateTime(history.createdAt)} · ${history.adminEmail}`,
  }));

  return [...steps, ...histories];
}
