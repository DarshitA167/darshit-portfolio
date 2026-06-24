export type ProjectOutcome = {
  label: string;
  value: string;
  context?: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  type: "live" | "repo" | "report" | "writeup" | "demo";
};

export type ProjectMedia = {
  src: string;
  alt: string;
  kind: "image" | "video" | "diagram";
  priority?: boolean;
};

export type SeoEntry = {
  title: string;
  description: string;
  image?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  status: "featured" | "archive" | "hidden";
  category: "product-security" | "red-team" | "cloud" | "research" | "incident-response" | "tooling" | "engineering";
  disciplines: string[];
  summary: string;
  problem: string;
  approach: string[];
  outcomes: ProjectOutcome[];
  stack: string[];
  role: string[];
  links: ProjectLink[];
  media: ProjectMedia[];
  seo: SeoEntry;
};
