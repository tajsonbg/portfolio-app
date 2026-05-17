"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { personalInfo } from "@/data/personal";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types/locale";

type HeroSectionProps = {
  locale: Locale;
  content: {
    badge: string;
    title: string;
    tagline: string;
    subtitle: string;
    viewProjects: string;
    downloadCv: string;
    imageAlt: string;
  };
  personal: typeof personalInfo;
  socialLabels: {
    github: string;
    linkedin: string;
    email: string;
  };
};

export function HeroSection({ locale, content, personal, socialLabels }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-border bg-[linear-gradient(135deg,hsl(var(--background))_0%,hsl(var(--muted))_58%,hsl(var(--secondary))_100%)] pt-28 dark:bg-[linear-gradient(135deg,hsl(224_43%_6%)_0%,hsl(232_40%_10%)_48%,hsl(236_45%_16%)_100%)] sm:pt-32"
    >
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,hsl(var(--border)/0.45)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.38)_1px,transparent_1px)] bg-[size:48px_48px] opacity-35" />
      <div className="container grid min-h-[calc(100vh-4rem)] items-center gap-12 pb-20 lg:grid-cols-[0.98fr_1.02fr] lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <Badge variant="soft" className="mb-6 border-primary/25 bg-primary/10 px-3 py-1 text-sm">
            {content.badge}
          </Badge>
          <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-normal text-foreground sm:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="mt-5 max-w-2xl text-2xl font-semibold leading-tight text-foreground sm:text-3xl">
            {content.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{content.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className={cn(buttonVariants({ size: "lg" }), "shadow-glow")} href={`/${locale}#projects`}>
              {content.viewProjects}
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a className={cn(buttonVariants({ variant: "outline", size: "lg" }))} href={personal.cvHref[locale]}>
              {content.downloadCv}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label={socialLabels.github}
              className="rounded-md border border-border bg-background/70 p-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={socialLabels.linkedin}
              className="rounded-md border border-border bg-background/70 p-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={personal.socials.email}
              aria-label={socialLabels.email}
              className="rounded-md border border-border bg-background/70 p-2.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.12, duration: 0.6, ease: "easeOut" }}
          className="relative hidden min-h-[620px] items-end justify-center lg:flex"
        >
          <div className="absolute bottom-0 left-1/2 h-[76%] w-[76%] -translate-x-1/2 rounded-lg border border-border/80 bg-card/45 shadow-2xl shadow-primary/10 backdrop-blur-sm" />
          <div className="absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/45 to-transparent" />
          <Image
            src="/images/portfolio-hero-v2.png"
            alt={content.imageAlt}
            width={657}
            height={1491}
            priority
            sizes="(min-width: 1024px) 38vw, 0vw"
            className="relative z-10 h-[min(76vh,720px)] w-auto object-contain object-bottom drop-shadow-[0_34px_42px_rgba(0,0,0,0.34)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
