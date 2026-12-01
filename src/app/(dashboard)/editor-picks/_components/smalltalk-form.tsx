"use client";

import { useState } from "react";

import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import { Dropdown } from "@/components/dropdown/dropdown";
import { Textarea } from "@/components/textarea/textarea";
import type { Smalltalk } from "@/types/editor-pick/editor-pick.types";
import { getSmalltalkErrors } from "@/utils/get-smalltalk-errors";

import { MESSAGE_MAX } from "../_constants";

export type SmalltalkInput = {
  article: { id: string; title: string };
  message: string;
};

type SmalltalkFormProps = {
  /** 없으면 [직접 추가] 빈 폼 */
  smalltalk?: Smalltalk;
  /** 노출 중인 기사 (연결 기사 후보) */
  articles: { id: string; title: string }[];
  /** 실패하면 throw — 입력값은 그대로 둔다 */
  onSave: (input: SmalltalkInput) => Promise<void>;
  onDelete: () => void;
};

// Figma 스몰토크 편집 폼: 연결 기사 · 건네는 한마디 → [저장], 필수값이 없으면 필드별 에러
// 다른 행을 고르면 사용처가 key를 바꿔 입력을 새로 채운다
export function SmalltalkForm({
  smalltalk,
  articles,
  onSave,
  onDelete,
}: SmalltalkFormProps) {
  const [articleId, setArticleId] = useState(smalltalk?.article.id ?? "");
  const [message, setMessage] = useState(smalltalk?.message ?? "");
  const [errors, setErrors] = useState<{ article?: string; message?: string }>(
    {},
  );
  const [isSaving, setIsSaving] = useState(false);

  // shortcut: 목데이터의 연결 기사가 노출 중이 아니어도 지금 값은 보이게 후보에 넣는다. API 연동 때 서버 후보 목록으로 교체
  const options = [
    ...(smalltalk && !articles.some(({ id }) => id === smalltalk.article.id)
      ? [smalltalk.article]
      : []),
    ...articles,
  ].map(({ id, title }) => ({ value: id, label: title }));

  async function handleSave() {
    const next = getSmalltalkErrors(articleId, message);
    setErrors(next);
    if (next.article || next.message) return;
    const article = options.find(({ value }) => value === articleId)!;
    setIsSaving(true);
    try {
      await onSave({
        article: { id: article.value, title: article.label },
        message: message.trim(),
      });
    } catch {
      // 실패 토스트는 사용처가 띄우고, 입력값은 그대로 둔다
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section className="flex w-[464px] shrink-0 flex-col gap-4 rounded-md border border-grey-200 bg-white p-6">
      <header className="flex items-center gap-2">
        <h2 className="text-[16px]/[1.4] font-bold text-strong">
          {smalltalk ? "스몰토크 편집" : "스몰토크 추가"}
        </h2>
        {smalltalk?.isGenerated && (
          <Badge size="sm" tone="brand">
            자동 생성
          </Badge>
        )}
      </header>

      <div className="flex flex-col gap-2">
        <p aria-hidden className="text-[13px] font-bold text-secondary">
          연결 기사
        </p>
        <Dropdown
          label="연결 기사"
          placeholder="기사 선택"
          className="w-full"
          options={options}
          value={articleId}
          error={errors.article}
          onChange={(next) => {
            setArticleId(next);
            setErrors((prev) => ({ ...prev, article: undefined }));
          }}
        />
      </div>

      <Textarea
        label="건네는 한마디"
        placeholder={`${MESSAGE_MAX}자 이내`}
        value={message}
        maxLength={MESSAGE_MAX}
        error={errors.message}
        onChange={(event) => {
          setMessage(event.target.value);
          setErrors((prev) => ({ ...prev, message: undefined }));
        }}
      />

      <div className="flex items-center justify-between">
        {smalltalk ? (
          <Button variant="danger-weak" disabled={isSaving} onClick={onDelete}>
            삭제
          </Button>
        ) : (
          <span />
        )}
        <Button isLoading={isSaving} onClick={handleSave}>
          저장
        </Button>
      </div>
    </section>
  );
}
