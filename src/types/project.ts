export type ProjectAction = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  type: string;
  description: string;
  technologies: string[];
  keyContributions: string[];
  link?: ProjectAction;
  caseStudy?: ProjectAction;
};

export type ProjectsSectionContent = {
  eyebrow: string;
  title: string;
  description: string;
  contributionsLabel: string;
  items: Project[];
};
