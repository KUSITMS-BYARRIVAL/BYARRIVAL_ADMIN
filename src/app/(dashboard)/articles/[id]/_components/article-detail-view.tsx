"use client";

import { useState } from "react";

import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import { Card } from "@/components/card/card";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { fakeRequest } from "@/mocks/articles";
import type { ArticleDetail } from "@/types/article/article.types";

import { HideArticleDialog } from "../../_components/hide-article-dialog";
import { STATUS_LABEL, STATUS_TONE } from "../../_constants";
import { ProcessHistory } from "./process-history";
import { QuizCard } from "./quiz-card";
import { SummaryCard } from "./summary-card";

// ADM-S03 기사 상세 + ADM-S04 숨김 모달
// shortcut: 목데이터라 숨기기는 상태 배지만 바뀌고, 재생성은 스피너만 돌고 내용은 그대로다.
// API 연동 때 mutation으로 바꾸고 실패 시 토스트("재생성하지 못했어요. 다시 시도해주세요" · "숨기지 못했어요. 다시 시도해주세요.")
export function ArticleDetailView({ article }: { article: ArticleDetail }) {
  const [status, setStatus] = useState(article.status);
  const [isOriginMissing, setIsOriginMissing] = useState(false);
  const [isHideOpen, setIsHideOpen] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const { message, showToast } = useToast();

  function handleOpenOrigin() {
    if (article.isOriginDeleted) {
      setIsOriginMissing(true);
      return;
    }
    window.open(article.originUrl, "_blank", "noopener,noreferrer");
  }

  async function handleRegenerate() {
    setIsRegenerating(true);
    await fakeRequest(1200);
    setIsRegenerating(false);
  }

  async function handleHide() {
    await fakeRequest();
    setStatus("hidden");
    setIsHideOpen(false);
    showToast("숨겼어요. 앱에서는 바로 사라져요");
  }

  return (
    <>
      <Card className="gap-3.5 p-7">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge tone={STATUS_TONE[status]}>{STATUS_LABEL[status]}</Badge>
            {article.category && (
              <Badge className="h-7 font-medium">{article.category}</Badge>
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
          <Button size="sm" variant="weak" onClick={handleOpenOrigin}>
            원문 보기
          </Button>
        </div>
        <h2 className="text-heading1-b text-strong">{article.title}</h2>
        <p className="text-[13px]/[1.4] text-tertiary">
          {article.press} · {article.collectedAtFull} 수집 · 원문 확인{" "}
          {article.originCheckedAt}
        </p>
        {isOriginMissing && (
          <p
            role="alert"
            className="flex items-center gap-2.5 self-start rounded-[12px] bg-card-wrong px-[19px] py-3.5 text-danger"
          >
            <span className="text-[13px]/[1.4] font-bold">
              원문을 확인할 수 없어요
            </span>
            <span className="text-[12px]/[1.4]">
              오류 분류: 원문 삭제 (404)
            </span>
          </p>
        )}
      </Card>

      <div className="flex items-start gap-4">
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <SummaryCard summary={article.summary} />
          <QuizCard quiz={article.quiz} />
        </div>
        <div className="w-[376px] shrink-0">
          <ProcessHistory steps={article.history} />
        </div>
      </div>

      <div className="flex justify-end gap-2.5">
        <Button
          variant="weak"
          isLoading={isRegenerating}
          onClick={handleRegenerate}
        >
          요약·퀴즈 재생성
        </Button>
        {status !== "hidden" && (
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
