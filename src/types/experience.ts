import type { Locale } from "@data/navigation";
import type { TechnologyId } from "@data/technologies";

// LOCALIZATION

export type Localized<T> = Record<Locale, T>;

// EXPERIENCE CLASSIFICATIONS

export type ExperienceCategory =
  "development" | "ecommerce" | "management" | "sales" | "consulting" | "it-support";

export type EmploymentType =
  "full-time" | "part-time" | "self-employed" | "freelance" | "contract" | "internship";

export type WorkMode = "remote" | "hybrid" | "on-site";

// COMPANY INFORMATION

export interface ExperienceCompany {
  name: string;
  industry?: Localized<string>;
  location: Localized<string>;
  website?: string;
  logo?: string;
}

// EMPLOYMENT PERIOD

export interface ExperiencePeriod {
  // ISO date format: YYYY-MM.
  start: string;

  // Undefined when the position is ongoing.
  end?: string;
}

// PROFESSIONAL METRICS

export interface ExperienceMetric {
  value: string;
  label: Localized<string>;
  description?: Localized<string>;
  icon?: string;
}

// LOCALIZED EXPERIENCE CONTENT

export interface ExperienceContent {
  role: string;
  headline?: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  skills: string[];
}

// EXPERIENCE VISIBILITY

export interface ExperienceVisibility {
  published: boolean;
  featured: boolean;
  order: number;
}

// PROFESSIONAL EXPERIENCE

export interface Experience {
  id: string;
  company: ExperienceCompany;
  period: ExperiencePeriod;
  employmentType: EmploymentType;
  workMode?: WorkMode;
  categories: ExperienceCategory[];
  content: Localized<ExperienceContent>;
  technologies?: TechnologyId[];
  metrics?: ExperienceMetric[];
  visibility: ExperienceVisibility;
}

// SECTION CONTENT

export interface ExperienceSectionContent {
  heading: {
    eyebrow: string;
    title: string;
    description: string;
  };

  labels: {
    present: string;
    responsibilities: string;
    achievements: string;
    technologies: string;
    skills: string;
    metrics: string;
    employmentType: string;
    workMode: string;
    duration: string;
    currentPosition: string;
  };

  actions: {
    viewExperience: string;
    viewResume: string;
    visitCompany: string;
    contact: string;
  };

  page: {
    title: string;
    description: string;

    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };

    timeline: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };

  cta: {
    eyebrow: string;
    title: string;
    description: string;
    availability: string;
  };
}
