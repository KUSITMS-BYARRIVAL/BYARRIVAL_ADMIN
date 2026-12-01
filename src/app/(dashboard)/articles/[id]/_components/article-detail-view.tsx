"use client";

import { notFound } from "next/navigation";
import { use, useState } from "react";

import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import { Card } from "@/components/card/card";
import { ErrorState } from "@/components/error-state/error-state";
import { Skeleton } from "@/components/skeleton/skeleton";
import { Toast } from "@/components/toast/toast";
import { useHideArticle } from "@/hooks/mutations/use-hide-article";
import { useRegenerateArticleSummary } from "@/hooks/mutations/use-regenerate-article-summary";
import { useGetArticle } from "@/hooks/queries/use-get-article";
import { useToast } from "@/hooks/use-toast";
import type { HideReason } from "@/types/article/article.types";
import { formatDateTime } from "@/utils/format-date-time";
import { toHistorySteps } from "@/utils/to-history-steps";

import { HideArticleDialog } from "../../_components/hide-article-dialog";
import { STATUS_LABEL, STATUS_TONE } from "../../_constants";
import { ProcessHistory } from "./process-history";
import { QuizCard } from "./quiz-card";
import { SummaryCard } from "./summary-card";

const REGENERATE_FAILED = "재생성하지 못했어요. 다시 시도해주세요";

// ADM-S03 기사 상세 + ADM-S04 숨김 모달
export function ArticleDetailView({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const articleId = Number(use(params).id);
  const { data: article, isPending, error, refetch } = useGetArticle(articleId);
  const hideArticle = useHideArticle();
  const regenerate = useRegenerateArticleSummary();
  const [isHideOpen, setIsHideOpen] = useState(false);
  const { message, showToast } = useToast();

  if (error?.status === 404 || Number.isNaN(articleId)) notFound();
  if (isPending) return <DetailSkeleton />;
  if (!article) return <ErrorState onRetry={() => refetch()} />;

  // 요약을 다시 만들면 퀴즈도 새로 만들어진다. 숨긴 기사 · 오류 기사만 가능 (Swagger)
  const canRegenerate = article.state === "HIDDEN" || article.state === "ERROR";

  function handleRegenerate() {
    regenerate.mutate(articleId, {
      onSuccess: (result) =>
        showToast(
          result.summary === "FAILED" || result.quiz === "FAILED"
            ? (result.failureReason ?? REGENERATE_FAILED)
            : "요약·퀴즈를 다시 만들었어요",
        ),
      onError: () => showToast(REGENERATE_FAILED),
    });
  }

  async function handleHide(reason: HideReason, memo: string) {
    try {
      await hideArticle.mutateAsync({
        articleId,
        reason,
        memo: memo || undefined,
      });
      setIsHideOpen(false);
      showToast("숨겼어요. 앱에서는 바로 사라져요");
    } catch (hideError) {
      showToast("숨기지 못했어요. 다시 시도해주세요.");
      throw hideError;
    }
  }

  return (
    <>
      <Card className="gap-3.5 p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge tone={STATUS_TONE[article.state]}>
              {STATUS_LABEL[article.state]}
            </Badge>
            {article.categoryName && (
              <Badge className="h-7 font-medium">{article.categoryName}</Badge>
            )}
            {article.difficulty && (
              <Badge
                size="sm"
                tone={article.difficulty === "EASY" ? "brand" : "neutral"}
                className="h-6"
              >
                {article.difficulty}
              </Badge>
            )}
          </div>
          <Button
            size="sm"
            variant="weak"
            onClick={() =>
              window.open(article.originalUrl, "_blank", "noopener,noreferrer")
            }
          >
            원문 보기
          </Button>
        </div>
        <h2 className="text-heading1-b text-strong">{article.title}</h2>
        <p className="text-[13px]/[1.4] text-tertiary">
          {article.pressName} · {formatDateTime(article.collectedAt, "full")}{" "}
          수집
        </p>
      </Card>

      <div className="flex items-start gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <SummaryCard
            oneLine={article.summaryOneLine}
            lines={article.summary}
          />
          <QuizCard quiz={article.quiz} />
        </div>
        <div className="w-[376px] shrink-0">
          <ProcessHistory steps={toHistorySteps(article)} />
        </div>
      </div>

      <div className="flex justify-end gap-2.5">
        {canRegenerate && (
          <Button
            variant="weak"
            isLoading={regenerate.isPending}
            onClick={handleRegenerate}
          >
            요약·퀴즈 재생성
          </Button>
        )}
        {article.state !== "HIDDEN" && (
          <Button variant="danger" onClick={() => setIsHideOpen(true)}>
            기사 숨기기
          </Button>
        )}
      </div>

      <HideArticleDialog
        open={isHideOpen}
        target={article.title}
        onClose={() => setIsHideOpen(false)}
        onConfirm={handleHide}
      />
      <Toast message={message} />
    </>
  );
}

function DetailSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-[140px] w-full rounded-md" />
      <div className="flex gap-4">
        <Skeleton className="h-[360px] flex-1 rounded-md" />
        <Skeleton className="h-[360px] w-[376px] rounded-md" />
      </div>
    </div>
  );
}
