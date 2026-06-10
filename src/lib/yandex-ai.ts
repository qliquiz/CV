import { readString } from "./validators";

type Locale = "ru" | "en";

type YandexCompletionResponse = {
  result?: {
    alternatives?: Array<{
      message?: {
        text?: string;
      };
    }>;
  };
};

const endpoint = "https://llm.api.cloud.yandex.net/foundationModels/v1/completion";

export async function generatePitch(input: { locale: Locale; context: string }) {
  const folderId = process.env.YANDEX_CLOUD_FOLDER_ID;
  const apiKey = process.env.YANDEX_CLOUD_API_KEY;
  const iamToken = process.env.YANDEX_CLOUD_IAM_TOKEN;

  if (!folderId || (!apiKey && !iamToken)) {
    return fallbackPitch(input);
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: apiKey ? `Api-Key ${apiKey}` : `Bearer ${iamToken}`,
    },
    body: JSON.stringify({
      modelUri: `gpt://${folderId}/yandexgpt-lite/latest`,
      completionOptions: {
        stream: false,
        temperature: 0.35,
        maxTokens: 600,
      },
      messages: [
        {
          role: "system",
          text:
            input.locale === "ru"
              ? "Ты помогаешь backend/fullstack разработчику кратко и честно представить себя работодателю. Пиши конкретно, без канцелярита и без выдуманных фактов."
              : "You help a backend/fullstack developer introduce himself to an employer. Be concrete, concise, and do not invent facts.",
        },
        {
          role: "user",
          text: buildPrompt(input.locale, input.context),
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`YandexGPT request failed with ${response.status}`);
  }

  const data = (await response.json()) as YandexCompletionResponse;
  const text = readString(data.result?.alternatives?.[0]?.message?.text);

  return text || fallbackPitch(input);
}

function buildPrompt(locale: Locale, context: string) {
  const facts =
    locale === "ru"
      ? "Факты: Артём Горев, backend/fullstack developer, 2+ года опыта, Go, Node.js, C#, TypeScript, REST/gRPC, WebSockets, PostgreSQL, Redis, Docker, React/Angular, миграция Angular 14 на Angular 19, English B2."
      : "Facts: Artem Gorev, backend/fullstack developer, 2+ years of experience, Go, Node.js, C#, TypeScript, REST/gRPC, WebSockets, PostgreSQL, Redis, Docker, React/Angular, Angular 14 to Angular 19 migration, English B2.";

  return `${facts}\n\nContext: ${context}\n\nReturn a strong 4-5 sentence pitch.`;
}

function fallbackPitch({ locale, context }: { locale: Locale; context: string }) {
  if (locale === "ru") {
    return `Артём Горев хорошо подходит под контекст: ${context} Он сочетает backend-опыт с fullstack-пониманием продукта: проектировал REST/gRPC-контракты, работал с WebSockets, PostgreSQL, Redis и Docker. На frontend-стороне он умеет не только поддерживать UI, но и модернизировать его, включая миграцию Angular 14 -> 19 и внедрение TanStack Query, Orval и Tailwind CSS. Его сильная сторона - быстро разобраться в границах системы, сделать понятный API и довести решение до production-ready состояния.`;
  }

  return `Artem Gorev is a strong match for this context: ${context} He combines backend experience with fullstack product awareness: REST/gRPC contracts, WebSockets, PostgreSQL, Redis and Docker. On the frontend side, he can maintain and modernize UI systems, including Angular 14 -> 19 migration and production use of TanStack Query, Orval and Tailwind CSS. His strength is turning unclear system boundaries into a clear API and shipping production-ready functionality.`;
}
