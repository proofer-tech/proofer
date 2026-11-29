// 법무 문서(src/legal/*.ko.md)를 읽는 작은 마크다운 변환. 제목(##, ###), 문단, 목록(번호, 글머리), 표, **굵게**, [글](주소)만 쓴다.
// ponytail: 문서가 이 범위를 넘으면(인용, 코드 블록, 중첩 목록) 그때 라이브러리를 들인다.
export type Block =
  | { t: "h2" | "h3" | "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] };

const cells = (l: string) =>
  l
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((c) => c.trim());

export function parseMd(md: string): Block[] {
  const out: Block[] = [];
  const lines = md.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim() || l.startsWith("# ")) continue;
    if (l.startsWith("### ")) out.push({ t: "h3", text: l.slice(4).trim() });
    else if (l.startsWith("## "))
      out.push({ t: "h2", text: l.slice(3).trim() });
    else if (l.startsWith("|")) {
      const head = cells(l);
      const rows: string[][] = [];
      i += 2; // 머리줄 아래 구분줄을 건너뛴다
      while (i < lines.length && lines[i].startsWith("|"))
        rows.push(cells(lines[i++]));
      i--;
      out.push({ t: "table", head, rows });
    } else {
      const m = /^(\d+\.|-) (.*)$/.exec(l);
      if (m) {
        const ordered = m[1] !== "-";
        const items = [m[2]];
        for (
          let x;
          (x = /^(\d+\.|-) (.*)$/.exec(lines[i + 1] ?? "")) &&
          (x[1] !== "-") === ordered;
          i++
        )
          items.push(x[2]);
        out.push({ t: ordered ? "ol" : "ul", items });
        continue;
      }
      let p = l.trim();
      while (
        i + 1 < lines.length &&
        lines[i + 1].trim() &&
        !/^(#|\||\d+\. |- )/.test(lines[i + 1])
      )
        p += " " + lines[++i].trim();
      out.push({ t: "p", text: p });
    }
  }
  return out;
}

export type Inline = { text: string; bold?: boolean; href?: string };

/** **굵게** 와 [글](주소) 를 조각으로 나눈다 */
export function parseInline(s: string): Inline[] {
  const out: Inline[] = [];
  let last = 0;
  for (const m of s.matchAll(/\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (m.index > last) out.push({ text: s.slice(last, m.index) });
    out.push(
      m[1] !== undefined
        ? { text: m[1], bold: true }
        : { text: m[2], href: m[3] },
    );
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push({ text: s.slice(last) });
  return out;
}
