"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { ErrorState } from "@/components/error-state/error-state";
import { Skeleton } from "@/components/skeleton/skeleton";
import { Toast } from "@/components/toast/toast";
import { useCreateEditorPick } from "@/hooks/mutations/use-create-editor-pick";
import { useDeleteEditorPick } from "@/hooks/mutations/use-delete-editor-pick";
import { useUpdateEditorPick } from "@/hooks/mutations/use-update-editor-pick";
import { useGetEditorPicks } from "@/hooks/queries/use-get-editor-picks";
import { useGetLinkableArticles } from "@/hooks/queries/use-get-linkable-articles";
import { useToast } from "@/hooks/use-toast";
import { getServiceDateOptions } from "@/utils/get-service-date-options";

import { DeleteSmalltalkDialog } from "./delete-smalltalk-dialog";
import { SmalltalkForm } from "./smalltalk-form";
import { SmalltalkTable } from "./smalltalk-table";

// ADM-S05 에디터 픽: 노출일 · [직접 추가] · 스몰토크 목록 · 편집 폼
export function EditorPickView() {
  const [dateOptions] = useState(() => getServiceDateOptions(new Date()));
  // 기본 노출일은 내일 (선택지: 어제 · 오늘 · 내일 · 모레)
  const [date, setDate] = useState(dateOptions[2].value);
  // 행 id(editorPickId) 또는 직접 추가 초안 id(목록에 없음). null이면 첫 행을 연다
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { message, showToast } = useToast();

  const list = useGetEditorPicks(date);
  const linkable = useGetLinkableArticles(date);
  const createPick = useCreateEditorPick();
  const updatePick = useUpdateEditorPick();
  const deletePick = useDeleteEditorPick();

  const picks = list.data?.picks ?? [];
  const isEditable = list.data?.editable ?? false;
  const currentId = selectedId ?? (picks[0] && String(picks[0].editorPickId));
  const selected = picks.find((p) => String(p.editorPickId) === currentId);

  async function handleSave(input: { articleId: number; hook: string }) {
    const savingId = currentId;
    try {
      if (selected) {
        await updatePick.mutateAsync({
          editorPickId: selected.editorPickId,
          serviceDate: date,
          ...input,
        });
      } else {
        const created = await createPick.mutateAsync({
          serviceDate: date,
          ...input,
        });
        // 저장하는 동안 다른 행 · 날짜로 옮겼으면 그 선택을 유지한다
        setSelectedId((current) =>
          current === savingId ? String(created.editorPickId) : current,
        );
      }
      showToast("저장했어요");
    } catch (error) {
      showToast("저장하지 못했어요. 다시 시도해주세요");
      throw error;
    }
  }

  async function handleDelete() {
    if (!selected) return;
    try {
      await deletePick.mutateAsync(selected.editorPickId);
      setSelectedId(null);
      setIsDeleteOpen(false);
      showToast("삭제했어요");
    } catch (error) {
      showToast("삭제하지 못했어요. 다시 시도해주세요");
      throw error;
    }
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <Dropdown
          label="노출일"
          className="w-[260px]"
          options={dateOptions}
          value={date}
          onChange={(next) => {
            setDate(next);
            setSelectedId(null);
          }}
        />
        {isEditable && (
          <Button
            variant="weak"
            onClick={() => setSelectedId(`draft-${crypto.randomUUID()}`)}
          >
            직접 추가
          </Button>
        )}
      </div>

      <div className="flex items-start gap-4">
        <div className="flex-1 overflow-hidden rounded-md border border-grey-200 bg-white">
          {list.isPending ? (
            <div className="flex flex-col gap-3 p-5">
              {Array.from({ length: 5 }, (_, index) => (
                <Skeleton key={index} className="h-9 w-full" />
              ))}
            </div>
          ) : list.isError ? (
            <ErrorState onRetry={() => list.refetch()} className="py-10" />
          ) : picks.length > 0 ? (
            <SmalltalkTable
              picks={picks}
              selectedId={currentId ?? null}
              onSelect={setSelectedId}
            />
          ) : (
            <EmptyState
              title="해당 날짜에 노출 중인 에디터 픽이 없어요"
              className="py-10"
            />
          )}
        </div>
        {currentId && (
          <SmalltalkForm
            // 다른 행 · 직접 추가로 바뀌면 입력을 새로 채운다
            key={`${date}-${currentId}`}
            pick={selected}
            articles={linkable.data ?? []}
            isEditable={isEditable}
            onSave={handleSave}
            onDelete={() => setIsDeleteOpen(true)}
          />
        )}
      </div>

      <DeleteSmalltalkDialog
        open={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
      <Toast message={message} />
    </>
  );
}
