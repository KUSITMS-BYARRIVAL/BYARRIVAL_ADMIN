"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { Pagination } from "@/components/pagination/pagination";
import { SearchField } from "@/components/search-field/search-field";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { ARTICLES, fakeRequest, LAST_COLLECTED } from "@/mocks/articles";
import type { Article, ArticleStatus } from "@/types/article/article.types";
import { countByStatus, filterArticles } from "@/utils/filter-articles";

import { CATEGORIES, PAGE_SIZE, STATUS_LABEL } from "../_constants";
import { ArticleTable } from "./article-table";
import { BulkActionBar } from "./bulk-action-bar";
import { HideArticleDialog } from "./hide-article-dialog";
import { ProcessLegend } from "./process-status";

type StatusTab = ArticleStatus | "all";

const ALL_CATEGORIES = "all";
const CATEGORY_OPTIONS = [
  { value: ALL_CATEGORIES, label: "카테고리 전체" },
  ...CATEGORIES.map((category) => ({ value: category, label: category })),
];

// ADM-S02 기사 목록
// shortcut: 목데이터를 화면 상태로 들고 숨기기 · 복구 · 재생성을 흉내 낸다. API 연동 때 Query 훅과 서버 필터 · 페이지로 교체
export function ArticleListView() {
  const [articles, setArticles] = useState(ARTICLES);
  const [status, setStatus] = useState<StatusTab>("all");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL_CATEGORIES);
  const [page, setPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState(new Set<string>());
  const [hideTargets, setHideTargets] = useState<Article[]>([]);
  const [isCollecting, setIsCollecting] = useState(false);
  const [regeneratingIds, setRegeneratingIds] = useState(new Set<string>());
  const { message, showToast } = useToast();

  const counts = countByStatus(articles);
  const filtered = filterArticles(articles, {
    status,
    query,
    category: category === ALL_CATEGORIES ? null : category,
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  // 숨기기 등으로 마지막 페이지가 비면 남은 마지막 페이지를 보여준다
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const selected = articles.filter(({ id }) => selectedIds.has(id));

  // 필터가 바뀌면 첫 페이지 · 선택 해제 (안 보이는 기사가 선택된 채 남지 않게)
  function resetView() {
    setPage(1);
    setSelectedIds(new Set());
  }

  // 페이지를 옮기면 선택을 푼다 (다른 페이지 기사가 보이지 않는 채 일괄 처리되지 않게)
  function handlePageChange(next: number) {
    setPage(next);
    setSelectedIds(new Set());
  }

  // 처리한 기사만 선택에서 뺀다 (다른 행에 해 둔 선택은 그대로)
  function updateStatus(ids: string[], next: ArticleStatus) {
    setArticles((items) =>
      items.map((item) =>
        ids.includes(item.id) ? { ...item, status: next } : item,
      ),
    );
    setSelectedIds(
      (prev) => new Set([...prev].filter((id) => !ids.includes(id))),
    );
  }

  async function handleCollect() {
    setIsCollecting(true);
    await fakeRequest(1200);
    setIsCollecting(false);
  }

  async function handleRegenerate(article: Article) {
    setRegeneratingIds((ids) => new Set(ids).add(article.id));
    await fakeRequest();
    setArticles((items) =>
      items.map((item) =>
        item.id === article.id
          ? {
              ...item,
              status: "visible",
              steps: { collect: "done", summary: "done", quiz: "done" },
            }
          : item,
      ),
    );
    setRegeneratingIds((ids) => {
      const next = new Set(ids);
      next.delete(article.id);
      return next;
    });
    // 상태가 바뀌어 지금 탭에서 사라질 수 있으니 선택에서 뺀다 (보이지 않는 기사가 일괄 숨김 대상에 남지 않게)
    setSelectedIds((ids) => {
      const next = new Set(ids);
      next.delete(article.id);
      return next;
    });
  }

  // shortcut: 목데이터라 실패하지 않는다. API 연동 때 catch에서 "숨기지 못했어요. 다시 시도해주세요." 토스트 후 다시 throw (모달 유지)
  async function handleHide() {
    await fakeRequest();
    updateStatus(
      hideTargets.map(({ id }) => id),
      "hidden",
    );
    setHideTargets([]);
    showToast("숨겼어요. 앱에서는 바로 사라져요");
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <ChipGroup
          label="노출 상태"
          size="md"
          value={status}
          onChange={(next) => {
            setStatus(next);
            resetView();
          }}
          options={(["all", "visible", "hidden", "error"] as const).map(
            (value) => ({
              value,
              label: `${value === "all" ? "전체" : STATUS_LABEL[value]} ${counts[value]}`,
            }),
          )}
        />
        <div className="flex items-center gap-3">
          <p className="text-[12px] text-tertiary">{LAST_COLLECTED}</p>
          <Button size="sm" isLoading={isCollecting} onClick={handleCollect}>
            {isCollecting ? "수집 중" : "RSS 지금 수집"}
          </Button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <SearchField
            label="기사 제목 검색"
            placeholder="기사 제목 검색"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              resetView();
            }}
          />
          <Dropdown
            label="카테고리"
            className="w-[180px]"
            options={CATEGORY_OPTIONS}
            value={category}
            onChange={(next) => {
              setCategory(next);
              resetView();
            }}
          />
        </div>
        <BulkActionBar
          selectedCount={selected.length}
          hideableCount={selected.filter((a) => a.status === "visible").length}
          restorableCount={selected.filter((a) => a.status === "hidden").length}
          onHide={() =>
            setHideTargets(selected.filter((a) => a.status === "visible"))
          }
          onRestore={() =>
            updateStatus(
              selected.filter((a) => a.status === "hidden").map((a) => a.id),
              "visible",
            )
          }
        />
      </div>

      <div className="overflow-hidden rounded-md border border-grey-200 bg-white">
        {pageItems.length > 0 ? (
          <ArticleTable
            articles={pageItems}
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
                new Set(checked ? pageItems.map(({ id }) => id) : []),
              )
            }
            onHide={(article) => setHideTargets([article])}
            onRestore={(article) => updateStatus([article.id], "visible")}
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
                  setStatus("all");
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
            {currentPage} / {totalPages} 페이지 · 페이지당 {PAGE_SIZE}개
          </p>
          <ProcessLegend />
        </div>
        <Pagination
          page={currentPage}
          totalPages={totalPages}
          onChange={handlePageChange}
        />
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
