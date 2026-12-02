"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { ErrorState } from "@/components/error-state/error-state";
import { Pagination } from "@/components/pagination/pagination";
import { SearchField } from "@/components/search-field/search-field";
import { Skeleton } from "@/components/skeleton/skeleton";
import { Toast } from "@/components/toast/toast";
import { useHideArticle } from "@/hooks/mutations/use-hide-article";
import { useHideArticles } from "@/hooks/mutations/use-hide-articles";
import { useRegenerateArticleSummary } from "@/hooks/mutations/use-regenerate-article-summary";
import { useRestoreArticle } from "@/hooks/mutations/use-restore-article";
import { useRestoreArticles } from "@/hooks/mutations/use-restore-articles";
import { useGetArticleFilters } from "@/hooks/queries/use-get-article-filters";
import { useGetArticles } from "@/hooks/queries/use-get-articles";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useToast } from "@/hooks/use-toast";
import type {
  ArticleListItem,
  ArticleTab,
  HideReason,
} from "@/types/article/article.types";

import { PAGE_SIZE, STATUS_LABEL } from "../_constants";
import { ArticleTable } from "./article-table";
import { BulkActionBar } from "./bulk-action-bar";
import { HideArticleDialog } from "./hide-article-dialog";
import { ProcessLegend } from "./process-status";

const ALL_CATEGORIES = "all";
const TABS: ArticleTab[] = ["ALL", "EXPOSED", "HIDDEN", "ERROR"];
const TAB_COUNT_KEY = {
  ALL: "all",
  EXPOSED: "exposed",
  HIDDEN: "hidden",
  ERROR: "error",
} as const satisfies Record<ArticleTab, string>;

// ADM-S02 기사 목록 (탭 · 검색 · 카테고리 · 페이지는 서버에서 거른다)
export function ArticleListView() {
  const [tab, setTab] = useState<ArticleTab>("ALL");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set<number>());
  const [hideTargets, setHideTargets] = useState<ArticleListItem[]>([]);
  const [regeneratingIds, setRegeneratingIds] = useState(new Set<number>());
  const { message, showToast } = useToast();

  const keyword = useDebouncedValue(query.trim());
  const list = useGetArticles({
    tab,
    page,
    keyword: keyword || undefined,
    categoryId: category === ALL_CATEGORIES ? undefined : Number(category),
  });
  const filters = useGetArticleFilters();
  const hideArticle = useHideArticle();
  const hideArticles = useHideArticles();
  const restoreArticle = useRestoreArticle();
  const restoreArticles = useRestoreArticles();
  const regenerate = useRegenerateArticleSummary();

  const articles = list.data?.articles ?? [];
  const totalPages = Math.max(1, list.data?.totalPages ?? 1);
  const selected = articles.filter(({ articleId }) =>
    selectedIds.has(articleId),
  );
  const categoryOptions = [
    { value: ALL_CATEGORIES, label: "카테고리 전체" },
    ...(filters.data?.categories ?? []).map(({ categoryId, name }) => ({
      value: String(categoryId),
      label: name,
    })),
  ];

  // 필터 · 페이지가 바뀌면 선택을 푼다 (안 보이는 기사가 선택된 채 일괄 처리되지 않게)
  function resetView(nextPage = 1) {
    setPage(nextPage);
    setSelectedIds(new Set());
  }

  function unselect(ids: number[]) {
    setSelectedIds(
      (prev) => new Set([...prev].filter((id) => !ids.includes(id))),
    );
  }

  function handleRestore(targets: ArticleListItem[]) {
    const ids = targets.map(({ articleId }) => articleId);
    const onError = () => showToast("복구하지 못했어요. 다시 시도해주세요.");
    if (ids.length === 1) {
      restoreArticle.mutate(ids[0], {
        onSuccess: () => {
          unselect(ids);
          showToast("복구했어요");
        },
        onError,
      });
      return;
    }
    restoreArticles.mutate(ids, {
      onSuccess: ({ skippedIds }) => {
        unselect(ids);
        showToast(
          skippedIds.length
            ? `복구했어요. ${skippedIds.length}개는 복구할 수 없어 뺐어요`
            : "복구했어요",
        );
      },
      onError,
    });
  }

  function handleRegenerate(article: ArticleListItem) {
    const { articleId } = article;
    setRegeneratingIds((ids) => new Set(ids).add(articleId));
    regenerate.mutate(articleId, {
      onSuccess: (result) => {
        if (result.summary === "FAILED" || result.quiz === "FAILED") {
          showToast(
            result.failureReason ?? "재생성하지 못했어요. 다시 시도해주세요",
          );
        }
        // 오류 기사는 성공하면 노출 중으로 바뀌어 지금 탭에서 사라질 수 있다
        unselect([articleId]);
      },
      onError: () => showToast("재생성하지 못했어요. 다시 시도해주세요"),
      onSettled: () =>
        setRegeneratingIds((ids) => {
          const next = new Set(ids);
          next.delete(articleId);
          return next;
        }),
    });
  }

  // 실패하면 토스트 후 다시 throw — 모달은 열린 채로 둔다
  async function handleHide(reason: HideReason, memo: string) {
    const ids = hideTargets.map(({ articleId }) => articleId);
    const body = { reason, memo: memo || undefined };
    try {
      let skipped = 0;
      if (ids.length === 1) {
        await hideArticle.mutateAsync({ articleId: ids[0], ...body });
      } else {
        const result = await hideArticles.mutateAsync({
          articleIds: ids,
          ...body,
        });
        skipped = result.skippedIds.length;
      }
      unselect(ids);
      setHideTargets([]);
      showToast(
        skipped
          ? `숨겼어요. ${skipped}개는 숨길 수 없어 뺐어요`
          : "숨겼어요. 앱에서는 바로 사라져요",
      );
    } catch (error) {
      showToast("숨기지 못했어요. 다시 시도해주세요.");
      throw error;
    }
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <ChipGroup
          label="노출 상태"
          size="md"
          value={tab}
          onChange={(next) => {
            setTab(next);
            resetView();
          }}
          options={TABS.map((value) => ({
            value,
            label: `${value === "ALL" ? "전체" : STATUS_LABEL[value]} ${list.data?.counts[TAB_COUNT_KEY[value]] ?? ""}`,
          }))}
        />
        {/* shortcut: 수동 수집 API가 없어 막아 둔다. API가 생기면 연결 */}
        <Button size="sm" disabled>
          RSS 지금 수집
        </Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SearchField
            label="기사 제목 검색"
            placeholder="기사 제목 검색"
            maxLength={100}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetView();
            }}
          />
          <Dropdown
            label="카테고리"
            className="w-[180px]"
            options={categoryOptions}
            value={category}
            onChange={(next) => {
              setCategory(next);
              resetView();
            }}
          />
        </div>
        <BulkActionBar
          selectedCount={selected.length}
          hideableCount={selected.filter((a) => a.state === "EXPOSED").length}
          restorableCount={selected.filter((a) => a.state === "HIDDEN").length}
          onHide={() =>
            setHideTargets(selected.filter((a) => a.state === "EXPOSED"))
          }
          onRestore={() =>
            handleRestore(selected.filter((a) => a.state === "HIDDEN"))
          }
        />
      </div>

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {list.isPending ? (
          <div className="flex flex-col gap-3 p-5">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-10 w-full" />
            ))}
          </div>
        ) : list.isError ? (
          <ErrorState onRetry={() => list.refetch()} className="py-10" />
        ) : articles.length > 0 ? (
          <ArticleTable
            articles={articles}
            selectedIds={selectedIds}
            regeneratingIds={regeneratingIds}
            onSelect={(id, checked) =>
              setSelectedIds((ids) => {
                const next = new Set(ids);
                if (checked) next.add(id);
                else next.delete(id);
                return next;
              })
            }
            onSelectAll={(checked) =>
              setSelectedIds(
                new Set(checked ? articles.map((a) => a.articleId) : []),
              )
            }
            onHide={(article) => setHideTargets([article])}
            onRestore={(article) => handleRestore([article])}
            onRegenerate={handleRegenerate}
          />
        ) : (
          <EmptyState
            title="조건에 맞는 기사가 없어요"
            className="py-10"
            action={
              <Button
                variant="weak"
                className="text-primary"
                onClick={() => {
                  setTab("ALL");
                  setQuery("");
                  setCategory(ALL_CATEGORIES);
                  resetView();
                }}
              >
                필터 초기화
              </Button>
            }
          />
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <p className="text-[12px] text-tertiary">
            {page} / {totalPages} 페이지 · 페이지당 {PAGE_SIZE}개
          </p>
          <ProcessLegend />
        </div>
        <Pagination page={page} totalPages={totalPages} onChange={resetView} />
      </div>

      <HideArticleDialog
        open={hideTargets.length > 0}
        target={
          hideTargets.length === 1
            ? hideTargets[0].title
            : `${hideTargets.length}개 기사`
        }
        onClose={() => setHideTargets([])}
        onConfirm={handleHide}
      />
      <Toast message={message} />
    </>
  );
}
