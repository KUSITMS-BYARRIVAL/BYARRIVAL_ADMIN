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
});
