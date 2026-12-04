import { NextRequest } from "next/server";
import { receivePayApp } from "@/src/payapp/receive";

// failurl: 정기결제 2회차 이후 승인 실패(pay_state=99). 1회차 실패는 통보되지 않는다.
export async function POST(req: NextRequest) {
  return receivePayApp(await req.text(), "rebill-fail");
}
