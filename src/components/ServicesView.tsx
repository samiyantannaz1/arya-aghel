"use client";

import AccentText from "@/i18n/AccentText";
import { useLang } from "@/i18n/LanguageContext";
import { siteImages } from "@/data/site-images";
import Container from "./Container";
import Marquee from "./Marquee";
import Reveal from "./Reveal";
import ServiceItem from "./ServiceItem";
import StageCards from "./StageCards";

// صفحه‌ی خدمات server است (برای metadata)؛ متن‌هایش در این کامپوننت کلاینت‌اند.
export default function ServicesView() {
  const { d, num } = useLang();
  const services = Object.entries(d.services);
  const t = d.servicesPage;

  return (
    <main className="min-h-screen bg-bg pb-24 pt-36 text-white md:pt-44">
      <Container size="narrow">
        <Reveal>
          <header className="mx-auto mb-20 max-w-3xl text-center md:mb-28">
            <h1 className="text-xl font-light tracking-[0.04em] md:text-3xl lg:text-4xl rtl:leading-[1.4]">
              <AccentText
                t={t.title}
                accentClass="font-serif italic text-white/85"
              />
            </h1>

            <div className="mx-auto my-8 h-2 w-2 rotate-45 bg-gold" />

            <p className="text-sm font-light leading-8 tracking-wide text-white/50 md:text-base md:leading-9 rtl:leading-9 rtl:md:leading-10">
              {t.introPre}{" "}
              <span className="text-white/85">{t.introStrong}</span>
              {t.introPost}
            </p>
          </header>
        </Reveal>

        <div className="flex flex-col gap-24 md:gap-40">
          {services.map(([slug, service], index) => (
            <ServiceItem
              key={slug}
              number={num(String(index + 1).padStart(2, "0"))}
              title={service.title}
              description={service.description}
              image={siteImages.services[slug] ?? null}
              flip={index % 2 === 1}
            />
          ))}
        </div>
      </Container>

      <section className="mt-32 pb-12 md:mt-48 md:pb-24">
        <Marquee text={d.stagesMarquee} />

        {/* عمداً بیرون از Container: فقط ۸ پیکسل فاصله‌ی کناری، تا کارت‌ها جا داشته باشند */}
        <div className="mt-16 w-full px-2">
          <StageCards />
        </div>
      </section>
    </main>
  );
}