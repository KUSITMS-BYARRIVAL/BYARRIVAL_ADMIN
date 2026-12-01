import { fireEvent, render, screen } from "@testing-library/react";

import { SearchField } from "../search-field";

describe("SearchField", () => {
  it("이름으로 찾을 수 있고 입력하면 onChange가 불린다", () => {
    const onChange = jest.fn();
    render(<SearchField label="기사 제목 검색" onChange={onChange} />);
    fireEvent.change(
      screen.getByRole("searchbox", { name: "기사 제목 검색" }),
      {
        target: { value: "금리" },
      },
    );
    expect(onChange).toHaveBeenCalledTimes(1);
  });
});
