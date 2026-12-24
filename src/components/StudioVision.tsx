"use client";

import Image from "next/image";
import { useLang } from "@/i18n/LanguageContext";
import Container from "./Container";
import Floating from "./Floating";
import Placeholder from "./Placeholder";
import Reveal from "./Reveal";

export default function StudioVision({ image }: { image: string | null }) {
  const { d, isRTL } = useLang();

  return (
    <section className="relative overflow-x-clip py-28 md:py-40">
      <Container
        size="narrow"
        className="grid grid-cols-1 items-center gap-20 md:grid-cols-2 md:gap-24"
      >
        <Reveal from="left" className="order-2 md:order-1">
          <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-gold/70 rtl:text-sm">
            {d.vision.eyebrow}
          </p>
          <h2 className="max-w-[520px] text-4xl font-light leading-[1.15] tracking-[-0.03em] md:text-5xl lg:text-6xl rtl:leading-[1.4]">
            {d.vision.h1}
            <br />
            <span className="text-white/45">{d.vision.h2}</span>
            <br />
            {d.vision.h3}
          </h2>

          <div className="mt-12 max-w-[500px] space-y-6 text-sm font-light leading-7 text-white/55 md:text-[15px] rtl:leading-8">
            {d.vision.p.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <div className="order-1 flex justify-center md:order-2 md:justify-end">
          <div className="relative w-[78%] max-w-[420px] md:w-[85%]">
            {/* خط مورب طلایی: ثابت و زیر عکس. در فارسی آینه می‌شود */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-[65%] bottom-[40%] z-0 h-px w-[230%] -rotate-[40deg] bg-gold/70 rtl:-right-[65%] rtl:left-auto rtl:rotate-[40deg]"
            />

            <div className="relative z-10">
              <Floating rotate={isRTL ? 18 : -18} scaleFrom={0.9} scaleTo={1} lift={60}>
                <div className="relative aspect-[3/4] overflow-hidden bg-bg">
                  {image ? (
                    <Image
                      src={image}
                      alt={"ARYA AGHEL"}
                      fill
                      sizes="(max-width: 768px) 80vw, 420px"
                    className="object-cover rtl:-scale-x-100"
                    />
                  ) : (
                    <Placeholder
                      label={d.about.portrait}
                      ratio="3 / 4"
                      className="h-full"
                    />
                  )}
                </div>
              </Floating>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
