import { render, screen } from "@testing-library/react";

import { EmptyState } from "../empty-state";

describe("EmptyState", () => {
  it("제목과 설명을 보여준다", () => {
    render(
      <EmptyState
        title="이 기간에 쌓인 데이터가 없어요"
        description="기간을 넓혀서 확인해 보세요"
      />,
    );
    expect(
      screen.getByText("이 기간에 쌓인 데이터가 없어요"),
    ).toBeInTheDocument();
    expect(screen.getByText("기간을 넓혀서 확인해 보세요")).toBeInTheDocument();
  });
});
