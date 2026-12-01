import { render, screen } from "@testing-library/react";

import { PageHeader } from "../page-header";

describe("PageHeader", () => {
  it("위치 표시를 ' > '로 잇고 제목을 h1으로 보여준다", () => {
    render(<PageHeader breadcrumb={["기사 관리", "목록"]} title="기사 관리" />);
    expect(screen.getByText("기사 관리 > 목록")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 1, name: "기사 관리" }),
    ).toBeInTheDocument();
  });

  it("위치가 하나면 ' > ' 없이 보여준다", () => {
    render(<PageHeader breadcrumb={["지표"]} title="지표" />);
    expect(screen.getByText("지표", { selector: "p" })).toBeInTheDocument();
  });
});
