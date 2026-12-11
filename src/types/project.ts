import type { Locale } from "@data/navigation";
import type { TechnologyId } from "@data/technologies";

// Localized content.
export type Localized<T> = Record<Locale, T>;

// Project categories.
export type ProjectCategory =
  | "full-stack"
  | "frontend"
  | "backend"
  | "ecommerce"
  | "wordpress"
  | "automation"
  | "supabase"
  | "personal";

// Project lifecycle status.
export type ProjectStatus = "live" | "development" | "completed" | "planned" | "archived";

// Project context.
export type ProjectType = "professional" | "personal" | "educational";

// External project links.
export interface ProjectLinks {
  website?: string;
  github?: string;
  demo?: string;
  documentation?: string;
}

// Project image.
export interface ProjectImage {
  src: string;
  alt: Localized<string>;
  caption?: Localized<string>;
}

// Project image collection.
export interface ProjectImages {
  cover?: ProjectImage;
  gallery?: ProjectImage[];
}

// Quantifiable project result.
export interface ProjectMetric {
  value: string;
  label: Localized<string>;
  description?: Localized<string>;
}

// Project case study.
export interface ProjectCaseStudy {
  overview: string;
  challenge: string;
  solution: string;
  contribution: string[];
  features: string[];
  results: string[];
  learnings?: string[];
  architecture?: string;
  futureImprovements?: string[];
}

// Localized project content.
export interface ProjectContent {
  title: string;
  subtitle: string;
  description: string;
  role: string;
  caseStudy: ProjectCaseStudy;

  seo?: {
    title: string;
    description: string;
  };
}

// Project visibility settings.
export interface ProjectVisibility {
  published: boolean;
  featured: boolean;
  order: number;
}

// Project date information.
export interface ProjectPeriod {
  start: string;
  end?: string;
}

// Main project model.
export interface Project {
  id: string;
  slug: Localized<string>;

  type: ProjectType;
  categories: ProjectCategory[];
  status: ProjectStatus;

  technologies: TechnologyId[];

  company?: string;
  period?: ProjectPeriod;

  content: Localized<ProjectContent>;

  images?: ProjectImages;
  links?: ProjectLinks;
  metrics?: ProjectMetric[];

  visibility: ProjectVisibility;
}
