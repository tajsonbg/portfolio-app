# Atanasije Rankovic Portfolio

Modern bilingual portfolio website for frontend and fullstack job applications and freelance leads.

## Install

```bash
npm install
```

If starting from an empty project, the equivalent setup commands are:

```bash
npm install next@latest react@latest react-dom@latest next-themes framer-motion lucide-react react-hook-form zod @hookform/resolvers class-variance-authority clsx tailwind-merge tailwindcss-animate
npm install -D typescript @types/node @types/react @types/react-dom tailwindcss postcss autoprefixer eslint@^9 eslint-config-next
npx shadcn@latest init
npx shadcn@latest add button card badge input textarea label
```

The UI primitives used by the site are already included in `src/components/ui`.

## Run Locally

```bash
npm run dev
```

Open `http://localhost:3000/en` or `http://localhost:3000/sr`.

## Contact Form

Create `.env.local` from `.env.example` and add your Resend API key:

```bash
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=atanasije.rankovic@gmail.com
CONTACT_FROM_EMAIL=onboarding@resend.dev
```

Replace `re_xxxxxxxxx` with your real Resend API key.

For production sending from your own domain, verify the domain in Resend and change `CONTACT_FROM_EMAIL` to an address on that domain.

## Edit Content

- Personal info and links: `src/data/personal.ts`
- Hero, about, navigation and contact text: `src/data/site.ts`
- Skills and soft skills: `src/data/skills.ts`
- Projects: `src/data/projects.ts`
- Experience: `src/data/experience.ts`
- CV files: `public/cv/atanasije-rankovic-frontend-developer-resume-en.pdf` and `public/cv/atanasije-rankovic-frontend-developer-srb.pdf`

All visible English and Serbian content is stored in data files so the components can stay reusable.
