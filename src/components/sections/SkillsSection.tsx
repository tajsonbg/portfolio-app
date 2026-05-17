import { Code2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { SkillCategory } from "@/data/skills";

type SkillsSectionProps = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
    categories: SkillCategory[];
  };
};

export function SkillsSection({ content }: SkillsSectionProps) {
  return (
    <section id="skills" className="border-y border-border bg-muted/30">
      <div className="section-shell">
        <p className="section-kicker">{content.eyebrow}</p>
        <h2 className="section-title">{content.title}</h2>
        <p className="section-description">{content.description}</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {content.categories.map((category) => (
            <Card key={category.title} className="h-full bg-card/88">
              <CardHeader>
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Code2 className="h-5 w-5" />
                </div>
                <CardTitle>{category.title}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="outline" className="bg-background/70">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
