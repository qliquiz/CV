export type ContactPayload = {
  name: string;
  phone: string;
  email: string;
  message: string;
  locale: "ru" | "en";
};

type ValidationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; status: number };

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactPayload(value: unknown): ValidationResult<ContactPayload> {
  if (!isRecord(value)) {
    return { ok: false, error: "Invalid JSON payload.", status: 400 };
  }

  const name = readString(value.name);
  const phone = readString(value.phone);
  const email = readString(value.email);
  const message = readString(value.message);
  const locale = value.locale === "en" ? "en" : "ru";

  if (!name || !phone || !email || !message) {
    return { ok: false, error: "Please fill in all required fields.", status: 422 };
  }

  if (name.length > 80 || phone.length > 40 || email.length > 120 || message.length > 1400) {
    return { ok: false, error: "One of the fields is too long.", status: 422 };
  }

  if (!emailRegex.test(email)) {
    return { ok: false, error: "Please enter a valid email address.", status: 422 };
  }

  return {
    ok: true,
    data: { name, phone, email, message, locale },
  };
}

export function readString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
