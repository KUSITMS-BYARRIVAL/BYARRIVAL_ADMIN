"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/button/button";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { useCreateNotice } from "@/hooks/mutations/use-create-notice";
import { useSendTestNotice } from "@/hooks/mutations/use-send-test-notice";
import { useGetNoticeEstimate } from "@/hooks/queries/use-get-notice-estimate";
import type { NoticeKind, NoticeScreen } from "@/types/notice/notice.types";
import { getNoticeErrors } from "@/utils/get-notice-errors";

import { AD_PREFIX } from "../_constants";
import { NoticeContentFields } from "./notice-content-fields";
import { NoticeDeliveryFields, type Timing } from "./notice-delivery-fields";
import { PushPreview } from "./push-preview";
import { SendConfirmDialog } from "./send-confirm-dialog";

// 기본 예약 시각: 다음 정시
function nextHour() {
  const date = new Date();
  date.setHours(date.getHours() + 1, 0, 0, 0);
  return date;
}

// ADM-S06 새 발송: 유형 · 제목 · 본문 · 이동 화면 · 발송 시점 → [테스트 발송] · [발송] (확인 Alert)
export function NoticeForm() {
  const [kind, setKind] = useState<NoticeKind>("NOTICE");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [screen, setScreen] = useState<NoticeScreen>("HOME");
  const [url, setUrl] = useState("");
  const [timing, setTiming] = useState<Timing>("now");
  const [scheduledAt, setScheduledAt] = useState(nextHour);
  // 지난 예약 시각 검사 기준. 입력을 바꾸거나 발송을 누를 때 다시 잰다
  const [checkedAt, setCheckedAt] = useState(() => new Date());
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const { message, showToast } = useToast();

  const isScheduled = timing === "scheduled";
  const createNotice = useCreateNotice();
  const sendTest = useSendTestNotice();
  const estimate = useGetNoticeEstimate(
    {
      kind,
      target: "ALL",
      scheduledAt: isScheduled ? scheduledAt.toISOString() : undefined,
    },
    isConfirmOpen,
  );
  const errorsAt = (now: Date) =>
    getNoticeErrors(
      {
        title,
        isNoticeScreen: screen === "NOTICE",
        url,
        scheduledAt: isScheduled ? scheduledAt : null,
      },
      now,
    );
  const errors = errorsAt(checkedAt);
  const hasErrors = Object.values(errors).some(Boolean);
  const canSend = !!title.trim() && !!body.trim() && !hasErrors;
  const displayTitle = kind === "EVENT" ? `${AD_PREFIX}${title}` : title;

  // 시간이 흘러 예약 시각이 지났을 수 있으니 지금 기준으로 다시 확인한다 (지났으면 안내가 뜬다)
  function isStillValid() {
    const now = new Date();
    setCheckedAt(now);
    return !Object.values(errorsAt(now)).some(Boolean);
  }

  function reset() {
    setKind("NOTICE");
    setTitle("");
    setBody("");
    setScreen("HOME");
    setUrl("");
    setTiming("now");
    setScheduledAt(nextHour());
  }

  // 서버가 이벤트 제목에 "(광고)"를 붙이므로 입력한 제목 그대로 보낸다
  function toContent() {
    return {
      kind,
      title,
      body: body.trim(),
      screen,
      url: screen === "NOTICE" ? url.trim() : undefined,
    };
  }

  function handleTest() {
    sendTest.mutate(toContent(), {
      onSuccess: () => showToast("테스트 발송했어요"),
      onError: () => showToast("테스트 발송에 실패했어요. 다시 시도해주세요"),
    });
  }

  async function handleSend() {
    if (!isStillValid()) {
      setIsConfirmOpen(false);
      return;
    }
    try {
      await createNotice.mutateAsync({
        ...toContent(),
        target: "ALL",
        scheduledAt: isScheduled ? scheduledAt.toISOString() : undefined,
      });
    } catch (error) {
      showToast("발송하지 못했어요. 다시 시도해주세요");
      throw error;
    }
    setIsConfirmOpen(false);
    reset();
    showToast(isScheduled ? "발송을 예약했어요" : "발송했어요");
    // [발송]이 비활성으로 바뀌어 모달이 포커스를 돌려줄 곳이 없으니, 모달이 닫힌 뒤 제목으로 옮긴다
    requestAnimationFrame(() => titleRef.current?.focus());
  }

  return (
    <div className="flex items-start gap-4">
      <section className="flex w-[680px] shrink-0 flex-col gap-5 rounded-md border border-grey-200 bg-white p-7">
        <NoticeContentFields
          kind={kind}
          title={title}
          titleError={errors.title}
          body={body}
          titleRef={titleRef}
          onKindChange={setKind}
          onTitleChange={setTitle}
          onBodyChange={setBody}
        />

        <NoticeDeliveryFields
          screen={screen}
          url={url}
          // 주소는 다 입력하기 전부터 빨갛지 않게, 입력을 시작한 뒤에만 보여준다
          urlError={url ? errors.url : undefined}
          timing={timing}
          scheduledAt={scheduledAt}
          scheduledAtError={errors.scheduledAt}
          onScreenChange={setScreen}
          onUrlChange={setUrl}
          onTimingChange={(next) => {
            setTiming(next);
            setCheckedAt(new Date());
          }}
          onScheduledAtChange={(next) => {
            setScheduledAt(next);
            setCheckedAt(new Date());
          }}
        />

        <div className="flex justify-end gap-2">
          <Button
            variant="weak"
            className="text-primary"
            disabled={!canSend}
            isLoading={sendTest.isPending}
            onClick={handleTest}
          >
            테스트 발송
          </Button>
          <Button
            disabled={!canSend}
            onClick={() => isStillValid() && setIsConfirmOpen(true)}
          >
            {isScheduled ? "발송 예약" : "발송"}
          </Button>
        </div>
      </section>

      <PushPreview title={displayTitle} body={body} />

      <SendConfirmDialog
        open={isConfirmOpen}
        recipientCount={estimate.data?.count ?? null}
        isCountFailed={estimate.isError}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleSend}
      />
      <Toast message={message} />
    </div>
  );
}
