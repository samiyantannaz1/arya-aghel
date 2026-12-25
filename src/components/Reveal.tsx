"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number; // میلی‌ثانیه
  from?: "up" | "left" | "right"; // در فارسی جهت left/right با CSS برعکس می‌شود
  className?: string;
  variant?: "project";
}

export default function Reveal({
  children,
  delay = 0,
  from = "up",
  className = "",
  variant,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${
        from === "up" ? "" : `reveal-${from}`
      } ${shown ? "reveal-in" : ""} ${variant === "project" ? "reveal-project" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
