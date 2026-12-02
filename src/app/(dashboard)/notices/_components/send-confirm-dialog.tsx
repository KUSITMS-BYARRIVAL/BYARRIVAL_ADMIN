"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";

type SendConfirmDialogProps = {
  open: boolean;
  recipientCount: number;
  onClose: () => void;
  /** 실패하면 throw — 모달을 닫지 않는다. 실패 토스트는 사용처가 띄운다 */
  onConfirm: () => Promise<void>;
};

// 보내기 전 받는 사람 수 확인. 보내는 중에는 닫히지 않고 [발송]이 로딩(중복 발송 방지)
export function SendConfirmDialog({
  open,
  recipientCount,
  onClose,
  onConfirm,
}: SendConfirmDialogProps) {
  const [isSending, setIsSending] = useState(false);

  async function handleConfirm() {
    setIsSending(true);
    try {
      await onConfirm();
    } catch {
      // 실패 토스트는 사용처가 띄운다
    } finally {
      setIsSending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={isSending ? () => {} : onClose}
      title={`${recipientCount.toLocaleString()}명에게 보낼까요?`}
    >
      <div className="flex gap-2.5">
        <Button
          variant="weak"
          className="flex-1"
          disabled={isSending}
          onClick={onClose}
        >
          취소
        </Button>
        <Button
          className="flex-1"
          isLoading={isSending}
          onClick={handleConfirm}
        >
          발송
        </Button>
      </div>
    </Dialog>
  );
}
