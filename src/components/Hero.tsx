"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageContext";

const DISPLAY_TIME = 5000; // مدت نمایش هر عکس
const TRANSITION_TIME = 1000; // مدت تعویض

// 0 = لوگوی وسط، 1 = لوگو پرواز می‌کند، 2 = هیرو باز می‌شود، 3 = تمام
type Stage = 0 | 1 | 2 | 3;

// انیمیشن شروع فقط یک بار در هر بازدید
let introPlayed = false;

function Layer({
  src,
  enter = false,
  priority = false,
}: {
  src: string;
  enter?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={`hero-layer ${enter ? "hero-enter" : ""}`}>
      {(["top", "bottom"] as const).map((part) => (
        <div key={part} className={`hero-half hero-half-${part}`}>
          <div className="hero-half-inner">
            <Image
              src={src}
              alt=""
              fill
              sizes="100vw"
              priority={priority}
              className="object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Hero({ images }: { images: string[] }) {
  const { d } = useLang();
  const heroRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLSpanElement>(null);

  const [stage, setStage] = useState<Stage>(introPlayed ? 3 : 0);
  const [current, setCurrent] = useState(0);
  const [next, setNext] = useState<number | null>(null);

  const open = stage >= 2;
  const line2 = d.hero.line2;

  // انیمیشن شروع: لوگو وسط صفحه، بعد پرواز به Navbar، بعد باز شدن هیرو
  useEffect(() => {
    if (introPlayed) return;

    const root = document.documentElement;
    const finish = () => {
      introPlayed = true;
      delete root.dataset.intro;
      setStage(3);
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }

    root.dataset.intro = "playing";

    const flyLogo = () => {
      const logo = logoRef.current;
      if (!logo) return;

      const desktop = document
        .getElementById("site-logo")
        ?.getBoundingClientRect();
      const target =
        desktop && desktop.width > 0
          ? desktop
          : document.getElementById("site-logo-mobile")?.getBoundingClientRect();
      if (!target || target.width === 0) return;

      const scale = target.width / logo.offsetWidth;
      const dx =
        target.left + target.width / 2 - document.documentElement.clientWidth / 2;
      const dy =
        target.top + target.height / 2 - document.documentElement.clientHeight / 2;

      logo.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) perspective(900px) rotateX(0deg) scale(${scale})`;
    };

    const timers = [
      setTimeout(() => {
        setStage(1);
        flyLogo();
      }, 700),
      setTimeout(() => setStage(2), 1500),
      setTimeout(finish, 2600),
    ];

    return () => {
      timers.forEach(clearTimeout);
      delete root.dataset.intro;
    };
  }, []);

  // تعویض خودکار عکس‌ها
  useEffect(() => {
    if (stage < 3 || images.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = (current + 1) % images.length;
    const preload = new window.Image();
    preload.src = images[target];

    let finish: ReturnType<typeof setTimeout> | undefined;
    const start = setTimeout(() => {
      setNext(target);
      finish = setTimeout(() => {
        setCurrent(target);
        setNext(null);
      }, TRANSITION_TIME);
    }, DISPLAY_TIME);

    return () => {
      clearTimeout(start);
      if (finish) clearTimeout(finish);
    };
  }, [current, images, stage]);

  // پیشرفت اسکرول (--s) برای انیمیشن‌های CSS
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const s = Math.min(window.scrollY / window.innerHeight, 3);
      hero.style.setProperty("--s", s.toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const layers = [current, next].filter((i): i is number => i !== null);

  return (
    <>
      {stage < 3 && (
        <div
          className={`hero-intro ${open ? "hero-intro-open" : ""}`}
          aria-hidden="true"
        >
          <span
            ref={logoRef}
            className="hero-intro-logo metallic-logo block font-bold uppercase"
          >
            {d.site.name}
          </span>
        </div>
      )}

      <section
        ref={heroRef}
        className={`hero ${open ? "hero-show" : ""}`}
        aria-label={d.hero.aria}
      >
        <div className="hero-media" aria-hidden="true">
          {images.length > 0 &&
            layers.map((index) => (
              <Layer
                key={index}
                src={images[index]}
                enter={index === next}
                priority={index === 0}
              />
            ))}
        </div>

        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-line" aria-hidden="true" />
          <div className="hero-diag" aria-hidden="true" />

          {/* دایره Send request */}
          <div className="hero-cta-pos">
            <Link href="/contact#inquiry" className="hero-cta group">
              <span className="hero-cta-ring" aria-hidden="true" />
              <span className="hero-cta-label">
                <span className="hero-shine">
                  {d.hero.cta1}
                  <br />
                  {d.hero.cta2}
                </span>
                <svg
                  viewBox="0 0 20 10"
                  aria-hidden="true"
                  className="hero-cta-arrow"
                  fill="none"
                  stroke="#e5cca8"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 5h17m-4-4 4 4-4 4" />
                </svg>
              </span>
            </Link>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-1">{d.hero.line1}</span>
            <span className="hero-title-2">
              {line2.pre && <>{line2.pre} </>}
              <em>{line2.accent}</em>
              {line2.post && <> {line2.post}</>}
            </span>
          </h1>

          <div className="hero-scroller" aria-hidden="true">
            <span className="hero-scroller-dot" />
          </div>
        </div>
      </section>
    </>
  );
}
