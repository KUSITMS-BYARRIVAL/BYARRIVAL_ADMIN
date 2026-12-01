import { render, screen } from "@testing-library/react";

import { Badge } from "../badge";

describe("Badge", () => {
  it("내용을 보여준다", () => {
    render(<Badge tone="danger">오류</Badge>);
    expect(screen.getByText("오류")).toBeInTheDocument();
  });
});
