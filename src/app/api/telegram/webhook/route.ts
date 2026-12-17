import { NextResponse } from "next/server";
import { handleTelegramWebhookUpdate } from "@/lib/wire-pipeline";

export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const update = await req.json();
    console.log("TG webhook hit:", JSON.stringify(update?.callback_query?.data || update?.message?.text || "other"));
    await handleTelegramWebhookUpdate(update);
  } catch (err) {
    console.error("Telegram webhook error:", err);
  }
  return NextResponse.json({ ok: true });
}
