// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import BrandMark from "@/components/BrandMark";
// import { useLang } from "@/i18n/LanguageContext";
// import { nav } from "@/lib/site";

// // ======== تنظیمات لوگوی وسط (فقط دسکتاپ) ========
// // ردیف لینک‌ها حدود ۹۵ پیکسل از بالاست. برای هم‌ردیف شدن نماد:
// // MARK_TOP = 95 منهای نصف ارتفاع نماد
// const MARK_HEIGHT = 206; // اندازه‌ی نماد
// const MARK_TOP = -8; // فاصله‌ی بالای نماد از لبه‌ی صفحه (منفی = بالاتر)
// const NAME_TOP = 30; // فاصله‌ی اسم آریا عاقل از لبه‌ی بالای صفحه
// // ==================================================

// // "/projects/" را "/projects" می‌کند (چون trailingSlash روشن است)
// const clean = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

// export default function Navbar() {
//   const pathname = clean(usePathname());
//   const [open, setOpen] = useState(false);
//   const { d, lang, num, toggleLang } = useLang();

//   const isActive = (href: string) =>
//     href === "/"
//       ? pathname === "/"
//       : pathname === href || pathname.startsWith(`${href}/`);

//   // وقتی منوی موبایل بازه، اسکرول صفحه قفل می‌شود
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   // نور روی اسم را مستقیم با CSS تغییر می‌دهیم (بدون رندر دوباره)
//   const moveLight = (event: React.MouseEvent<HTMLElement>) => {
//     const box = event.currentTarget.getBoundingClientRect();
//     event.currentTarget.style.setProperty(
//       "--x",
//       `${((event.clientX - box.left) / box.width) * 100}%`
//     );
//     event.currentTarget.style.setProperty(
//       "--y",
//       `${((event.clientY - box.top) / box.height) * 100}%`
//     );
//   };

//   const linkClass = (href: string) =>
//     `font-wide whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.04em] transition-colors duration-300 lg:text-[13px] xl:text-[14px] ${
//       isActive(href) ? "text-gold" : "text-white hover:text-gold"
//     }`;

//   // دکمه‌ی تعویض زبان. lang روی دکمه زبان مقصد است تا صفحه‌خوان درست بخواند.
//   const langButton = (
//     <button
//       type="button"
//       onClick={toggleLang}
//       lang={lang === "en" ? "fa" : "en"}
//       className="whitespace-nowrap border border-white/25 px-3 py-1 text-[11px] font-bold text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold lg:text-[12px]"
//     >
//       {d.switchTo}
//     </button>
//   );

//   const left = nav.slice(0, 3);
//   const right = nav.slice(3);

//   return (
//     <header className="fixed inset-x-0 top-0 z-50">
//       {/* دسکتاپ: لینک‌ها دو طرف. نماد و اسم هر کدام جدا و با عدد خودشان جا می‌گیرند */}
//       <nav
//         aria-label={d.ui.mainNav}
//         className="relative hidden w-full items-center justify-between px-6 pb-6 pt-[86px] md:flex lg:px-[10%]"
//       >
//         <div className="flex flex-1 items-center gap-6 lg:gap-12 xl:gap-20">
//           {left.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               aria-current={isActive(item.href) ? "page" : undefined}
//               className={linkClass(item.href)}
//             >
//               {d.nav[item.key]}
//             </Link>
//           ))}
//         </div>

//         {/* نماد M: وسط ردیف لینک‌ها */}
//         <Link
//           href="/"
//           aria-hidden="true"
//           tabIndex={-1}
//           className="absolute left-1/2 -translate-x-1/2"
//           style={{ top: MARK_TOP }}
//         >
//           <BrandMark
//             id="site-mark"
//             height={MARK_HEIGHT}
//             className="text-white/90 transition-colors duration-300 hover:text-gold"
//           />
//         </Link>

//         {/* اسم با نور فلزی: بالاتر از نماد (z-10) */}
//         <Link
//           href="/"
//           aria-label={d.site.name}
//           onMouseMove={moveLight}
//           className="absolute left-1/2 z-10 -translate-x-1/2"
//           style={{ top: NAME_TOP }}
//         >
//           <span
//             id="site-logo"
//             className="metallic-logo block text-[18px] font-bold uppercase tracking-[0.24em]"
//           >
//             {d.site.name}
//           </span>
//         </Link>

//         <div className="flex flex-1 items-center justify-end gap-6 lg:gap-12 xl:gap-20">
//           {right.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               aria-current={isActive(item.href) ? "page" : undefined}
//               className={linkClass(item.href)}
//             >
//               {d.nav[item.key]}
//             </Link>
//           ))}
//           {langButton}
//         </div>
//       </nav>

//       {/* موبایل: نوار بالا. اسم چپ، نماد وسط، دکمه‌ها راست */}
//       <div className="relative flex items-center justify-between px-7 py-5 md:hidden">
//         <Link
//           id="site-logo-mobile"
//           href="/"
//           onClick={() => setOpen(false)}
//           className="relative z-[80] text-sm font-semibold tracking-[0.16em] text-white"
//         >
//           {d.site.name.toUpperCase()}
//           <span className="text-gold">.</span>
//         </Link>

//         <Link
//           href="/"
//           aria-label={d.site.name}
//           onClick={() => setOpen(false)}
//           className="absolute left-1/2 top-1/2 z-[80] -translate-x-1/2 -translate-y-1/2"
//         >
//           <BrandMark
//             id="site-mark-mobile"
//             height={60}
//             className="text-white/90"
//           />
//         </Link>

//         <div className="relative z-[80] flex items-center gap-3">
//           {langButton}
//           <button
//             type="button"
//             onClick={() => setOpen((value) => !value)}
//             aria-label={open ? d.ui.closeMenu : d.ui.openMenu}
//             aria-expanded={open}
//             aria-controls="mobile-navigation"
//             className="flex h-11 w-11 items-center justify-center text-white"
//           >
//             <span className="relative block h-5 w-6">
//               <span
//                 className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-transform duration-300 ${
//                   open ? "rotate-45" : "-translate-y-[4px]"
//                 }`}
//               />
//               <span
//                 className={`absolute left-0 top-1/2 h-px w-6 bg-current transition-transform duration-300 ${
//                   open ? "-rotate-45" : "translate-y-[4px]"
//                 }`}
//               />
//             </span>
//           </button>
//         </div>
//       </div>

//       {/* موبایل: منوی تمام‌صفحه */}
//       <div
//         id="mobile-navigation"
//         aria-hidden={!open}
//         className={`fixed inset-0 z-[60] flex flex-col bg-deep px-7 pb-8 pt-28 transition-[opacity,visibility] duration-500 md:hidden ${
//           open ? "visible opacity-100" : "invisible opacity-0"
//         }`}
//       >
//         <nav aria-label={d.ui.mobileNav} className="flex flex-col">
//           {nav.map((item, index) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               tabIndex={open ? 0 : -1}
//               onClick={() => setOpen(false)}
//               aria-current={isActive(item.href) ? "page" : undefined}
//               className={`flex items-center gap-4 border-b border-white/10 py-4 transition-colors ${
//                 isActive(item.href)
//                   ? "text-gold"
//                   : "text-white/85 hover:text-gold"
//               }`}
//             >
//               <span className="w-5 text-[10px] tracking-wider text-white/30">
//                 {num(`0${index + 1}`)}
//               </span>
//               <span className="text-3xl font-light tracking-wide">
//                 {d.nav[item.key]}
//               </span>
//             </Link>
//           ))}
//         </nav>

//         <div className="mt-auto border-t border-white/10 pt-5">
//           <p className="text-[10px] tracking-[0.22em] text-white/40">
//             {d.site.name.toUpperCase()}
//           </p>
//           <p className="mt-2 text-xs text-white/55">{d.site.tagline}</p>
//         </div>
//       </div>
//     </header>
//   );
// }


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import BrandMark from "@/components/BrandMark";
import { useLang } from "@/i18n/LanguageContext";
import { nav } from "@/lib/site";

// ======== تنظیمات لوگوی وسط (فقط دسکتاپ) ========
// ROW_CENTER: ارتفاع مرکز لوگو از بالای صفحه (پیکسل). از اسکرین‌شاتی که از جایش راضی بودی.
const ROW_CENTER = 101;
// NAME_X: جای افقی وسط اسم، به درصدِ عرض لوگو.
// 69.5 = وسط نوشته‌ی MemarLink،  50 = وسط کل لوگو،  برای کمتر رفتن به راست عدد را کم کن
const NAME_X = 69.5;
// NAME_Y: فاصله‌ی اسم از بالای لوگو، به نسبت ارتفاع لوگو (۰.۰۸ ≈ ۴ پیکسل)
const NAME_Y = 0.08;
// NAME_SIZE: اندازه‌ی اسم، به نسبت ارتفاع لوگو (۰.۱۷ ≈ ۱۰ پیکسل)
const NAME_SIZE = 0.17;
// ==================================================

// "/projects/" را "/projects" می‌کند (چون trailingSlash روشن است)
const clean = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

export default function Navbar() {
  const pathname = clean(usePathname());
  const [open, setOpen] = useState(false);
  const { d, lang, num, toggleLang } = useLang();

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

  // نور روی اسم را مستقیم با CSS تغییر می‌دهیم (بدون رندر دوباره)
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

  // دکمه‌ی تعویض زبان. lang روی دکمه زبان مقصد است تا صفحه‌خوان درست بخواند.
  const langButton = (
    <button
      type="button"
      onClick={toggleLang}
      lang={lang === "en" ? "fa" : "en"}
      className="whitespace-nowrap border border-white/25 px-3 py-1 text-[11px] font-bold text-white/80 transition-colors duration-300 hover:border-gold hover:text-gold lg:text-[12px]"
    >
      {d.switchTo}
    </button>
  );

  const left = nav.slice(0, 3);
  const right = nav.slice(3);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* دسکتاپ: لینک‌ها دو طرف، وسط: لوگو و اسم داخل خود لوگو */}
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

        {/* --h = ارتفاع لوگو (۵۸ پیکسل). اسم نسبت به همین ارتفاع جا می‌گیرد،
            پس اگر --h را عوض کنی اسم هم هم‌اندازه و هم‌جا می‌ماند. */}
        <Link
          href="/"
          aria-label={d.site.name}
          className="absolute left-1/2 z-10 block -translate-x-1/2 [--h:58px]"
          style={{ top: `calc(${ROW_CENTER}px - var(--h) / 2)` }}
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
            {d.site.name}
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

      {/* موبایل: نوار بالا. سمت چپ: اسم کوچک و لوگو زیرش، سمت راست: دکمه‌ها */}
      <div className="flex items-center justify-between px-7 py-4 md:hidden">
        <div className="relative z-[80] flex flex-col items-start gap-1.5">
          <Link
            id="site-logo-mobile"
            href="/"
            onClick={() => setOpen(false)}
            className="text-[11px] font-semibold tracking-[0.2em] text-white"
          >
            {d.site.name.toUpperCase()}
            <span className="text-gold">.</span>
          </Link>
          <BrandMark
            id="site-mark-mobile"
            className="text-white/90 [--h:44px]"
          />
        </div>

        <div className="relative z-[80] flex items-center gap-3">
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
            {d.site.name.toUpperCase()}
          </p>
          <p className="mt-2 text-xs text-white/55">{d.site.tagline}</p>
        </div>
      </div>
    </header>
  );
}