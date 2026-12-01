import { Badge } from "@/components/badge/badge";
import { Card } from "@/components/card/card";
import { EmptyState } from "@/components/empty-state/empty-state";

// Figma AI 요약: 한 줄 요약 + 번호 붙은 3줄 요약 (읽기 전용)
export function SummaryCard({
  oneLine,
  lines,
}: {
  oneLine: string | null;
  lines: string[] | null;
}) {
  return (
    <Card
      title="AI 요약"
      action={
        <Badge tone="subtle" size="sm" className="ml-1">
          자동 생성 · 읽기 전용
        </Badge>
      }
      className="gap-4 p-6"
    >
      {lines?.length ? (
        <>
          <div className="flex items-center gap-3">
            <Badge tone="subtle" size="sm">
              한 줄 요약
            </Badge>
            <p className="text-[12px]/[1.4] font-bold text-green-700">
              {oneLine}
            </p>
          </div>
          <Badge tone="subtle" size="sm" className="self-start">
            3줄 요약
          </Badge>
          <ol className="flex flex-col gap-3">
            {lines.map((line, index) => (
              <li key={line} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-[12px] font-bold text-green-700">
                  {index + 1}
                </span>
                <span className="text-[15px]/[1.4] font-medium">{line}</span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <EmptyState
          title="요약이 아직 없어요"
          description="요약 생성에 실패했거나 앞 단계가 끝나지 않았어요"
        />
      )}
    </Card>
  );
}
