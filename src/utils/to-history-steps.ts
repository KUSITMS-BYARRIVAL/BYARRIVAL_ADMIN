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
 * 단계별 시각은 API에 수집 시각만 있어 나머지 단계는 결과만 적는다
 */
export function toHistorySteps(article: ArticleDetail) {
  const exposed: StepStatus =
    article.state === "EXPOSED" ? "SUCCESS" : "WAITING";
  const steps = [
    {
      label: "수집",
      state: article.steps.collect,
      time: `${formatDateTime(article.collectedAt, "time")} · ${NOTE[article.steps.collect]}`,
    },
    { label: "요약 생성", state: article.steps.summary },
    { label: "퀴즈 생성", state: article.steps.quiz },
    { label: "노출", state: exposed },
  ].map((step) => ({ time: NOTE[step.state], ...step }));

  const histories = article.histories.map((history) => ({
    label: ACTION_LABEL[history.action],
    state: "SUCCESS" as const,
    time: `${formatDateTime(history.createdAt)} · ${history.adminEmail}`,
  }));

  return [...steps, ...histories];
}
