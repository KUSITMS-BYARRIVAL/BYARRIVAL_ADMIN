import { fireEvent, render, screen } from "@testing-library/react";

import { Pagination, pageWindow } from "../pagination";

describe("Pagination", () => {
  it("현재 페이지를 표시하고 번호를 누르면 onChange를 호출한다", () => {
    const onChange = jest.fn();
    render(<Pagination page={2} totalPages={3} onChange={onChange} />);
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    fireEvent.click(screen.getByRole("button", { name: "3" }));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("첫 페이지에서는 이전, 마지막 페이지에서는 다음을 막는다", () => {
    const { rerender } = render(
      <Pagination page={1} totalPages={3} onChange={jest.fn()} />,
    );
    expect(screen.getByRole("button", { name: "이전 페이지" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "다음 페이지" })).toBeEnabled();

    rerender(<Pagination page={3} totalPages={3} onChange={jest.fn()} />);
    expect(screen.getByRole("button", { name: "다음 페이지" })).toBeDisabled();
  });
});

describe("pageWindow", () => {
  it("현재 페이지를 가운데에 둔다", () => {
    expect(pageWindow(7, 13)).toEqual([5, 6, 7, 8, 9]);
  });

  it("처음 · 끝에서는 밀리지 않는다", () => {
    expect(pageWindow(1, 13)).toEqual([1, 2, 3, 4, 5]);
    expect(pageWindow(13, 13)).toEqual([9, 10, 11, 12, 13]);
  });

  it("페이지가 5개보다 적으면 있는 만큼만", () => {
    expect(pageWindow(2, 3)).toEqual([1, 2, 3]);
  });
});
