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
    fireEvent.mouseEnter(trigger);
    expect(screen.getByRole("tooltip")).toHaveTextContent(
      "앱을 보고 있을 때 온 푸시는 기록되지 않아요",
    );
    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("포커스한 채 마우스만 떠나면 열린 채로 둔다", () => {
    const trigger = renderTooltip();
    fireEvent.focus(trigger);
    fireEvent.mouseEnter(trigger);
    fireEvent.mouseLeave(trigger);
    expect(trigger).toHaveAccessibleDescription(
      "앱을 보고 있을 때 온 푸시는 기록되지 않아요",
    );
    fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  it("키보드로 포커스하면 열리고, 말풍선 내용이 대상의 설명으로 연결된다", () => {
    const trigger = renderTooltip();
    fireEvent.focus(trigger);
    expect(trigger).toHaveAccessibleDescription(
      "앱을 보고 있을 때 온 푸시는 기록되지 않아요",
    );
    fireEvent.keyDown(document, { key: "Escape" });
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
