import { render, screen } from "@testing-library/react";

import { Card } from "../card";

describe("Card", () => {
  it("제목 · 설명 · 오른쪽 버튼과 내용을 보여준다", () => {
    render(
      <Card
        title="컨디션 선택 비율"
        description="마지막에 고른 값 기준"
        action={<button type="button">ⓘ</button>}
      >
        내용
      </Card>,
    );
    expect(
      screen.getByRole("heading", { name: "컨디션 선택 비율" }),
    ).toBeInTheDocument();
    expect(screen.getByText("마지막에 고른 값 기준")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ⓘ" })).toBeInTheDocument();
    expect(screen.getByText("내용")).toBeInTheDocument();
  });

  it("제목이 없으면 머리말 없이 내용만 보여준다", () => {
    render(<Card>내용</Card>);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getByText("내용")).toBeInTheDocument();
  });
});
