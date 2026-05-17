import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { SoftSkillsSection } from "@/components/sections/SoftSkillsSection";
import { experienceContent } from "@/data/experience";
import { personalContent, personalInfo } from "@/data/personal";
import { projectsContent } from "@/data/projects";
import { siteContent } from "@/data/site";
import { skillsContent, softSkillsContent } from "@/data/skills";
import { isLocale, locales, type Locale } from "@/types/locale";

type LocalePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale: requestedLocale } = await params;
  const locale = isLocale(requestedLocale) ? requestedLocale : "en";
  const metadata = personalContent[locale].metadata;

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        sr: "/sr"
      }
    },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      locale: locale === "sr" ? "sr_RS" : "en_US",
      type: "website"
    }
  };
}

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale: requestedLocale } = await params;

  if (!isLocale(requestedLocale)) {
    notFound();
  }

  const locale: Locale = requestedLocale;
  const content = siteContent[locale];
  const personal = personalContent[locale];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header locale={locale} content={content} personal={personalInfo} />
      <main>
        <HeroSection locale={locale} content={content.hero} personal={personalInfo} socialLabels={personal.socialLabels} />
        <AboutSection content={content.about} />
        <SkillsSection content={skillsContent[locale]} />
        <ProjectsSection content={projectsContent[locale]} />
        <ExperienceSection content={experienceContent[locale]} />
        <SoftSkillsSection content={softSkillsContent[locale]} />
        <ContactSection content={content.contact} personal={personalInfo} socialLabels={personal.socialLabels} />
      </main>
      <Footer locale={locale} content={personal.footer} personal={personalInfo} socialLabels={personal.socialLabels} />
    </div>
  );
}
