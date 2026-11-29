/**
 * @jest-environment node
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseInline, parseMd } from "./parse";

describe("parseMd", () => {
  it("제목, 문단, 목록, 표를 나눈다", () => {
    const b = parseMd(
      "# 제목\n\n## 1. 가\n\n문장\n이어짐\n\n1. 하나\n2. 둘\n\n- 점\n\n| a | b |\n|---|---|\n| 1 | 2 |\n",
    );
    expect(b).toEqual([
      { t: "h2", text: "1. 가" },
      { t: "p", text: "문장 이어짐" },
      { t: "ol", items: ["하나", "둘"] },
      { t: "ul", items: ["점"] },
      { t: "table", head: ["a", "b"], rows: [["1", "2"]] },
    ]);
  });

  it("굵게와 링크", () => {
    expect(parseInline("가 **나** [다](/x) 라")).toEqual([
      { text: "가 " },
      { text: "나", bold: true },
      { text: " " },
      { text: "다", href: "/x" },
      { text: " 라" },
    ]);
  });

  it("게시본에는 확인 대기 표시가 남지 않는다", () => {
    for (const f of ["privacy.ko.md", "terms.ko.md"]) {
      const s = readFileSync(join(__dirname, f), "utf8");
      expect(s).not.toMatch(/`\[|구현 갭|자문 질문/);
      expect(parseMd(s).length).toBeGreaterThan(5);
    }
  });
});
