import { render } from "@testing-library/react";

import { Skeleton } from "../skeleton";

describe("Skeleton", () => {
  it("스크린리더에서는 숨긴다 (내용이 아니라 자리 표시)", () => {
    const { container } = render(<Skeleton className="h-4 w-10" />);
    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
  });
});
