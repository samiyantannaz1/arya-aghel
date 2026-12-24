
"use client";

import Link from "next/link";
import Container from "@/components/Container";
import { useLang } from "@/i18n/LanguageContext";
import { nav } from "@/lib/site";

export default function Footer() {
  const { d, lang, isRTL } = useLang();

  // سال شمسی برای فارسی، میلادی برای انگلیسی
  const year = new Intl.DateTimeFormat(
    lang === "fa" ? "fa-IR-u-ca-persian" : "en-US",
    { year: "numeric" }
  ).format(new Date());

  return (
    <footer className="relative z-10 border-t border-white/10 bg-bg text-white">
      <Container className="pb-6 pt-16 sm:pt-20 lg:pt-24">
        <div className="flex flex-col gap-8 border-b border-white/15 pb-12 sm:pb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Link
              href="/"
              className="inline-block text-xl font-light tracking-[0.18em] sm:text-2xl"
            >
              {"ARYA AGHEL"}
              <span className="text-gold">.</span>
            </Link>

            <p className="mt-3 text-[10px] tracking-[0.3em] text-white/50 sm:text-xs">
              {d.site.tagline.toUpperCase()}
            </p>

            <p className="mt-5 max-w-md text-sm leading-8 text-white/55">
              {d.hero.slogan}
            </p>
          </div>

          <div className="max-w-xl">
            <h2 className="text-3xl font-light leading-tight sm:text-4xl lg:text-5xl">
              {d.footer.cta}
            </h2>

            <p className="mt-4 max-w-md text-sm leading-7 text-white/55">
              {d.footer.blurb}
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex min-h-12 items-center gap-5 rounded-full border border-gold px-6 py-3 text-xs tracking-[0.12em] transition-colors duration-300 hover:bg-gold hover:text-black"
            >
              {d.footer.start}
              <span aria-hidden="true">{isRTL ? "↖" : "↗"}</span>
            </Link>
          </div>
        </div>

        <div className="py-10 sm:py-12">
          <h3 className="mb-5 text-[10px] tracking-[0.25em] text-white/40">
            {d.footer.explore}
          </h3>

          <nav
            aria-label={d.ui.footerNav}
            className="flex flex-col items-start gap-3"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-white/75 transition-colors hover:text-gold"
              >
                {d.nav[item.key]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © {year} {"ARYA AGHEL"}. {d.footer.rights}
          </p>

          <p className="text-xs text-white/50">
            {d.footer.websiteBy}{" "}
            <span className="text-gold">{d.site.credit}</span>
          </p>

          <a
            href="#"
            className="w-fit text-xs text-white/50 transition-colors hover:text-gold"
          >
            {d.footer.top} ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
