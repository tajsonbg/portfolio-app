"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/locale";

type HeaderProps = {
  locale: Locale;
  content: {
    navigation: Record<"about" | "skills" | "projects" | "experience" | "contact", string>;
    header: {
      contactCta: string;
      themeToggleLabel: string;
      openMenuLabel: string;
      closeMenuLabel: string;
      languageLabel: string;
    };
  };
  personal: {
    logo: string;
  };
};

const navigationItems = [
  { id: "about", key: "about" },
  { id: "skills", key: "skills" },
  { id: "projects", key: "projects" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" }
] as const;

export function Header({ locale, content, personal }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    window.localStorage.setItem("atanasije-portfolio-locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const switchLanguage = () => {
    const nextLocale = locale === "en" ? "sr" : "en";
    const hash = window.location.hash;
    window.localStorage.setItem("atanasije-portfolio-locale", nextLocale);

    const nextPathname = pathname.replace(`/${locale}`, `/${nextLocale}`);
    router.push(`${nextPathname}${hash}`);
    setIsOpen(false);
  };

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/78 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href={`/${locale}#top`} className="text-lg font-semibold tracking-normal text-foreground">
          {personal.logo}
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}#${item.id}`}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {content.navigation[item.key]}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" size="icon" aria-label={content.header.themeToggleLabel} onClick={toggleTheme}>
            <Moon className="h-4 w-4 dark:hidden" />
            <Sun className="hidden h-4 w-4 dark:block" />
          </Button>
          <Button variant="outline" size="sm" aria-label={content.header.languageLabel} onClick={switchLanguage}>
            <Languages className="h-4 w-4" />
            {locale === "en" ? "SR" : "EN"}
          </Button>
          <Link className={cn(buttonVariants({ size: "sm" }), "shadow-glow")} href={`/${locale}#contact`}>
            {content.header.contactCta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button variant="ghost" size="icon" aria-label={content.header.themeToggleLabel} onClick={toggleTheme}>
            <Moon className="h-4 w-4 dark:hidden" />
            <Sun className="hidden h-4 w-4 dark:block" />
          </Button>
          <Button variant="outline" size="sm" aria-label={content.header.languageLabel} onClick={switchLanguage}>
            {locale === "en" ? "SR" : "EN"}
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label={isOpen ? content.header.closeMenuLabel : content.header.openMenuLabel}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "grid border-t border-border/70 bg-background/95 transition-[grid-template-rows] duration-200 lg:hidden",
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <nav className="container flex flex-col gap-1 py-4" aria-label="Mobile navigation">
            {navigationItems.map((item) => (
              <Link
                key={item.id}
                href={`/${locale}#${item.id}`}
                className="rounded-md px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={() => setIsOpen(false)}
              >
                {content.navigation[item.key]}
              </Link>
            ))}
            <Link
              className={cn(buttonVariants({ size: "default" }), "mt-2")}
              href={`/${locale}#contact`}
              onClick={() => setIsOpen(false)}
            >
              {content.header.contactCta}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
