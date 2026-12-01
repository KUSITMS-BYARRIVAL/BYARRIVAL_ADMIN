import { fireEvent, render, screen } from "@testing-library/react";

import { ChipGroup } from "../chip-group";

const OPTIONS = [
  { value: "all", label: "전체" },
  { value: "rain", label: "비" },
];

describe("ChipGroup", () => {
  it("고른 칩만 선택 상태로 보여준다", () => {
    render(
      <ChipGroup
        label="컨디션"
        options={OPTIONS}
        value="all"
        onChange={jest.fn()}
      />,
    );
    expect(screen.getByRole("radio", { name: "전체" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "비" })).not.toBeChecked();
  });

  it("칩을 누르면 그 값으로 onChange를 호출한다", () => {
    const onChange = jest.fn();
    render(
      <ChipGroup
        label="컨디션"
        options={OPTIONS}
        value="all"
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("radio", { name: "비" }));
    expect(onChange).toHaveBeenCalledWith("rain");
  });

  it("Tab은 고른 칩에만 멈추고, 방향키로 옆 칩을 고르며 포커스를 옮긴다", () => {
    const onChange = jest.fn();
    render(
      <ChipGroup
        label="컨디션"
        options={[...OPTIONS, { value: "snow", label: "눈" }]}
        value="all"
        onChange={onChange}
      />,
    );
    const all = screen.getByRole("radio", { name: "전체" });
    expect(all).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("radio", { name: "비" })).toHaveAttribute(
      "tabindex",
      "-1",
    );

    fireEvent.keyDown(all, { key: "ArrowRight" });
    expect(onChange).toHaveBeenLastCalledWith("rain");
    expect(screen.getByRole("radio", { name: "비" })).toHaveFocus();

    // 처음에서 왼쪽으로 가면 마지막 칩으로 돈다
    fireEvent.keyDown(all, { key: "ArrowLeft" });
    expect(onChange).toHaveBeenLastCalledWith("snow");
  });
});
