"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LanguageContext";
import type { Project } from "@/data/projects";
import Reveal from "./Reveal";

export default function ProjectIntro({ project }: { project: Project }) {
  const { d, pick, num } = useLang();
  const { disc } = project;
  const title = pick(project.title);
  const description = pick(project.description);

const details = [
  { label: d.project.year, value: num(project.year) },
  { label: d.project.executionYear, value: num(project.executionYear) },
  { label: d.project.location, value: pick(project.location) },
  { label: d.project.area, value: `${num(project.area)} ${d.ui.sqm}` },
  { label: d.project.status, value: pick(project.status) },
  { label: d.project.services, value: pick(project.services) },
];

  return (
    <section className="overflow-x-clip bg-deep px-6 py-24 text-white md:px-12 md:py-32 lg:px-24">
      <div
        className={`mx-auto grid gap-14 ${
          disc
            ? "max-w-[1000px] md:grid-cols-[0.9fr_1.1fr] md:gap-20"
            : "max-w-[700px]"
        }`}
      >
        {disc && (
          <Reveal>
            <div className="relative mt-6 [--o:1rem] md:mt-8 md:[--o:2.5rem] lg:[--o:4.5rem]">
              {/* قاب طلایی (در فارسی به سمت راست می‌رود) */}
              <div
                aria-hidden="true"
                className="absolute -top-6 left-[calc(var(--o)*-1)] h-full w-full border border-gold/45 md:-top-8 rtl:left-auto rtl:right-[calc(var(--o)*-1)]"
              />

              <Image
                src={disc.src}
                alt={`${title} ${d.project.detailAlt}`}
                width={disc.width}
                height={disc.height}
                sizes="(max-width: 768px) 100vw, 450px"
                className="relative block h-auto w-full"
              />

              {/* خط مورب: از لبه‌ی قاب شروع می‌شود و روی عکس می‌آید */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[calc(var(--o)*-1)] top-[20%] z-10 h-px w-[47%] origin-left -rotate-45 bg-gold/80 rtl:left-auto rtl:right-[calc(var(--o)*-1)] rtl:origin-right rtl:rotate-45"
              />
            </div>
          </Reveal>
        )}

        <div className="flex flex-col justify-between gap-12">
          <div>
            <h2 className="text-2xl font-light uppercase tracking-[0.06em] md:text-3xl">
              {d.project.features}
            </h2>
            {description && (
              <p className="mt-8 max-w-md whitespace-pre-line text-sm font-light leading-7 text-white/70 rtl:leading-8">
                {description}
              </p>
            )}
          </div>

          <ul>
            {details.map((item) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-4 border-t border-white/15 py-4"
              >
                <span className="text-[10px] tracking-[0.15em] text-white/40 rtl:text-xs">
                  {item.label}
                </span>
                <span className="text-xs font-light tracking-[0.05em] text-white/80 rtl:text-sm">
                  {item.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
