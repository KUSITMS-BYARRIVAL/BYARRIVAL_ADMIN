// Figma toast: 화면 아래 가운데 검은 알약. message가 없으면 그리지 않는다
export function Toast({ message }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed bottom-10 left-1/2 z-50 -translate-x-1/2"
    >
      {message && (
        <p className="rounded-full bg-grey-800 px-7 py-3.5 text-[13px]/[1.4] font-bold text-on-fill-default shadow-[0_3.5px_9px_rgba(0,0,0,0.12)]">
          {message}
        </p>
      )}
    </div>
  );
}
