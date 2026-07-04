import type { Locale } from "@/types/locale";
import type { ExperienceSectionContent } from "@/types/experience";

export const experienceContent: Record<Locale, ExperienceSectionContent> = {
  en: {
    eyebrow: "Experience",
    title: "Production frontend work across insurance and client web experiences.",
    description:
      "Hands-on product development for form-heavy, API-connected applications and earlier JavaScript work turning visual designs into interactive web experiences.",
    responsibilitiesLabel: "Responsibilities",
    items: [
      {
        role: "Freelance Web Developer",
        company: "BJ Equipment",
        period: "2026",
        description:
          "Delivered a production multilingual B2B industrial website with a content-driven product catalog, inquiry forms, PDF downloads, SEO structure and a static-export deployment flow for cPanel hosting.",
        responsibilities: [
          "Rebuilt an outdated legacy website into a modern mobile-first product catalog experience.",
          "Structured products, services, catalogs, company documents and navigation as editable frontend content.",
          "Implemented multilingual-ready pages, clean routes, SEO metadata, sitemap/robots support and responsive navigation.",
          "Built validated contact and inquiry forms with a PHP mail endpoint for shared cPanel hosting."
        ]
      },
      {
        role: "Frontend / Software Developer",
        company: "Generali Serbia",
        period: "2022 — Present",
        description:
          "Building and maintaining production web applications in the insurance domain, with focus on scalable UI architecture, complex forms, responsive interfaces, API integrations, premium calculation flows and document generation.",
        responsibilities: [
          "Developing React-based production applications used by real business users and customers.",
          "Building complex forms, validation flows and conditional business logic.",
          "Integrating frontend applications with REST APIs and backend-driven data.",
          "Working with Material UI, Redux/Zustand patterns and responsive layouts.",
          "Maintaining and modernizing legacy frontend code without disrupting active workflows.",
          "Collaborating in agile teams with internal IT, business and product stakeholders.",
          "Improving UI structure, performance, maintainability and user experience."
        ]
      },
      {
        role: "JavaScript Developer",
        company: "Threedium Technologies",
        period: "2019 — 2020",
        description:
          "Worked on interactive web pages and advertising experiences that transformed design files into functional websites showcasing 3D models for international companies and brands.",
        responsibilities: [
          "Converted Photoshop designs into responsive HTML, CSS and JavaScript interfaces.",
          "Built functional websites and campaign pages using JavaScript and jQuery.",
          "Collaborated with designers and 3D modelers to match client requirements.",
          "Focused on precise visual implementation and browser-friendly user experiences."
        ]
      }
    ]
  },
  sr: {
    eyebrow: "Iskustvo",
    title: "Produkcijski frontend rad kroz insurance i client web iskustva.",
    description:
      "Praktičan product development na aplikacijama sa puno formi i API integracija, uz ranije JavaScript iskustvo u pretvaranju dizajna u interaktivne web stranice.",
    responsibilitiesLabel: "Odgovornosti",
    items: [
      {
        role: "Freelance Web Developer",
        company: "BJ Equipment",
        period: "2026",
        description:
          "Isporučio produkcijski višejezični B2B industrijski website sa content-driven katalogom proizvoda, upit formama, PDF preuzimanjima, SEO strukturom i static-export deployment flow-om za cPanel hosting.",
        responsibilities: [
          "Obnovio zastareli legacy website u moderno mobile-first iskustvo za katalog proizvoda.",
          "Strukturirao proizvode, usluge, kataloge, dokumente firme i navigaciju kao lako izmenjiv frontend content.",
          "Implementirao multilingual-ready stranice, čiste rute, SEO metadata, sitemap/robots podršku i responzivnu navigaciju.",
          "Izgradio validirane kontakt i upit forme sa PHP mail endpoint-om za shared cPanel hosting."
        ]
      },
      {
        role: "Frontend / Software Developer",
        company: "Generali Serbia",
        period: "2022 — danas",
        description:
          "Izrada i održavanje produkcionih web aplikacija u insurance domenu, sa fokusom na skalabilnu UI arhitekturu, kompleksne forme, responzivne interfejse, API integracije, obračun premije i generisanje dokumenata.",
        responsibilities: [
          "Razvoj React produkcionih aplikacija koje koriste realni poslovni korisnici i klijenti.",
          "Izrada kompleksnih formi, validacionih tokova i uslovne poslovne logike.",
          "Integracija frontend aplikacija sa REST API-jima i backend-driven podacima.",
          "Rad sa Material UI, Redux/Zustand obrascima i responzivnim layout-ima.",
          "Održavanje i modernizacija legacy frontend koda bez narušavanja aktivnih tokova.",
          "Saradnja u agile timovima sa internim IT, business i product stakeholder-ima.",
          "Unapređenje UI strukture, performansi, maintainability-ja i korisničkog iskustva."
        ]
      },
      {
        role: "JavaScript Developer",
        company: "Threedium Technologies",
        period: "2019 — 2020",
        description:
          "Rad na interaktivnim web stranicama i advertising iskustvima koja pretvaraju dizajn fajlove u funkcionalne sajtove za prikaz 3D modela međunarodnih kompanija i brendova.",
        responsibilities: [
          "Pretvarao Photoshop dizajne u responzivne HTML, CSS i JavaScript interfejse.",
          "Gradio funkcionalne sajtove i campaign stranice koristeći JavaScript i jQuery.",
          "Saradnja sa dizajnerima i 3D modelerima radi ispunjavanja zahteva klijenata.",
          "Fokus na preciznu vizuelnu implementaciju i browser-friendly korisničko iskustvo."
        ]
      }
    ]
  }
};
