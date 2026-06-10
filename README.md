# Artem Gorev CV Landing

Двуязычная landing-презентация под моё CV.

## Стек

- Next.js App Router
- TypeScript
- Tailwind CSS
- Serverless API routes
- all-ready AI endpoint
- Resend-compatible email adapter for contact form
- Dark/light theme and RU/EN content switch

## Как реализована форма

Форма находится на главной странице и отправляет данные в `POST /api/contact`.

Endpoint делает:

- JSON parsing
- проверку обязательных полей
- проверку email
- ограничение длины полей
- отправку письма владельцу сайта
- отправку копии пользователю
- возврат `success/error` JSON для UI

Если `RESEND_API_KEY` не задан, API работает в demo mode: запрос валидируется, результат возвращается успешно, а payload логируется на сервере. Это позволяет показать полный frontend -> API -> result цикл даже до подключения почтового провайдера.

## AI-интеграция

`POST /api/ai-summary` генерирует короткий pitch под заданный контекст.

При наличии переменных `YANDEX_CLOUD_FOLDER_ID` и `YANDEX_CLOUD_API_KEY` или `YANDEX_CLOUD_IAM_TOKEN` endpoint обращается к Yandex Cloud Foundation Models API. Если ключей нет, возвращается deterministic fallback summary, чтобы demo не ломалось на Vercel preview.

Такой режим удобен для тестового: можно показать архитектуру AI-интеграции без риска раскрыть ключи или сломать UI из-за отсутствия облачной конфигурации.
