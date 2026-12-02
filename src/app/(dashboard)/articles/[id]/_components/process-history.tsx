import { Card } from "@/components/card/card";
import { cn } from "@/lib/cn";
import type { StepStatus } from "@/types/article/article.types";

import { StepDot } from "../../_components/step-dot";

// Figma 처리 이력: 수집 → 요약 생성 → 퀴즈 생성 → 노출을 세로 선으로 잇는다. 실패 단계는 빨간 점 · 빨간 글자
export type HistoryStep = {
  label: string;
  /** 예: 06:12 · 정상 */
  time: string;
  state: StepStatus;
};

export function ProcessHistory({ steps }: { steps: HistoryStep[] }) {
  return (
    <Card title="처리 이력" className="gap-4 p-6">
      <div className="relative">
        <div
          aria-hidden
          // 첫 점 가운데(10px)부터 마지막 점 가운데까지 (마지막 단계의 두 줄 높이 38px − 10px)
          className="absolute top-2.5 bottom-7 left-[5px] w-0.5 bg-green-200"
        />
        <ol className="relative flex flex-col gap-[22px]">
          {steps.map((step) => (
            <li key={`${step.label}-${step.time}`} className="flex gap-3.5">
              <StepDot state={step.state} className="mt-1 size-3" />
              <div className="flex flex-col gap-0.5">
                <p className="text-[14px]/[1.4] font-bold text-strong">
                  {step.label}
                </p>
                <p
                  className={cn(
                    "text-[12px]/[1.4] text-tertiary",
                    step.state === "FAILED" && "text-danger",
                  )}
                >
                  {step.time}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );
}
