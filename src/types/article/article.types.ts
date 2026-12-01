/** 노출 상태 */
export type ArticleStatus = "visible" | "hidden" | "error";

/** 처리 단계 상태: 정상 · 실패 · 대기(앞 단계 미완료) */
export type StepState = "done" | "failed" | "pending";

export type ArticleSteps = {
  collect: StepState;
  summary: StepState;
  quiz: StepState;
};

export type Article = {
  id: string;
  title: string;
  press: string;
  /** RSS 파싱에 실패하면 카테고리 · 난이도를 모른다 */
  category: string | null;
  difficulty: "HARD" | "EASY" | null;
  /** 예: 11/10 06:12 */
  collectedAt: string;
  /** 카드 담기 수(원문 조회수). 집계 전이면 null */
  views: { cardAdds: number; originViews: number } | null;
  steps: ArticleSteps;
  status: ArticleStatus;
};

export type HistoryStep = {
  label: string;
  /** 예: 06:12 */
  time: string;
  state: StepState;
};

export type ArticleDetail = Article & {
  /** 예: 2026.11.10 06:12 */
  collectedAtFull: string;
  /** 원문 확인 시각 (예: 11/10 09:00) */
  originCheckedAt: string;
  originUrl: string;
  /** 원문이 삭제(404)되면 [원문 보기] 대신 안내 */
  isOriginDeleted: boolean;
  summary: { oneLine: string; lines: string[] } | null;
  quiz: { question: string; options: string[]; answerIndex: number } | null;
  history: HistoryStep[];
};

export type HideReason = "copyright" | "correction" | "quality" | "other";
