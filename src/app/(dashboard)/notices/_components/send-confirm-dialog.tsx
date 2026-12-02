"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";

type SendConfirmDialogProps = {
  open: boolean;
  /** 세는 중이면 null — [발송]을 막는다 */
  recipientCount: number | null;
  /** 받는 사람 수를 못 셌을 때 — 수 없이 확인만 받는다 */
  isCountFailed: boolean;
  onClose: () => void;
  /** 실패하면 throw — 모달을 닫지 않는다. 실패 토스트는 사용처가 띄운다 */
  onConfirm: () => Promise<void>;
};

// 보내기 전 받는 사람 수 확인. 보내는 중에는 닫히지 않고 [발송]이 로딩(중복 발송 방지)
export function SendConfirmDialog({
  open,
  recipientCount,
  isCountFailed,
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
      title={
        recipientCount !== null
          ? `${recipientCount.toLocaleString()}명에게 보낼까요?`
          : isCountFailed
            ? "받는 사람 수를 확인하지 못했어요. 그래도 보낼까요?"
            : "받는 사람 수를 확인하고 있어요"
      }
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
          disabled={recipientCount === null && !isCountFailed}
          isLoading={isSending}
          onClick={handleConfirm}
        >
          발송
        </Button>
      </div>
    </Dialog>
  );
}
