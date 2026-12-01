import type { ArticleSteps, StepState } from "@/types/article/article.types";

import { StepDot } from "./step-dot";

const STEPS: { key: keyof ArticleSteps; label: string }[] = [
  { key: "collect", label: "수집" },
  { key: "summary", label: "요약" },
  { key: "quiz", label: "퀴즈" },
];

const SUFFIX: Record<StepState, string> = {
  done: "",
  failed: " 실패",
  pending: " 대기",
};

// Figma 처리 상태 (수집 · 요약 · 퀴즈): 점 + 단계 이름, 실패 · 대기면 이름 뒤에 붙인다
export function ProcessStatus({ steps }: { steps: ArticleSteps }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {STEPS.map(({ key, label }) => (
        <li
          key={key}
          className="flex items-center gap-1 text-[12px] text-secondary"
        >
          <StepDot state={steps[key]} />
          {label}
          {SUFFIX[steps[key]]}
        </li>
      ))}
    </ul>
  );
}

// 표 아래 범례
export function ProcessLegend() {
  return (
    <ul className="flex items-center gap-2 text-[12px] text-tertiary">
      <li className="flex items-center gap-1">
        <StepDot state="done" />
        정상
      </li>
      <li className="flex items-center gap-1">
        <StepDot state="failed" />
        실패
      </li>
      <li className="flex items-center gap-1">
        <StepDot state="pending" />
        대기 (앞 단계 미완료)
      </li>
    </ul>
  );
}
