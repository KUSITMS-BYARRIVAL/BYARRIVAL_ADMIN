import { render, screen } from "@testing-library/react";

import { Toast } from "../toast";

describe("Toast", () => {
  it("message가 있을 때만 문구를 보여준다", () => {
    const { rerender } = render(<Toast />);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();

    rerender(<Toast message="숨겼어요. 앱에서는 바로 사라져요" />);
    expect(screen.getByRole("status")).toHaveTextContent(
      "숨겼어요. 앱에서는 바로 사라져요",
    );
  });
});
