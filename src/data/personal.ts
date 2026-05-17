import type { Locale } from "@/types/locale";

export const personalInfo = {
  name: "Atanasije Rankovic",
  logo: "Atanasije Rankovic",
  email: "atanasije.rankovic@gmail.com",
  cvHref: {
    en: "/cv/atanasije-rankovic-frontend-developer-resume-en.pdf",
    sr: "/cv/atanasije-rankovic-frontend-developer-srb.pdf"
  },
  location: "Serbia",
  socials: {
    github: "https://github.com/tajsonbg",
    linkedin: "https://www.linkedin.com/in/atanasije-rankovic-512014246/",
    email: "mailto:atanasije.rankovic@gmail.com"
  }
};

export const personalContent: Record<
  Locale,
  {
    metadata: {
      title: string;
      description: string;
      keywords: string[];
    };
    footer: {
      tagline: string;
      copyrightPrefix: string;
      socialLabel: string;
    };
    socialLabels: {
      github: string;
      linkedin: string;
      email: string;
    };
  }
> = {
  en: {
    metadata: {
      title: "Atanasije Rankovic | Frontend Developer",
      description:
        "Portfolio of Atanasije Rankovic, a React and TypeScript frontend developer building clean, scalable web interfaces for business products.",
      keywords: [
        "Atanasije Rankovic",
        "Frontend Developer",
        "React Developer",
        "TypeScript Developer",
        "Next.js",
        "Portfolio"
      ]
    },
    footer: {
      tagline: "Frontend Developer · React · TypeScript · Next.js",
      copyrightPrefix: "All rights reserved.",
      socialLabel: "Social links"
    },
    socialLabels: {
      github: "GitHub profile",
      linkedin: "LinkedIn profile",
      email: "Send email"
    }
  },
  sr: {
    metadata: {
      title: "Atanasije Rankovic | Frontend Developer",
      description:
        "Portfolio Atanasija Rankovica, React i TypeScript frontend developera koji gradi čiste i skalabilne web interfejse za poslovne proizvode.",
      keywords: [
        "Atanasije Rankovic",
        "Frontend Developer",
        "React Developer",
        "TypeScript Developer",
        "Next.js",
        "Portfolio"
      ]
    },
    footer: {
      tagline: "Frontend Developer · React · TypeScript · Next.js",
      copyrightPrefix: "Sva prava zadržana.",
      socialLabel: "Društveni linkovi"
    },
    socialLabels: {
      github: "GitHub profil",
      linkedin: "LinkedIn profil",
      email: "Pošalji email"
    }
  }
};
