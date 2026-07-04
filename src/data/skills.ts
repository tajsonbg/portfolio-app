import type { Locale } from "@/types/locale";

export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export type WorkingStyleItem = {
  title: string;
  evidence: string;
};

export const skillsContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  }
> = {
  en: {
    eyebrow: "Skills",
    title: "A production-ready frontend stack.",
    description:
      "Technologies I use to build scalable, user-focused interfaces with clean architecture, strong validation and reliable API integration.",
    categories: [
      {
        title: "Frontend",
        description: "Core tools for building modern, scalable web interfaces.",
        skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Next.js", "Next.js Static Export", "HTML5", "CSS3"]
      },
      {
        title: "UI & Styling",
        description: "Design-system work, responsive layouts and reusable component structure.",
        skills: [
          "Material UI",
          "Tailwind CSS",
          "shadcn/ui",
          "Responsive Design",
          "Responsive UI/UX Redesign",
          "Component Architecture",
          "Clean UI Architecture"
        ]
      },
      {
        title: "State & Data",
        description: "Predictable client state, server data and API-driven product screens.",
        skills: [
          "Zustand",
          "Redux",
          "TanStack Query / React Query",
          "Axios",
          "REST APIs",
          "tRPC",
          "Content-driven Frontend Architecture"
        ]
      },
      {
        title: "Forms & Validation",
        description: "Complex business forms, multi-step flows and conditional validation.",
        skills: ["React Hook Form", "Formik", "Zod", "Yup", "Email Forms", "Multi-step Forms", "Conditional Validation"]
      },
      {
        title: "Backend & Auth",
        description: "Enough fullstack context to integrate, debug and communicate across the stack.",
        skills: [
          "Node.js",
          "Express.js",
          "PHP Mail Endpoints",
          "SQL",
          "PostgreSQL",
          "MongoDB",
          "Firebase",
          "Auth0",
          "JWT",
          "C# basics"
        ]
      },
      {
        title: "Tooling & Delivery",
        description: "Engineering habits and tools for shipping reliable production code.",
        skills: [
          "Git",
          "GitHub",
          "npm",
          "Vite",
          "Webpack",
          "ESLint",
          "CI/CD basics",
          "cPanel Deployment",
          "SEO-focused B2B Websites",
          "Sitemap / Robots",
          "Multilingual Website Architecture",
          "Unit Testing",
          "Agile/Scrum",
          "Performance Optimization"
        ]
      }
    ]
  },
  sr: {
    eyebrow: "Veštine",
    title: "Frontend stack spreman za produkciju.",
    description:
      "Tehnologije koje koristim za skalabilne, korisnički jasne interfejse sa čistom arhitekturom, dobrom validacijom i pouzdanom API integracijom.",
    categories: [
      {
        title: "Frontend",
        description: "Osnovni alati za moderne i skalabilne web interfejse.",
        skills: ["React.js", "TypeScript", "JavaScript (ES6+)", "Next.js", "Next.js Static Export", "HTML5", "CSS3"]
      },
      {
        title: "UI & Styling",
        description: "Design-system rad, responzivni layout-i i reusable struktura komponenti.",
        skills: [
          "Material UI",
          "Tailwind CSS",
          "shadcn/ui",
          "Responzivan dizajn",
          "Responsive UI/UX redesign",
          "Arhitektura komponenti",
          "Čista UI arhitektura"
        ]
      },
      {
        title: "State & Data",
        description: "Predvidljiv client state, server podaci i API-driven produkt ekrani.",
        skills: [
          "Zustand",
          "Redux",
          "TanStack Query / React Query",
          "Axios",
          "REST API-ji",
          "tRPC",
          "Content-driven frontend arhitektura"
        ]
      },
      {
        title: "Forms & Validation",
        description: "Kompleksne poslovne forme, multi-step tokovi i uslovna validacija.",
        skills: ["React Hook Form", "Formik", "Zod", "Yup", "Email forme", "Multi-step forme", "Uslovna validacija"]
      },
      {
        title: "Backend & Auth",
        description: "Dovoljno fullstack konteksta za integraciju, debug i jasnu komunikaciju sa backendom.",
        skills: [
          "Node.js",
          "Express.js",
          "PHP mail endpoint-i",
          "SQL",
          "PostgreSQL",
          "MongoDB",
          "Firebase",
          "Auth0",
          "JWT",
          "C# osnove"
        ]
      },
      {
        title: "Tooling & Delivery",
        description: "Engineering navike i alati za pouzdanu isporuku produkcionog koda.",
        skills: [
          "Git",
          "GitHub",
          "npm",
          "Vite",
          "Webpack",
          "ESLint",
          "CI/CD osnove",
          "cPanel deployment",
          "SEO-focused B2B website-i",
          "Sitemap / Robots",
          "Multilingual website arhitektura",
          "Unit Testing",
          "Agile/Scrum",
          "Performance Optimization"
        ]
      }
    ]
  }
};

export const softSkillsContent: Record<
  Locale,
  {
    eyebrow: string;
    title: string;
    description: string;
    items: WorkingStyleItem[];
  }
> = {
  en: {
    eyebrow: "Working style",
    title: "How I show up when the work gets real.",
    description:
      "Not just soft-skill labels. These are patterns from production work, client projects and form-heavy business applications.",
    items: [
      {
        title: "Ownership in production",
        evidence:
          "I work on insurance flows used by real customers, so I treat validation, edge cases and release quality as part of the feature, not as afterthoughts."
      },
      {
        title: "Problem-solving through messy logic",
        evidence:
          "Multi-step insurance forms often combine traveller data, destinations, pricing rules and document steps. I break that complexity into clear state, validation and user flow."
      },
      {
        title: "Calm communication under pressure",
        evidence:
          "When business rules change or legacy code behaves unexpectedly, I keep the conversation practical: clarify the rule, explain tradeoffs and ship the smallest reliable fix."
      },
      {
        title: "Detail-oriented UI implementation",
        evidence:
          "Earlier work converting Photoshop designs into websites trained me to care about spacing, responsiveness and visual accuracy, not only whether the code compiles."
      },
      {
        title: "User-centered business thinking",
        evidence:
          "I focus on whether the interface helps users understand value, complete the next step and avoid mistakes, especially in forms where wrong input can block the whole flow."
      },
      {
        title: "Continuous improvement",
        evidence:
          "I keep modernizing my stack from legacy Formik/Redux patterns toward React Hook Form, Zod, Zustand, Next.js and cleaner component architecture."
      }
    ]
  },
  sr: {
    eyebrow: "Način rada",
    title: "Kako radim kada posao postane konkretan.",
    description:
      "Ne samo lista soft skill etiketa. Ovo su obrasci iz produkcionog rada, client projekata i poslovnih aplikacija sa kompleksnim formama.",
    items: [
      {
        title: "Vlasništvo u produkciji",
        evidence:
          "Radim na insurance tokovima koje koriste realni korisnici, pa validaciju, edge case-ove i kvalitet release-a tretiram kao deo funkcionalnosti, ne kao dodatak."
      },
      {
        title: "Rešavanje zamršene logike",
        evidence:
          "Multi-step insurance forme često spajaju podatke o putnicima, destinacije, pravila za cenu i dokumente. Tu kompleksnost razlažem na jasan state, validaciju i korisnički tok."
      },
      {
        title: "Smirena komunikacija pod pritiskom",
        evidence:
          "Kada se poslovna pravila promene ili legacy kod iznenadi, razgovor držim praktičnim: razjasnim pravilo, objasnim tradeoff-e i isporučim najmanje pouzdano rešenje."
      },
      {
        title: "Detaljna UI implementacija",
        evidence:
          "Raniji rad na pretvaranju Photoshop dizajna u sajtove naučio me je da pazim na spacing, responzivnost i vizuelnu preciznost, ne samo na to da kod radi."
      },
      {
        title: "Razmišljanje iz ugla korisnika",
        evidence:
          "Fokusiram se na to da interfejs jasno pokaže vrednost, vodi korisnika kroz sledeći korak i smanji greške, posebno u formama gde pogrešan unos blokira ceo tok."
      },
      {
        title: "Kontinuirano unapređenje",
        evidence:
          "Stalno unapređujem stack: od legacy Formik/Redux obrazaca ka React Hook Form-u, Zod-u, Zustand-u, Next.js-u i čistijoj arhitekturi komponenti."
      }
    ]
  }
};
