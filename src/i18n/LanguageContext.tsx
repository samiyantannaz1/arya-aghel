"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { en, type Dictionary } from "./en";
import { fa } from "./fa";

export type Lang = "en" | "fa";
export type Bilingual = { en: string; fa: string };

const dictionaries: Record<Lang, Dictionary> = { en, fa };
const STORAGE_KEY = "lang";

// روی سرور (موقع build) useLayoutEffect هشدار می‌دهد، پس آنجا useEffect
const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

interface LanguageValue {
  lang: Lang;
  isRTL: boolean;
  d: Dictionary; // متن‌های ثابت: d.nav.home
  pick: (value: Bilingual | undefined) => string; // داده‌های دوزبانه (پروژه‌ها)
  num: (value: number | string) => string; // ارقام فارسی/انگلیسی
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

export function LanguageProvider({
  children,
  defaultLang = "en",
}: {
  children: React.ReactNode;
  defaultLang?: Lang;
}) {
  // رندر اول همیشه پیش‌فرض است (برای جلوگیری از hydration mismatch)
  const [lang, setLangState] = useState<Lang>(defaultLang);

  // قبل از اولین paint، انتخاب ذخیره‌شده را می‌خوانیم تا انگلیسی نپرد
  useIsoLayoutEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "fa") setLangState(saved);
    } catch {}
  }, []);

  useIsoLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  const toggleLang = useCallback(
    () => setLang(lang === "en" ? "fa" : "en"),
    [lang, setLang]
  );

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      isRTL: lang === "fa",
      d: dictionaries[lang],
      pick: (v) => v?.[lang] || v?.en || "",
      num: (n) =>
        lang === "fa"
          ? String(n).replace(/\d/g, (c) => "۰۱۲۳۴۵۶۷۸۹"[Number(c)])
          : String(n),
      setLang,
      toggleLang,
    }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
