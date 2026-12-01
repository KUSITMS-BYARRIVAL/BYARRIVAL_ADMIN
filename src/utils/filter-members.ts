import type {
  Member,
  MemberStatus,
  TravelType,
} from "@/types/member/member.types";

export type MemberFilter = {
  /** 닉네임 또는 회원번호에 포함되는 글자 (앞뒤 공백 · # 무시) */
  query: string;
  /** null이면 전체 */
  travelType: TravelType | null;
  status: MemberStatus | null;
};

export function filterMembers<T extends Member>(
  members: T[],
  filter: MemberFilter,
) {
  const query = filter.query.trim().replace(/^#/, "").toLowerCase();
  return members.filter(
    (member) =>
      (!query ||
        member.nickname.toLowerCase().includes(query) ||
        String(member.memberId).includes(query)) &&
      (!filter.travelType || member.travelType === filter.travelType) &&
      (!filter.status || member.status === filter.status),
  );
}
