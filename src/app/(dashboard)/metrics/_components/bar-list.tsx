type BarListProps = {
  items: { label: string; value: number }[];
};

// Figma 푸시 유형별 클릭 · 카테고리별 담기: 이름 + 가장 큰 값 대비 막대 + 수
export function BarList({ items }: BarListProps) {
  if (items.length === 0) {
    return <p className="text-[12px] text-tertiary">아직 데이터가 없어요</p>;
  }
  const max = Math.max(...items.map((item) => item.value), 1);
  return (
    <ul className="flex flex-col gap-[9px]">
      {items.map(({ label, value }) => (
        <li key={label} className="flex items-center gap-[9px] text-[11px]">
          <span className="w-36 shrink-0 truncate text-secondary">{label}</span>
          <span className="flex flex-1 items-center gap-[7px]">
            <span
              className="h-3 rounded-[5px] bg-green-400"
              style={{ width: `${(value / max) * 100}%` }}
            />
            <span className="shrink-0 font-medium">
              {value.toLocaleString()}
            </span>
          </span>
        </li>
      ))}
    </ul>
  );
}
