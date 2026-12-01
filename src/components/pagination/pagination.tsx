import { cn } from "@/lib/cn";

type PaginationProps = {
  /** 1부터 시작 */
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

/** 한 번에 보여줄 페이지 번호 수 */
const WINDOW = 5;

// 현재 페이지를 가운데에 두되 처음 · 끝에서는 밀리지 않게 번호 묶음을 정한다
export function pageWindow(page: number, totalPages: number) {
  const size = Math.min(WINDOW, totalPages);
  const start = Math.min(
    Math.max(1, page - Math.floor(WINDOW / 2)),
    totalPages - size + 1,
  );
  return Array.from({ length: size }, (_, index) => start + index);
}

const ITEM =
  "flex size-9 items-center justify-center rounded-full border border-grey-200 bg-white text-[13px] font-bold text-secondary disabled:text-grey-300";

// Figma pager: ‹ 1 2 3 ›. 첫 · 마지막 페이지에서는 이전 · 다음을 막는다
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  return (
    <nav aria-label="페이지" className="flex items-center gap-1.5">
      <button
        type="button"
        aria-label="이전 페이지"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className={ITEM}
      >
        ‹
      </button>
      {pageWindow(page, totalPages).map((number) => {
        const isCurrent = number === page;
        return (
          <button
            key={number}
            type="button"
            aria-current={isCurrent ? "page" : undefined}
            onClick={() => onChange(number)}
            className={cn(
              ITEM,
              isCurrent &&
                "border-transparent bg-btn-neutral text-on-fill-default",
            )}
          >
            {number}
          </button>
        );
      })}
      <button
        type="button"
        aria-label="다음 페이지"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className={ITEM}
      >
        ›
      </button>
    </nav>
  );
}
