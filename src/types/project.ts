export type ProjectAction = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  type: string;
  description: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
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
