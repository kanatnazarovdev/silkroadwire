import { NextResponse } from "next/server";
import { handleTelegramWebhookUpdate } from "@/lib/wire-pipeline";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const update = await req.json();
    await handleTelegramWebhookUpdate(update);
  } catch (err) {
    console.error("Telegram webhook error:", err);
  }
  return NextResponse.json({ ok: true });
}
