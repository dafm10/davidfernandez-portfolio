import { technologies } from "@data/technologies";
import type { TechnologyId } from "@data/technologies";
import type { Locale } from "@data/navigation";

import type {
  TechnologyCategory,
  TechnologyExperience,
  TechnologyGroup,
  TechnologyStackItem,
  TechnologyStackContent,
} from "@models/technology";

// LOCALIZED SECTION CONTENT

export const techStackContent = {
  en: {
    heading: {
      eyebrow: "03 — Tech Stack",
      title: "Tools I build with.",
      description:
        "A versatile technology stack focused on building modern, scalable and business-oriented digital solutions.",
    },

    labels: {
      technologies: "Technologies",
      categories: "Specialties",
      professional: "Professional experience",
      project: "Project experience",
      learning: "Currently learning",
    },

    learning: {
      eyebrow: "Continuous learning",

      title: "Always learning. Always improving.",

      description:
        "Continuously expanding my skills in full-stack development, backend architecture, automation and artificial intelligence to build more efficient and impactful digital solutions.",

      topics: [
        "Full Stack Development",
        "Backend Architecture",
        "Artificial Intelligence",
        "Automation",
      ],
    },
  },

  es: {
    heading: {
      eyebrow: "03 — Stack tecnológico",
      title: "Tecnologías con las que construyo.",
      description:
        "Un stack tecnológico versátil, orientado a construir soluciones digitales modernas, escalables y enfocadas en las necesidades del negocio.",
    },

    labels: {
      technologies: "Tecnologías",
      categories: "Especialidades",
      professional: "Experiencia profesional",
      project: "Experiencia en proyectos",
      learning: "En aprendizaje",
    },

    learning: {
      eyebrow: "Formación continua",

      title: "Siempre aprendiendo. Siempre mejorando.",

      description:
        "Amplío continuamente mis conocimientos en desarrollo Full Stack, arquitectura backend, automatización e inteligencia artificial para construir soluciones digitales más eficientes y de mayor impacto.",

      topics: [
        "Desarrollo Full Stack",
        "Arquitectura Backend",
        "Inteligencia Artificial",
        "Automatización",
      ],
    },
  },
} satisfies Record<Locale, TechnologyStackContent>;

// TECHNOLOGY GROUPS
export const technologyGroups: TechnologyGroup[] = [
  {
    id: "frontend",
    icon: "mdi:monitor-dashboard",
    order: 1,

    content: {
      en: {
        title: "Frontend Development",
        description:
          "Modern, responsive and maintainable user interfaces focused on usability and performance.",
      },

      es: {
        title: "Desarrollo Frontend",
        description:
          "Interfaces modernas, responsivas y mantenibles, enfocadas en la usabilidad y el rendimiento.",
      },
    },

    technologies: ["react", "typescript", "javascript", "html", "css", "tailwindcss", "astro"],
  },

  {
    id: "backend",
    icon: "mdi:database-outline",
    order: 2,

    content: {
      en: {
        title: "Backend & Databases",
        description:
          "Application logic, data management, API development and service integrations.",
      },

      es: {
        title: "Backend y bases de datos",
        description:
          "Lógica de aplicaciones, gestión de datos, desarrollo de APIs e integración de servicios.",
      },
    },

    technologies: ["python", "django", "postgresql", "supabase", "restapi"],
  },

  {
    id: "ecommerce",
    icon: "mdi:shopping-outline",
    order: 3,

    content: {
      en: {
        title: "eCommerce & CMS",
        description:
          "Digital commerce platforms, content management and customer-focused shopping experiences.",
      },

      es: {
        title: "eCommerce y CMS",
        description:
          "Plataformas de comercio electrónico, gestión de contenidos y experiencias de compra centradas en el cliente.",
      },
    },

    technologies: ["shopify", "liquid", "wordpress", "elementor", "woocommerce"],
  },

  {
    id: "tools",
    icon: "mdi:console",
    order: 4,

    content: {
      en: {
        title: "Tools & Workflow",
        description:
          "Development tools, version control, design systems and efficient engineering workflows.",
      },

      es: {
        title: "Herramientas y flujo de trabajo",
        description:
          "Herramientas de desarrollo, control de versiones, sistemas de diseño y flujos de trabajo eficientes.",
      },
    },

    technologies: ["git", "github", "vscode", "figma", "vite", "pnpm"],
  },

  {
    id: "automation",
    icon: "mdi:robot-outline",
    order: 5,

    content: {
      en: {
        title: "Automation & AI",
        description:
          "AI-assisted development and workflow automation to improve productivity and business operations.",
      },

      es: {
        title: "Automatización e IA",
        description:
          "Desarrollo asistido por inteligencia artificial y automatización de procesos para mejorar la productividad y las operaciones empresariales.",
      },
    },

    technologies: ["openai", "codex", "shopifyflow"],
  },

  {
    id: "analytics",
    icon: "mdi:chart-line",
    order: 6,

    content: {
      en: {
        title: "Analytics & Marketing",
        description:
          "Digital measurement, search visibility and data-driven business optimization.",
      },

      es: {
        title: "Analítica y marketing",
        description:
          "Medición digital, visibilidad en buscadores y optimización empresarial basada en datos.",
      },
    },

    technologies: ["googleanalytics", "googlesearchconsole", "metapixel", "seo"],
  },
];

// TECHNOLOGY EXPERIENCE

export const technologyStack = [
  // Frontend

  {
    technology: "react",
    experience: "professional",
    featured: true,
  },
  {
    technology: "typescript",
    experience: "professional",
    featured: true,
  },
  {
    technology: "javascript",
    experience: "professional",
    featured: true,
  },
  {
    technology: "html",
    experience: "professional",
  },
  {
    technology: "css",
    experience: "professional",
  },
  {
    technology: "tailwindcss",
    experience: "project",
  },
  {
    technology: "astro",
    experience: "project",
    featured: true,
  },

  // Backend & Databases

  {
    technology: "python",
    experience: "project",
    featured: true,
  },
  {
    technology: "django",
    experience: "project",
    featured: true,
  },
  {
    technology: "postgresql",
    experience: "project",
    featured: true,
  },
  {
    technology: "supabase",
    experience: "project",
  },
  {
    technology: "restapi",
    experience: "project",
    featured: true,
  },

  // eCommerce & CMS

  {
    technology: "shopify",
    experience: "professional",
    featured: true,
  },
  {
    technology: "liquid",
    experience: "professional",
    featured: true,
  },
  {
    technology: "wordpress",
    experience: "professional",
    featured: true,
  },
  {
    technology: "elementor",
    experience: "professional",
  },
  {
    technology: "woocommerce",
    experience: "project",
  },

  // Tools & Workflow

  {
    technology: "git",
    experience: "project",
    featured: true,
  },
  {
    technology: "github",
    experience: "project",
    featured: true,
  },
  {
    technology: "vscode",
    experience: "professional",
  },
  {
    technology: "figma",
    experience: "project",
  },
  {
    technology: "vite",
    experience: "professional",
  },
  {
    technology: "pnpm",
    experience: "project",
  },

  // Automation & AI

  {
    technology: "openai",
    experience: "project",
  },
  {
    technology: "codex",
    experience: "project",
    featured: true,
  },
  {
    technology: "shopifyflow",
    experience: "professional",
  },

  // Analytics & Marketing

  {
    technology: "googleanalytics",
    experience: "professional",
  },
  {
    technology: "googlesearchconsole",
    experience: "professional",
  },
  {
    technology: "metapixel",
    experience: "professional",
  },
  {
    technology: "seo",
    experience: "professional",
  },
] satisfies TechnologyStackItem[];

// DATA ACCESS FUNCTIONS

// Get all technology groups sorted by display order.
export function getTechnologyGroups(): TechnologyGroup[] {
  return [...technologyGroups].sort((a, b) => a.order - b.order);
}

// Get a specific technology group.
export function getTechnologyGroup(category: TechnologyCategory): TechnologyGroup | undefined {
  return technologyGroups.find((group) => group.id === category);
}

// Get technology configuration from the central catalog.
export function getTechnology(technology: TechnologyId) {
  return technologies[technology];
}

// Get the experience configuration of a technology.
export function getTechnologyExperience(technology: TechnologyId): TechnologyStackItem | undefined {
  return technologyStack.find((item) => item.technology === technology);
}

// Get all technology identifiers in a category.
export function getTechnologiesByCategory(category: TechnologyCategory): TechnologyId[] {
  return [...(getTechnologyGroup(category)?.technologies ?? [])];
}

// Get technologies filtered by experience.
export function getTechnologiesByExperience(
  experience: TechnologyExperience,
): TechnologyStackItem[] {
  return technologyStack.filter((item) => item.experience === experience);
}

// Get highlighted technologies.
export function getFeaturedTechnologies(limit?: number): TechnologyStackItem[] {
  const featured = technologyStack.filter((item) => "featured" in item && item.featured);

  return typeof limit === "number" ? featured.slice(0, Math.max(0, limit)) : featured;
}

// Get a technology with its catalog information
// and experience configuration.
export function getTechnologyDetails(technology: TechnologyId) {
  const definition = technologies[technology];
  const configuration = getTechnologyExperience(technology);

  return {
    id: technology,
    ...definition,
    experience: configuration?.experience,
    featured: configuration?.featured ?? false,
  };
}

// Get resolved technologies for a category.
export function getTechnologyGroupDetails(category: TechnologyCategory) {
  const group = getTechnologyGroup(category);

  if (!group) return undefined;

  return {
    ...group,
    technologies: group.technologies.map(getTechnologyDetails),
  };
}

// Get the total number of unique technologies.
export function getTechnologyCount(): number {
  return new Set(technologyGroups.flatMap((group) => group.technologies)).size;
}

// Get the total number of technology groups.
export function getTechnologyGroupCount(): number {
  return technologyGroups.length;
}

// Get localized section content.
export function getTechStackContent(locale: Locale): TechnologyStackContent {
  return techStackContent[locale];
}
