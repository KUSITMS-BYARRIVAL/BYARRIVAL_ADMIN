type ComingSoonCardProps = {
  title: string;
  /** 예: 앱 화면이 준비되면 표시돼요 (article_feedback, satisfaction_submit) */
  description: string;
};

// Figma 준비 중 지표: 앱에 아직 화면이 없는 이벤트
export function ComingSoonCard({ title, description }: ComingSoonCardProps) {
  return (
    <div className="flex flex-col gap-[5px] rounded-md border border-grey-500 bg-grey-100 px-[19px] py-[17px] text-tertiary">
      <p className="text-[13px] font-bold">{title}</p>
      <p className="text-[10px]">{description}</p>
    </div>
  );
}
