import { render, screen } from "@testing-library/react";

import { Textarea } from "../textarea";

describe("Textarea", () => {
  it("라벨로 찾을 수 있고 글자 수를 n / 최대로 보여준다", () => {
    render(
      <Textarea
        label="메모"
        value="안녕"
        maxLength={100}
        onChange={jest.fn()}
      />,
    );
    expect(screen.getByLabelText("메모")).toHaveValue("안녕");
    expect(screen.getByText("2 / 100")).toBeInTheDocument();
  });

  it("error가 있으면 문구를 보여주고 입력창을 invalid로 둔다", () => {
    render(
      <Textarea
        label="메모"
        value=""
        maxLength={100}
        error="메모를 입력해주세요"
        onChange={jest.fn()}
      />,
    );
    const textarea = screen.getByLabelText("메모");
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveAccessibleDescription("메모를 입력해주세요");
  });
});
