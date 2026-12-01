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
  return { onChange, field: screen.getByRole("button", { name: "기간" }) };
}

describe("Dropdown", () => {
  it("고른 값을 보여주고 누르면 목록이 열린다", () => {
    const { field } = renderDropdown();
    expect(field).toHaveTextContent("최근 30일");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(field);
    expect(field).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("option", { name: "최근 30일" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
  });

  it("항목을 고르면 onChange를 호출하고 닫힌다", () => {
    const { field, onChange } = renderDropdown();
    fireEvent.click(field);
    fireEvent.click(screen.getByRole("option", { name: "최근 7일" }));
    expect(onChange).toHaveBeenCalledWith("7");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("바깥을 누르면 닫힌다", () => {
    const { field } = renderDropdown();
    fireEvent.click(field);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("Esc를 누르면 닫힌다", () => {
    const { field } = renderDropdown();
    fireEvent.click(field);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });
});
