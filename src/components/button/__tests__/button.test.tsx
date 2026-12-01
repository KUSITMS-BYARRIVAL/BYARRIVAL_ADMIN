import { fireEvent, render, screen } from "@testing-library/react";

import { Button } from "../button";

describe("Button", () => {
  it("누르면 onClick을 호출한다", () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>로그인</Button>);
    fireEvent.click(screen.getByRole("button", { name: "로그인" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("disabled면 눌러도 onClick을 호출하지 않는다", () => {
    const onClick = jest.fn();
    render(
      <Button disabled onClick={onClick}>
        로그인
      </Button>,
    );
    const button = screen.getByRole("button", { name: "로그인" });
    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("isLoading이면 비활성이고 눌러도 onClick을 호출하지 않는다", () => {
    const onClick = jest.fn();
    render(
      <Button isLoading onClick={onClick}>
        로그인
      </Button>,
    );
    const button = screen.getByRole("button", { name: "로그인" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("weak 버튼도 누르면 onClick을 호출한다", () => {
    const onClick = jest.fn();
    render(
      <Button variant="weak" onClick={onClick}>
        다시 시도
      </Button>,
    );
    fireEvent.click(screen.getByRole("button", { name: "다시 시도" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it.each(["danger", "danger-weak"] as const)(
    "%s · sm 버튼도 누르면 onClick, 로딩 중엔 비활성",
    (variant) => {
      const onClick = jest.fn();
      const { rerender } = render(
        <Button variant={variant} size="sm" onClick={onClick}>
          숨기기
        </Button>,
      );
      const button = screen.getByRole("button", { name: "숨기기" });
      fireEvent.click(button);
      expect(onClick).toHaveBeenCalledTimes(1);
      rerender(
        <Button variant={variant} size="sm" isLoading onClick={onClick}>
          숨기기
        </Button>,
      );
      expect(button).toBeDisabled();
    },
  );
});
