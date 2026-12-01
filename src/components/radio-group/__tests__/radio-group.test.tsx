import { fireEvent, render, screen } from "@testing-library/react";

import { RadioGroup } from "../radio-group";

const OPTIONS = [
  { value: "copyright", label: "저작권·이용 허락 문제" },
  { value: "correction", label: "오보·정정 필요" },
  { value: "other", label: "기타" },
];

describe("RadioGroup", () => {
  it("아무것도 안 골랐으면 첫 항목에서만 Tab이 멈추고, 누르면 onChange", () => {
    const onChange = jest.fn();
    render(
      <RadioGroup
        label="숨김 사유"
        options={OPTIONS}
        value={null}
        onChange={onChange}
      />,
    );
    const [first, second] = screen.getAllByRole("radio");
    expect(first).toHaveAttribute("tabindex", "0");
    expect(second).toHaveAttribute("tabindex", "-1");

    fireEvent.click(screen.getByRole("radio", { name: "기타" }));
    expect(onChange).toHaveBeenCalledWith("other");
  });

  it("방향키로 옆 항목을 고르며 포커스를 옮긴다 (끝에서 처음으로)", () => {
    const onChange = jest.fn();
    render(
      <RadioGroup
        label="숨김 사유"
        options={OPTIONS}
        value="other"
        onChange={onChange}
      />,
    );
    const other = screen.getByRole("radio", { name: "기타" });
    expect(other).toBeChecked();

    fireEvent.keyDown(other, { key: "ArrowDown" });
    expect(onChange).toHaveBeenLastCalledWith("copyright");
    expect(
      screen.getByRole("radio", { name: "저작권·이용 허락 문제" }),
    ).toHaveFocus();
  });
});
