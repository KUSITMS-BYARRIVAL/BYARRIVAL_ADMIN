"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";

import closeIcon from "@/assets/images/close.svg";
import { Badge } from "@/components/badge/badge";
import { Button } from "@/components/button/button";
import type { MemberDetail } from "@/types/member/member.types";

import { PROVIDER_LABEL, TRAVEL_TYPE_LABEL } from "../_constants";

type MemberDrawerProps = {
  member: MemberDetail;
  onClose: () => void;
  onRestrict: () => void;
  onRelease: () => void;
  isReleasing: boolean;
};

// Figma 상세 드로어: 회원 정보(읽기 전용) + 운영 조치. 목록은 그대로 보이고 Esc · ✕로 닫는다
export function MemberDrawer({
  member,
  onClose,
  onRestrict,
  onRelease,
  isReleasing,
}: MemberDrawerProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  // 다른 회원을 열면 스크린리더가 새 내용을 읽도록 제목으로 포커스를 옮긴다
  useEffect(() => {
    headingRef.current?.focus();
  }, [member.memberId]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      // 모달(이용 제한)이 열려 있으면 모달이 먼저 Esc를 받는다
      if (
        event.key === "Escape" &&
        !document.querySelector('[aria-modal="true"]')
      )
        onCloseRef.current();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isRestricted = member.status === "RESTRICTED";

  return (
    <aside
      aria-labelledby="member-drawer-title"
      className="fixed top-0 right-0 z-30 flex h-screen w-[400px] flex-col gap-5 overflow-y-auto border-l border-grey-200 bg-white p-7"
    >
      <header className="flex items-center justify-between">
        <div className="flex flex-col gap-0.5">
          <h2
            id="member-drawer-title"
            ref={headingRef}
            tabIndex={-1}
            className="text-[20px]/[1.4] font-bold text-strong outline-hidden"
          >
            {member.nickname}
          </h2>
          <p className="text-[13px]/[1.4] text-tertiary">#{member.memberId}</p>
        </div>
        <button type="button" aria-label="닫기" onClick={onClose}>
          <Image src={closeIcon} alt="" width={20} height={20} />
        </button>
      </header>

      <dl className="flex flex-col divide-y divide-grey-200">
        <InfoRow label="가입">
          {PROVIDER_LABEL[member.provider]} · {member.joinedAt}
        </InfoRow>
        <InfoRow label="최근 탑승">{member.lastRideAt ?? "–"}</InfoRow>
        <InfoRow label="유형 / 이동 시간">
          {TRAVEL_TYPE_LABEL[member.travelType]} / {member.travelMinutes}분
        </InfoRow>
        <InfoRow label="직군">{member.jobGroups.join(", ")}</InfoRow>
        <InfoRow label="근무 지역">{member.region}</InfoRow>
        <InfoRow label="관심 분야">
          <span className="flex flex-wrap justify-end gap-1.5">
            {member.interests.map((interest) => (
              <Badge key={interest} className="h-7 font-medium">
                {interest}
              </Badge>
            ))}
          </span>
        </InfoRow>
        <InfoRow label="연속 기록">
          {member.streak.current}일 (최장 {member.streak.longest}일)
        </InfoRow>
      </dl>

      <section className="flex flex-col gap-2.5 pt-2">
        <h3 className="text-[14px]/[1.4] font-bold text-strong">운영 조치</h3>
        {isRestricted ? (
          <>
            <p className="text-[13px]/[1.4] text-danger">
              이용 제한 중 ·{" "}
              {member.restrictionEndsAt
                ? `${member.restrictionEndsAt}까지`
                : "영구"}
            </p>
            <Button
              variant="weak"
              className="w-full"
              isLoading={isReleasing}
              onClick={onRelease}
            >
              이용 제한 해제
            </Button>
          </>
        ) : (
          <Button variant="danger-weak" className="w-full" onClick={onRestrict}>
            이용 제한
          </Button>
        )}
        <p className="text-[12px]/[1.4] text-tertiary">
          사유는 필수 입력이고, 조치 이력은 회원별로 남아요.
        </p>
      </section>
    </aside>
  );
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-[13px]">
      <dt className="shrink-0 text-[13px]/[1.4] text-tertiary">{label}</dt>
      <dd className="text-right text-[14px]/[1.4] font-medium text-strong">
        {children}
      </dd>
    </div>
  );
}
