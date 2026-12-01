import { fireEvent, render, screen } from "@testing-library/react";

import { ErrorState } from "../error-state";

describe("ErrorState", () => {
  it("실패 안내를 보여주고 다시 시도를 누르면 onRetry를 호출한다", () => {
    const onRetry = jest.fn();
    render(<ErrorState onRetry={onRetry} />);
    expect(screen.getByRole("alert")).toHaveTextContent("불러오지 못했어요");
    fireEvent.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
