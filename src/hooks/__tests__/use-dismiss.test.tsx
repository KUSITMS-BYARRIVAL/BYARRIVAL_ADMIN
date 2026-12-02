import { fireEvent, render, screen } from "@testing-library/react";
import { useRef } from "react";

import { useDismiss } from "../use-dismiss";

function Popover({ onDismiss }: { onDismiss: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(ref, onDismiss);
  return (
    <>
      <button type="button">바깥</button>
      <div ref={ref}>
        <button type="button">안쪽</button>
      </div>
    </>
  );
}

describe("useDismiss", () => {
  it("바깥을 누르면 닫고 안쪽을 누르면 닫지 않는다", () => {
    const onDismiss = jest.fn();
    render(<Popover onDismiss={onDismiss} />);
    fireEvent.pointerDown(screen.getByRole("button", { name: "안쪽" }));
    expect(onDismiss).not.toHaveBeenCalled();
    fireEvent.pointerDown(screen.getByRole("button", { name: "바깥" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it("안에서 누른 Esc는 닫고 바깥으로 보내지 않는다", () => {
    const onDismiss = jest.fn();
    const outerEscape = jest.fn();
    document.addEventListener("keydown", outerEscape);
    render(<Popover onDismiss={onDismiss} />);
    fireEvent.keyDown(screen.getByRole("button", { name: "안쪽" }), {
      key: "Escape",
    });
    expect(onDismiss).toHaveBeenCalledTimes(1);
    expect(outerEscape).not.toHaveBeenCalled();
    document.removeEventListener("keydown", outerEscape);
  });

  it("포커스가 밖일 때 Esc는 건드리지 않는다", () => {
    const onDismiss = jest.fn();
    render(<Popover onDismiss={onDismiss} />);
    fireEvent.keyDown(screen.getByRole("button", { name: "바깥" }), {
      key: "Escape",
    });
    expect(onDismiss).not.toHaveBeenCalled();
  });
});
