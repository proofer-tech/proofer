/**
 * @jest-environment node
 */
import { createHash } from "crypto";
import { buildRebillParams } from "./rebill";

describe("buildRebillParams", () => {
  const OLD = process.env;
  beforeEach(() => {
    process.env = {
      ...OLD,
      PAYAPP_USERID: "u",
      PAYAPP_LINKKEY: "k",
      PAYAPP_LINKVAL: "v",
    };
  });
  afterAll(() => {
    process.env = OLD;
  });

  it("hash, requestdate(KST), 판매자 값을 붙이고 빈 값은 뺀다", () => {
    const p = buildRebillParams(
      "rebillCancel",
      { rebill_no: "7", memo: "" },
      new Date("2026-10-07T04:30:00Z"),
    );
    expect(p).toMatchObject({
      cmd: "rebillCancel",
      userid: "u",
      linkkey: "k",
      rebill_no: "7",
      requestdate: "20261007133000",
    });
    expect(p.hash).toBe(
      createHash("sha256").update("u20261007133000v").digest("hex"),
    );
    expect("memo" in p).toBe(false);
  });

  it("regist 파라미터를 문자열로 조립한다", () => {
    const p = buildRebillParams("rebillRegist", {
      goodprice: 1000,
      rebillCycleType: "Month",
      rebillCycleMonth: 90,
    });
    expect(p).toMatchObject({
      cmd: "rebillRegist",
      goodprice: "1000",
      rebillCycleMonth: "90",
    });
  });

  it("판매자 값이 없으면 에러", () => {
    delete process.env.PAYAPP_LINKVAL;
    expect(() => buildRebillParams("rebillStop", { rebill_no: "1" })).toThrow(
      /PAYAPP_LINKVAL/,
    );
  });
});
