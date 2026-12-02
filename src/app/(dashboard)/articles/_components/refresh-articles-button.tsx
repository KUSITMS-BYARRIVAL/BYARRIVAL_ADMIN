"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";
import { useRefreshArticles } from "@/hooks/mutations/use-refresh-articles";
import { useGetArticleRefreshStatus } from "@/hooks/queries/use-get-article-refresh-status";
import { ApiError } from "@/types/api";
import type { BatchRefresh } from "@/types/article/article.types";
import { formatDateTime } from "@/utils/format-date-time";

function toStatusText(status: BatchRefresh) {
  if (status.status === "RUNNING") return "수집 중이에요. 몇 분 걸려요";
  if (status.status === "FAILED")
    return `수집 실패${status.failureReason ? `: ${status.failureReason}` : ""}`;
  if (!status.lastCollectedAt) return null;
  const count =
    status.status === "COMPLETED" && status.recommendableCount !== null
      ? ` · 추천 기사 ${status.recommendableCount.toLocaleString()}개`
      : "";
  return `마지막 수집 ${formatDateTime(status.lastCollectedAt)}${count}`;
}

// [RSS 지금 수집]: 다음 서비스일 기사를 지우고 일일 배치를 다시 돌린다. 되돌릴 수 없고 AI 비용이 들어 확인을 받는다
export function RefreshArticlesButton({
  onToast,
}: {
  onToast: (message: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const status = useGetArticleRefreshStatus();
  const refresh = useRefreshArticles();
  const isRunning = status.data?.status === "RUNNING";
  const statusText = status.data && toStatusText(status.data);

  function handleConfirm() {
    refresh.mutate(undefined, {
      onSuccess: () => {
        setIsOpen(false);
        onToast("수집을 시작했어요. 끝나면 목록이 바뀌어요");
      },
      onError: (error) => {
        if (error instanceof ApiError && error.code === "BATCH_RUNNING") {
          setIsOpen(false);
          void status.refetch();
          onToast("이미 수집 중이에요");
          return;
        }
        onToast("수집을 시작하지 못했어요. 다시 시도해주세요");
      },
    });
  }

  return (
    <div className="flex items-center gap-3">
      {statusText && (
        <p className="text-[12px] text-tertiary" role="status">
          {statusText}
        </p>
      )}
      <Button
        size="sm"
        disabled={!status.data || isRunning}
        onClick={() => setIsOpen(true)}
      >
        {isRunning ? "수집 중" : "RSS 지금 수집"}
      </Button>

      <Dialog
        open={isOpen}
        onClose={refresh.isPending ? () => {} : () => setIsOpen(false)}
        title="기사를 지금 다시 수집할까요?"
      >
        <p className="text-[14px]/[1.5] text-secondary">
          {status.data &&
            `${formatDateTime(status.data.serviceDate, "date")} 서비스일의 `}
          기사 · 요약 · 퀴즈 · 스몰토크와 직접 만든 에디터 픽이 지워지고
          처음부터 다시 만들어져요. 되돌릴 수 없고, 몇 분 걸리며 AI 비용이
          들어요.
        </p>
        <div className="flex gap-2.5">
          <Button
            variant="weak"
            className="flex-1"
            disabled={refresh.isPending}
            onClick={() => setIsOpen(false)}
          >
            취소
          </Button>
          <Button
            variant="danger"
            className="flex-1"
            isLoading={refresh.isPending}
            onClick={handleConfirm}
          >
            수집
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
