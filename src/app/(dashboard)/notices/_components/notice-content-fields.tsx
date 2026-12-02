"use client";

import type { Ref } from "react";

import { ChipGroup } from "@/components/chip-group/chip-group";
import { TextField } from "@/components/text-field/text-field";
import { Textarea } from "@/components/textarea/textarea";
import type { NoticeKind } from "@/types/notice/notice.types";
import { NOTICE_BODY_MAX, NOTICE_TITLE_MAX } from "@/utils/get-notice-errors";

import { KIND_LABEL, NOTICE_KINDS } from "../_constants";
import { FormGroup } from "./form-group";

type NoticeContentFieldsProps = {
  kind: NoticeKind;
  title: string;
  titleError?: string;
  body: string;
  titleRef: Ref<HTMLInputElement>;
  onKindChange: (kind: NoticeKind) => void;
  onTitleChange: (title: string) => void;
  onBodyChange: (body: string) => void;
};

// 알림 유형(공지 / 이벤트) · 제목(20자) · 본문(60자)
export function NoticeContentFields({
  kind,
  title,
  titleError,
  body,
  titleRef,
  onKindChange,
  onTitleChange,
  onBodyChange,
}: NoticeContentFieldsProps) {
  return (
    <>
      <FormGroup title="알림 유형">
        <ChipGroup
          label="알림 유형"
          size="md"
          value={kind}
          onChange={onKindChange}
          options={NOTICE_KINDS.map((value) => ({
            value,
            label: KIND_LABEL[value],
          }))}
        />
      </FormGroup>

      <FormGroup title="제목 · 본문">
        <TextField
          ref={titleRef}
          label="제목"
          isLabelHidden
          aria-required
          placeholder="제목을 입력해 주세요"
          counterMax={NOTICE_TITLE_MAX}
          value={title}
          error={titleError}
          onChange={(event) => onTitleChange(event.target.value)}
        />
        <Textarea
          label="본문"
          isLabelHidden
          aria-required
          placeholder="본문을 입력해 주세요"
          maxLength={NOTICE_BODY_MAX}
          value={body}
          onChange={(event) => onBodyChange(event.target.value)}
        />
      </FormGroup>
    </>
  );
}
