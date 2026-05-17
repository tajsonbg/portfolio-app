import { BriefcaseBusiness, CheckCircle2 } from "lucide-react";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ExperienceSectionContent } from "@/types/experience";

type ExperienceSectionProps = {
  content: ExperienceSectionContent;
};

export function ExperienceSection({ content }: ExperienceSectionProps) {
  return (
    <section id="experience" className="border-y border-border bg-muted/30">
      <div className="section-shell">
        <p className="section-kicker">{content.eyebrow}</p>
        <h2 className="section-title">{content.title}</h2>
        <p className="section-description">{content.description}</p>

        <div className="mt-12 space-y-5">
          {content.items.map((item) => (
            <Card key={`${item.role}-${item.company}`} className="bg-card/90">
              <CardHeader className="gap-5 md:flex-row md:items-start md:justify-between md:space-y-0">
                <div className="flex gap-4">
                  <div className="mt-1 flex h-11 w-11 flex-none items-center justify-center rounded-md bg-primary/10 text-primary">
                    <BriefcaseBusiness className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle>{item.role}</CardTitle>
                    <CardDescription className="mt-1">{item.company}</CardDescription>
                  </div>
                </div>
                <p className="rounded-md border border-border bg-background px-3 py-1.5 text-sm text-muted-foreground">
                  {item.period}
                </p>
              </CardHeader>
              <CardContent>
                <p className="max-w-4xl text-sm leading-7 text-muted-foreground">{item.description}</p>
                <p className="mt-6 text-sm font-semibold text-foreground">{content.responsibilitiesLabel}</p>
                <ul className="mt-3 grid gap-2 md:grid-cols-2">
                  {item.responsibilities.map((responsibility) => (
                    <li key={responsibility} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
