
"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { site } from "@/lib/site";

const initial = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  location: "",
  area: "",
  budget: "",
  message: "",
};

type FormState = typeof initial;

type Status =
  | { kind: "idle" }
  | { kind: "ok"; url: string }
  | { kind: "error"; text: string };

const inputClass =
  "w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm font-light text-white outline-none transition-colors placeholder:text-white/30 focus:border-gold";

const labelClass =
  "mb-1 block text-[10px] tracking-[0.2em] text-white/50 rtl:text-xs";

export default function ContactForm() {
  const { d, isRTL } = useLang();
  const f = d.form;

  const [form, setForm] = useState<FormState>(initial);
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const bind =
    (key: keyof FormState) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setForm((previous) => ({
        ...previous,
        [key]: event.target.value,
      }));
      setStatus({ kind: "idle" });
    };

  function onFilesChange(event: ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(event.target.files ?? []);
    setFiles(selectedFiles);
    setStatus({ kind: "idle" });
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const name = form.name.trim();
    const phone = form.phone.trim();
    const email = form.email.trim();
    const location = form.location.trim();
    const message = form.message.trim();

    if (
      !name ||
      !phone ||
      form.projectType === "" ||
      !location ||
      !message
    ) {
      setStatus({
        kind: "error",
        text: isRTL
          ? "لطفاً تمام فیلدهای ضروری را تکمیل کنید."
          : "Please complete all required fields.",
      });
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        kind: "error",
        text: isRTL
          ? "لطفاً یک آدرس ایمیل معتبر وارد کنید."
          : "Please enter a valid email address.",
      });
      return;
    }

    const projectType = d.projectTypes[Number(form.projectType)];

    const lines = [
      isRTL ? "درخواست جدید از وب‌سایت آریا عاقل" : "New inquiry from Arya Aghel website",
      "",
      `${isRTL ? "نام و نام خانوادگی" : "Full name"}: ${name}`,
      `${isRTL ? "شماره تماس" : "Phone"}: ${phone}`,
      ...(email ? [`${isRTL ? "ایمیل" : "Email"}: ${email}`] : []),
      `${isRTL ? "نوع پروژه" : "Project type"}: ${projectType}`,
      `${isRTL ? "مکان پروژه" : "Project location"}: ${location}`,
      ...(form.area.trim()
        ? [`${isRTL ? "متراژ تقریبی" : "Approximate area"}: ${form.area.trim()}`]
        : []),
      ...(form.budget.trim()
        ? [`${isRTL ? "بودجه تقریبی" : "Estimated budget"}: ${form.budget.trim()}`]
        : []),
      "",
      `${isRTL ? "توضیحات پروژه" : "Project details"}:`,
      message,
      "",
      ...(files.length
        ? [
            `${isRTL ? "فایل‌های انتخاب‌شده (نیازمند پیوست دستی در واتساپ)" : "Selected files (please attach manually in WhatsApp)"}:`,
            ...files.map((file) => `- ${file.name}`),
          ]
        : []),
    ];

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    setStatus({ kind: "ok", url });

    // واتساپ در تب جدید باز می‌شود؛ فایل‌ها باید دستی در چت پیوست شوند.
    window.open(url, "_blank");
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
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          {isRTL ? "شماره تماس" : "PHONE NUMBER"} *
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          dir="ltr"
          autoComplete="tel"
          value={form.phone}
          onChange={bind("phone")}
          className={`${inputClass} text-start`}
          placeholder={isRTL ? "0912 000 0000" : "+98 912 000 0000"}
          maxLength={30}
          required
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {f.email.label}
        </label>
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
        />
      </div>

      <div>
        <label htmlFor="area" className={labelClass}>
          {isRTL ? "متراژ تقریبی" : "APPROXIMATE AREA"}
        </label>
        <input
          id="area"
          name="area"
          value={form.area}
          onChange={bind("area")}
          className={inputClass}
          placeholder={isRTL ? "مثلاً ۲۵۰ متر مربع" : "e.g. 250 sqm"}
          maxLength={100}
        />
      </div>

      <div>
        <label htmlFor="budget" className={labelClass}>
          {isRTL ? "بودجه تقریبی" : "ESTIMATED BUDGET"}
        </label>
        <input
          id="budget"
          name="budget"
          value={form.budget}
          onChange={bind("budget")}
          className={inputClass}
          placeholder={isRTL ? "بودجه موردنظر شما" : "Your estimated budget"}
          maxLength={100}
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
        />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="attachments" className={labelClass}>
          {isRTL ? "تصاویر و نقشه‌های پروژه" : "PROJECT IMAGES & DRAWINGS"}
        </label>

        <input
          id="attachments"
          name="attachments"
          type="file"
          multiple
          accept="image/*,.pdf,.dwg,.dxf"
          onChange={onFilesChange}
          className="mt-3 block w-full text-sm text-white/60 file:me-4 file:border file:border-gold/50 file:bg-transparent file:px-4 file:py-3 file:text-xs file:tracking-wider file:text-gold file:transition-colors hover:file:bg-gold/10"
        />

        <p className="mt-3 text-xs leading-6 text-white/40">
          {isRTL
            ? "پس از باز شدن واتساپ، فایل‌های انتخاب‌شده را در گفتگو به‌صورت دستی پیوست و ارسال کنید."
            : "After WhatsApp opens, manually attach and send your selected files in the chat."}
        </p>

        {files.length > 0 && (
          <ul className="mt-3 space-y-1 text-xs text-white/60">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`}>• {file.name}</li>
            ))}
          </ul>
        )}
      </div>

      <div className="md:col-span-2" aria-live="polite">
        {status.kind === "error" && (
          <p role="alert" className="text-sm leading-6 text-red-400">
            {status.text}
          </p>
        )}

        {status.kind === "ok" && (
          <div className="space-y-2 text-sm leading-6 text-gold">
            <p>
              {isRTL
                ? "پیام آماده شده است. لطفاً در واتساپ آن را ارسال کنید و فایل‌ها را دستی پیوست کنید."
                : "Your message is ready. Send it in WhatsApp and attach your files manually."}
            </p>
            <a
              href={status.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block underline underline-offset-4"
            >
              {isRTL ? "باز کردن دوباره واتساپ" : "Open WhatsApp again"}
            </a>
          </div>
        )}
      </div>

      <div className="md:col-span-2">
        <button
          type="submit"
          className="group inline-flex items-center gap-5 border border-gold/60 px-7 py-4 text-xs tracking-[0.18em] text-white transition-colors duration-300 hover:bg-gold hover:text-bg rtl:text-sm"
        >
          {isRTL ? "ادامه در واتساپ" : "CONTINUE TO WHATSAPP"}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          >
            {isRTL ? "↖" : "↗"}
          </span>
        </button>
      </div>
    </form>
  );
}
