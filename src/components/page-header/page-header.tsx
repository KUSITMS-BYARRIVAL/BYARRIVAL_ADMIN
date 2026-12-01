type PageHeaderProps = {
  /** 위치 표시 (예: ["기사 관리", "목록"] → 기사 관리 > 목록) */
  breadcrumb: string[];
  title: string;
};

// Figma ADM 공통 헤더: 위치 표시 + 페이지 제목
export function PageHeader({ breadcrumb, title }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-[3px]">
      <p className="text-[12px]/[1.4] text-tertiary">
        {breadcrumb.join(" > ")}
      </p>
      <h1 className="text-[22px]/[1.4] font-bold text-strong">{title}</h1>
    </header>
  );
}
