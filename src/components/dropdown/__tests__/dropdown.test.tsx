import { fireEvent, render, screen } from "@testing-library/react";

import { Dropdown } from "../dropdown";

const OPTIONS = [
  { value: "7", label: "최근 7일" },
  { value: "30", label: "최근 30일" },
];

function renderDropdown(onChange = jest.fn()) {
  render(
    <Dropdown label="기간" options={OPTIONS} value="30" onChange={onChange} />,
  );
  return {
    onChange,
    field: screen.getByRole("button", { name: "기간 최근 30일" }),
  };
}

describe("Dropdown", () => {
  it("이름과 고른 값을 함께 읽히고, 누르면 목록이 열리며 고른 항목으로 포커스가 간다", () => {
    const { field } = renderDropdown();
    expect(screen.queryByRole("list")).not.toBeInTheDocument();

    fireEvent.click(field);
    expect(field).toHaveAttribute("aria-expanded", "true");
    const selected = screen.getByRole("button", { name: "최근 30일" });
    expect(selected).toHaveAttribute("aria-pressed", "true");
    expect(selected).toHaveFocus();
  });

  it("항목을 고르면 onChange를 호출하고 닫히며 필드로 포커스가 돌아온다", () => {
    const { field, onChange } = renderDropdown();
    fireEvent.click(field);
    fireEvent.click(screen.getByRole("button", { name: "최근 7일" }));
    expect(onChange).toHaveBeenCalledWith("7");
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(field).toHaveFocus();
  });

  it("바깥을 누르면 닫힌다", () => {
    const { field } = renderDropdown();
    fireEvent.click(field);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("Esc를 누르면 닫히고 필드로 포커스가 돌아온다", () => {
    const { field } = renderDropdown();
    fireEvent.click(field);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(field).toHaveFocus();
  });
});
