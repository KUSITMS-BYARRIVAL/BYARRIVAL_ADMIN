"use client";

import { useState, type ReactNode } from "react";

import { Button } from "@/components/button/button";
import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import { TextField } from "@/components/text-field/text-field";
import { Textarea } from "@/components/textarea/textarea";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { RECIPIENT_COUNT } from "@/mocks/notices";
import type { NoticeKind, NoticeScreen } from "@/types/notice/notice.types";
import {
  getNoticeErrors,
  NOTICE_BODY_MAX,
  NOTICE_TITLE_MAX,
} from "@/utils/get-notice-errors";

import {
  AD_PREFIX,
  KIND_LABEL,
  NOTICE_KINDS,
  SCREEN_OPTIONS,
} from "../_constants";
import { PushPreview } from "./push-preview";
import { ScheduleField } from "./schedule-field";
import { SendConfirmDialog } from "./send-confirm-dialog";

type Timing = "now" | "scheduled";

const fakeRequest = () => new Promise((resolve) => setTimeout(resolve, 800));

// 기본 예약 시각: 다음 정시
function nextHour() {
  const date = new Date();
  date.setHours(date.getHours() + 1, 0, 0, 0);
  return date;
}

// ADM-S06 새 발송: 유형 · 제목 · 본문 · 이동 화면 · 발송 시점 → [테스트 발송] · [발송] (확인 Alert)
// shortcut: 목데이터라 발송 · 테스트 발송은 실패하지 않고 이력에도 남지 않는다. API 연동 때 mutation으로 바꾸고 실패 토스트
// ("테스트 발송에 실패했어요. 다시 시도해주세요" · "발송하지 못했어요. 다시 시도해주세요")와 받는 사람 수(estimate) 연결
export function NoticeForm() {
  const [kind, setKind] = useState<NoticeKind>("NOTICE");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [screen, setScreen] = useState<NoticeScreen>("HOME");
  const [url, setUrl] = useState("");
  const [timing, setTiming] = useState<Timing>("now");
  const [scheduledAt, setScheduledAt] = useState(nextHour);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const { message, showToast } = useToast();

  const isScheduled = timing === "scheduled";
  const errors = getNoticeErrors(
    {
      title,
      isNoticeScreen: screen === "NOTICE",
      url,
      scheduledAt: isScheduled ? scheduledAt : null,
    },
    new Date(),
  );
  const hasErrors = Object.values(errors).some(Boolean);
  // 주소는 다 입력하기 전부터 빨갛지 않게, 입력을 시작한 뒤에만 보여준다
  const urlError = url ? errors.url : undefined;
  const canSend = !!title.trim() && !!body.trim() && !hasErrors;
  const displayTitle = kind === "EVENT" ? `${AD_PREFIX}${title}` : title;

  function reset() {
    setTitle("");
    setBody("");
    setScreen("HOME");
    setUrl("");
    setTiming("now");
  }

  async function handleTest() {
    setIsTesting(true);
    await fakeRequest();
    setIsTesting(false);
    showToast("테스트 발송했어요");
  }

  async function handleSend() {
    await fakeRequest();
    setIsConfirmOpen(false);
    reset();
    showToast(isScheduled ? "발송을 예약했어요" : "발송했어요");
  }

  return (
    <div className="flex items-start gap-4">
      <section className="flex w-[680px] shrink-0 flex-col gap-5 rounded-md border border-grey-200 bg-white p-7">
        <FormGroup title="알림 유형">
          <ChipGroup
            label="알림 유형"
            size="md"
            value={kind}
            onChange={setKind}
            options={NOTICE_KINDS.map((value) => ({
              value,
              label: KIND_LABEL[value],
            }))}
          />
        </FormGroup>

        <FormGroup title="제목 · 본문">
          <TextField
            label="제목"
            isLabelHidden
            placeholder="제목을 입력해 주세요"
            counterMax={NOTICE_TITLE_MAX}
            value={title}
            error={errors.title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <Textarea
            label="본문"
            isLabelHidden
            placeholder="본문을 입력해 주세요"
            maxLength={NOTICE_BODY_MAX}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </FormGroup>

        <FormGroup title="누르면 이동할 화면">
          <Dropdown
            label="누르면 이동할 화면"
            className="w-full"
            options={SCREEN_OPTIONS}
            value={screen}
            onChange={setScreen}
          />
          {screen === "NOTICE" && (
            <TextField
              label="공지사항 주소"
              isLabelHidden
              placeholder="https://"
              maxLength={500}
              value={url}
              error={urlError}
              onChange={(event) => setUrl(event.target.value)}
            />
          )}
        </FormGroup>

        <FormGroup title="발송 시점">
          <div className="flex items-start gap-2">
            <ChipGroup
              label="발송 시점"
              size="md"
              value={timing}
              onChange={setTiming}
              options={[
                { value: "now", label: "즉시" },
                { value: "scheduled", label: "예약" },
              ]}
            />
            {isScheduled && (
              <ScheduleField
                value={scheduledAt}
                onChange={setScheduledAt}
                error={errors.scheduledAt}
              />
            )}
          </div>
        </FormGroup>

        <div className="flex justify-end gap-2">
          <Button
            variant="weak"
            className="text-primary"
            disabled={!canSend}
            isLoading={isTesting}
            onClick={handleTest}
          >
            테스트 발송
          </Button>
          <Button disabled={!canSend} onClick={() => setIsConfirmOpen(true)}>
            {isScheduled ? "발송 예약" : "발송"}
          </Button>
        </div>
      </section>

      <PushPreview title={displayTitle} body={body} />

      <SendConfirmDialog
        open={isConfirmOpen}
        recipientCount={RECIPIENT_COUNT}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleSend}
      />
      <Toast message={message} />
    </div>
  );
}

function FormGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p aria-hidden className="text-[13px]/[1.4] font-bold text-secondary">
        {title}
      </p>
      {children}
    </div>
  );
}
