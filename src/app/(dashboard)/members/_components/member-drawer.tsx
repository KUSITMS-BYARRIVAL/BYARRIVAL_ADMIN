"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import closeIcon from "@/assets/images/close.svg";
import { Button } from "@/components/button/button";
import { ErrorState } from "@/components/error-state/error-state";
import { Skeleton } from "@/components/skeleton/skeleton";
import { useGetMember } from "@/hooks/queries/use-get-member";
import type { Member, Restriction } from "@/types/member/member.types";
import { formatDateTime } from "@/utils/format-date-time";

import { MemberInfo } from "./member-info";

type MemberDrawerProps = {
  /** 목록의 행 (상세를 불러오는 동안 제목에 쓴다) */
  member: Member;
  onClose: () => void;
  onRestrict: () => void;
  onRelease: () => void;
  isReleasing: boolean;
};

// 목록은 그대로 보이는 오른쪽 패널. Esc · ✕로 닫고, 닫히면 연 곳으로 포커스를 되돌린다
export function MemberDrawer({
  member,
  onClose,
  onRestrict,
  onRelease,
  isReleasing,
}: MemberDrawerProps) {
  const detail = useGetMember(member.memberId);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    function handleKeyDown(event: KeyboardEvent) {
      // 모달(이용 제한)이 열려 있으면 모달이 Esc를 받는다
      if (
        event.key === "Escape" &&
        !document.querySelector('[aria-modal="true"]')
      )
        onCloseRef.current();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // 드로어 안(✕ · Esc)에서 닫혀 포커스를 잃었을 때만 되돌린다. 검색 입력 등으로 닫히면 그 자리를 유지
      const isFocusLost =
        !document.activeElement || document.activeElement === document.body;
      if (isFocusLost && opener?.isConnected) opener.focus();
    };
  }, []);

  // 다른 회원을 열거나 제한 · 해제로 버튼이 바뀌면(누른 버튼이 사라짐) 제목으로 포커스를 옮겨 새 내용을 읽힌다
  useEffect(() => {
    headingRef.current?.focus();
  }, [member.memberId, member.status]);

  return (
    <aside
      aria-labelledby="member-drawer-title"
      aria-busy={detail.isPending}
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

      {detail.isPending ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 7 }, (_, index) => (
            <Skeleton key={index} className="h-6 w-full" />
          ))}
        </div>
      ) : detail.isError ? (
        <ErrorState onRetry={() => detail.refetch()} />
      ) : (
        <>
          <MemberInfo member={detail.data} />
          <section className="flex flex-col gap-2.5 pt-2">
            <h3 className="text-[14px]/[1.4] font-bold text-strong">
              운영 조치
            </h3>
            {detail.data.status === "RESTRICTED" ? (
              <>
                <p className="text-[13px]/[1.4] text-danger">
                  이용 제한 중 · {restrictionUntil(detail.data.restriction)}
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
              <Button
                variant="danger-weak"
                className="w-full"
                onClick={onRestrict}
              >
                이용 제한
              </Button>
            )}
            <p className="text-[12px]/[1.4] text-tertiary">
              사유는 필수 입력이고, 조치 이력은 회원별로 남아요.
            </p>
          </section>
        </>
      )}
    </aside>
  );
}

function restrictionUntil(restriction: Restriction | null) {
  if (!restriction?.endsAt) return "영구";
  return `${formatDateTime(restriction.endsAt, "date")}까지`;
}
