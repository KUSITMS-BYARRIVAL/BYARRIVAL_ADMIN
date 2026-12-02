import { fireEvent, render, screen } from "@testing-library/react";

import { TextField } from "../text-field";

describe("TextField", () => {
  it("라벨로 입력창을 찾을 수 있고 입력하면 onChange가 불린다", () => {
    const onChange = jest.fn();
    render(<TextField label="이메일" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("이메일"), {
      target: { value: "ops@dochak.kr" },
    });
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("error가 있으면 문구를 보여주고 입력창 설명으로 연결한다", () => {
    render(<TextField label="이메일" error="이메일 형식을 확인해주세요" />);
    const input = screen.getByLabelText("이메일");
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("이메일 형식을 확인해주세요");
    expect(screen.getByRole("alert")).toHaveTextContent(
      "이메일 형식을 확인해주세요",
    );
  });

  it("error가 없으면 문구가 없고 invalid가 아니다", () => {
    render(<TextField label="이메일" />);
    const input = screen.getByLabelText("이메일");
    expect(input).toBeValid();
    expect(input).not.toHaveAccessibleDescription();
  });

  it("counterMax가 있으면 글자 수를 보여주고, 라벨을 숨겨도 이름으로 찾을 수 있다", () => {
    render(
      <TextField
        label="제목"
        isLabelHidden
        counterMax={20}
        value="도착까지 이용 안내"
        onChange={() => {}}
      />,
    );
    expect(screen.getByRole("textbox", { name: "제목" })).toBeInTheDocument();
    expect(screen.getByText("10 / 20")).toBeInTheDocument();
  });
});
