"use client";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  GitBranch,
  Loader2,
  Mail,
  Moon,
  Send,
  Sun,
  TerminalSquare,
} from "lucide-react";
import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { contacts, content, iconMap, Locale, locales, type IconKey } from "@/lib/content";

type Theme = "light" | "dark";
type ApiState = "idle" | "loading" | "success" | "error";

const cvFiles: Record<Locale, string> = {
  ru: "/CV-ru.pdf",
  en: "/CV-en.pdf",
};

const orbitNodes = [
  { label: "API", left: "84%", top: "50%" },
  { label: "UI", left: "60.5%", top: "82.3%" },
  { label: "DB", left: "22.5%", top: "70%" },
  { label: "AI", left: "22.5%", top: "30%" },
  { label: "DX", left: "60.5%", top: "17.7%" },
];

export default function Home() {
  const [locale, setLocale] = useState<Locale>("ru");
  const [theme, setTheme] = useState<Theme>("dark");
  const t = content[locale];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedLocale = window.localStorage.getItem("locale") as Locale | null;
      const storedTheme = window.localStorage.getItem("theme") as Theme | null;

      if (storedLocale && locales.includes(storedLocale)) setLocale(storedLocale);
      if (storedTheme === "light" || storedTheme === "dark") {
        setTheme(storedTheme);
      } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
        setTheme("light");
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("locale", locale);
    window.localStorage.setItem("theme", theme);
  }, [locale, theme]);

  const nextLocale = locale === "ru" ? "en" : "ru";

  return (
    <main className="relative overflow-hidden">
      <Header
        locale={locale}
        theme={theme}
        nav={t.nav}
        onLocale={() => setLocale(nextLocale)}
        onTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
        languageLabel={t.actions.language}
        themeLabel={theme === "dark" ? t.actions.themeLight : t.actions.themeDark}
      />

      <section id="profile" className="section-shell grid min-h-screen items-center gap-10 pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:pt-20">
        <div className="max-w-3xl">
          <p className="eyebrow">{t.hero.eyebrow}</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] text-ink-950 dark:text-white sm:text-6xl lg:text-7xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-700 dark:text-ink-100/80">
            {t.hero.lead}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {t.hero.facts.map((fact) => (
              <span className="chip" key={fact}>
                {fact}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              className="focus-ring inline-flex items-center justify-center rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-signal-500 dark:bg-white dark:text-ink-950 dark:hover:bg-signal-300"
              href="#contact"
            >
              {t.actions.contact}
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </a>
            <a
              className="focus-ring inline-flex items-center justify-center rounded-full border border-ink-900/15 bg-white/70 px-5 py-3 text-sm font-semibold text-ink-950 transition hover:-translate-y-0.5 hover:border-signal-500 dark:border-white/15 dark:bg-white/5 dark:text-white"
              href={cvFiles[locale]}
            >
              <Download className="mr-2 h-4 w-4" />
              {t.actions.download}
            </a>
          </div>
        </div>

        <HeroConsole locale={locale} availability={t.hero.availability} />
      </section>

      <section className="section-shell py-10">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {t.stats.map((stat) => (
            <div className="glass rounded-2xl p-5" key={stat.label}>
              <div className="font-mono text-3xl font-semibold text-ink-950 dark:text-white">{stat.value}</div>
              <div className="mt-2 text-sm leading-6 text-ink-700 dark:text-ink-100/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-shell grid gap-8 py-16 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionTitle eyebrow="Profile" title={t.about.title} />
        <div className="space-y-6">
          <p className="text-xl leading-9 text-ink-700 dark:text-ink-100/80">{t.about.text}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {t.about.highlights.map((item) => (
              <div className="flex gap-3 rounded-2xl border border-ink-900/10 bg-white/55 p-4 dark:border-white/10 dark:bg-white/5" key={item}>
                <CheckCircle2 className="mt-1 h-5 w-5 flex-none text-signal-500" />
                <p className="text-sm leading-6 text-ink-700 dark:text-ink-100/75">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stack" className="section-shell py-16">
        <SectionTitle eyebrow="Stack" title={t.stack.title} subtitle={t.stack.subtitle} />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {t.stack.groups.map((group) => (
            <StackGroup group={group} key={group.title} />
          ))}
        </div>
      </section>

      <section id="experience" className="section-shell py-16">
        <SectionTitle eyebrow="Experience" title={t.work.title} />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {t.work.items.map((item) => (
            <article className="glass rounded-3xl p-6" key={item.company}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs uppercase text-signal-500 dark:text-signal-300">{item.period}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-ink-950 dark:text-white">{item.company}</h3>
                  <p className="mt-1 text-sm font-medium text-ink-700 dark:text-ink-100/70">{item.role}</p>
                </div>
                <TerminalSquare className="h-9 w-9 text-amberline-500" />
              </div>
              <p className="mt-5 leading-7 text-ink-700 dark:text-ink-100/75">{item.description}</p>
              <ul className="mt-5 space-y-3">
                {item.bullets.map((bullet) => (
                  <li className="flex gap-3 text-sm leading-6 text-ink-700 dark:text-ink-100/75" key={bullet}>
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal-500" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell py-16">
        <SectionTitle eyebrow="Workflow" title={t.workflow.title} />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {t.workflow.cards.map((card) => (
            <ProcessCard card={card} key={card.title} />
          ))}
        </div>
      </section>

      <section id="ai" className="section-shell grid gap-8 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionTitle eyebrow="AI" title={t.ai.title} subtitle={t.ai.subtitle} />
        <AiHelper key={locale} locale={locale} />
      </section>

      <section id="contact" className="section-shell grid gap-8 py-16 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionTitle eyebrow="Contact" title={t.contact.title} subtitle={t.contact.subtitle} />
          <div className="mt-8 grid gap-3">
            <ContactLink icon={<Mail className="h-4 w-4" />} label={contacts.email} href={`mailto:${contacts.email}`} />
            <ContactLink icon={<GitBranch className="h-4 w-4" />} label="github.com/qliquiz" href={contacts.github} />
            <ContactLink icon={<BriefcaseBusiness className="h-4 w-4" />} label="linkedin.com/in/qliquiz" href={contacts.linkedin} />
          </div>
        </div>
        <ContactForm locale={locale} />
      </section>

      <footer className="section-shell pb-10 pt-6">
        <div className="border-t border-ink-900/10 pt-6 text-sm text-ink-700 dark:border-white/10 dark:text-ink-100/60">
          {t.footer}
        </div>
      </footer>
    </main>
  );
}

function Header({
  locale,
  theme,
  nav,
  onLocale,
  onTheme,
  languageLabel,
  themeLabel,
}: {
  locale: Locale;
  theme: Theme;
  nav: readonly string[];
  onLocale: () => void;
  onTheme: () => void;
  languageLabel: string;
  themeLabel: string;
}) {
  const anchors = ["#profile", "#stack", "#experience", "#ai", "#contact"];

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-full px-4 py-3">
        <a className="focus-ring rounded-full font-mono text-sm font-semibold text-ink-950 dark:text-white" href="#profile">
          AG / CV
        </a>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item, index) => (
            <a
              className="focus-ring rounded-full px-3 py-2 text-sm text-ink-700 transition hover:bg-ink-950/5 dark:text-ink-100/75 dark:hover:bg-white/10"
              href={anchors[index]}
              key={item}
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            aria-label={languageLabel}
            className="focus-ring rounded-full border border-ink-900/10 bg-white/70 px-3 py-2 font-mono text-xs font-semibold text-ink-950 transition hover:border-signal-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            onClick={onLocale}
            type="button"
          >
            {locale === "ru" ? "EN" : "RU"}
          </button>
          <button
            aria-label={themeLabel}
            className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-900/10 bg-white/70 text-ink-950 transition hover:border-signal-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            onClick={onTheme}
            type="button"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}

function HeroConsole({ locale, availability }: { locale: Locale; availability: string }) {
  const lines =
    locale === "ru"
      ? ["contract: REST/gRPC", "transport: WebSockets", "storage: PostgreSQL + Redis", "delivery: Docker + Vercel", "ai: all-ready"]
      : ["contract: REST/gRPC", "transport: WebSockets", "storage: PostgreSQL + Redis", "delivery: Docker + Vercel", "ai: all-ready"];

  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[2rem] bg-signal-400/20 blur-3xl" />
      <div className="glass relative overflow-hidden rounded-[2rem] p-5 shadow-glow">
        <div className="absolute inset-x-0 top-0 h-32 animate-scan bg-gradient-to-b from-transparent via-signal-300/20 to-transparent" />
        <div className="flex items-center justify-between border-b border-ink-900/10 pb-4 dark:border-white/10">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-[#ef6f6c]" />
            <span className="h-3 w-3 rounded-full bg-amberline-300" />
            <span className="h-3 w-3 rounded-full bg-signal-400" />
          </div>
          <span className="font-mono text-xs text-ink-700 dark:text-ink-100/60">artem.workflow.ts</span>
        </div>
        <div className="grid gap-4 pt-5 lg:grid-cols-[1fr_0.8fr]">
          <div className="space-y-3 font-mono text-sm">
            {lines.map((line, index) => (
              <div className="rounded-xl bg-ink-950 px-4 py-3 text-ink-50 dark:bg-black/35" key={line}>
                <span className="text-signal-300">0{index + 1}</span>
                <span className="ml-4">{line}</span>
              </div>
            ))}
          </div>
          <div className="grid place-items-center rounded-2xl border border-ink-900/10 bg-white/50 p-5 dark:border-white/10 dark:bg-white/5">
            <div className="relative aspect-square w-full max-w-64">
              {orbitNodes.map((node) => (
                <div
                  className="absolute grid h-16 w-16 place-items-center rounded-2xl border border-ink-900/10 bg-white text-sm font-semibold shadow-soft dark:border-white/10 dark:bg-ink-900"
                  key={node.label}
                  style={{
                    left: node.left,
                    top: node.top,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  {node.label}
                </div>
              ))}
              <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink-950 text-center font-mono text-xs font-semibold text-white shadow-glow dark:bg-white dark:text-ink-950">
                AG
                <br />
                core
              </div>
            </div>
            <p className="mt-4 text-center text-sm leading-6 text-ink-700 dark:text-ink-100/70">{availability}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-ink-950 dark:text-white sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-4 text-lg leading-8 text-ink-700 dark:text-ink-100/70">{subtitle}</p> : null}
    </div>
  );
}

function StackGroup({ group }: { group: { icon: string; title: string; items: readonly string[] } }) {
  const Icon = iconMap[group.icon as IconKey];
  return (
    <article className="glass rounded-3xl p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-signal-500/10 text-signal-500 dark:bg-signal-300/10 dark:text-signal-300">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="text-xl font-semibold text-ink-950 dark:text-white">{group.title}</h3>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <span className="rounded-full bg-ink-950/5 px-3 py-1 text-sm text-ink-700 dark:bg-white/10 dark:text-ink-100/75" key={item}>
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}

function ProcessCard({ card }: { card: { icon: string; title: string; text: string } }) {
  const Icon = iconMap[card.icon as IconKey];
  return (
    <article className="rounded-3xl border border-ink-900/10 bg-white/45 p-5 dark:border-white/10 dark:bg-white/5">
      <Icon className="h-7 w-7 text-amberline-500" />
      <h3 className="mt-5 text-xl font-semibold text-ink-950 dark:text-white">{card.title}</h3>
      <p className="mt-3 text-sm leading-6 text-ink-700 dark:text-ink-100/70">{card.text}</p>
    </article>
  );
}

function AiHelper({ locale }: { locale: Locale }) {
  const t = content[locale];
  const [context, setContext] = useState<string>(t.ai.defaultContext);
  const [state, setState] = useState<ApiState>("idle");
  const [result, setResult] = useState<string>("");

  async function submit() {
    setState("loading");
    setResult("");
    try {
      const response = await fetch("/api/ai-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, context }),
      });
      const data = (await response.json()) as { summary?: string; error?: string };
      if (!response.ok || !data.summary) throw new Error(data.error ?? "AI request failed");
      setResult(data.summary);
      setState("success");
    } catch {
      setState("error");
    }
  }

  return (
    <div className="glass rounded-3xl p-5">
      <label className="text-sm font-semibold text-ink-950 dark:text-white" htmlFor="ai-context">
        {t.ai.promptLabel}
      </label>
      <textarea
        className="focus-ring mt-3 min-h-32 w-full resize-y rounded-2xl border border-ink-900/10 bg-white/80 p-4 text-sm leading-6 text-ink-950 outline-none dark:border-white/10 dark:bg-black/20 dark:text-white"
        id="ai-context"
        onChange={(event) => setContext(event.target.value)}
        placeholder={t.ai.promptPlaceholder}
        value={context}
      />
      <button
        className="focus-ring mt-4 inline-flex items-center rounded-full bg-signal-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
        disabled={state === "loading"}
        onClick={submit}
        type="button"
      >
        {state === "loading" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <SparkIcon />}
        {t.actions.askAi}
      </button>
      <div className="mt-5 rounded-2xl border border-ink-900/10 bg-ink-950 p-4 text-ink-50 dark:border-white/10 dark:bg-black/35">
        <p className="font-mono text-xs uppercase text-signal-300">{t.ai.resultTitle}</p>
        <p className="mt-3 min-h-20 whitespace-pre-wrap text-sm leading-7 text-ink-50/85">
          {state === "error" ? "AI endpoint returned an error. Check Yandex Cloud env vars or retry." : result || "await generatePitch(context)"}
        </p>
      </div>
    </div>
  );
}

function SparkIcon() {
  return <TerminalSquare className="mr-2 h-4 w-4" />;
}

function ContactForm({ locale }: { locale: Locale }) {
  const t = content[locale].contact;
  const [state, setState] = useState<ApiState>("idle");
  const [message, setMessage] = useState("");

  const statusText = useMemo(() => {
    if (state === "success") return t.success;
    if (state === "error") return message || t.error;
    return "";
  }, [message, state, t.error, t.success]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, locale }),
      });
      const data = (await response.json()) as { message?: string; error?: string };
      if (!response.ok) throw new Error(data.error ?? t.error);
      setState("success");
      setMessage(data.message ?? t.success);
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : t.error);
    }
  }

  return (
    <form className="glass grid gap-4 rounded-3xl p-5" onSubmit={onSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t.fields.name} name="name" placeholder={t.placeholders.name} required />
        <Field label={t.fields.phone} name="phone" placeholder={t.placeholders.phone} required />
      </div>
      <Field label={t.fields.email} name="email" placeholder={t.placeholders.email} required type="email" />
      <label className="text-sm font-semibold text-ink-950 dark:text-white">
        {t.fields.message}
        <textarea
          className="focus-ring mt-2 min-h-36 w-full resize-y rounded-2xl border border-ink-900/10 bg-white/80 p-4 text-sm font-normal leading-6 text-ink-950 outline-none dark:border-white/10 dark:bg-black/20 dark:text-white"
          name="message"
          placeholder={t.placeholders.message}
          required
        />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="focus-ring inline-flex items-center justify-center rounded-full bg-ink-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-white dark:text-ink-950"
          disabled={state === "loading"}
          type="submit"
        >
          {state === "loading" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
          {state === "loading" ? t.sending : t.submit}
        </button>
        {statusText ? (
          <p className={state === "success" ? "text-sm text-signal-500 dark:text-signal-300" : "text-sm text-red-600 dark:text-red-300"}>
            {statusText}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  required,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  required?: boolean;
  type?: string;
}) {
  return (
    <label className="text-sm font-semibold text-ink-950 dark:text-white">
      {label}
      <input
        className="focus-ring mt-2 w-full rounded-2xl border border-ink-900/10 bg-white/80 px-4 py-3 text-sm font-normal text-ink-950 outline-none dark:border-white/10 dark:bg-black/20 dark:text-white"
        name={name}
        placeholder={placeholder}
        required={required}
        type={type}
      />
    </label>
  );
}

function ContactLink({ icon, label, href }: { icon: ReactNode; label: string; href: string }) {
  return (
    <a
      className="focus-ring inline-flex items-center gap-3 rounded-2xl border border-ink-900/10 bg-white/55 px-4 py-3 text-sm font-medium text-ink-950 transition hover:border-signal-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
      href={href}
      rel="noreferrer"
      target={href.startsWith("http") ? "_blank" : undefined}
    >
      {icon}
      {label}
      <ArrowUpRight className="ml-auto h-4 w-4 text-ink-700 dark:text-ink-100/60" />
    </a>
  );
}
