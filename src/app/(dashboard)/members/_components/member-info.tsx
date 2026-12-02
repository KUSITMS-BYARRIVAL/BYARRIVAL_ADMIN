import type { ReactNode } from "react";

import { Badge } from "@/components/badge/badge";
import type { MemberDetail } from "@/types/member/member.types";
import { formatDateTime } from "@/utils/format-date-time";

import { PROVIDER_LABEL, TRAVEL_TYPE_LABEL } from "../_constants";

// 드로어의 읽기 전용 회원 정보 (라벨 · 값 줄)
export function MemberInfo({ member }: { member: MemberDetail }) {
  return (
    <dl className="flex flex-col divide-y divide-grey-200">
      <InfoRow label="가입">
        {PROVIDER_LABEL[member.provider]} ·{" "}
        {formatDateTime(member.joinedAt, "date")}
      </InfoRow>
      <InfoRow label="최근 탑승">
        {member.lastRideAt ? formatDateTime(member.lastRideAt) : "–"}
      </InfoRow>
      <InfoRow label="유형 / 이동 시간">
        {TRAVEL_TYPE_LABEL[member.travelType]} /{" "}
        {member.defaultCommuteMinutes === null
          ? "–"
          : `${member.defaultCommuteMinutes}분`}
      </InfoRow>
      <InfoRow label="직군">{member.jobGroup?.name ?? "–"}</InfoRow>
      <InfoRow label="근무 지역">
        {member.region
          ? `${member.region.sidoName} ${member.region.sigunguName}`
          : "–"}
      </InfoRow>
      <InfoRow label="관심 분야">
        <span className="flex flex-wrap justify-end gap-1.5">
          {member.interestCategories.map((interest) => (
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
