"use client";

import Link from "next/link";
import { useLang } from "@/i18n/LanguageContext";
import type { Adjacent } from "./ProjectHero";

function NavLink({
  item,
  direction,
}: {
  item: Adjacent | null;
  direction: "prev" | "next";
}) {
  const { d, pick, isRTL } = useLang();
  const isNext = direction === "next";
  if (!item) return <div />;

  // «قبلی» در فارسی سمت راست است و فلشش به راست می‌رود
  const arrow = isNext ? (isRTL ? "←" : "→") : isRTL ? "→" : "←";
  const label = isNext ? d.project.next : d.project.prev;

  return (
    <Link
      href={`/projects/${item.slug}`}
      className={`group flex flex-col gap-2 py-8 transition-colors ${
        isNext ? "items-end text-end" : "items-start text-start"
      }`}
    >
      <span className="text-[10px] tracking-[0.3em] text-white/40 transition-colors group-hover:text-gold rtl:text-xs">
        {isNext ? `${label} ${arrow}` : `${arrow} ${label}`}
      </span>
      <span className="text-lg font-light text-white/80 transition-colors group-hover:text-gold md:text-2xl">
        {pick(item.title)}
      </span>
    </Link>
  );
}

export default function ProjectNav({
  prev,
  next,
}: {
  prev: Adjacent | null;
  next: Adjacent | null;
}) {
  const { d, isRTL } = useLang();

  return (
    <nav
      aria-label={d.project.next}
      className="bg-deep px-6 pb-24 text-white md:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-[1050px]">
        <div className="grid grid-cols-2 gap-6 border-y border-white/10">
          <NavLink item={prev} direction="prev" />
          <NavLink item={next} direction="next" />
        </div>

        <Link
          href="/projects"
          className="mt-10 block text-center text-xs tracking-[0.3em] text-white/50 transition-colors hover:text-gold rtl:text-sm"
        >
          {d.project.backAll} {isRTL ? "↖" : "↗"}
        </Link>
      </div>
    </nav>
  );
}
