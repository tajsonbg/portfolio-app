import type { Locale } from "@/types/locale";
import type { ProjectsSectionContent } from "@/types/project";

const generaliTravelInsuranceUrl = "https://www.generali.rs/web_osiguranje/putno_osiguranje.981.html";

export const projectsContent: Record<Locale, ProjectsSectionContent> = {
  en: {
    eyebrow: "Selected projects",
    title: "Interfaces built for real users and business rules.",
    description:
      "Projects focused on production UI, complex data entry, validation, API integration and clear user flows.",
    contributionsLabel: "What I delivered",
    items: [
      {
        title: "BJ Equipment B2B Website",
        type: "B2B Industrial Website",
        description:
          "Production-ready multilingual website for a Serbian industrial B2B company, rebuilt from an outdated legacy site into a modern mobile-first product catalog and inquiry experience with product pages, PDF downloads, company documents, maps and email forms.",
        image: {
          src: "/images/projects/bj-equipment-home.png",
          alt: "BJ Equipment B2B website landing page preview",
          width: 1440,
          height: 1000
        },
        technologies: [
          "Next.js App Router",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "React Hook Form",
          "Zod",
          "Static Export",
          "PHP",
          "cPanel",
          "SEO",
          "Responsive Design"
        ],
        keyContributions: [
          "Rebuilt an old Flash-era/static website into a modern, responsive B2B website for an industrial company.",
          "Created a content-driven structure for company data, navigation, products, services, catalogs and documents.",
          "Implemented multilingual-ready pages for Serbian, English, Macedonian and German.",
          "Built product category pages, product detail routes, catalog downloads and company document downloads.",
          "Added contact and inquiry forms with React Hook Form and Zod validation.",
          "Prepared a PHP mail endpoint for cPanel hosting so static export can still send form submissions by email.",
          "Added SEO metadata, clean routes, sitemap/robots support and accessible mobile-first navigation.",
          "Optimized local image assets, product card visuals, PDF catalog structure and deployment flow for shared hosting."
        ],
        link: {
          label: "View app",
          href: "https://www.bjequipment.rs/sr/"
        }
      },
      {
        title: "Travel Insurance Platform",
        type: "Customer-Facing Insurance Application",
        description:
          "Online travel insurance purchase flow that helps customers enter trip and traveller details, receive a premium calculation and move through policy document generation in a guided multi-step experience.",
        technologies: [
          "React.js",
          "TypeScript",
          "React Query",
          "Redux / Zustand",
          "React Hook Form",
          "Zod",
          "Material UI",
          "Axios",
          "REST APIs",
          "Responsive Design"
        ],
        keyContributions: [
          "Built and maintained the multi-step purchase flow for travel insurance.",
          "Connected dynamic dropdowns, pricing data and form options to backend APIs.",
          "Implemented conditional form state and validation for traveller, destination and policy data.",
          "Worked on premium summaries, document generation steps and user-facing review screens.",
          "Improved mobile and desktop usability for a production application used by real customers."
        ],
        link: {
          label: "View app",
          href: generaliTravelInsuranceUrl
        },
        caseStudy: {
          label: "Case study",
          href: "#contact"
        }
      },
      {
        title: "Payment Protection Insurance Application",
        type: "Internal Business Application",
        description:
          "Insurance workflow application for payment protection products, built to support structured data entry, validation, premium calculation and backend submission for business users.",
        technologies: [
          "React.js",
          "JavaScript (ES6+)",
          "TypeScript",
          "Redux",
          "Formik",
          "Yup",
          "Material UI",
          "Axios",
          "REST APIs"
        ],
        keyContributions: [
          "Maintained and improved legacy insurance UI flows without disrupting production usage.",
          "Handled complex validation rules, conditional fields and business-specific form behaviour.",
          "Integrated frontend screens with backend services for premium and policy workflows.",
          "Refined UI structure to make the application easier to use, debug and extend."
        ],
        caseStudy: {
          label: "Case study",
          href: "#contact"
        }
      },
      {
        title: "LoL Analytics Dashboard",
        type: "Side Project / Product Concept",
        description:
          "Analytics dashboard concept inspired by OP.GG, designed to turn Riot API data into player profiles, match history, statistics, insights and future AI-assisted recommendations.",
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "PostgreSQL",
          "Prisma",
          "Riot API",
          "tRPC",
          "Zustand"
        ],
        keyContributions: [
          "Designed the product concept around player profiles, match history and comparison views.",
          "Planned a scalable data model for player statistics, matches and future recommendations.",
          "Mapped the dashboard UI around quick scanning, filters and clear performance signals."
        ],
        link: {
          label: "View concept",
          href: "#contact"
        }
      },
      {
        title: "Personal Portfolio Website",
        type: "Bilingual Personal Brand Website",
        description:
          "Modern portfolio built to present professional experience, project work, skills, CV downloads and contact information for job applications and freelance conversations.",
        technologies: [
          "Next.js App Router",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Framer Motion",
          "next-themes",
          "React Hook Form",
          "Zod"
        ],
        keyContributions: [
          "Built reusable, responsive sections with content separated from presentation.",
          "Implemented dark and light themes, localized EN/SR routes and persistent language preference.",
          "Added SEO metadata, accessible navigation, CV downloads and a validated contact form."
        ],
        link: {
          label: "View website",
          href: "#top"
        }
      }
    ]
  },
  sr: {
    eyebrow: "Odabrani projekti",
    title: "Interfejsi građeni za realne korisnike i poslovna pravila.",
    description:
      "Projekti fokusirani na produkcijski UI, kompleksan unos podataka, validaciju, API integracije i jasne korisničke tokove.",
    contributionsLabel: "Šta sam isporučio",
    items: [
      {
        title: "BJ Equipment B2B Website",
        type: "B2B industrijski website",
        description:
          "Produkcijski višejezični website za srpsku industrijsku B2B kompaniju, obnovljen iz zastarelog legacy sajta u moderan mobile-first katalog proizvoda i inquiry iskustvo sa stranicama proizvoda, PDF preuzimanjima, dokumentima firme, mapama i email formama.",
        image: {
          src: "/images/projects/bj-equipment-home.png",
          alt: "Pregled landing stranice BJ Equipment B2B website-a",
          width: 1440,
          height: 1000
        },
        technologies: [
          "Next.js App Router",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "React Hook Form",
          "Zod",
          "Static Export",
          "PHP",
          "cPanel",
          "SEO",
          "Responzivan dizajn"
        ],
        keyContributions: [
          "Obnovio stari Flash-era/static website u moderan, responzivan B2B website za industrijsku kompaniju.",
          "Postavio content-driven strukturu za podatke firme, navigaciju, proizvode, usluge, kataloge i dokumente.",
          "Implementirao multilingual-ready stranice za srpski, engleski, makedonski i nemački jezik.",
          "Izgradio stranice kategorija proizvoda, product detail rute, preuzimanje kataloga i preuzimanje dokumenata firme.",
          "Dodao kontakt i upit forme sa React Hook Form i Zod validacijom.",
          "Pripremio PHP mail endpoint za cPanel hosting kako bi static export i dalje mogao da šalje email upite.",
          "Dodao SEO metadata, čiste rute, sitemap/robots podršku i pristupačnu mobile-first navigaciju.",
          "Optimizovao lokalne slike, vizuale product kartica, strukturu PDF kataloga i deployment flow za shared hosting."
        ],
        link: {
          label: "Pogledaj aplikaciju",
          href: "https://www.bjequipment.rs/sr/"
        }
      },
      {
        title: "Travel Insurance Platform",
        type: "Korisnička insurance aplikacija",
        description:
          "Online tok kupovine putnog osiguranja koji korisnicima omogućava unos podataka o putovanju i putnicima, obračun premije i prolazak kroz generisanje polise u vođenom multi-step iskustvu.",
        technologies: [
          "React.js",
          "TypeScript",
          "React Query",
          "Redux / Zustand",
          "React Hook Form",
          "Zod",
          "Material UI",
          "Axios",
          "REST API-ji",
          "Responzivan dizajn"
        ],
        keyContributions: [
          "Gradio i održavao multi-step tok kupovine putnog osiguranja.",
          "Povezivao dinamičke dropdown-e, cene i opcije forme sa backend API-jima.",
          "Implementirao uslovni form state i validaciju za putnike, destinacije i podatke polise.",
          "Radio na pregledima premije, koracima generisanja dokumenata i review ekranima.",
          "Unapređivao mobile i desktop upotrebljivost produkcijske aplikacije za realne korisnike."
        ],
        link: {
          label: "Pogledaj aplikaciju",
          href: generaliTravelInsuranceUrl
        },
        caseStudy: {
          label: "Studija slučaja",
          href: "#contact"
        }
      },
      {
        title: "Payment Protection Insurance Application",
        type: "Interna poslovna aplikacija",
        description:
          "Insurance workflow aplikacija za payment protection proizvode, napravljena za strukturisan unos podataka, validaciju, obračun premije i slanje podataka backend servisima.",
        technologies: [
          "React.js",
          "JavaScript (ES6+)",
          "TypeScript",
          "Redux",
          "Formik",
          "Yup",
          "Material UI",
          "Axios",
          "REST API-ji"
        ],
        keyContributions: [
          "Održavao i unapređivao legacy insurance UI tokove bez narušavanja produkcijske upotrebe.",
          "Radio sa kompleksnim validacionim pravilima, uslovnim poljima i poslovnim ponašanjem formi.",
          "Integrisao frontend ekrane sa backend servisima za tokove premije i polise.",
          "Sređivao UI strukturu kako bi aplikacija bila lakša za korišćenje, debug i proširenje."
        ],
        caseStudy: {
          label: "Studija slučaja",
          href: "#contact"
        }
      },
      {
        title: "LoL Analytics Dashboard",
        type: "Side projekat / koncept proizvoda",
        description:
          "Analytics dashboard koncept inspirisan OP.GG platformom, osmišljen da Riot API podatke pretvori u profile igrača, match history, statistike, insight-e i buduće AI-assisted preporuke.",
        technologies: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "PostgreSQL",
          "Prisma",
          "Riot API",
          "tRPC",
          "Zustand"
        ],
        keyContributions: [
          "Osmislio product concept oko profila igrača, istorije mečeva i comparison pregleda.",
          "Planirao skalabilan data model za statistike igrača, mečeve i buduće preporuke.",
          "Mapirao dashboard UI za brzo skeniranje, filtere i jasne performance signale."
        ],
        link: {
          label: "Pogledaj koncept",
          href: "#contact"
        }
      },
      {
        title: "Personal Portfolio Website",
        type: "Dvojezični personal brand sajt",
        description:
          "Moderan portfolio napravljen za predstavljanje iskustva, projekata, veština, CV download-a i kontakt informacija za prijave za posao i freelance razgovore.",
        technologies: [
          "Next.js App Router",
          "TypeScript",
          "Tailwind CSS",
          "shadcn/ui",
          "Framer Motion",
          "next-themes",
          "React Hook Form",
          "Zod"
        ],
        keyContributions: [
          "Izgradio reusable i responzivne sekcije sa content-om odvojenim od prezentacije.",
          "Implementirao dark/light teme, lokalizovane EN/SR rute i pamćenje izbora jezika.",
          "Dodao SEO metadata, pristupačnu navigaciju, CV download i validiranu kontakt formu."
        ],
        link: {
          label: "Pogledaj sajt",
          href: "#top"
        }
      }
    ]
  }
};
