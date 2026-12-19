"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { en } from "@/i18n/en";

const ENDPOINT = "https://api.web3forms.com/submit";

const initial = {
  name: "",
  email: "",
  projectType: "", // شماره‌ی گزینه (برای اینکه ایمیلی که به آریا می‌رسد همیشه انگلیسی باشد)
  location: "",
  message: "",
};

type FormState = typeof initial;
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok" }
  | { kind: "error"; text: string };

const inputClass =
  "w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm font-light text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold disabled:opacity-60";

const labelClass =
  "mb-1 block text-[10px] tracking-[0.2em] text-white/50 rtl:text-xs";

export default function ContactForm() {
  const { d, isRTL } = useLang();
  const f = d.form;

  const [form, setForm] = useState<FormState>(initial);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  const bind =
    (key: keyof FormState) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((previous) => ({ ...previous, [key]: event.target.value }));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const name = form.name.trim();
    const email = form.email.trim();
    const location = form.location.trim();
    const message = form.message.trim();

    if (!name || !email || form.projectType === "" || !location || !message) {
      setStatus({ kind: "error", text: f.errFill });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ kind: "error", text: f.errEmail });
      return;
    }

    // فیلد مخفی ضد اسپم: ربات‌ها تیک می‌زنند، آدم‌ها نه
    const trap = event.currentTarget.elements.namedItem(
      "botcheck"
    ) as HTMLInputElement | null;
    if (trap?.checked) {
      setStatus({ kind: "ok" });
      setForm(initial);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setStatus({ kind: "error", text: f.errConfig });
      return;
    }

    // ایمیل برای آریا همیشه با نام انگلیسی نوع پروژه ارسال می‌شود
    const projectTypeEn = en.projectTypes[Number(form.projectType)];

    setStatus({ kind: "sending" });

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `${en.form.mailSubject}: ${projectTypeEn}`,
          from_name: "Arya Aghel Website",
          name,
          email,
          project_type: projectTypeEn,
          project_location: location,
          message,
        }),
        signal: controller.signal,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "send-failed");
      }

      setStatus({ kind: "ok" });
      setForm(initial);
    } catch (error) {
      let text = f.errGeneric;

      if (error instanceof DOMException && error.name === "AbortError") {
        text = f.errTimeout;
      } else if (
        !isRTL &&
        error instanceof Error &&
        error.message !== "Failed to fetch" &&
        error.message !== "send-failed"
      ) {
        // پیام سرویس فقط انگلیسی است، پس فقط در نسخه‌ی انگلیسی نشانش می‌دهیم
        text = error.message;
      }

      setStatus({ kind: "error", text });
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-2"
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          {f.name.label} *
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={bind("name")}
          className={inputClass}
          placeholder={f.name.placeholder}
          maxLength={100}
          required
          disabled={sending}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {f.email.label} *
        </label>
        {/* ایمیل همیشه چپ‌به‌راست نوشته می‌شود، حتی در صفحه‌ی فارسی */}
        <input
          id="email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          value={form.email}
          onChange={bind("email")}
          className={`${inputClass} text-start`}
          placeholder={f.email.placeholder}
          maxLength={254}
          required
          disabled={sending}
        />
      </div>

      <div>
        <label htmlFor="projectType" className={labelClass}>
          {f.projectType.label} *
        </label>
        <select
          id="projectType"
          name="projectType"
          value={form.projectType}
          onChange={bind("projectType")}
          className={`${inputClass} [color-scheme:dark]`}
          required
          disabled={sending}
        >
          <option value="" disabled>
            {f.projectType.placeholder}
          </option>
          {d.projectTypes.map((type, index) => (
            <option key={type} value={index}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="location" className={labelClass}>
          {f.location.label} *
        </label>
        <input
          id="location"
          name="location"
          value={form.location}
          onChange={bind("location")}
          className={inputClass}
          placeholder={f.location.placeholder}
          maxLength={150}
          required
          disabled={sending}
        />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="message" className={labelClass}>
          {f.message.label} *
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={bind("message")}
          className={`${inputClass} min-h-32 resize-y`}
          placeholder={f.message.placeholder}
          maxLength={5000}
          required
          disabled={sending}
        />
      </div>

      {/* ضد اسپم */}
      <div aria-hidden="true" className="hidden">
        <label htmlFor="botcheck">{f.honeypot}</label>
        <input
          id="botcheck"
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="md:col-span-2" aria-live="polite">
        {status.kind === "error" && (
          <p role="alert" className="text-sm leading-6 text-red-400">
            {status.text}
          </p>
        )}
        {status.kind === "ok" && (
          <p role="status" className="text-sm leading-6 text-gold">
            {f.ok}
          </p>
        )}
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          disabled={sending}
          className="group inline-flex items-center gap-5 border border-gold/60 px-7 py-4 text-xs tracking-[0.18em] text-white transition-colors duration-300 hover:bg-gold hover:text-bg disabled:cursor-not-allowed disabled:opacity-50 rtl:text-sm"
        >
          {sending ? f.sending : f.submit}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          >
            {sending ? "…" : isRTL ? "↖" : "↗"}
          </span>
        </button>
      </div>
    </form>
  );
}