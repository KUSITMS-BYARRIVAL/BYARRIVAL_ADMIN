import type { Member } from "@/types/member/member.types";

import { filterMembers } from "../filter-members";

const member = (overrides: Partial<Member>): Member => ({
  memberId: 1,
  nickname: "출근러",
  provider: "KAKAO",
  travelType: "WORKER",
  jobGroups: [],
  region: "서울 강남구",
  status: "NORMAL",
  ...overrides,
});

const MEMBERS = [
  member({ memberId: 10231, nickname: "출근러" }),
  member({ memberId: 10230, nickname: "Bus", travelType: "STUDENT" }),
  member({ memberId: 10227, nickname: "욕설닉넴", status: "RESTRICTED" }),
];
const ALL = { query: "", travelType: null, status: null };

describe("filterMembers", () => {
  it("조건이 없으면 모두 돌려준다", () => {
    expect(filterMembers(MEMBERS, ALL)).toHaveLength(3);
  });

  it("닉네임은 대소문자 · 앞뒤 공백을 무시하고 찾는다", () => {
    expect(filterMembers(MEMBERS, { ...ALL, query: " bus " })).toEqual([
      MEMBERS[1],
    ]);
  });

  it("회원번호는 #을 붙여도 찾는다", () => {
    expect(filterMembers(MEMBERS, { ...ALL, query: "#10231" })).toEqual([
      MEMBERS[0],
    ]);
  });

  it("유형 · 상태를 함께 거른다", () => {
    expect(
      filterMembers(MEMBERS, {
        ...ALL,
        travelType: "WORKER",
        status: "RESTRICTED",
      }),
    ).toEqual([MEMBERS[2]]);
  });
});
