import type {
  ArticleState,
  HideReason,
  StepStatus,
} from "@/types/article/article.types";

export const STATUS_LABEL: Record<ArticleState, string> = {
  EXPOSED: "노출 중",
  HIDDEN: "숨김",
  ERROR: "오류",
  DUPLICATE: "중복",
  PROCESSING: "처리 중",
};

export const STATUS_TONE = {
  EXPOSED: "brand",
  HIDDEN: "muted",
  ERROR: "danger",
  DUPLICATE: "neutral",
  PROCESSING: "neutral",
} as const satisfies Record<ArticleState, string>;

/** 처리 단계 이름 뒤에 붙는 말 (정상은 없음) */
export const STEP_SUFFIX: Record<StepStatus, string> = {
  SUCCESS: "",
  FAILED: " 실패",
  WAITING: " 대기",
  SKIPPED: " 건너뜀",
};

export const HIDE_REASONS: { value: HideReason; label: string }[] = [
  { value: "COPYRIGHT", label: "저작권·이용 허락 문제" },
  { value: "CORRECTION", label: "오보·정정 필요" },
  { value: "QUALITY", label: "품질 이슈 (요약·퀴즈 오류)" },
  { value: "ETC", label: "기타" },
];

export const HIDE_MEMO_MAX = 100;

/** 서버 페이지 크기 (페이지당 20개) */
export const PAGE_SIZE = 20;
