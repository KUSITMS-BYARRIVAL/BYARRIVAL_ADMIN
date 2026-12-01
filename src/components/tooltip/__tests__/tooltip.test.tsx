import { fireEvent, render, screen } from "@testing-library/react";

import { Tooltip } from "../tooltip";

function renderTooltip() {
  render(
    <Tooltip content="앱을 보고 있을 때 온 푸시는 기록되지 않아요">
      <button type="button">ⓘ</button>
    </Tooltip>,
  );
  return screen.getByRole("button", { name: "ⓘ" });
}

describe("Tooltip", () => {
  it("마우스를 올리면 열리고 벗어나면 닫힌다", () => {
    const trigger = renderTooltip();
    fireEvent.mouseEnter(trigger.parentElement!);
    expect(screen.getByRole("tooltip")).toHaveTextContent(
      "앱을 보고 있을 때 온 푸시는 기록되지 않아요",
    );
    fireEvent.mouseLeave(trigger.parentElement!);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("누르면 열리고 다른 곳을 누르면 닫힌다", () => {
    const trigger = renderTooltip();
    fireEvent.click(trigger);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});
