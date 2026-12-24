"use client";

import { useLang } from "./LanguageContext";
import type { Accent } from "./en";

// الگوی «کلمه‌ی ایتالیک طلایی» تیترها. در فارسی ایتالیک نداریم، پس فقط طلایی و ضخیم.
export default function AccentText({
  t,
  accentClass = "font-serif italic text-gold",
}: {
  t: Accent;
  accentClass?: string;
}) {
  const { isRTL } = useLang();
  return (
    <>
      {t.pre && <>{t.pre} </>}
      <span className={isRTL ? "font-bold text-white" : accentClass}>
        {t.accent}
      </span>
      {t.post && <> {t.post}</>}
    </>
  );
}
