import { NextResponse } from "next/server";
import { sendContactEmails } from "@/lib/email";
import { parseContactPayload } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const payload = parseContactPayload(await request.json());

    if (!payload.ok) {
      return NextResponse.json({ error: payload.error }, { status: payload.status });
    }

    const result = await sendContactEmails(payload.data);

    if (!result.ok) {
      return NextResponse.json({ error: "Email delivery failed.", details: result.error }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      provider: result.provider,
      message:
        payload.data.locale === "ru"
          ? "Сообщение отправлено. Копия письма направлена пользователю."
          : "Message sent. A copy was sent to the user.",
    });
  } catch {
    return NextResponse.json({ error: "Unexpected server error." }, { status: 500 });
  }
}
