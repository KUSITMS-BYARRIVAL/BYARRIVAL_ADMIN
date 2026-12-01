import { Badge } from "@/components/badge/badge";
import { Card } from "@/components/card/card";
import { EmptyState } from "@/components/empty-state/empty-state";
import { cn } from "@/lib/cn";
import type { ArticleQuiz } from "@/types/article/article.types";

const MARKS = ["①", "②", "③", "④"];

// Figma 자동 생성 퀴즈: 문항 · 보기, 정답 보기를 초록으로 표시 (읽기 전용)
export function QuizCard({ quiz }: { quiz: ArticleQuiz | null }) {
  return (
    <Card
      title="자동 생성 퀴즈"
      action={
        <Badge tone="subtle" size="sm" className="ml-1">
          1문항 · 읽기 전용
        </Badge>
      }
      className="gap-4 p-6"
    >
      {quiz ? (
        <>
          <p className="text-[15px]/[1.4] font-bold text-strong">
            {quiz.question}
          </p>
          <ul className="flex flex-col gap-2">
            {quiz.choices.map((choice, index) => {
              const isAnswer = choice.seq === quiz.answerSeq;
              return (
                <li
                  key={choice.seq}
                  className={cn(
                    "flex h-11 items-center justify-between rounded-[12px] border border-grey-200 px-4 text-[14px]/[1.4] font-medium text-secondary",
                    isAnswer &&
                      "border-green-500 bg-green-50 font-bold text-brand",
                  )}
                >
                  {MARKS[index]} {choice.content}
                  {isAnswer && (
                    <Badge tone="solid" size="sm">
                      정답
                    </Badge>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <EmptyState
          title="퀴즈가 아직 없어요"
          description="퀴즈 생성에 실패했거나 앞 단계가 끝나지 않았어요"
        />
      )}
    </Card>
  );
}
