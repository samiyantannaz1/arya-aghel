"use client";

import BorderDrawButton from "@/components/BorderDrawButton";
import Container from "@/components/Container";
import { useLang } from "@/i18n/LanguageContext";

export default function NotFound() {
  const { d } = useLang();
  const t = d.notFound;

  return (
    <main className="flex min-h-screen items-center overflow-x-clip pb-24 pt-36 text-white">
      <Container size="narrow" className="text-center">
        <p className="text-[clamp(4rem,12vw,9rem)] font-extralight leading-none tracking-tight text-gold/40">
          {t.code}
        </p>
        <h1 className="mt-6 text-2xl font-light md:text-4xl rtl:leading-[1.4]">
          {t.title}
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-white/50 rtl:leading-8">
          {t.text}
        </p>
        <div className="mt-12">
          <BorderDrawButton href="/">{t.back}</BorderDrawButton>
        </div>
      </Container>
    </main>
  );
}