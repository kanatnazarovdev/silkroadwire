import { NextResponse } from "next/server";
import { runCrawlAndSendDraft } from "@/lib/wire-pipeline";

export const maxDuration = 60;

export async function GET(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const result = await runCrawlAndSendDraft();
  return NextResponse.json(result);
}
