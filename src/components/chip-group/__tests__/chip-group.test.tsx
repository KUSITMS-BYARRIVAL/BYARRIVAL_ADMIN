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
});
