import { fireEvent, render, screen } from "@testing-library/react";

import { Calendar } from "../calendar";

function renderCalendar(onSelect = jest.fn()) {
  render(
    <Calendar
      initialMonth={new Date(2026, 10, 11)}
      isSelected={(date) => date.getDate() === 11}
      isDisabled={(date) => date.getDate() < 11}
      onSelect={onSelect}
    />,
  );
  return onSelect;
}

describe("Calendar", () => {
  it("고른 날을 표시하고 고를 수 없는 날은 막는다", () => {
    renderCalendar();
    expect(
      screen.getByRole("button", { name: "2026년 11월 11일" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(
      screen.getByRole("button", { name: "2026년 11월 10일" }),
    ).toBeDisabled();
  });

  it("날을 누르면 그 날짜로 onSelect", () => {
    const onSelect = renderCalendar();
    fireEvent.click(screen.getByRole("button", { name: "2026년 11월 20일" }));
    expect(onSelect).toHaveBeenCalledWith(new Date(2026, 10, 20));
  });

  it("‹ › 로 달을 옮긴다", () => {
    renderCalendar();
    fireEvent.click(screen.getByRole("button", { name: "다음 달" }));
    expect(screen.getByText("2026년 12월")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "이전 달" }));
    fireEvent.click(screen.getByRole("button", { name: "이전 달" }));
    expect(screen.getByText("2026년 10월")).toBeInTheDocument();
  });
});
