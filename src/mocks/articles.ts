// 기사 API 연결 전 퍼블리싱용 목데이터 (Figma ADM-S02 · S03 값). API를 붙이면 이 파일을 지운다
import type { Article, ArticleDetail } from "@/types/article/article.types";

export const LAST_COLLECTED = "마지막 수집 11/09 23:45 · 매일 23:45 자동 수집";

const DONE = { collect: "done", summary: "done", quiz: "done" } as const;

export const ARTICLES: Article[] = [
  {
    id: "1",
    title: "한국은행, 기준금리 동결…하반기 불확실성",
    press: "A경제",
    category: "경제·금융",
    difficulty: "HARD",
    collectedAt: "11/10 06:12",
    views: { cardAdds: 53, originViews: 45 },
    steps: DONE,
    status: "visible",
  },
  {
    id: "2",
    title: "반도체 수출 두 달 연속 증가",
    press: "B일보",
    category: "IT·기술",
    difficulty: "EASY",
    collectedAt: "11/10 06:12",
    views: { cardAdds: 41, originViews: 37 },
    steps: DONE,
    status: "visible",
  },
  {
    id: "3",
    title: "대표팀, 월드컵 예선 2연승 질주",
    press: "C스포츠",
    category: "스포츠",
    difficulty: "EASY",
    collectedAt: "11/10 06:05",
    views: { cardAdds: 38, originViews: 31 },
    steps: DONE,
    status: "visible",
  },
  {
    id: "4",
    title: "AI 규제안 국회 문턱 넘었다",
    press: "D신문",
    category: "정치·사회",
    difficulty: "HARD",
    collectedAt: "11/10 06:05",
    views: { cardAdds: 27, originViews: 24 },
    steps: DONE,
    status: "visible",
  },
  {
    id: "5",
    title: "가을 장마 끝…기온 급강하",
    press: "E방송",
    category: "과학·환경",
    difficulty: "EASY",
    collectedAt: "11/10 05:50",
    views: null,
    steps: { collect: "done", summary: "failed", quiz: "pending" },
    status: "error",
  },
  {
    id: "6",
    title: "겨울철 독감 유행…예방접종 시작",
    press: "F일보",
    category: "건강·생활",
    difficulty: "EASY",
    collectedAt: "11/10 05:50",
    views: null,
    steps: { collect: "done", summary: "done", quiz: "failed" },
    status: "error",
  },
  {
    id: "7",
    title: "(제목 없음) RSS 파싱 실패",
    press: "G뉴스",
    category: null,
    difficulty: null,
    collectedAt: "11/10 05:30",
    views: null,
    steps: { collect: "failed", summary: "pending", quiz: "pending" },
    status: "error",
  },
  {
    id: "8",
    title: "신작 영화 개봉 앞두고 논란",
    press: "B일보",
    // Figma 표에는 '연예·문화'로 적혀 있으나 카테고리 8종에 맞춰 '문화·예술'로 둔다
    category: "문화·예술",
    difficulty: "EASY",
    collectedAt: "11/09 18:20",
    views: { cardAdds: 12, originViews: 9 },
    steps: DONE,
    status: "hidden",
  },
];

/** 상세(ADM-S03). Figma에는 1번 기사만 있어 나머지는 같은 형식의 예시 문구를 쓴다 */
export function getArticleDetail(id: string): ArticleDetail | undefined {
  const article = ARTICLES.find((item) => item.id === id);
  if (!article) return undefined;

  const isFirst = article.id === "1";
  const time = article.collectedAt.split(" ")[1];
  const stepTime = (state: string) => (state === "pending" ? "–" : time);
  const stepNote = (state: string) =>
    state === "done" ? "정상" : state === "failed" ? "실패" : "대기";

  return {
    ...article,
    title: isFirst
      ? "한국은행, 기준금리 동결…“하반기 불확실성 여전”"
      : article.title,
    collectedAtFull: `2026.${article.collectedAt.replace("/", ".")}`,
    originCheckedAt: "11/10 09:00",
    originUrl: "https://example.com/news",
    // 원문 삭제(404) 예시: RSS 파싱 실패 기사
    isOriginDeleted: article.id === "7",
    summary:
      article.steps.summary === "done"
        ? {
            oneLine: isFirst
              ? "기준금리 3.50% 동결, 하반기 불확실성은 여전해요."
              : `${article.title}, 핵심만 한 줄로 정리했어요.`,
            lines: isFirst
              ? [
                  "기준금리를 연 3.50%로 세 번째 연속 동결했어요.",
                  "가계부채와 환율 변동성이 동결의 주된 이유로 꼽혀요.",
                  "시장은 연내 인하 가능성을 낮게 보고 있어요.",
                ]
              : [
                  "기사의 첫 번째 핵심 내용이에요.",
                  "기사의 두 번째 핵심 내용이에요.",
                  "기사의 세 번째 핵심 내용이에요.",
                ],
          }
        : null,
    quiz:
      article.steps.quiz === "done"
        ? isFirst
          ? {
              question: "Q. 이번 기준금리 결정은?",
              options: ["동결", "인하", "인상"],
              answerIndex: 0,
            }
          : {
              question: "Q. 기사 내용과 맞는 것은?",
              options: ["보기 1", "보기 2", "보기 3"],
              answerIndex: 1,
            }
        : null,
    history: [
      { label: "수집", state: article.steps.collect },
      { label: "요약 생성", state: article.steps.summary },
      { label: "퀴즈 생성", state: article.steps.quiz },
      {
        label: "노출",
        state: article.status === "visible" ? "done" : "pending",
      },
    ].map((step) => ({
      label: step.label,
      state: step.state,
      time: `${stepTime(step.state)} · ${stepNote(step.state)}`,
    })) as ArticleDetail["history"],
  };
}

/** API 응답을 기다리는 척 (로딩 화면 확인용) */
export function fakeRequest(ms = 800) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
