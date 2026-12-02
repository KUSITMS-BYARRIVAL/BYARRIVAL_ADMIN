// 알림 API 연결 전 퍼블리싱용 목데이터 (Figma ADM-S06 · S06-2 값). API를 붙이면 이 파일을 지운다
import type { SendHistory } from "@/types/notice/notice.types";

/** 발송 확인 Alert의 받을 사람 수 */
export const RECIPIENT_COUNT = 3412;

export const SEND_HISTORY: SendHistory[] = [
  {
    id: "1",
    kind: "EVENT",
    title: "(광고) 출근길 챌린지",
    sentAt: "2026-11-12T09:00:00+09:00",
    status: "SCHEDULED",
    successCount: null,
    failureCount: null,
  },
  {
    id: "2",
    kind: "NOTICE",
    title: "도착까지 이용 안내",
    sentAt: "2026-11-10T20:00:00+09:00",
    status: "COMPLETED",
    successCount: 3380,
    failureCount: 32,
  },
  {
    id: "3",
    kind: "AUTO",
    title: "오늘의 노선 준비",
    sentAt: "2026-11-10T07:50:00+09:00",
    status: "COMPLETED",
    successCount: 1204,
    failureCount: 3,
  },
  {
    id: "4",
    kind: "NOTICE",
    title: "서비스 점검 안내",
    sentAt: "2026-11-09T20:00:00+09:00",
    status: "COMPLETED",
    successCount: 3398,
    failureCount: 14,
  },
  {
    id: "5",
    kind: "AUTO",
    title: "오늘의 스몰토크",
    sentAt: "2026-11-09T16:00:00+09:00",
    status: "COMPLETED",
    successCount: 2871,
    failureCount: 12,
  },
  {
    id: "6",
    kind: "EVENT",
    title: "(광고) 친구 초대 이벤트",
    sentAt: "2026-11-08T12:00:00+09:00",
    status: "FAILED",
    successCount: 0,
    failureCount: 3412,
  },
  {
    id: "7",
    kind: "AUTO",
    title: "직군·지역 인기 기사",
    sentAt: "2026-11-08T08:20:00+09:00",
    status: "COMPLETED",
    successCount: 640,
    failureCount: 1,
  },
];
