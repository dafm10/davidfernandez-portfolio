import type { Locale } from "@data/navigation";

export type HeroMetricId = "experience" | "orders" | "products";

interface HeroMetric {
  id: HeroMetricId;
  value: string;
  label: string;
}

interface HeroContent {
  greeting: string;
  headline: string;
  tagline: string;
  description: string;

  availability: {
    available: string;
    unavailable: string;
  };

  actions: {
    projects: string;
    resume: string;
  };

  metrics: HeroMetric[];
}

export const heroContent = {
  en: {
    greeting: "Hi, I'm",
    headline: "Full Stack Developer.",
    tagline: "Business-minded. Tech-driven.",
    description:
      "I build web applications, eCommerce experiences and digital solutions that connect technology with real business needs.",
    availability: {
      available: "Available for remote opportunities",
      unavailable: "Currently unavailable",
    },
    actions: {
      projects: "View projects",
      resume: "View resume",
    },
    metrics: [
      {
        id: "experience",
        value: "15+",
        label: "Years in technology & business",
      },
      {
        id: "orders",
        value: "2,000+",
        label: "eCommerce orders processed",
      },
      {
        id: "products",
        value: "400",
        label: "Products managed",
      },
    ],
  },

  es: {
    greeting: "Hola, soy",
    headline: "Desarrollador Full Stack.",
    tagline: "Visión empresarial. Enfoque tecnológico.",
    description:
      "Desarrollo aplicaciones web, experiencias eCommerce y soluciones digitales que conectan la tecnología con necesidades reales de negocio.",
    availability: {
      available: "Disponible para trabajo remoto",
      unavailable: "Actualmente no disponible",
    },

    actions: {
      projects: "Ver proyectos",
      resume: "Ver currículum",
    },

    metrics: [
      {
        id: "experience",
        value: "15+",
        label: "Años en tecnología y negocios",
      },
      {
        id: "orders",
        value: "2.000+",
        label: "Pedidos eCommerce procesados",
      },
      {
        id: "products",
        value: "400",
        label: "Productos gestionados",
      },
    ],
  },
} satisfies Record<Locale, HeroContent>;

export const heroTechnologies = [
  "React",
  "TypeScript",
  "Python",
  "Django",
  "PostgreSQL",
  "Shopify",
] as const;
