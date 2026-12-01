type CollectingNoticeProps = {
  /** 표본이 부족해 "–"로 보이는 지표 이름들 */
  metrics: string[];
};

// Figma 데이터 집계중: 표본 30명 미만인 비율 지표 안내
export function CollectingNotice({ metrics }: CollectingNoticeProps) {
  return (
    <div className="flex flex-col gap-[7px] rounded-md border border-grey-200 bg-white px-[19px] py-[17px]">
      <p className="text-[14px] font-bold">데이터를 모으는 중이에요</p>
      <ul className="text-[12px] text-secondary">
        {metrics.map((metric) => (
          <li key={metric}>{metric} –</li>
        ))}
      </ul>
      <p className="text-[11px] text-tertiary">
        표본이 쌓이면 자동으로 표시돼요
      </p>
    </div>
  );
}
