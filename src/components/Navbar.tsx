
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";
import { useLang } from "@/i18n/LanguageContext";
import { nav } from "@/lib/site";

// تنظیمات لوگوی دسکتاپ
const ROW_CENTER = 101;
const NAME_X = 69.5;
const NAME_Y = 0.08;

// اندازه نوشته برند؛ مستقل از زبان
const NAME_SIZE = 0.19;

const clean = (path: string) =>
  path.length > 1 ? path.replace(/\/$/, "") : path;

export default function Navbar() {
  const pathname = clean(usePathname());
  const [open, setOpen] = useState(false);
  const { d, lang, num, toggleLang } = useLang();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const moveLight = (event: React.MouseEvent<HTMLElement>) => {
    const box = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--x",
      `${((event.clientX - box.left) / box.width) * 100}%`
    );

    event.currentTarget.style.setProperty(
      "--y",
      `${((event.clientY - box.top) / box.height) * 100}%`
    );
  };

  const linkClass = (href: string) =>
    `font-wide whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.04em] transition-colors duration-300 lg:text-[13px] xl:text-[14px] ${
      isActive(href) ? "text-gold" : "text-white hover:text-gold"
    }`;

  // انتخاب مستقیم زبان
  const langButton = (
    <div
      dir="ltr"
      className="relative z-[80] flex items-center border border-white/25 text-[11px] font-bold"
    >
      <button
        type="button"
        onClick={() => lang !== "fa" && toggleLang()}
        aria-pressed={lang === "fa"}
        className={`px-3 py-1 transition-colors duration-300 ${
          lang === "fa"
            ? "text-gold"
            : "text-white/60 hover:text-white"
        }`}
      >
        FA
      </button>

      <span className="h-4 w-px bg-white/25" />

      <button
        type="button"
        onClick={() => lang !== "en" && toggleLang()}
        aria-pressed={lang === "en"}
        className={`px-3 py-1 transition-colors duration-300 ${
          lang === "en"
            ? "text-gold"
            : "text-white/60 hover:text-white"
        }`}
      >
        EN
      </button>
    </div>
  );

  const left = nav.slice(0, 3);
  const right = nav.slice(3);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* دسکتاپ */}
      <nav
        aria-label={d.ui.mainNav}
        className="relative hidden w-full items-center justify-between px-6 pb-6 pt-[86px] md:flex lg:px-[10%]"
      >
        <div className="flex flex-1 items-center gap-6 lg:gap-12 xl:gap-20">
          {left.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {d.nav[item.key]}
            </Link>
          ))}
        </div>

        <Link
          href="/"
          aria-label="ARYA AGHEL"
          className="absolute left-1/2 z-10 block -translate-x-1/2 [--h:58px]"
          style={{
            top: `calc(${ROW_CENTER}px - var(--h) / 2)`,
          }}
        >
          <BrandMark
            id="site-mark"
            className="text-white/90 transition-colors duration-300 hover:text-gold"
          />

          <span
            id="site-logo"
            onMouseMove={moveLight}
            className="metallic-logo absolute block whitespace-nowrap font-bold uppercase"
            style={{
              left: `${NAME_X}%`,
              top: `calc(var(--h) * ${NAME_Y})`,
              transform: "translateX(-50%)",
              fontSize: `calc(var(--h) * ${NAME_SIZE})`,
              letterSpacing: "0.28em",
            }}
          >
            ARYA AGHEL
          </span>
        </Link>

        <div className="flex flex-1 items-center justify-end gap-6 lg:gap-12 xl:gap-20">
          {right.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={linkClass(item.href)}
            >
              {d.nav[item.key]}
            </Link>
          ))}

          {langButton}
        </div>
      </nav>

      {/* موبایل: چیدمان ثابت در هر دو زبان */}
      <div
        dir="ltr"
        className="flex items-center justify-between px-7 py-4 md:hidden"
      >
        <Link
          href="/"
          aria-label="ARYA AGHEL"
          onClick={() => setOpen(false)}
          className="relative z-[80] block [--h:44px]"
        >
          <BrandMark
            id="site-mark-mobile"
            className="text-white/90 transition-colors duration-300"
          />

          <span
            id="site-logo-mobile"
            className="metallic-logo absolute block whitespace-nowrap font-bold uppercase"
            style={{
              left: `${NAME_X}%`,
              top: `calc(var(--h) * ${NAME_Y})`,
              transform: "translateX(-50%)",
              fontSize: `calc(var(--h) * ${NAME_SIZE})`,
              letterSpacing: "0.28em",
            }}
          >
            ARYA AGHEL
          </span>
        </Link>

        <div
          dir="ltr"
          className="relative z-[80] flex items-center gap-3"
        >
          {langButton}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? d.ui.closeMenu : d.ui.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="flex h-11 w-11 items-center justify-center text-white"
          >
            <span className="relative block h-5 w-6">
              <span
                className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />

              <span
                className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-transform duration-300 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* منوی تمام‌صفحه موبایل */}
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-deep px-7 pb-8 pt-28 transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav
          aria-label={d.ui.mobileNav}
          className="flex flex-col"
        >
          {nav.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex items-center gap-4 border-b border-white/10 py-4 transition-colors ${
                isActive(item.href)
                  ? "text-gold"
                  : "text-white/85 hover:text-gold"
              }`}
            >
              <span className="w-5 text-[10px] tracking-wider text-white/30">
                {num(`0${index + 1}`)}
              </span>

              <span className="text-3xl font-light tracking-wide">
                {d.nav[item.key]}
              </span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto border-t border-white/10 pt-5">
          <p className="text-[10px] tracking-[0.22em] text-white/40">
            ARYA AGHEL
          </p>

          <p className="mt-2 text-xs text-white/55">
            {d.site.tagline}
          </p>
        </div>
      </div>
    </header>
  );
}
