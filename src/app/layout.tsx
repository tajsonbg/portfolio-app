import type { Metadata } from "next";

import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { personalContent, personalInfo } from "@/data/personal";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://atanasije-rankovic.dev"),
  title: {
    default: personalContent.en.metadata.title,
    template: `%s | ${personalInfo.name}`
  },
  description: personalContent.en.metadata.description,
  keywords: personalContent.en.metadata.keywords,
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  openGraph: {
    title: personalContent.en.metadata.title,
    description: personalContent.en.metadata.description,
    type: "website",
    locale: "en_US"
  },
  twitter: {
    card: "summary_large_image",
    title: personalContent.en.metadata.title,
    description: personalContent.en.metadata.description
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          storageKey="atanasije-portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
