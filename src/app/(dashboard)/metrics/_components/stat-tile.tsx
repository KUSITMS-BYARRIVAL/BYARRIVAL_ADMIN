import { ProgressBar } from "@/components/progress-bar/progress-bar";

type StatTileProps = {
  label: string;
  value: string;
  /** 있으면 값 아래 막대 (0 ~ 100) */
  progress?: number;
  /** 값 아래 회색 보조 문구 (예: 스몰토크 저장 604 별도) */
  note?: string;
};

// Figma stat · tile: 회색 바탕 작은 지표 (컨디션별 완주율 · 콘텐츠 반응 등)
export function StatTile({ label, value, progress, note }: StatTileProps) {
  return (
    <div className="flex flex-1 flex-col gap-[5px] rounded-md bg-grey-100 px-[19px] py-[17px]">
      <p className="text-[12px] text-secondary">{label}</p>
      <p className="text-[22px] leading-tight font-bold">{value}</p>
      {progress !== undefined && (
        <ProgressBar
          value={progress}
          label={label}
          className="h-[9px] bg-grey-200"
        />
      )}
      {note && <p className="text-[10px] text-tertiary">{note}</p>}
    </div>
  );
}
