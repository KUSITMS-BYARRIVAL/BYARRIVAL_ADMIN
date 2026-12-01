// 에디터 픽 API 연결 전 퍼블리싱용 목데이터 (Figma ADM-S05 값). API를 붙이면 이 파일을 지운다
import type { Smalltalk } from "@/types/editor-pick/editor-pick.types";

/** shortcut: 작성일(11/10) 기준 고정 날짜. API 연동 때 오늘 기준으로 만들고 기본값은 내일 */
export const EXPOSURE_DATES = [
  { value: "2026-11-10", label: "11월 10일(화) 노출분" },
  { value: "2026-11-11", label: "11월 11일(수) 노출분" },
  { value: "2026-11-12", label: "11월 12일(목) 노출분" },
];

export const DEFAULT_EXPOSURE_DATE = "2026-11-11";

const NOV_11: Smalltalk[] = [
  {
    id: "1",
    situation: "엘리베이터에서",
    article: { id: "1", title: "한국은행, 기준금리 동결…하반기 불확실성" },
    message: "“금리 또 동결됐대요, 대출 이자 좀 내려갈까요?”",
    status: "visible",
    isGenerated: true,
  },
  {
    id: "2",
    situation: "점심 먹으며",
    article: { id: "2", title: "반도체 수출 두 달 연속 증가" },
    message: "“반도체 수출이 두 달째 늘었대요”",
    status: "visible",
    isGenerated: true,
  },
  {
    id: "3",
    situation: "회의 시작 전",
    article: { id: "4", title: "AI 규제안 국회 문턱 넘었다" },
    message: "“AI 규제안이 국회를 통과했대요”",
    status: "edited",
    isGenerated: true,
  },
  {
    id: "4",
    situation: "친구·동기와",
    article: { id: "6", title: "겨울철 독감 유행…예방접종 시작" },
    message: "“요즘 독감 심하다던데, 예방접종 하셨어요?”",
    status: "visible",
    isGenerated: true,
  },
  {
    id: "5",
    situation: "어색한 자리에서",
    article: { id: "8", title: "신작 영화 개봉 앞두고 논란" },
    message: "“그 영화 개봉 전부터 말이 많더라고요”",
    status: "hidden",
    isGenerated: true,
  },
];

/** 노출일별 스몰토크. 11/12는 노출 0개 화면을 보여주려고 비워 둔다 */
export const SMALLTALKS: Record<string, Smalltalk[]> = {
  "2026-11-10": NOV_11.slice(0, 3).map((item) => ({
    ...item,
    id: `10-${item.id}`,
  })),
  "2026-11-11": NOV_11,
  "2026-11-12": [],
};
