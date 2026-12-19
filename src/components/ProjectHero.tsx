"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang, type Bilingual } from "@/i18n/LanguageContext";

export interface Adjacent {
  slug: string;
  title: Bilingual;
}

interface ProjectHeroProps {
  title: Bilingual;
  hero: string | null;
  location: Bilingual;
  area: number;
  year: number;
  prev: Adjacent | null;
  next: Adjacent | null;
}

export default function ProjectHero({
  title,
  hero,
  location,
  area,
  year,
  prev,
  next,
}: ProjectHeroProps) {
  const { d, pick, num, isRTL } = useLang();
  const [open, setOpen] = useState(false);

  // با کمی تأخیر شروع می‌کنیم تا انیمیشن باز شدن دیده شود
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 150);
    return () => clearTimeout(timer);
  }, []);

  const fullTitle = pick(title);
  const [first, ...rest] = fullTitle.split(" ");
  const place = [pick(location), `${num(area)} ${d.ui.sqm}`].join(" / ");
  const meta = [place, num(year)];

  return (
    <section className={`ph ${open ? "ph-open" : ""}`}>
      {/* عکس: کج و باریک شروع می‌شود و صاف و تمام‌صفحه می‌شود */}
      <div className="ph-media" aria-hidden="true">
        {hero && (
          <Image
            src={hero}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        )}
        <div className="ph-shade" />
      </div>

      <div className="ph-line" aria-hidden="true" />
      <div className="ph-diag" aria-hidden="true" />

      <nav aria-label={d.ui.breadcrumb} className="ph-crumbs ph-fade">
        <Link href="/">{d.nav.home}</Link>
        <span aria-hidden="true">-</span>
        <Link href="/projects">{d.nav.projects}</Link>
        <span aria-hidden="true">-</span>
        <span aria-current="page">{fullTitle}</span>
      </nav>

      <h1 className="ph-title">
        <span className="ph-title-1">{first}</span>
        {rest.length > 0 && (
          <span className="ph-title-2">{rest.join(" ")}</span>
        )}
      </h1>

      <ul className="ph-meta ph-fade">
        {meta.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {prev && (
        <Link
          href={`/projects/${prev.slug}`}
          className="ph-btn ph-btn-prev ph-fade"
        >
          <span aria-hidden="true">{isRTL ? "→" : "←"}</span> {d.project.prev}
        </Link>
      )}
      {next && (
        <Link
          href={`/projects/${next.slug}`}
          className="ph-btn ph-btn-next ph-fade"
        >
          {d.project.next} <span aria-hidden="true">{isRTL ? "←" : "→"}</span>
        </Link>
      )}
    </section>
  );
}
