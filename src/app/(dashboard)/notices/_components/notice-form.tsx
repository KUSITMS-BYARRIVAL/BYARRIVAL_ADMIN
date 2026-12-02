"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/button/button";
import { Toast } from "@/components/toast/toast";
import { useToast } from "@/hooks/use-toast";
import { RECIPIENT_COUNT } from "@/mocks/notices";
import type { NoticeKind, NoticeScreen } from "@/types/notice/notice.types";
import { getNoticeErrors } from "@/utils/get-notice-errors";

import { AD_PREFIX } from "../_constants";
import { NoticeContentFields } from "./notice-content-fields";
import { NoticeDeliveryFields, type Timing } from "./notice-delivery-fields";
import { PushPreview } from "./push-preview";
import { SendConfirmDialog } from "./send-confirm-dialog";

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
  // 지난 예약 시각 검사 기준. 입력을 바꾸거나 발송을 누를 때 다시 잰다
  const [checkedAt, setCheckedAt] = useState(() => new Date());
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const { message, showToast } = useToast();

  const isScheduled = timing === "scheduled";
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

  async function handleTest() {
    setIsTesting(true);
    try {
      await fakeRequest();
      showToast("테스트 발송했어요");
    } finally {
      setIsTesting(false);
    }
  }

  async function handleSend() {
    if (!isStillValid()) {
      setIsConfirmOpen(false);
      return;
    }
    await fakeRequest();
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
            isLoading={isTesting}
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
        recipientCount={RECIPIENT_COUNT}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleSend}
      />
      <Toast message={message} />
    </div>
  );
}
