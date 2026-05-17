import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

import { personalInfo } from "@/data/personal";
import type { Locale } from "@/types/locale";

type FooterProps = {
  locale: Locale;
  content: {
    tagline: string;
    copyrightPrefix: string;
    socialLabel: string;
  };
  personal: typeof personalInfo;
  socialLabels: {
    github: string;
    linkedin: string;
    email: string;
  };
};

export function Footer({ locale, content, personal, socialLabels }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href={`/${locale}#top`} className="text-base font-semibold text-foreground">
            {personal.name}
          </Link>
          <p className="mt-2 text-sm text-muted-foreground">{content.tagline}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            © {year} {personal.name}. {content.copyrightPrefix}
          </p>
        </div>

        <nav className="flex items-center gap-2" aria-label={content.socialLabel}>
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label={socialLabels.github}
            className="rounded-md border border-border bg-background p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label={socialLabels.linkedin}
            className="rounded-md border border-border bg-background p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={personal.socials.email}
            aria-label={socialLabels.email}
            className="rounded-md border border-border bg-background p-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
