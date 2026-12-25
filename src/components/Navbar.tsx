

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";
import { nav, site } from "@/lib/site";
import { asset } from "@/lib/asset";

// ======== تنظیمات اسم وسط (فقط دسکتاپ) ========
// ROW_CENTER: ارتفاع مرکز اسم از بالای صفحه (پیکسل). همان ارتفاع ردیف لینک‌ها.
const ROW_CENTER =  72;
// ==================================================

// "/projects/" را "/projects" می‌کند (چون trailingSlash روشن است)
const clean = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export default function Navbar() {
  const pathname = clean(usePathname());
  const [open, setOpen] = useState(false);
  const { d, lang, num, setLang } = useLang();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  // وقتی منوی موبایل بازه، اسکرول صفحه قفل می‌شود
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // درخشش فلزی اسم فقط با اسکرول حرکت می‌کند (آرام، رفت‌وبرگشتی)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = document.getElementById("site-logo");
    if (!target) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      // در اسکرول صفر دقیقاً ۵۰٪ است (همان ظاهر اولیه)
      const x = 50 + 60 * Math.sin(y / 250);
      const yy = 50 + 20 * Math.sin(y / 400);
      target.style.setProperty("--x", `${x.toFixed(1)}%`);
      target.style.setProperty("--y", `${yy.toFixed(1)}%`);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const linkClass = (href: string) =>
    `font-wide whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.04em] transition-colors duration-300 lg:text-[13px] xl:text-[14px] ${
      isActive(href) ? "text-gold" : "text-white hover:text-gold"
    }`;

  // کلید زبان: EN و FA کنار هم، زبان فعال طلایی.
  // dir="ltr" ترتیب را در حالت فارسی هم ثابت نگه می‌دارد (EN اول، FA بعد).
  const langSwitch = (
    <div
      role="group"
      aria-label="Language"
      dir="ltr"
      className="flex items-center gap-2 text-[12px] font-bold"
    >
      {(["en", "fa"] as const).map((code, index) => (
        <span key={code} className="flex items-center gap-2">
          {index > 0 && (
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(code)}
            lang={code}
            aria-pressed={lang === code}
            className={`transition-colors duration-300 ${
              lang === code ? "text-gold" : "text-white/60 hover:text-white"
            }`}
          >
            {code === "en" ? "EN" : "FA"}
          </button>
        </span>
      ))}
    </div>
  );

  const left = nav.slice(0, 3);
  const right = nav.slice(3);

  return (
   <header className="fixed inset-x-0 top-0 z-50 before:pointer-events-none before:absolute
    before:inset-x-0 before:top-0 before:h-40 before:bg-gradient-to-b
    before:from-black/65 before:via-black/25 before:to-transparent before:content-['']">
      {/* دسکتاپ: لینک‌ها دو طرف، اسم وسط ردیف */}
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

        {/* اسم لوگو همیشه انگلیسی است. اندازه‌اش با عرض صفحه بزرگ می‌شود */}
        <Link
          href="/"
          aria-label={site.brandName}
          className="absolute left-1/2 z-10 block -translate-x-1/2 -translate-y-1/2"
          style={{ top: ROW_CENTER }}
        >
          <img
            id="site-logo"
            src={asset("/images/site/arya-aghel-logo.svg")}
            alt={site.brandName}
            className="block h-auto w-[120px] lg:w-[130px] xl:w-[175px]"
          />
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
          {langSwitch}
        </div>
      </nav>

      {/* موبایل: نوار بالا. اسم چپ، کلید زبان و منو راست */}
      <div className="flex items-center justify-between px-7 py-5 md:hidden">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          aria-label={site.brandName}
          className="relative z-[80] block"
        >
          <img
            id="site-logo-mobile"
            src={asset("/images/site/arya-aghel-logo.svg")}
            alt={site.brandName}
            className="block h-auto w-[100px]"
          />
        </Link>

        <div className="relative z-[80] flex items-center gap-3">
          {langSwitch}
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

      {/* موبایل: منوی تمام‌صفحه */}
      <div
        id="mobile-navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-deep px-7 pb-8 pt-28 transition-[opacity,visibility] duration-500 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label={d.ui.mobileNav} className="flex flex-col">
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
            {site.brandName.toUpperCase()}
          </p>
          <p className="mt-2 text-xs text-white/55">{d.site.tagline}</p>
        </div>
      </div>
    </header>
  );
}