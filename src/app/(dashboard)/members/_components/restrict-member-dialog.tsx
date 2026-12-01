"use client";

import { useState } from "react";

import { Button } from "@/components/button/button";
import { Dialog } from "@/components/dialog/dialog";
import { Dropdown } from "@/components/dropdown/dropdown";
import { TextField } from "@/components/text-field/text-field";
import type { RestrictionPeriod } from "@/types/member/member.types";
import { getRestrictionErrors } from "@/utils/get-restriction-errors";

import { RESTRICTION_PERIODS, RESTRICTION_REASON_MAX } from "../_constants";

type RestrictMemberDialogProps = {
  open: boolean;
  onClose: () => void;
  /** 실패하면 throw — 모달은 열린 채로 두고 입력값을 유지한다. 실패 토스트는 사용처가 띄운다 */
  onConfirm: (period: RestrictionPeriod, reason: string) => Promise<void>;
};

// Figma 이용 제한 Alert: 기간 · 사유(필수) → [제한하기]
export function RestrictMemberDialog(props: RestrictMemberDialogProps) {
  // 열 때마다 입력을 비우려고 닫히면 내용을 아예 그리지 않는다
  return props.open ? <RestrictMemberForm {...props} /> : null;
}

function RestrictMemberForm({ onClose, onConfirm }: RestrictMemberDialogProps) {
  const [period, setPeriod] = useState<RestrictionPeriod | "">("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<{ period?: string; reason?: string }>(
    {},
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleConfirm() {
    const next = getRestrictionErrors(period, reason);
    setErrors(next);
    if (next.period || next.reason || !period) return;
    setIsSubmitting(true);
    try {
      await onConfirm(period, reason.trim());
    } catch {
      // 실패하면 모달을 그대로 둔다 (실패 토스트는 사용처가 띄운다)
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    // 제한하는 중에는 바깥 클릭 · Esc로 닫지 않는다 (중복 실행 · 결과 누락 방지)
    <Dialog
      open
      onClose={isSubmitting ? () => {} : onClose}
      title="이용을 제한할까요?"
    >
      <div className="flex flex-col gap-2">
        <p aria-hidden className="text-[13px] font-bold text-secondary">
          기간
        </p>
        <Dropdown
          label="기간"
          placeholder="기간 선택"
          className="w-full"
          options={RESTRICTION_PERIODS}
          value={period}
          error={errors.period}
          onChange={(next) => {
            setPeriod(next);
            setErrors((prev) => ({ ...prev, period: undefined }));
          }}
        />
      </div>

      <TextField
        label="사유"
        placeholder="사유 입력"
        maxLength={RESTRICTION_REASON_MAX}
        value={reason}
        error={errors.reason}
        onChange={(event) => {
          setReason(event.target.value);
          setErrors((prev) => ({ ...prev, reason: undefined }));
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
          isLoading={isSubmitting}
          onClick={handleConfirm}
        >
          제한하기
        </Button>
      </div>
    </Dialog>
  );
}
