import { BadgeCheck } from "lucide-react";

type AboutSectionProps = {
  content: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    highlights: { value: string; label: string }[];
  };
};

export function AboutSection({ content }: AboutSectionProps) {
  return (
    <section id="about" className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <div>
          <p className="section-kicker">{content.eyebrow}</p>
          <h2 className="section-title">{content.title}</h2>
        </div>
        <div className="space-y-5">
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-muted-foreground sm:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {content.highlights.map((highlight) => (
          <div key={highlight.label} className="rounded-lg border border-border bg-card p-5 shadow-sm">
            <BadgeCheck className="mb-4 h-5 w-5 text-primary" />
            <p className="text-2xl font-semibold text-foreground">{highlight.value}</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{highlight.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
