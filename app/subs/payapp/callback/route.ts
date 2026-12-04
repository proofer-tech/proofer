import { NextRequest } from "next/server";
import { receivePayApp } from "@/src/payapp/receive";

export async function POST(req: NextRequest) {
  return receivePayApp(await req.text(), "callback");
}
