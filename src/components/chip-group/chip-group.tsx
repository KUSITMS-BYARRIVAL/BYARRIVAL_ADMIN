import { cn } from "@/lib/cn";

type ChipGroupProps<T extends string> = {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  /** 스크린리더용 그룹 이름 (예: 컨디션) */
  label: string;
};

// Figma chip: 하나만 고르는 칩 묶음
export function ChipGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: ChipGroupProps<T>) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-[9px]">
      {options.map((option) => {
        const isSelected = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isSelected}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full border border-grey-200 bg-white px-4 text-[14px]/[1.4] font-medium text-tertiary",
              isSelected &&
                "border-transparent bg-green-opacity-100 font-bold text-brand",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
