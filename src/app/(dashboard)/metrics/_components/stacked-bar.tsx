type Segment = { label: string; percent: number; className: string };

type StackedBarProps = {
  label: string;
  segments: Segment[];
};

// Figma 알림 권한 결과: 허용 · 거부 · 건너뜀을 한 막대에 쌓고 아래에 비율 문구
export function StackedBar({ label, segments }: StackedBarProps) {
  const caption = segments
    .map((segment) => `${segment.label} ${segment.percent}%`)
    .join(" · ");
  return (
    <div className="flex flex-col gap-[5px]">
      <p className="text-[11px] text-secondary">{label}</p>
      <div
        role="img"
        aria-label={`${label}: ${caption}`}
        className="flex h-4 overflow-hidden rounded-[5px]"
      >
        {segments.map((segment) => (
          <div
            key={segment.label}
            className={segment.className}
            style={{ width: `${segment.percent}%` }}
          />
        ))}
      </div>
      <p className="text-[10px] text-tertiary">{caption}</p>
    </div>
  );
}
