"use client";

import Image from "next/image";
import Link from "next/link";
import AccentText from "@/i18n/AccentText";
import { useLang } from "@/i18n/LanguageContext";
import type { Img } from "@/data/projects";
import { siteImages } from "@/data/site-images";
import AboutGallery from "./AboutGallery";
import BorderDrawButton from "./BorderDrawButton";
import Container from "./Container";
import Floating from "./Floating";
import Marquee from "./Marquee";
import Placeholder from "./Placeholder";
import Reveal from "./Reveal";

export default function AboutView({ gallery }: { gallery: Img[] }) {
  const { d, isRTL } = useLang();
  const a = d.about;
  const founder = d.team.owner;

  const banner = siteImages.aboutBanner;
  const photo = siteImages.owner;

  // اسم کوچک (کلمه‌ی طلایی) و بقیه‌ی اسم
  const [firstName, ...restName] = founder.name.split(" ");

  return (
    <main className="min-h-screen overflow-x-clip pb-24 text-white">
      {/* بالای صفحه: مسیر، عنوان و بنر */}
      <header className="pt-36 md:pt-44">
        <Container size="wide">
          <Reveal>
            <nav
              aria-label={d.ui.breadcrumb}
              className="mb-10 flex gap-2 text-sm text-white/70"
            >
              <Link href="/" className="text-[#e5cca8] hover:underline">
                {d.nav.home}
              </Link>
              <span aria-hidden="true">-</span>
              <span aria-current="page">{a.breadcrumb}</span>
            </nav>

            <h1 className="text-3xl font-light tracking-tight md:text-5xl rtl:leading-[1.4]">
              <AccentText t={a.title} />
            </h1>
          </Reveal>

          <Reveal delay={150} className="mt-12">
            <div className="relative aspect-[16/9] overflow-hidden bg-deep md:aspect-[3/1]">
              {banner ? (
                <Image
                  src={banner}
                  alt={d.site.name}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              ) : (
                <Placeholder label={a.banner} className="h-full" />
              )}
            </div>
          </Reveal>
        </Container>
      </header>

      {/* درباره‌ی مجموعه */}
      <section className="py-24 md:py-36">
        <Container size="narrow">
          <div className="grid gap-12 md:grid-cols-2 md:gap-20">
            <Reveal from="left">
              <h2 className="text-[clamp(1.8rem,3.5vw,3.5rem)] font-light uppercase leading-[1.05] tracking-[-0.03em] rtl:leading-[1.35]">
                <AccentText
                  t={a.companyTitle}
                  accentClass="font-serif normal-case italic text-gold"
                />
              </h2>
              <p className="mt-6 text-[11px] uppercase tracking-[0.3em] text-white/45 rtl:text-sm">
                {a.subtitle}
              </p>
            </Reveal>

            <Reveal from="right" delay={120}>
              <div className="max-w-md space-y-6 text-sm font-light leading-8 text-white/60 md:text-[15px] rtl:leading-9">
                {a.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Marquee text={a.marquee} />

      {/* گالری عکس‌های عمودی */}
      <section className="py-20 md:py-32">
        <Container size="wide">
          <Reveal>
            <h2 className="mb-14 max-w-3xl text-[clamp(1.5rem,3vw,3rem)] font-light uppercase leading-[1.1] tracking-[-0.03em] md:mb-20 rtl:leading-[1.4]">
              <AccentText
                t={a.galleryTitle}
                accentClass="font-serif normal-case italic text-gold"
              />
            </h2>
          </Reveal>
          <AboutGallery images={gallery} />
        </Container>
      </section>

      {/* معرفی بنیان‌گذار */}
      <section className="py-20 md:py-32">
        <Container size="narrow">
          <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1fr] md:gap-20">
            <Floating rotate={isRTL ? 6 : -6} scaleFrom={0.9} scaleTo={1} lift={40}>
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden bg-deep">
                {photo ? (
                  <Image
                    src={photo}
                    alt={founder.name}
                    fill
                    sizes="(max-width: 768px) 80vw, 380px"
                    className="object-cover"
                  />
                ) : (
                  <Placeholder label={a.portrait} className="h-full" />
                )}
              </div>
            </Floating>

            <Reveal from="right">
              <p className="mb-6 text-[11px] uppercase tracking-[0.35em] text-gold/70 rtl:text-sm">
                {a.meetFounder}
              </p>
              <h2 className="text-[clamp(2rem,4vw,4rem)] font-light leading-[1.05] tracking-[-0.03em] rtl:leading-[1.35]">
                <AccentText t={{ accent: firstName, post: restName.join(" ") }} />
              </h2>
              <p className="mt-3 text-[11px] uppercase tracking-[0.3em] text-white/45 rtl:text-sm">
                {founder.role}
              </p>
              <p className="mt-8 max-w-md text-sm font-light leading-8 text-white/60 md:text-[15px] rtl:leading-9">
                {founder.bio}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* دعوت به تماس */}
      <section className="py-20 text-center md:py-32">
        <Container size="narrow">
          <Reveal>
            <h2 className="mb-12 text-[clamp(1.6rem,3.2vw,3.2rem)] font-light leading-[1.15] tracking-[-0.03em] rtl:leading-[1.5]">
              <AccentText t={a.cta} />
            </h2>
            <BorderDrawButton href="/contact#inquiry">
              {a.ctaButton}
            </BorderDrawButton>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}