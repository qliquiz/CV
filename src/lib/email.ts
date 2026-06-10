import type { ContactPayload } from "./validators";

type EmailResult =
  | { ok: true; provider: "resend" | "demo" }
  | { ok: false; error: string };

const resendEndpoint = "https://api.resend.com/emails";

export async function sendContactEmails(payload: ContactPayload): Promise<EmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL ?? "artgor005@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL ?? "Artem Gorev <onboarding@resend.dev>";

  if (!apiKey) {
    console.info("Contact form demo mode:", {
      to,
      copy: payload.email,
      name: payload.name,
      phone: payload.phone,
      message: payload.message,
    });
    return { ok: true, provider: "demo" };
  }

  const ownerEmail = buildEmail({
    from,
    to,
    subject: `New CV contact: ${payload.name}`,
    html: renderOwnerHtml(payload),
  });

  const userCopy = buildEmail({
    from,
    to: payload.email,
    subject: payload.locale === "ru" ? "Копия обращения к Артёму Гореву" : "Copy of your message to Artem Gorev",
    html: renderUserHtml(payload),
  });

  const [ownerResult, userResult] = await Promise.all([sendResend(apiKey, ownerEmail), sendResend(apiKey, userCopy)]);

  if (!ownerResult.ok) return ownerResult;
  if (!userResult.ok) return userResult;

  return { ok: true, provider: "resend" };
}

function buildEmail(input: { from: string; to: string; subject: string; html: string }) {
  return {
    from: input.from,
    to: [input.to],
    subject: input.subject,
    html: input.html,
  };
}

async function sendResend(apiKey: string, body: ReturnType<typeof buildEmail>): Promise<EmailResult> {
  const response = await fetch(resendEndpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const text = await response.text();
    return { ok: false, error: text || "Email provider rejected the request." };
  }

  return { ok: true, provider: "resend" };
}

function renderOwnerHtml(payload: ContactPayload) {
  return `
    <h2>New contact request</h2>
    <p><strong>Name:</strong> ${escapeHtml(payload.name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
    <p><strong>Locale:</strong> ${escapeHtml(payload.locale)}</p>
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(payload.message).replaceAll("\n", "<br />")}</p>
  `;
}

function renderUserHtml(payload: ContactPayload) {
  const heading = payload.locale === "ru" ? "Спасибо за сообщение" : "Thanks for your message";
  const intro =
    payload.locale === "ru"
      ? "Я получил ваше обращение через сайт. Ниже копия отправленного сообщения."
      : "I received your request from the website. Below is a copy of the submitted message.";

  return `
    <h2>${heading}</h2>
    <p>${intro}</p>
    <p>${escapeHtml(payload.message).replaceAll("\n", "<br />")}</p>
    <p>Artem Gorev</p>
  `;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
