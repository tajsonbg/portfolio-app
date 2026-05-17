"use client";

import { useEffect } from "react";

import { defaultLocale, isLocale } from "@/types/locale";

export default function HomeRedirect() {
  useEffect(() => {
    const storedLocale = window.localStorage.getItem("atanasije-portfolio-locale");
    const locale = storedLocale && isLocale(storedLocale) ? storedLocale : defaultLocale;
    window.location.replace(`/${locale}`);
  }, []);

  return <main className="min-h-screen bg-background" aria-hidden="true" />;
}
