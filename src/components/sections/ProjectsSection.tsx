import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ProjectsSectionContent } from "@/types/project";

type ProjectsSectionProps = {
  content: ProjectsSectionContent;
};

export function ProjectsSection({ content }: ProjectsSectionProps) {
  const getExternalLinkProps = (href: string) =>
    href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {};

  return (
    <section id="projects" className="section-shell">
      <p className="section-kicker">{content.eyebrow}</p>
      <h2 className="section-title">{content.title}</h2>
      <p className="section-description">{content.description}</p>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {content.items.map((project) => (
          <Card key={project.title} className="flex h-full flex-col overflow-hidden bg-card/92">
            {project.image && (
              <div className="border-b border-border bg-muted/30">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  width={project.image.width}
                  height={project.image.height}
                  className="aspect-[16/9] w-full object-cover"
                  sizes="(min-width: 1024px) 560px, 100vw"
                />
              </div>
            )}
            <CardHeader>
              <Badge variant="soft" className="mb-4 w-fit">
                {project.type}
              </Badge>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-6">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge key={technology} variant="outline" className="bg-background/70">
                    {technology}
                  </Badge>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold text-foreground">{content.contributionsLabel}</p>
                <ul className="mt-3 space-y-2">
                  {project.keyContributions.map((contribution) => (
                    <li key={contribution} className="flex gap-2 text-sm leading-6 text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
            {(project.link || project.caseStudy) && (
              <CardFooter className="gap-3">
                {project.link && (
                  <a
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                    href={project.link.href}
                    {...getExternalLinkProps(project.link.href)}
                  >
                    {project.link.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
                {project.caseStudy && (
                  <a
                    className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
                    href={project.caseStudy.href}
                    {...getExternalLinkProps(project.caseStudy.href)}
                  >
                    {project.caseStudy.label}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </CardFooter>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
