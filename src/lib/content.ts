import {
  Blocks,
  Bot,
  Braces,
  Cloud,
  Database,
  GitBranch,
  Languages,
  Network,
  Rocket,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";

export type Locale = "ru" | "en";

export const locales: Locale[] = ["ru", "en"];

export const contacts = {
  email: "artgor005@gmail.com",
  telegram: "https://t.me/qliquiz",
  github: "https://github.com/qliquiz",
  linkedin: "https://linkedin.com/in/qliquiz",
};

export const iconMap = {
  api: Network,
  backend: Server,
  frontend: Braces,
  data: Database,
  cloud: Cloud,
  ai: Bot,
  process: Workflow,
  launch: Rocket,
  blocks: Blocks,
  git: GitBranch,
  lang: Languages,
  sparkle: Sparkles,
};

export const content = {
  ru: {
    meta: {
      title: "Артём Горев | Backend / Fullstack Developer",
      description:
        "Двуязычная презентация Артёма Горева: backend, fullstack, REST/gRPC, WebSockets, PostgreSQL, Redis, Docker, Angular и React.",
    },
    nav: ["Профиль", "Стек", "Опыт", "AI", "Контакты"],
    actions: {
      contact: "Обсудить задачу",
      download: "Скачать CV",
      askAi: "Собрать pitch",
      themeLight: "Светлая тема",
      themeDark: "Темная тема",
      language: "Switch to English",
    },
    hero: {
      eyebrow: "Backend-разработчик с fullstack-мышлением",
      title: "Проектирую API, real-time системы и интерфейсы, которые удобно развивать",
      lead:
        "Я - Артём Горев, software engineer из Иркутска. Строю корпоративные веб-приложения, интеграции REST/gRPC, WebSocket-сценарии и фронтенд на React/Angular.",
      facts: ["Open to remote / relocation", "English B2", "Go, Node.js, C#, TypeScript"],
      availability: "Готов к удаленной работе, гибриду и релокации",
    },
    stats: [
      { value: "2+", label: "года коммерческого опыта" },
      { value: "14 -> 19", label: "миграция Angular-приложений" },
      { value: "REST/gRPC", label: "интеграционные контракты" },
      { value: "B2", label: "английский для командной работы" },
    ],
    about: {
      title: "Коротко обо мне",
      text:
        "Мне нравится работать на границе backend и frontend: понимать продуктовый сценарий, спроектировать контракт, закрыть серверную логику и довести интерфейс до состояния, где им приятно пользоваться. В коде ценю чистую архитектуру, типизацию, наблюдаемость и решения, которые не превращаются в долг после первого релиза.",
      highlights: [
        "Проектировал REST и gRPC слои для внутренних корпоративных систем.",
        "Делал real-time обновления через WebSockets для интерфейсов с высокой плотностью данных.",
        "Работал с PostgreSQL, Redis, Docker и модульной структурой сервисов.",
        "Участвовал в Agile/Scrum-процессах с дизайнерами, backend-разработчиками и стейкхолдерами.",
      ],
    },
    stack: {
      title: "Стек без витрины",
      subtitle: "Технологии, с которыми я могу не только “поставить галочку”, но и объяснить trade-offs.",
      groups: [
        {
          icon: "backend",
          title: "Backend",
          items: ["Go", "Node.js", "C#", "Java", "REST API", "gRPC", "WebSockets", "JWT/RBAC"],
        },
        {
          icon: "data",
          title: "Data & infra",
          items: ["PostgreSQL", "MySQL", "MSSQL", "Redis", "Docker", "Nginx", "CI/CD basics"],
        },
        {
          icon: "frontend",
          title: "Frontend",
          items: ["TypeScript", "React", "Angular 19", "TanStack Query", "Orval", "Tailwind CSS", "Zustand/NgRx"],
        },
        {
          icon: "ai",
          title: "AI & applied CS",
          items: ["GPT", "OpenAI-ready APIs", "Computer Vision", "Classic ML", "Prompt review", "Code assistants"],
        },
      ],
    },
    work: {
      title: "Опыт и кейсы",
      items: [
        {
          company: "ИПК (IPK)",
          role: "Web Developer",
          period: "Ноябрь 2024 — сейчас",
          description:
            "Корпоративные приложения, backend-интеграции, real-time интерфейсы и модернизация фронтенда.",
          bullets: [
            "Интегрировал REST/gRPC коммуникации и участвовал в разработке backend-логики на Go и Node.js.",
            "Реализовывал WebSocket-функции для динамических интерфейсов и live updates.",
            "Вёл миграцию Angular 14 -> Angular 19, улучшая DX, поддерживаемость и производительность.",
            "Подключал TanStack Query, Orval и Tailwind CSS к production workflows.",
          ],
        },
        {
          company: "Real-time Backend Platform",
          role: "Personal project",
          period: "Clean architecture lab",
          description:
            "Личная backend-платформа для отработки real-time архитектуры, auth и инфраструктурных решений.",
          bullets: [
            "Собрал сервисы на Go с REST, gRPC и WebSocket-коммуникацией.",
            "Реализовал JWT-аутентификацию и ролевую авторизацию.",
            "Спроектировал PostgreSQL-схемы, добавил Redis для cache/session сценариев.",
            "Контейнеризировал сервисы в Docker и разделил проект на понятные модули.",
          ],
        },
      ],
    },
    workflow: {
      title: "Как я работаю",
      cards: [
        {
          icon: "process",
          title: "Сначала контракт",
          text: "Уточняю сценарий, границы ответственности и API-контракт. Это снижает хаос между frontend, backend и продуктом.",
        },
        {
          icon: "blocks",
          title: "Потом структура",
          text: "Делю проект на модули, держу доменную логику отдельно от транспорта и UI, не прячу сложность в случайных helpers.",
        },
        {
          icon: "git",
          title: "Итерации с проверкой",
          text: "Пишу так, чтобы изменения можно было ревьюить: понятные состояния, обработка ошибок, минимум скрытых side effects.",
        },
        {
          icon: "sparkle",
          title: "AI как ускоритель",
          text: "Использую AI для черновиков, поиска вариантов, ревью edge cases и документации, но финальные решения проверяю вручную.",
        },
      ],
    },
    ai: {
      title: "AI helper",
      subtitle:
        "Мини-интеграция показывает подход: frontend вызывает serverless API, API при наличии ключей обращается к YandexGPT, а без ключей возвращает fallback summary.",
      promptLabel: "Контекст для pitch",
      promptPlaceholder:
        "Например: нужен backend/fullstack разработчик для команды, где много API, realtime и Angular...",
      resultTitle: "Сгенерированный pitch",
      defaultContext:
        "Команда ищет backend/fullstack разработчика для корпоративного продукта с REST/gRPC, real-time обновлениями и современным frontend.",
    },
    contact: {
      title: "Контакты",
      subtitle:
        "Форма проходит через serverless API: валидация, loading/success/error состояния и email-адаптер. Для production достаточно добавить ключи провайдера.",
      fields: {
        name: "Имя",
        phone: "Телефон",
        email: "Email",
        message: "Комментарий",
      },
      placeholders: {
        name: "Как к вам обращаться",
        phone: "+7 ...",
        email: "name@company.com",
        message: "Расскажите о задаче, команде или вакансии",
      },
      submit: "Отправить",
      sending: "Отправляю...",
      success: "Спасибо! Заявка принята, API отработал успешно.",
      error: "Не получилось отправить. Проверьте поля или попробуйте позже.",
    },
    footer: "qliquiz",
  },
  en: {
    meta: {
      title: "Artem Gorev | Backend / Fullstack Developer",
      description:
        "Bilingual portfolio for Artem Gorev: backend, fullstack, REST/gRPC, WebSockets, PostgreSQL, Redis, Docker, Angular and React.",
    },
    nav: ["Profile", "Stack", "Experience", "AI", "Contact"],
    actions: {
      contact: "Discuss a task",
      download: "Download CV",
      askAi: "Generate pitch",
      themeLight: "Light theme",
      themeDark: "Dark theme",
      language: "Переключить на русский",
    },
    hero: {
      eyebrow: "Backend engineer with fullstack judgment",
      title: "I design APIs, real-time systems and interfaces that remain pleasant to evolve",
      lead:
        "I am Artem Gorev, a software engineer from Irkutsk. I am building enterprise web apps, REST/gRPC integrations, WebSocket flows and React/Angular frontends.",
      facts: ["Open to remote / relocation", "English B2", "Go, Node.js, C#, TypeScript"],
      availability: "Open to remote work, hybrid roles and relocation",
    },
    stats: [
      { value: "2+", label: "years of professional experience" },
      { value: "14 -> 19", label: "Angular migration ownership" },
      { value: "REST/gRPC", label: "integration contracts" },
      { value: "B2", label: "English for team collaboration" },
    ],
    about: {
      title: "Short profile",
      text:
        "I enjoy working at the boundary of backend and frontend: understanding the product scenario, designing the contract, implementing server-side logic, and polishing the interface until it feels usable. I care about clean architecture, strong typing, observability and decisions that do not become debt right after launch.",
      highlights: [
        "Designed REST and gRPC layers for internal enterprise systems.",
        "Built WebSocket-based real-time updates for data-dense interfaces.",
        "Worked with PostgreSQL, Redis, Docker and modular service structure.",
        "Collaborated with designers, backend engineers and stakeholders in Agile/Scrum workflows.",
      ],
    },
    stack: {
      title: "A practical stack",
      subtitle: "Technologies I can use beyond checkbox level, with an understanding of trade-offs.",
      groups: [
        {
          icon: "backend",
          title: "Backend",
          items: ["Go", "Node.js", "C#", "Java", "REST API", "gRPC", "WebSockets", "JWT/RBAC"],
        },
        {
          icon: "data",
          title: "Data & infra",
          items: ["PostgreSQL", "MySQL", "MSSQL", "Redis", "Docker", "Nginx", "CI/CD basics"],
        },
        {
          icon: "frontend",
          title: "Frontend",
          items: ["TypeScript", "React", "Angular 19", "TanStack Query", "Orval", "Tailwind CSS", "Zustand/NgRx"],
        },
        {
          icon: "ai",
          title: "AI & applied CS",
          items: ["GPT", "OpenAI-ready APIs", "Computer Vision", "Classic ML", "Prompt review", "Code assistants"],
        },
      ],
    },
    work: {
      title: "Experience and cases",
      items: [
        {
          company: "IPC (IPK)",
          role: "Web Developer",
          period: "Nov 2024 — Present",
          description:
            "Enterprise applications, backend integrations, real-time interfaces and frontend modernization.",
          bullets: [
            "Integrated REST/gRPC communication and contributed to backend logic in Go and Node.js.",
            "Implemented WebSocket features for dynamic interfaces and live updates.",
            "Led Angular 14 -> Angular 19 migration, improving DX, maintainability and performance.",
            "Brought TanStack Query, Orval and Tailwind CSS into production workflows.",
          ],
        },
        {
          company: "Real-time Backend Platform",
          role: "Personal project",
          period: "Clean architecture lab",
          description:
            "A personal backend platform for practicing real-time architecture, auth and infrastructure decisions.",
          bullets: [
            "Built Go services with REST, gRPC and WebSocket communication.",
            "Implemented JWT authentication and role-based authorization.",
            "Designed PostgreSQL schemas and added Redis for cache/session flows.",
            "Containerized services with Docker and separated the project into readable modules.",
          ],
        },
      ],
    },
    workflow: {
      title: "How I work",
      cards: [
        {
          icon: "process",
          title: "Contract first",
          text: "I clarify the scenario, ownership boundaries and API contract early. It reduces chaos across frontend, backend and product.",
        },
        {
          icon: "blocks",
          title: "Structure second",
          text: "I split projects into modules, keep domain logic away from transport and UI, and avoid hiding complexity in random helpers.",
        },
        {
          icon: "git",
          title: "Reviewable iterations",
          text: "I write changes that can be reviewed: explicit states, error handling and minimal hidden side effects.",
        },
        {
          icon: "sparkle",
          title: "AI as acceleration",
          text: "I use AI for drafts, option search, edge-case review and documentation, while checking final decisions manually.",
        },
      ],
    },
    ai: {
      title: "AI helper",
      subtitle:
        "This mini integration demonstrates the approach: frontend calls a serverless API, the API uses YandexGPT when credentials exist, and falls back to a deterministic summary otherwise.",
      promptLabel: "Pitch context",
      promptPlaceholder:
        "For example: we need a backend/fullstack developer for a team with many APIs, realtime flows and Angular...",
      resultTitle: "Generated pitch",
      defaultContext:
        "A team is looking for a backend/fullstack developer for an enterprise product with REST/gRPC, real-time updates and modern frontend.",
    },
    contact: {
      title: "Contact",
      subtitle:
        "The form goes through a serverless API: validation, loading/success/error states and an email adapter. For production, add provider keys.",
      fields: {
        name: "Name",
        phone: "Phone",
        email: "Email",
        message: "Message",
      },
      placeholders: {
        name: "How should I address you?",
        phone: "+1 ...",
        email: "name@company.com",
        message: "Tell me about the role, team or task",
      },
      submit: "Send",
      sending: "Sending...",
      success: "Thanks! The request was accepted and the API completed successfully.",
      error: "Could not send the message. Check the fields or try again later.",
    },
    footer: "qliquiz",
  },
} as const;

export type IconKey = keyof typeof iconMap;
