import { NextResponse } from "next/server";
import { generatePitch } from "@/lib/yandex-ai";
import { isRecord, readString } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!isRecord(body)) {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const locale = body.locale === "en" ? "en" : "ru";
    const context = readString(body.context).slice(0, 1200);

    if (!context) {
      return NextResponse.json({ error: "Context is required." }, { status: 422 });
    }

    const summary = await generatePitch({ locale, context });

    return NextResponse.json({ summary });
  } catch {
    return NextResponse.json({ error: "AI generation failed." }, { status: 502 });
  }
}
