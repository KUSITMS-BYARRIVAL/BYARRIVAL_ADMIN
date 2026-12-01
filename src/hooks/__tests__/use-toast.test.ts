import { act, renderHook } from "@testing-library/react";

import { TOAST_DURATION, useToast } from "../use-toast";

describe("useToast", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("showToast 후 보여주고 정해진 시간이 지나면 사라진다", () => {
    const { result } = renderHook(() => useToast());
    act(() => result.current.showToast("숨겼어요"));
    expect(result.current.message).toBe("숨겼어요");

    act(() => jest.advanceTimersByTime(TOAST_DURATION));
    expect(result.current.message).toBeUndefined();
  });

  it("연달아 부르면 마지막 토스트 기준으로 시간을 다시 센다", () => {
    const { result } = renderHook(() => useToast());
    act(() => result.current.showToast("첫 번째"));
    act(() => jest.advanceTimersByTime(TOAST_DURATION - 100));
    act(() => result.current.showToast("두 번째"));

    act(() => jest.advanceTimersByTime(200));
    expect(result.current.message).toBe("두 번째");

    act(() => jest.advanceTimersByTime(TOAST_DURATION));
    expect(result.current.message).toBeUndefined();
  });
});
