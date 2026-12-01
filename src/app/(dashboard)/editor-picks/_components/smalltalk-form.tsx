"use client";

import { useState } from "react";

import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import { Dropdown } from "@/components/dropdown/dropdown";
import { Textarea } from "@/components/textarea/textarea";
import type {
  EditorPickItem,
  LinkableArticle,
} from "@/types/editor-pick/editor-pick.types";
import { getSmalltalkErrors } from "@/utils/get-smalltalk-errors";

import { MESSAGE_MAX } from "../_constants";

type SmalltalkFormProps = {
  /** 없으면 [직접 추가] 빈 폼 */
  pick?: EditorPickItem;
  /** 아직 에디터 픽에 쓰지 않은 노출 중 기사 (연결 기사 후보) */
  articles: LinkableArticle[];
  /** 지난 노출일이면 false — 저장 · 삭제 불가 */
  isEditable: boolean;
  /** 실패하면 throw — 입력값은 그대로 둔다 */
  onSave: (input: { articleId: number; hook: string }) => Promise<void>;
  onDelete: () => void;
};

// Figma 스몰토크 편집 폼: 연결 기사 · 건네는 한마디 → [저장], 필수값이 없으면 필드별 에러
// 다른 행을 고르면 사용처가 key를 바꿔 입력을 새로 채운다
export function SmalltalkForm({
  pick,
  articles,
  isEditable,
  onSave,
  onDelete,
}: SmalltalkFormProps) {
  const [articleId, setArticleId] = useState(
    pick ? String(pick.article.articleId) : "",
  );
  const [hook, setHook] = useState(pick?.hook ?? "");
  const [errors, setErrors] = useState<{ article?: string; message?: string }>(
    {},
  );
  const [isSaving, setIsSaving] = useState(false);

  // 후보에는 이미 쓴 기사가 빠지므로, 지금 연결된 기사는 따로 넣어 보이게 한다
  const options = [
    ...(pick && !articles.some((a) => a.articleId === pick.article.articleId)
      ? [pick.article]
      : []),
    ...articles,
  ].map(({ articleId, title }) => ({ value: String(articleId), label: title }));

  async function handleSave() {
    const next = getSmalltalkErrors(articleId, hook);
    setErrors(next);
    if (next.article || next.message) return;
    setIsSaving(true);
    try {
      await onSave({ articleId: Number(articleId), hook: hook.trim() });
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
          {pick ? "스몰토크 편집" : "스몰토크 추가"}
        </h2>
        {pick && pick.createdBy === null && (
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
        value={hook}
        maxLength={MESSAGE_MAX}
        error={errors.message}
        onChange={(event) => {
          setHook(event.target.value);
          setErrors((prev) => ({ ...prev, message: undefined }));
        }}
      />

      {isEditable && (
        <div className="flex items-center justify-between">
          {pick ? (
            <Button
              variant="danger-weak"
              disabled={isSaving}
              onClick={onDelete}
            >
              삭제
            </Button>
          ) : (
            <span />
          )}
          <Button isLoading={isSaving} onClick={handleSave}>
            저장
          </Button>
        </div>
      )}
    </section>
  );
}
