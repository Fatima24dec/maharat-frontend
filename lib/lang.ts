"use client";

import { useEffect, useState } from "react";

export type Lang = "ar" | "en";

const COOKIE = "maharat_lang";

export function readLang(): Lang {
  if (typeof document === "undefined") return "ar";
  const match = document.cookie.match(/(?:^|;\s*)maharat_lang=(ar|en)/);
  return (match?.[1] as Lang) ?? "ar";
}

export function writeLang(lang: Lang) {
  document.cookie = `${COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}

/* اللغة المحفوظة + شاشة تحميل عند التبديل */
export function useLang(delay = 650) {
  const [lang, setLang] = useState<Lang>("ar");
  const [switching, setSwitching] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setLang(readLang()));
    return () => cancelAnimationFrame(raf);
  }, []);

  const changeLang = (next: Lang) => {
    if (next === lang) return;
    writeLang(next);
    setSwitching(true);
    window.setTimeout(() => {
      setLang(next);
      setSwitching(false);
    }, delay);
  };

  return { lang, changeLang, switching };
}