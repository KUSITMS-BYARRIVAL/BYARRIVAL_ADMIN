import type { ArticleStatus, HideReason } from "@/types/article/article.types";

export const STATUS_LABEL: Record<ArticleStatus, string> = {
  visible: "노출 중",
  hidden: "숨김",
  error: "오류",
};

export const STATUS_TONE = {
  visible: "brand",
  hidden: "muted",
  error: "danger",
} as const;

/** 카테고리 8종 (앱과 같은 순서) */
export const CATEGORIES = [
  "경제·금융",
  "IT·기술",
  "정치·사회",
  "과학·환경",
  "건강·생활",
  "스포츠",
  "문화·예술",
  "글로벌",
];

export const HIDE_REASONS: { value: HideReason; label: string }[] = [
  { value: "copyright", label: "저작권·이용 허락 문제" },
  { value: "correction", label: "오보·정정 필요" },
  { value: "quality", label: "품질 이슈 (요약·퀴즈 오류)" },
  { value: "other", label: "기타" },
];

export const HIDE_MEMO_MAX = 100;

/** 기획: 페이지당 20개 */
export const PAGE_SIZE = 20;
