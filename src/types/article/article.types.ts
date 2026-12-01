/** 노출 상태. 탭은 EXPOSED · HIDDEN · ERROR만 쓴다 */
export type ArticleState =
  "EXPOSED" | "HIDDEN" | "ERROR" | "DUPLICATE" | "PROCESSING";

/** 처리 단계 상태: 정상 · 실패 · 대기(앞 단계 미완료) · 건너뜀 */
export type StepStatus = "SUCCESS" | "FAILED" | "WAITING" | "SKIPPED";

export type ArticleSteps = {
  collect: StepStatus;
  summary: StepStatus;
  quiz: StepStatus;
};

export type Difficulty = "HARD" | "EASY";

export type HideReason = "COPYRIGHT" | "CORRECTION" | "QUALITY" | "ETC";

export type ArticleQuiz = {
  question: string;
  choices: { seq: number; content: string }[];
  /** 정답 선택지 seq */
  answerSeq: number;
  explanation: string;
};

export type ArticleHistory = {
  action: "HIDE" | "RESTORE";
  reason: HideReason | null;
  memo: string | null;
  adminEmail: string;
  createdAt: string;
};

/** 기사 상세 (getArticle) */
export type ArticleDetail = {
  articleId: number;
  state: ArticleState;
  title: string;
  pressName: string;
  categoryId: number | null;
  categoryName: string | null;
  difficulty: Difficulty | null;
  originalUrl: string;
  sourceUrl: string;
  publishedAt: string | null;
  collectedAt: string;
  serviceDate: string | null;
  summaryOneLine: string | null;
  summary: string[] | null;
  keywords: string[] | null;
  readingMinutes: number | null;
  viewCount: number;
  readCount: number;
  steps: ArticleSteps;
  quiz: ArticleQuiz | null;
  histories: ArticleHistory[];
};

/** 목록 탭 */
export type ArticleTab = "ALL" | "EXPOSED" | "HIDDEN" | "ERROR";

/** 기사 목록 요청 (getArticles). 페이지는 1부터, 페이지당 20개 */
export type ArticleSearchRequest = {
  tab?: ArticleTab;
  page?: number;
  keyword?: string;
  categoryId?: number;
};

export type ArticleFilters = {
  pressNames: string[];
  categories: { categoryId: number; name: string }[];
};

export type HideRequest = { reason: HideReason; memo?: string };

/** 숨김 · 복구 결과 */
export type VisibilityResult = { articleId: number; state: ArticleState };

/** 일괄 숨김 · 복구 결과 (최대 100개) */
export type BulkResult = { changedIds: number[]; skippedIds: number[] };

export type RegenerateResult = {
  articleId: number;
  summary: "SUCCESS" | "FAILED" | "SKIPPED";
  quiz: "SUCCESS" | "FAILED" | "SKIPPED";
  failureReason: string | null;
  article: ArticleDetail;
};

/**
 * 기사 목록의 한 행
 * shortcut: Swagger의 목록 응답 스키마가 다른 API와 이름이 겹쳐 깨져 있어 상세 응답 필드 이름으로 짐작했다. 실제 응답으로 확인 필요
 */
export type ArticleListItem = Pick<
  ArticleDetail,
  | "articleId"
  | "state"
  | "title"
  | "pressName"
  | "categoryName"
  | "difficulty"
  | "collectedAt"
  | "viewCount"
  | "readCount"
  | "steps"
>;

/** 기사 목록 (getArticles). 탭별 건수 + 페이지 */
export type ArticleList = {
  counts: Record<ArticleTab, number>;
  articles: ArticleListItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  hasNext: boolean;
};
