/** @jest-environment node */
import { GET } from "./route";
import { NextRequest } from "next/server";

const list = jest.fn();
const del = jest.fn();
jest.mock("@vercel/blob", () => ({
  list: (...a: unknown[]) => list(...a),
  del: (...a: unknown[]) => del(...a),
  put: jest.fn(),
}));
jest.mock("../../../../database/engine", () => ({
  dz: { execute: jest.fn(async () => ({ rows: [] })) },
}));
jest.mock("drizzle-orm", () => ({
  sql: Object.assign(() => ({}), { identifier: () => ({}), join: () => ({}) }),
}));

const d = (offset: number) => {
  const t = new Date(Date.now() - offset * 86400000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${t.getUTCFullYear()}/${p(t.getUTCMonth() + 1)}/${p(t.getUTCDate())}`;
};

test("수신일 1년이 지난 묶음만 지운다", async () => {
  process.env.CRON_SECRET = "s";
  process.env.OTEL_ARCHIVE_READ_WRITE_TOKEN = "t";
  delete process.env.OTEL_ARCHIVE_RETENTION_DAYS;
  const mk = (n: number) => ({
    pathname: `otel/acme/${d(n)}/otel_log_record-1-2.ndjson.gz`,
    url: `u${n}`,
  });
  list
    .mockResolvedValueOnce({
      blobs: [mk(400), mk(300)],
      hasMore: true,
      cursor: "c",
    })
    .mockResolvedValueOnce({
      blobs: [mk(366), mk(364), { pathname: "otel/x", url: "bad" }],
      hasMore: false,
    });
  const res = await GET(
    new NextRequest("http://x/api/cron/otel-retention", {
      headers: { authorization: "Bearer s" },
    }),
  );
  const body = await res.json();
  expect(body.purged).toBe(2);
  expect(del.mock.calls.flatMap((c) => c[0])).toEqual(["u400", "u366"]);
});
