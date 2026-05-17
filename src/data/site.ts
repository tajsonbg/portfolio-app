import type { Locale } from "@/types/locale";

export const siteContent: Record<
  Locale,
  {
    navigation: {
      about: string;
      skills: string;
      projects: string;
      experience: string;
      contact: string;
    };
    header: {
      contactCta: string;
      themeToggleLabel: string;
      openMenuLabel: string;
      closeMenuLabel: string;
      languageLabel: string;
    };
    hero: {
      badge: string;
      title: string;
      tagline: string;
      subtitle: string;
      viewProjects: string;
      downloadCv: string;
      imageAlt: string;
    };
    about: {
      eyebrow: string;
      title: string;
      paragraphs: string[];
      highlights: { value: string; label: string }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      formTitle: string;
      nameLabel: string;
      emailLabel: string;
      messageLabel: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      messagePlaceholder: string;
      submitLabel: string;
      sendingLabel: string;
      successMessage: string;
      errorMessage: string;
      rateLimitMessage: string;
      directTitle: string;
      directDescription: string;
      emailLabelText: string;
      githubLabelText: string;
      linkedinLabelText: string;
      copyEmailLabel: string;
      emailCopiedLabel: string;
      validation: {
        nameMin: string;
        emailInvalid: string;
        messageMin: string;
      };
    };
  }
> = {
  en: {
    navigation: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact"
    },
    header: {
      contactCta: "Contact me",
      themeToggleLabel: "Toggle theme",
      openMenuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      languageLabel: "Change language"
    },
    hero: {
      badge: "Production React · TypeScript · Business UI",
      title: "Atanasije Rankovic",
      tagline: "I turn your idea into a business product that works.",
      subtitle:
        "I translate your business logic into clear, user-friendly web experiences that explain your value, guide users naturally and support real business goals.",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      imageAlt: "Portrait of Atanasije Rankovic"
    },
    about: {
      eyebrow: "About",
      title: "Calm execution for frontend work that has to work.",
      paragraphs: [
        "I’m a frontend developer with 4+ years of experience focused on React, TypeScript, clean UI architecture, form validation, performance and responsive design.",
        "My recent work includes production insurance applications used by 1,000+ daily users, where clarity, reliability and business logic matter as much as visual polish.",
        "My working style is practical, calm and ownership-driven. I like taking messy requirements and turning them into clean user flows that teams can ship and maintain."
      ],
      highlights: [
        { value: "4+", label: "years building production interfaces" },
        { value: "Insurance", label: "domain experience with critical flows" },
        { value: "Fullstack basics", label: "comfortable across API boundaries" }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s talk about your product, team or next frontend role.",
      description:
        "Send a message for job opportunities, freelance projects or collaboration. I’ll keep the reply practical and clear.",
      formTitle: "Send a message",
      nameLabel: "Name",
      emailLabel: "Email",
      messageLabel: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Tell me what you are building or hiring for...",
      submitLabel: "Send message",
      sendingLabel: "Sending...",
      successMessage: "Thanks. Your message has been sent successfully.",
      errorMessage: "Something went wrong. Please try again or email me directly.",
      rateLimitMessage: "Too many messages in a short time. Please wait a bit and try again.",
      directTitle: "Direct contact",
      directDescription:
        "Prefer email or a professional network? These links are ready for real profile URLs.",
      emailLabelText: "Email",
      githubLabelText: "GitHub",
      linkedinLabelText: "LinkedIn",
      copyEmailLabel: "Copy email",
      emailCopiedLabel: "Copied",
      validation: {
        nameMin: "Please enter your name.",
        emailInvalid: "Please enter a valid email address.",
        messageMin: "Please write at least 10 characters."
      }
    }
  },
  sr: {
    navigation: {
      about: "O meni",
      skills: "Veštine",
      projects: "Projekti",
      experience: "Iskustvo",
      contact: "Kontakt"
    },
    header: {
      contactCta: "Kontaktiraj me",
      themeToggleLabel: "Promeni temu",
      openMenuLabel: "Otvori navigaciju",
      closeMenuLabel: "Zatvori navigaciju",
      languageLabel: "Promeni jezik"
    },
    hero: {
      badge: "Produkcijski React · TypeScript · Business UI",
      title: "Atanasije Ranković",
      tagline: "Pretvaram vašu ideju u poslovni proizvod koji funkcioniše.",
      subtitle:
        "Vašu biznis logiku pretvaram u jasan i koristan web proizvod koji najbolje prikazuje vrednost, vodi korisnike prirodno i podržava realne poslovne ciljeve.",
      viewProjects: "Pogledaj projekte",
      downloadCv: "Preuzmi CV",
      imageAlt: "Portret Atanasija Rankovića"
    },
    about: {
      eyebrow: "O meni",
      title: "Mirna realizacija frontend posla koji mora da radi.",
      paragraphs: [
        "Frontend developer sam sa 4+ godine iskustva, sa fokusom na React, TypeScript, čistu UI arhitekturu, validaciju formi, performanse i responzivan dizajn.",
        "U poslednjim projektima radio sam na produkcionim insurance aplikacijama koje koristi 1,000+ korisnika dnevno, gde su jasnoća, pouzdanost i poslovna logika jednako važni kao vizuelni kvalitet.",
        "Radim praktično, smireno i sa osećajem vlasništva. Volim da nejasne zahteve pretvorim u čist korisnički tok koji tim može da isporuči i održava."
      ],
      highlights: [
        { value: "4+", label: "godine rada na produkcionim interfejsima" },
        { value: "Insurance", label: "iskustvo sa kritičnim poslovnim tokovima" },
        { value: "Fullstack osnove", label: "siguran rad preko API granica" }
      ]
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Hajde da pričamo o proizvodu, timu ili sledećoj frontend ulozi.",
      description:
        "Pošalji poruku za poslovne prilike, freelance projekte ili saradnju. Odgovor će biti praktičan i jasan.",
      formTitle: "Pošalji poruku",
      nameLabel: "Ime",
      emailLabel: "Email",
      messageLabel: "Poruka",
      namePlaceholder: "Tvoje ime",
      emailPlaceholder: "ti@example.com",
      messagePlaceholder: "Napiši šta gradiš ili za koju poziciju tražiš developera...",
      submitLabel: "Pošalji poruku",
      sendingLabel: "Slanje...",
      successMessage: "Hvala. Poruka je uspešno poslata.",
      errorMessage: "Nešto nije uspelo. Pokušaj ponovo ili mi piši direktno na email.",
      rateLimitMessage: "Previše poruka u kratkom vremenu. Sačekaj malo pa pokušaj ponovo.",
      directTitle: "Direktan kontakt",
      directDescription:
        "Ako ti više odgovara email ili profesionalna mreža, linkovi su spremni za prave profile.",
      emailLabelText: "Email",
      githubLabelText: "GitHub",
      linkedinLabelText: "LinkedIn",
      copyEmailLabel: "Kopiraj email",
      emailCopiedLabel: "Kopirano",
      validation: {
        nameMin: "Unesi svoje ime.",
        emailInvalid: "Unesi ispravnu email adresu.",
        messageMin: "Poruka treba da ima bar 10 karaktera."
      }
    }
  }
};
