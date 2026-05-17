"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { personalInfo } from "@/data/personal";
import { contactRequestSchema } from "@/lib/contact";

type ContactSectionProps = {
  content: {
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
  personal: typeof personalInfo;
  socialLabels: {
    github: string;
    linkedin: string;
    email: string;
  };
};

export function ContactSection({ content, personal, socialLabels }: ContactSectionProps) {
  const [status, setStatus] = useState<"idle" | "success" | "error" | "rate-limited">("idle");
  const [emailCopied, setEmailCopied] = useState(false);
  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, content.validation.nameMin),
        email: z.string().email(content.validation.emailInvalid),
        message: z.string().min(10, content.validation.messageMin),
        website: z.string().optional()
      }),
    [content.validation.emailInvalid, content.validation.messageMin, content.validation.nameMin]
  );

  type ContactFormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: ""
    }
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus("idle");

    const payload = contactRequestSchema.parse(values);
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (response.status === 429) {
      setStatus("rate-limited");
      return;
    }

    if (!response.ok) {
      setStatus("error");
      return;
    }

    setStatus("success");
    reset();
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personal.email);
    setEmailCopied(true);
    window.setTimeout(() => setEmailCopied(false), 1800);
  };

  return (
    <section id="contact" className="border-t border-border bg-muted/30">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="section-kicker">{content.eyebrow}</p>
          <h2 className="section-title">{content.title}</h2>
          <p className="section-description">{content.description}</p>

          <Card className="mt-8 bg-card/90">
            <CardHeader>
              <CardTitle>{content.directTitle}</CardTitle>
              <CardDescription>{content.directDescription}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
                <a href={personal.socials.email} className="flex min-w-0 items-center gap-3 transition-colors hover:text-foreground">
                  <Mail className="h-4 w-4 flex-none text-primary" />
                  <span className="break-all">
                    {content.emailLabelText}: {personal.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {emailCopied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
                  {emailCopied ? content.emailCopiedLabel : content.copyEmailLabel}
                </button>
              </div>
              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={socialLabels.linkedin}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4 text-primary" />
                <span>{content.linkedinLabelText}</span>
              </a>
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label={socialLabels.github}
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4 text-primary" />
                <span>{content.githubLabelText}</span>
              </a>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-card/95">
          <CardHeader>
            <CardTitle>{content.formTitle}</CardTitle>
            <CardDescription>{content.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="hidden" aria-hidden="true">
                <Label htmlFor="website">Website</Label>
                <Input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="name">{content.nameLabel}</Label>
                <Input id="name" autoComplete="name" placeholder={content.namePlaceholder} {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{content.emailLabel}</Label>
                <Input id="email" type="email" autoComplete="email" placeholder={content.emailPlaceholder} {...register("email")} />
                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">{content.messageLabel}</Label>
                <Textarea id="message" placeholder={content.messagePlaceholder} {...register("message")} />
                {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
              </div>

              {status === "success" && (
                <p className="rounded-md border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary">
                  {content.successMessage}
                </p>
              )}

              {status === "error" && (
                <p className="rounded-md border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {content.errorMessage}
                </p>
              )}

              {status === "rate-limited" && (
                <p className="rounded-md border border-primary/20 bg-primary/10 px-3 py-2 text-sm text-primary">
                  {content.rateLimitMessage}
                </p>
              )}

              <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                {isSubmitting ? content.sendingLabel : content.submitLabel}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
