import { cn } from "@/lib/cn";

type EmptyStateProps = {
  title: string;
  description?: string;
  className?: string;
};

// Figma 데이터 없음: 가운데 회색 안내 문구
export function EmptyState({ title, description, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 py-6 text-center text-tertiary",
        className,
      )}
    >
      <p className="text-[13px]">{title}</p>
      {description && <p className="text-[11px]">{description}</p>}
    </div>
  );
}
