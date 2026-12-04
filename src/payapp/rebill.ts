import { createHash } from "crypto";

const API_URL = "https://api.payapp.kr/oapi/v2";

export type RebillRegistParams = {
  goodname: string;
  goodprice: number;
  recvphone: string;
  rebillCycleType: "Month" | "Week" | "Day";
  rebillCycleMonth?: number; // 1~31, 90 = 말일
  rebillCycleWeek?: number; // 1(월)~7(일)
  rebillExpire: string; // yyyy-mm-dd
  recvemail?: string;
  memo?: string;
  feedbackurl?: string;
  failurl?: string;
  returnurl?: string;
  var1?: string;
  var2?: string;
  smsuse?: "n";
  openpaytype?: string; // card, phone, card,phone
};

export type PayAppResult = Record<string, string> & { state: string };

function seller() {
  const {
    PAYAPP_USERID: userid,
    PAYAPP_LINKKEY: linkkey,
    PAYAPP_LINKVAL: linkval,
  } = process.env;
  const missing = Object.entries({
    PAYAPP_USERID: userid,
    PAYAPP_LINKKEY: linkkey,
    PAYAPP_LINKVAL: linkval,
  })
    .filter(([, v]) => !v)
    .map(([k]) => k);
  if (missing.length)
    throw new Error(`PayApp 판매자 환경변수가 없습니다: ${missing.join(", ")}`);
  return { userid: userid!, linkkey: linkkey!, linkval: linkval! };
}

// 14자리 yyyymmddhhiiss. PayApp 서버 기준 ±15분 이내여야 하며 KST 로 맞춘다.
function requestDate(now: Date) {
  return new Date(now.getTime() + 9 * 3600_000)
    .toISOString()
    .replace(/\D/g, "")
    .slice(0, 14);
}

export function buildRebillParams(
  cmd: string,
  extra: Record<string, string | number | undefined>,
  now = new Date(),
): Record<string, string> {
  const { userid, linkkey, linkval } = seller();
  const requestdate = requestDate(now);
  const base: Record<string, string | number | undefined> = {
    cmd,
    userid,
    ...extra,
    linkkey,
    requestdate,
    // hash = sha256(userid + requestdate + requestkey), requestkey 는 연동 VALUE
    hash: createHash("sha256")
      .update(userid + requestdate + linkval)
      .digest("hex"),
  };
  return Object.fromEntries(
    Object.entries(base)
      .filter(([, v]) => v !== undefined && v !== "")
      .map(([k, v]) => [k, String(v)]),
  );
}

async function call(params: Record<string, string>): Promise<PayAppResult> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
  });
  const result = Object.fromEntries(
    new URLSearchParams(await res.text()),
  ) as PayAppResult;
  if (result.state !== "1") {
    throw new Error(
      `PayApp ${params.cmd} 실패: ${result.errorMessage} (${result.errno})`,
    );
  }
  return result;
}

export const rebillRegist = (p: RebillRegistParams) =>
  call(buildRebillParams("rebillRegist", p));
// 해지: 즉시 실행, 다음 주기 결제만 막고 이미 승인된 결제는 취소하지 않는다.
export const rebillCancel = (rebill_no: string) =>
  call(buildRebillParams("rebillCancel", { rebill_no }));
// 일시정지: 승인 상태인 건에만 가능하다.
export const rebillStop = (rebill_no: string) =>
  call(buildRebillParams("rebillStop", { rebill_no }));
// 승인: 일시정지된 건을 다시 승인 상태로 돌린다.
export const rebillStart = (rebill_no: string) =>
  call(buildRebillParams("rebillStart", { rebill_no }));
