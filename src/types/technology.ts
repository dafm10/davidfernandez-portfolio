import type { Locale } from "@data/navigation";
import type { TechnologyId } from "@data/technologies";

// Available technology categories.
export type TechnologyCategory =
  "frontend" | "backend" | "ecommerce" | "tools" | "automation" | "analytics";

// Technology experience classification.
export type TechnologyExperience = "professional" | "project" | "learning";

// Localized technology category content.
export interface TechnologyCategoryContent {
  title: string;
  description: string;
}

// Technology category configuration.
export interface TechnologyGroup {
  id: TechnologyCategory;
  icon: string;
  content: Record<Locale, TechnologyCategoryContent>;
  technologies: TechnologyId[];
  order: number;
}

// Individual technology stack configuration.
export interface TechnologyStackItem {
  technology: TechnologyId;
  experience: TechnologyExperience;
  featured?: boolean;
}

// Continuous learning content.
export interface TechnologyLearningContent {
  eyebrow: string;
  title: string;
  description: string;
  topics: string[];
}

// Localized technology stack section content.
export interface TechnologyStackContent {
  heading: {
    eyebrow: string;
    title: string;
    description: string;
  };

  labels: {
    technologies: string;
    categories: string;
    professional: string;
    project: string;
    learning: string;
  };

  learning: TechnologyLearningContent;
}
