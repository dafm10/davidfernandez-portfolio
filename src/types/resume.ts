import type { Locale } from "@data/navigation";
import type { TechnologyId } from "@data/technologies";

// LOCALIZATION

export type Localized<T> = Record<Locale, T>;

// RESUME CLASSIFICATIONS

export type ResumeId = "full-stack-developer" | "ecommerce-developer" | "it-solutions-consultant";

export type ResumeLanguage = Locale;

export type ResumeFormat = "pdf";

export type ResumeStatus = "available" | "updating" | "unavailable";

// RESUME DOCUMENT

export interface ResumeDocument {
  language: ResumeLanguage;

  format: ResumeFormat;

  // Public document URL.
  path: string;

  // Suggested filename when downloading.
  filename: string;

  // File size in bytes.
  size?: number;

  // Total number of PDF pages.
  pages?: number;

  // ISO date format: YYYY-MM-DD.
  updatedAt?: string;
  version?: string;
  status: ResumeStatus;
}

// LOCALIZED RESUME CONTENT

export interface ResumeContent {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  skills: string[];
  targetRoles: string[];
}

// RESUME VISIBILITY

export interface ResumeVisibility {
  published: boolean;
  featured: boolean;
  primary: boolean;
  order: number;
}

// RESUME PROFILE

export interface Resume {
  id: ResumeId;
  icon: string;
  color?: string;
  content: Localized<ResumeContent>;
  technologies?: TechnologyId[];
  documents: Record<ResumeLanguage, ResumeDocument>;
  visibility: ResumeVisibility;
}

// RESUME PAGE CONTENT

export interface ResumePageContent {
  page: {
    title: string;
    description: string;

    heading: {
      eyebrow: string;
      title: string;
      description: string;
    };

    catalog: {
      eyebrow: string;
      title: string;
      description: string;
    };

    stats: {
      profiles: string;
      documents: string;
      languages: string;
    };
  };

  labels: {
    primary: string;
    featured: string;
    language: string;
    documentLanguage: string;
    format: string;
    fileSize: string;
    pages: string;
    lastUpdated: string;
    version: string;
    technologies: string;
    skills: string;
    highlights: string;
    targetRoles: string;
    available: string;
    updating: string;
    unavailable: string;
  };

  home: {
    eyebrow: string;
    title: string;
    description: string;
    viewAll: string;
  };

  languages: Record<ResumeLanguage, string>;

  actions: {
    download: string;
    preview: string;
    openInNewTab: string;
    closePreview: string;
    contact: string;
    viewExperience: string;
  };

  preview: {
    title: string;
    description: string;
    fallback: string;
    unavailable: string;
  };

  empty: {
    title: string;
    description: string;
  };

  cta: {
    eyebrow: string;
    title: string;
    description: string;
    availability: string;
  };
}
