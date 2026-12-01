"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";

type DeleteSmalltalkDialogProps = {
  open: boolean;
  onClose: () => void;
  /** 실패하면 throw — 모달은 열린 채로 둔다. 실패 토스트는 사용처가 throw 전에 띄운다 */
  onConfirm: () => Promise<void>;
};

// Figma 삭제 확인 Alert: [취소] / [삭제]
export function DeleteSmalltalkDialog({
  open,
  onClose,
  onConfirm,
}: DeleteSmalltalkDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleConfirm() {
    setIsDeleting(true);
    try {
      await onConfirm();
    } catch {
      // 실패하면 모달을 그대로 둔다
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    // 삭제 중에는 바깥 클릭 · Esc로 닫지 않는다 (결과 누락 방지)
    <Dialog
      open={open}
      onClose={isDeleting ? () => {} : onClose}
      title="이 스몰토크를 삭제할까요?"
    >
      <div className="flex gap-2.5">
        <Button
          variant="weak"
          className="flex-1"
          disabled={isDeleting}
          onClick={onClose}
        >
          취소
        </Button>
        <Button
          variant="danger"
          className="flex-1"
          isLoading={isDeleting}
          onClick={handleConfirm}
        >
          삭제
        </Button>
      </div>
    </Dialog>
  );
}
