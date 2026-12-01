"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dropdown } from "@/components/dropdown/dropdown";
import { EmptyState } from "@/components/empty-state/empty-state";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { ARTICLES, fakeRequest } from "@/mocks/articles";
import {
  DEFAULT_EXPOSURE_DATE,
  EXPOSURE_DATES,
  SMALLTALKS,
} from "@/mocks/editor-picks";
import type {
  Smalltalk,
  SmalltalkInput,
} from "@/types/editor-pick/editor-pick.types";

import { DeleteSmalltalkDialog } from "./delete-smalltalk-dialog";
import { SmalltalkForm } from "./smalltalk-form";
import { SmalltalkTable } from "./smalltalk-table";

const VISIBLE_ARTICLES = ARTICLES.filter(({ status }) => status === "visible");

// ADM-S05 에디터 픽: 노출일 · [직접 추가] · 스몰토크 목록 · 편집 폼
// shortcut: 목데이터를 화면 상태로 들고 저장 · 삭제를 흉내 낸다. 실패 토스트 · 불러오기 실패(ErrorState)는 API 연동 때 Query 훅과 함께 연결
export function EditorPickView() {
  const [date, setDate] = useState(DEFAULT_EXPOSURE_DATE);
  const [smalltalksByDate, setSmalltalksByDate] = useState(SMALLTALKS);
  const smalltalks = smalltalksByDate[date] ?? [];
  // 행 id 또는 직접 추가 초안 id(목록에 없음). 처음엔 첫 행을 연다
  const [selectedId, setSelectedId] = useState<string | null>(
    smalltalks[0]?.id ?? null,
  );
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { message, showToast } = useToast();
  const selected = smalltalks.find(({ id }) => id === selectedId);

  function updateList(update: (items: Smalltalk[]) => Smalltalk[]) {
    setSmalltalksByDate((prev) => ({
      ...prev,
      [date]: update(prev[date] ?? []),
    }));
  }

  async function handleSave(input: SmalltalkInput) {
    const savingId = selectedId;
    await fakeRequest();
    if (selected) {
      updateList((items) =>
        items.map((item) =>
          item.id === selected.id
            ? { ...item, ...input, status: "edited" }
            : item,
        ),
      );
    } else {
      const id = crypto.randomUUID();
      updateList((items) => [
        ...items,
        {
          id,
          situation: null,
          ...input,
          status: "visible",
          isGenerated: false,
        },
      ]);
      // 저장하는 동안 다른 행 · 날짜로 옮겼으면 그 선택을 유지한다
      setSelectedId((current) => (current === savingId ? id : current));
    }
    showToast("저장했어요");
  }

  async function handleDelete() {
    const deletedId = selectedId;
    await fakeRequest();
    updateList((items) => items.filter(({ id }) => id !== deletedId));
    setSelectedId(smalltalks.find(({ id }) => id !== deletedId)?.id ?? null);
    setIsDeleteOpen(false);
    showToast("삭제했어요");
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <Dropdown
          label="노출일"
          className="w-[260px]"
          options={EXPOSURE_DATES}
          value={date}
          onChange={(next) => {
            setDate(next);
            setSelectedId(smalltalksByDate[next]?.[0]?.id ?? null);
          }}
        />
        <Button
          variant="weak"
          onClick={() => setSelectedId(`draft-${crypto.randomUUID()}`)}
        >
          직접 추가
        </Button>
      </div>

      <div className="flex items-start gap-4">
        <div className="flex-1 overflow-hidden rounded-md border border-grey-200 bg-white">
          {smalltalks.length > 0 ? (
            <SmalltalkTable
              smalltalks={smalltalks}
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
          ) : (
            <EmptyState
              title="해당 날짜에 노출 중인 에디터 픽이 없어요"
              className="py-10"
            />
          )}
        </div>
        {selectedId && (
          <SmalltalkForm
            // 다른 행 · 직접 추가로 바뀌면 입력을 새로 채운다
            key={`${date}-${selectedId}`}
            smalltalk={selected}
            articles={VISIBLE_ARTICLES}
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
