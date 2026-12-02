"use client";

import { ChipGroup } from "@/components/chip-group/chip-group";
import { Dropdown } from "@/components/dropdown/dropdown";
import { TextField } from "@/components/text-field/text-field";
import type { NoticeScreen } from "@/types/notice/notice.types";

import { SCREEN_OPTIONS } from "../_constants";
import { FormGroup } from "./form-group";
import { ScheduleField } from "./schedule-field";

export type Timing = "now" | "scheduled";

type NoticeDeliveryFieldsProps = {
  screen: NoticeScreen;
  url: string;
  urlError?: string;
  timing: Timing;
  scheduledAt: Date;
  scheduledAtError?: string;
  onScreenChange: (screen: NoticeScreen) => void;
  onUrlChange: (url: string) => void;
  onTimingChange: (timing: Timing) => void;
  onScheduledAtChange: (scheduledAt: Date) => void;
};

// 누르면 이동할 화면(공지사항이면 https 주소) · 발송 시점(즉시 / 예약)
export function NoticeDeliveryFields({
  screen,
  url,
  urlError,
  timing,
  scheduledAt,
  scheduledAtError,
  onScreenChange,
  onUrlChange,
  onTimingChange,
  onScheduledAtChange,
}: NoticeDeliveryFieldsProps) {
  return (
    <>
      <FormGroup title="누르면 이동할 화면">
        <Dropdown
          label="누르면 이동할 화면"
          className="w-full"
          options={SCREEN_OPTIONS}
          value={screen}
          onChange={onScreenChange}
        />
        {screen === "NOTICE" && (
          <TextField
            label="공지사항 주소"
            isLabelHidden
            aria-required
            placeholder="https://"
            maxLength={500}
            value={url}
            error={urlError}
            onChange={(event) => onUrlChange(event.target.value)}
          />
        )}
      </FormGroup>

      <FormGroup title="발송 시점">
        <div className="flex items-start gap-2">
          <ChipGroup
            label="발송 시점"
            size="md"
            value={timing}
            onChange={onTimingChange}
            options={[
              { value: "now", label: "즉시" },
              { value: "scheduled", label: "예약" },
            ]}
          />
          {timing === "scheduled" && (
            <ScheduleField
              value={scheduledAt}
              onChange={onScheduledAtChange}
              error={scheduledAtError}
            />
          )}
        </div>
      </FormGroup>
    </>
  );
}
