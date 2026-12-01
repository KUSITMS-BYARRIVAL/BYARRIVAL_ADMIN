import { render, screen } from "@testing-library/react";

import { ProgressBar } from "../progress-bar";

describe("ProgressBar", () => {
  it.each([
    [38, "38"],
    [-5, "0"],
    [130, "100"],
  ])("%i는 aria-valuenow %s로 표시한다", (value, expected) => {
    render(<ProgressBar value={value} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute(
      "aria-valuenow",
      expected,
    );
  });
});
