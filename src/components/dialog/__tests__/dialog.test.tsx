import { fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";

import { Dialog } from "../dialog";

function Harness({ onClose = jest.fn() }: { onClose?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        열기
      </button>
      <Dialog
        open={open}
        title="이 기사를 숨길까요?"
        onClose={() => {
          onClose();
          setOpen(false);
        }}
      >
        <button type="button">안쪽 버튼</button>
      </Dialog>
    </>
  );
}

describe("Dialog", () => {
  it("open이 false면 그리지 않는다", () => {
    render(<Harness />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("열리면 제목으로 찾을 수 있고 창으로 포커스가 간다", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "열기" }));
    expect(
      screen.getByRole("dialog", { name: "이 기사를 숨길까요?" }),
    ).toHaveFocus();
  });

  it("Esc로 닫히고 연 버튼으로 포커스가 돌아온다", () => {
    const onClose = jest.fn();
    render(<Harness onClose={onClose} />);
    const opener = screen.getByRole("button", { name: "열기" });
    opener.focus();
    fireEvent.click(opener);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("바깥(어두운 배경)을 누르면 닫히고 창 안을 누르면 닫히지 않는다", () => {
    const onClose = jest.fn();
    render(<Harness onClose={onClose} />);
    fireEvent.click(screen.getByRole("button", { name: "열기" }));

    fireEvent.click(screen.getByRole("button", { name: "안쪽 버튼" }));
    expect(onClose).not.toHaveBeenCalled();

    // 창 안에서 누르고 배경에서 뗀 경우(드래그)는 닫지 않는다
    const backdrop = screen.getByRole("dialog").parentElement!;
    fireEvent.mouseDown(screen.getByRole("dialog"));
    fireEvent.click(backdrop);
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("Tab은 창 안에서만 돈다", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("button", { name: "열기" }));
    const inner = screen.getByRole("button", { name: "안쪽 버튼" });
    inner.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(inner).toHaveFocus();
  });
});
