import { render, screen } from "@testing-library/react";

import { Tabs } from "../tabs";

const ITEMS = [
  { label: "개요", href: "/metrics" },
  { label: "퍼널", href: "/metrics/funnel" },
];

describe("Tabs", () => {
  it("현재 탭에만 aria-current를 붙이고 각 탭은 주소로 이동한다", () => {
    render(
      <Tabs label="지표 종류" items={ITEMS} activeHref="/metrics/funnel" />,
    );
    const funnel = screen.getByRole("link", { name: "퍼널" });
    expect(funnel).toHaveAttribute("aria-current", "page");
    expect(funnel).toHaveAttribute("href", "/metrics/funnel");
    expect(screen.getByRole("link", { name: "개요" })).not.toHaveAttribute(
      "aria-current",
    );
  });

  it("현재 탭이 없으면 아무것도 강조하지 않는다", () => {
    render(<Tabs label="지표 종류" items={ITEMS} />);
    expect(
      screen.queryByRole("link", { current: "page" }),
    ).not.toBeInTheDocument();
  });

  it("isDisabled 탭은 링크가 아니라 누를 수 없는 글자다", () => {
    render(
      <Tabs
        label="알림·공지"
        items={[
          { label: "새 발송", href: "/notices" },
          { label: "자동 알림", href: "/notices/auto", isDisabled: true },
        ]}
        activeHref="/notices"
      />,
    );
    expect(screen.queryByRole("link", { name: "자동 알림" })).toBeNull();
    expect(screen.getByText("자동 알림")).toHaveAttribute("aria-disabled");
  });
});
