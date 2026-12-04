import { NextResponse } from "next/server";
import { dz } from "@/database/engine";
import { PayAppCallback } from "@/database/schemas/payapp";
import { isBodyTooLarge } from "@/app/subs/payapp/callback/limits";

// 공통통보(callback)와 정기결제 failurl(rebill-fail)이 같이 쓰는 수신 로직이다.
export async function receivePayApp(
  rawBody: string,
  source: "callback" | "rebill-fail",
) {
  if (isBodyTooLarge(rawBody)) {
    return new NextResponse(null, { status: 400 });
  }

  const parsed = Object.fromEntries(new URLSearchParams(rawBody));

  // PayApp 은 응답 지연/실패 시 결제요청을 최대 10회 재통보하고 이는 결제 자체를 막을 수 있어,
  // 적재 성공 여부와 무관하게 200 SUCCESS 를 먼저 돌려준다.
  try {
    await dz.insert(PayAppCallback).values({
      raw_body: rawBody,
      parsed,
      mul_no: parsed.mul_no,
      pay_state: parsed.pay_state,
      rebill_no: parsed.rebill_no || null, // 단건결제 통보는 빈 값(rebill_no=)으로 온다
      source,
    });
  } catch (error) {
    console.error(`payapp ${source} insert failed`, error);
  }

  return new NextResponse("SUCCESS", { status: 200 });
}
