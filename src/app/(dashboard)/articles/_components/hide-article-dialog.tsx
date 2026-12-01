"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";
import { RadioGroup } from "@/components/radio-group/radio-group";
import { Textarea } from "@/components/textarea/textarea";
import type { HideReason } from "@/types/article/article.types";
import { getHideMemoError } from "@/utils/get-hide-memo-error";

import { HIDE_MEMO_MAX, HIDE_REASONS } from "../_constants";

type HideArticleDialogProps = {
  open: boolean;
  /** 숨길 기사 제목 (여러 개면 "N개 기사") */
  target: string;
  onClose: () => void;
  /** 실패하면 throw — 모달은 열린 채로 둔다. 실패 토스트는 사용처가 throw 전에 띄운다 */
  onConfirm: (reason: HideReason, memo: string) => Promise<void>;
};

// ADM-S04 기사 숨김 확인 모달: 사유(필수) · 메모(기타면 필수) → [숨기기]
export function HideArticleDialog(props: HideArticleDialogProps) {
  // 열 때마다 입력을 비우려고 닫히면 내용을 아예 그리지 않는다
  return props.open ? <HideArticleForm {...props} /> : null;
}

function HideArticleForm({
  target,
  onClose,
  onConfirm,
}: HideArticleDialogProps) {
  const [reason, setReason] = useState<HideReason | null>(null);
  const [memo, setMemo] = useState("");
  const [memoError, setMemoError] = useState<string>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleConfirm() {
    if (!reason) return;
    const error = getHideMemoError(reason, memo);
    if (error) {
      setMemoError(error);
      return;
    }
    setIsSubmitting(true);
    try {
      await onConfirm(reason, memo.trim());
    } catch {
      // 실패하면 모달을 그대로 둔다 (실패 토스트는 사용처가 띄운다)
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    // 숨기는 중에는 바깥 클릭 · Esc로 닫지 않는다 (중복 실행 · 결과 누락 방지)
    <Dialog
      open
      onClose={isSubmitting ? () => {} : onClose}
      title="이 기사를 숨길까요?"
    >
      <p className="rounded-[12px] bg-grey-100 px-4 py-3 text-[14px]/[1.4] font-medium text-secondary">
        {target}
      </p>

      <div className="flex flex-col gap-2">
        <p className="flex items-center gap-1.5 text-[13px] font-bold text-secondary">
          숨김 사유
          <span className="text-[12px] text-danger">필수</span>
        </p>
        <RadioGroup
          label="숨김 사유"
          options={HIDE_REASONS}
          value={reason}
          onChange={(next) => {
            setReason(next);
            setMemoError(undefined);
          }}
        />
      </div>

      <Textarea
        label="메모"
        hint="(기타 선택 시 필수)"
        placeholder="메모를 입력해 주세요"
        value={memo}
        maxLength={HIDE_MEMO_MAX}
        error={memoError}
        onChange={(event) => {
          setMemo(event.target.value);
          setMemoError(undefined);
        }}
      />

      <div className="flex gap-2.5">
        <Button
          variant="weak"
          className="flex-1"
          disabled={isSubmitting}
          onClick={onClose}
        >
          취소
        </Button>
        <Button
          variant="danger"
          className="flex-1"
          disabled={!reason}
          isLoading={isSubmitting}
          onClick={handleConfirm}
        >
          숨기기
        </Button>
      </div>
    </Dialog>
  );
}
