import { render, screen } from "@testing-library/react";

import { ProgressBar } from "../progress-bar";

describe("ProgressBar", () => {
  it.each([
    [38, "38"],
    [-5, "0"],
    [130, "100"],
  ])("%i는 aria-valuenow %s로 표시한다", (value, expected) => {
    render(<ProgressBar value={value} label="맑음" />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      expected,
    );
  });

  it("이름으로 막대를 구분할 수 있다", () => {
    render(
      <>
        <ProgressBar value={38} label="맑음" />
        <ProgressBar value={12} label="비" />
      </>,
    );
    expect(screen.getByRole("progressbar", { name: "비" })).toHaveAttribute(
      "aria-valuenow",
      "12",
    );
  });
});
