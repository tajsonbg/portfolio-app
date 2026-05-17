import { CheckCircle2 } from "lucide-react";

import type { WorkingStyleItem } from "@/data/skills";

type SoftSkillsSectionProps = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
    items: WorkingStyleItem[];
  };
};

export function SoftSkillsSection({ content }: SoftSkillsSectionProps) {
  return (
    <section className="section-shell">
      <p className="section-kicker">{content.eyebrow}</p>
      <h2 className="section-title">{content.title}</h2>
      <p className="section-description">{content.description}</p>

      <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {content.items.map((item) => (
          <div key={item.title} className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary" />
              <div>
                <h3 className="text-base font-semibold leading-6 text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.evidence}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
