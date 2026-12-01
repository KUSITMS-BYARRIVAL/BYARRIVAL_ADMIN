"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import { Checkbox } from "@/components/checkbox/checkbox";
import { cn } from "@/lib/cn";
import type { ArticleListItem as Article } from "@/types/article/article.types";
import { formatDateTime } from "@/utils/format-date-time";

import { STATUS_LABEL, STATUS_TONE } from "../_constants";
import { ProcessStatus } from "./process-status";

type ArticleTableProps = {
  articles: Article[];
  selectedIds: Set<number>;
  onSelect: (id: number, checked: boolean) => void;
  onSelectAll: (checked: boolean) => void;
  onHide: (article: Article) => void;
  onRestore: (article: Article) => void;
  onRegenerate: (article: Article) => void;
  /** 재생성 중인 기사들 (버튼 스피너) */
  regeneratingIds: Set<number>;
};

const HEAD = "px-1.5 text-left text-[12px] font-bold text-tertiary";
const CELL = "px-1.5 text-[13px] text-secondary";

// Figma 기사 목록 표: 행을 누르면 상세(ADM-S03), 작업은 상태별로 숨기기 · 복구 · 재생성
export function ArticleTable({
  articles,
  selectedIds,
  onSelect,
  onSelectAll,
  onHide,
  onRestore,
  onRegenerate,
  regeneratingIds,
}: ArticleTableProps) {
  const router = useRouter();
  const isAllSelected =
    articles.length > 0 &&
    articles.every(({ articleId }) => selectedIds.has(articleId));

  return (
    <table className="w-full table-fixed">
      <colgroup>
        <col className="w-[38px]" />
        <col />
        <col className="w-[92px]" />
        <col className="w-[116px]" />
        <col className="w-[72px]" />
        <col className="w-[108px]" />
        <col className="w-[91px]" />
        <col className="w-[212px]" />
        <col className="w-[102px]" />
        <col className="w-[96px]" />
      </colgroup>
      <thead className="bg-default">
        <tr className="h-11">
          <th className="pr-1.5 pl-5">
            <Checkbox
              checked={isAllSelected}
              onChange={onSelectAll}
              label="이 페이지 기사 모두 선택"
            />
          </th>
          <th className={HEAD}>기사</th>
          <th className={HEAD}>언론사</th>
          <th className={HEAD}>카테고리</th>
          <th className={HEAD}>난이도</th>
          <th className={HEAD}>수집 시각</th>
          <th className={HEAD}>조회수</th>
          <th className={HEAD}>처리 상태 (수집 · 요약 · 퀴즈)</th>
          <th className={HEAD}>노출 상태</th>
          <th className={cn(HEAD, "pr-5")}>작업</th>
        </tr>
      </thead>
      <tbody>
        {articles.map((article) => {
          const isSelected = selectedIds.has(article.articleId);
          return (
            <tr
              key={article.articleId}
              onClick={() => router.push(`/articles/${article.articleId}`)}
              className={cn(
                "h-14 cursor-pointer border-t border-grey-200 hover:bg-grey-50",
                isSelected && "bg-green-50 hover:bg-green-50",
              )}
            >
              <td
                className="pr-1.5 pl-5"
                // 체크박스 둘레 여백을 눌러도 상세로 넘어가지 않게
                onClick={(event) => event.stopPropagation()}
              >
                <Checkbox
                  checked={isSelected}
                  onChange={(checked) => onSelect(article.articleId, checked)}
                  label={`${article.title} 선택`}
                />
              </td>
              <td className="px-1.5">
                <Link
                  href={`/articles/${article.articleId}`}
                  onClick={(event) => event.stopPropagation()}
                  className="line-clamp-2 text-[14px]/[1.4] font-medium text-strong"
                >
                  {article.title}
                </Link>
              </td>
              <td className={CELL}>{article.pressName}</td>
              <td className={CELL}>
                {article.categoryName ? (
                  <Badge className="h-7 font-medium">
                    {article.categoryName}
                  </Badge>
                ) : (
                  "–"
                )}
              </td>
              <td className={CELL}>
                {article.difficulty ? (
                  <Badge
                    size="sm"
                    tone={article.difficulty === "EASY" ? "brand" : "neutral"}
                    className="h-6"
                  >
                    {article.difficulty}
                  </Badge>
                ) : (
                  "–"
                )}
              </td>
              <td className={CELL}>{formatDateTime(article.collectedAt)}</td>
              <td className={CELL}>
                {/* 조회수 (원문 조회수) */}
                {article.viewCount} ({article.readCount})
              </td>
              <td className="px-1.5">
                <ProcessStatus steps={article.steps} />
              </td>
              <td className="px-1.5">
                <Badge tone={STATUS_TONE[article.state]}>
                  {STATUS_LABEL[article.state]}
                </Badge>
              </td>
              <td
                className="pr-5 pl-1.5"
                onClick={(event) => event.stopPropagation()}
              >
                <RowAction
                  article={article}
                  onHide={onHide}
                  onRestore={onRestore}
                  onRegenerate={onRegenerate}
                  isRegenerating={regeneratingIds.has(article.articleId)}
                />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// 노출 중=[숨기기] · 숨김=[복구] · 오류=[재생성] (수집 자체가 실패한 기사는 재생성할 것이 없다)
function RowAction({
  article,
  onHide,
  onRestore,
  onRegenerate,
  isRegenerating,
}: {
  article: Article;
  onHide: (article: Article) => void;
  onRestore: (article: Article) => void;
  onRegenerate: (article: Article) => void;
  isRegenerating: boolean;
}) {
  if (article.state === "EXPOSED") {
    return (
      <Button size="sm" variant="danger-weak" onClick={() => onHide(article)}>
        숨기기
      </Button>
    );
  }
  if (article.state === "HIDDEN") {
    return (
      <Button size="sm" variant="weak" onClick={() => onRestore(article)}>
        복구
      </Button>
    );
  }
  // 재생성은 오류 기사만 (수집 자체가 실패한 기사는 재생성할 것이 없다)
  if (article.state !== "ERROR" || article.steps.collect === "FAILED")
    return null;
  return (
    <Button
      size="sm"
      variant="weak"
      isLoading={isRegenerating}
      onClick={() => onRegenerate(article)}
    >
      재생성
    </Button>
  );
}
