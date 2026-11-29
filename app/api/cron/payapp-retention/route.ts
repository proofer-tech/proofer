import { NextRequest, NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { dz } from "@/database/engine";

export const runtime = "nodejs";

// payapp_callback 은 결제 통보 원문(전화번호, 주소 포함)이라 받은 날로부터 5년(전자상거래법 보관 기간)이 지나면 지운다.
// Vercel Cron 이 매일 부른다(vercel.json). CRON_SECRET 이 Authorization 헤더로 온다.
const RETENTION_YEARS = 5;

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new NextResponse(null, { status: 401 });
  }
  try {
    const res = await dz.execute(sql`
      delete from payapp_callback
      where received_at < now() - make_interval(years => ${RETENTION_YEARS})
    `);
    const deleted = res.rowCount ?? 0;
    console.log(
      `payapp retention: ${RETENTION_YEARS}y, deleted=${deleted} rows`,
    );
    return NextResponse.json({ years: RETENTION_YEARS, deleted });
  } catch (error) {
    console.error("payapp retention failed", error);
    return NextResponse.json({ error: "retention failed" }, { status: 500 });
  }
}
