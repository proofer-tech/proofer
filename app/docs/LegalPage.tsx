import { readFileSync } from "node:fs";
import { join } from "node:path";
import React from "react";
import { parseInline, parseMd } from "@/src/legal/parse";

const inline = (s: string) =>
  parseInline(s).map((p, i) =>
    p.href ? (
      <a key={i} href={p.href}>
        {p.text}
      </a>
    ) : p.bold ? (
      <b key={i}>{p.text}</b>
    ) : (
      p.text
    ),
  );

// 본문은 빌드 때 읽는다(페이지가 정적). 판과 시행일은 문서를 새로 시행할 때 호출하는 쪽에서 바꾼다.
export default function LegalPage({
  title,
  file,
  edition,
  effective,
  previous = [],
}: {
  title: string;
  file: string;
  edition: string;
  effective: string;
  previous?: { edition: string; href: string }[];
}) {
  const blocks = parseMd(
    readFileSync(join(process.cwd(), "src/legal", file), "utf8"),
  );
  return (
    <div className="mx-auto w-full min-w-0 max-w-[1184px] px-4">
      <div className="flex min-w-0 flex-col gap-4 py-8">
        <h1 className="text-4xl font-bold">{title}</h1>
        <p className="text-sm text-[var(--color-darkgray-2)]">
          판 {edition} · 시행일 {effective}
        </p>
        {previous.length > 0 && (
          <p className="text-sm text-[var(--color-darkgray-2)]">
            이전 판:{" "}
            {previous.map((v, i) => (
              <React.Fragment key={v.href}>
                {i > 0 && ", "}
                <a href={v.href} className="text-blue-600 underline">
                  {v.edition} 판
                </a>
              </React.Fragment>
            ))}
          </p>
        )}
        <div className="flex min-w-0 flex-col gap-4 [&>*]:min-w-0 [&_a]:text-blue-600 [&_a]:underline [&_h2]:mt-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mt-4 [&_h3]:text-xl [&_h3]:font-bold [&_ol]:list-decimal [&_ol]:pl-6 [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:p-2 [&_ul]:list-disc [&_ul]:pl-6">
          {blocks.map((b, i) => {
            switch (b.t) {
              case "h2":
                return <h2 key={i}>{inline(b.text)}</h2>;
              case "h3":
                return <h3 key={i}>{inline(b.text)}</h3>;
              case "p":
                return <p key={i}>{inline(b.text)}</p>;
              case "ul":
              case "ol": {
                const L = b.t;
                return (
                  <L key={i}>
                    {b.items.map((x, j) => (
                      <li key={j}>{inline(x)}</li>
                    ))}
                  </L>
                );
              }
              case "table":
                return (
                  <div key={i} className="max-w-full overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-sm">
                      <thead>
                        <tr>
                          {b.head.map((h, j) => (
                            <th key={j}>{inline(h)}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {b.rows.map((r, j) => (
                          <tr key={j}>
                            {r.map((c, k) => (
                              <td key={k} className="align-top">
                                {inline(c)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
            }
          })}
        </div>
      </div>
    </div>
  );
}
