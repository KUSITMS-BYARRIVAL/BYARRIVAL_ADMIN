import { useId, type ComponentProps } from "react";

import { cn } from "@/lib/cn";

type TextFieldProps = ComponentProps<"input"> & {
  label: string;
  /** 라벨을 화면에서 숨기고 스크린리더에만 읽힌다 (묶음 제목이 따로 있을 때) */
  isLabelHidden?: boolean;
  /** 있으면 입력창 오른쪽 안에 "글자 수 / counterMax"를 보여준다. value와 함께 쓴다 */
  counterMax?: number;
  /** 있으면 테두리를 빨갛게 하고 입력창 아래에 보여준다 */
  error?: string;
};

// Figma field: 라벨 + 입력창(+ 글자 수) + 오류 문구
export function TextField({
  label,
  isLabelHidden = false,
  counterMax,
  error,
  className,
  ...props
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const length = String(props.value ?? "").length;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className={cn(
          "text-[13px]/[1.4] font-medium text-secondary",
          isLabelHidden && "sr-only",
        )}
      >
        {label}
      </label>
      <div className="relative">
        <input
          {...props}
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-12 w-full rounded-[12px] border border-grey-200 bg-white px-3.5 text-[14px]/[1.4] outline-hidden focus:border-grey-800",
            counterMax !== undefined && "pr-20",
            error && "border-red-500 focus:border-red-500",
          )}
        />
        {counterMax !== undefined && (
          <span
            aria-hidden
            className={cn(
              "absolute top-1/2 right-3.5 -translate-y-1/2 text-[12px] text-tertiary",
              length > counterMax && "text-danger",
            )}
          >
            {length} / {counterMax}
          </span>
        )}
      </div>
      {error && (
        // 제출 시 생기는 오류라 입력창에 포커스가 없어도 스크린리더가 읽도록 alert
        <p id={errorId} role="alert" className="text-caption1-r text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
