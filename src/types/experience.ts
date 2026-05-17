export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
  responsibilities: string[];
};

export type ExperienceSectionContent = {
  eyebrow: string;
  title: string;
  description: string;
  responsibilitiesLabel: string;
  items: ExperienceItem[];
};
