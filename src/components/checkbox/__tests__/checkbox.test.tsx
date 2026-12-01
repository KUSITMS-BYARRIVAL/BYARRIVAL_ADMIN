import { fireEvent, render, screen } from "@testing-library/react";

import { Checkbox } from "../checkbox";

describe("Checkbox", () => {
  it("checked 상태를 보여주고 누르면 반대 값으로 onChange를 호출한다", () => {
    const onChange = jest.fn();
    render(<Checkbox checked={false} onChange={onChange} label="기사 선택" />);
    const checkbox = screen.getByRole("checkbox", { name: "기사 선택" });
    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("누름이 부모(표 행 이동)로 번지지 않는다", () => {
    const onRowClick = jest.fn();
    render(
      <div onClick={onRowClick}>
        <Checkbox checked onChange={jest.fn()} label="기사 선택" />
      </div>,
    );
    const checkbox = screen.getByRole("checkbox", { name: "기사 선택" });
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(onRowClick).not.toHaveBeenCalled();
  });
});
