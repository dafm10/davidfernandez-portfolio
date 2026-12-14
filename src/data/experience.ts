import type { Locale } from "@data/navigation";

import type {
  Experience,
  ExperienceCategory,
  ExperienceMetric,
  ExperiencePeriod,
  ExperienceSectionContent,
  EmploymentType,
  Localized,
  WorkMode,
} from "@models/experience";

// LOCALIZED SECTION CONTENT

export const experienceContent = {
  en: {
    heading: {
      eyebrow: "04 — Professional Experience",
      title: "Experience that drives results.",
      description:
        "Over 15 years of professional experience connecting technology, business strategy, IT consulting and digital solutions.",
    },

    labels: {
      present: "Present",
      responsibilities: "Key responsibilities",
      achievements: "Key achievements",
      technologies: "Technologies",
      skills: "Professional skills",
      metrics: "Impact in numbers",
      employmentType: "Employment type",
      workMode: "Work mode",
      duration: "Duration",
      currentPosition: "Current position",
    },

    actions: {
      viewExperience: "View full experience",
      viewResume: "View resume",
      visitCompany: "Visit company website",
      contact: "Get in touch",
    },

    page: {
      title: "Professional Experience",

      description:
        "Explore my professional journey in software development, eCommerce, IT consulting and business development.",

      heading: {
        eyebrow: "Professional journey",

        title: "A career built on technology and business.",

        description:
          "A professional background combining technical expertise, business development, corporate consulting and digital transformation.",
      },

      timeline: {
        eyebrow: "Career timeline",

        title: "My professional journey.",

        description:
          "Explore the roles, responsibilities and measurable achievements that have shaped my professional career.",
      },
    },

    cta: {
      eyebrow: "Let's work together",
      title: "Turning experience into meaningful solutions.",
      description:
        "I'm interested in opportunities where technology, business knowledge and software development can create measurable value.",
      availability: "Available for new opportunities",
    },
  },

  es: {
    heading: {
      eyebrow: "04 — Experiencia profesional",
      title: "Experiencia que impulsa resultados.",
      description:
        "Más de 15 años de trayectoria profesional conectando tecnología, estrategia empresarial, consultoría TI y soluciones digitales.",
    },

    labels: {
      present: "Actualidad",
      responsibilities: "Principales responsabilidades",
      achievements: "Principales logros",
      technologies: "Tecnologías",
      skills: "Competencias profesionales",
      metrics: "Impacto en cifras",
      employmentType: "Tipo de empleo",
      workMode: "Modalidad de trabajo",
      duration: "Duración",
      currentPosition: "Cargo actual",
    },

    actions: {
      viewExperience: "Ver experiencia completa",
      viewResume: "Ver currículum",
      visitCompany: "Visitar sitio web",
      contact: "Contáctame",
    },

    page: {
      title: "Experiencia profesional",

      description:
        "Conoce mi trayectoria profesional en desarrollo de software, eCommerce, consultoría TI y desarrollo de negocios.",

      heading: {
        eyebrow: "Trayectoria profesional",

        title: "Una carrera construida sobre tecnología y negocios.",

        description:
          "Una trayectoria profesional que combina conocimientos técnicos, desarrollo de negocios, consultoría corporativa y transformación digital.",
      },

      timeline: {
        eyebrow: "Trayectoria laboral",

        title: "Mi recorrido profesional.",

        description:
          "Conoce los cargos, responsabilidades y logros medibles que han marcado mi trayectoria profesional.",
      },
    },

    cta: {
      eyebrow: "Trabajemos juntos",
      title: "Transformando experiencia en soluciones de valor.",
      description:
        "Me interesan oportunidades donde la tecnología, el conocimiento empresarial y el desarrollo de software puedan generar valor medible.",
      availability: "Disponible para nuevas oportunidades",
    },
  },
} satisfies Record<Locale, ExperienceSectionContent>;

// EXPERIENCE CATEGORY LABELS

export const experienceCategories = {
  development: {
    en: "Software Development",
    es: "Desarrollo de software",
  },

  ecommerce: {
    en: "eCommerce",
    es: "Comercio electrónico",
  },

  management: {
    en: "Business Management",
    es: "Gestión empresarial",
  },

  sales: {
    en: "B2B Sales",
    es: "Ventas B2B",
  },

  consulting: {
    en: "IT Consulting",
    es: "Consultoría TI",
  },

  "it-support": {
    en: "IT Support",
    es: "Soporte TI",
  },
} satisfies Record<ExperienceCategory, Localized<string>>;

// EMPLOYMENT TYPE LABELS

export const employmentTypes = {
  "full-time": {
    en: "Full-time",
    es: "Tiempo completo",
  },

  "part-time": {
    en: "Part-time",
    es: "Tiempo parcial",
  },

  "self-employed": {
    en: "Self-employed",
    es: "Independiente",
  },

  freelance: {
    en: "Freelance",
    es: "Freelance",
  },

  contract: {
    en: "Contract",
    es: "Por contrato",
  },

  internship: {
    en: "Internship",
    es: "Prácticas profesionales",
  },
} satisfies Record<EmploymentType, Localized<string>>;

// WORK MODE LABELS

export const workModes = {
  remote: {
    en: "Remote",
    es: "Remoto",
  },

  hybrid: {
    en: "Hybrid",
    es: "Híbrido",
  },

  "on-site": {
    en: "On-site",
    es: "Presencial",
  },
} satisfies Record<WorkMode, Localized<string>>;

// GENERAL PROFESSIONAL METRICS

export const experienceMetrics: ExperienceMetric[] = [
  {
    value: "15+",

    icon: "mdi:briefcase-outline",

    label: {
      en: "Years of professional experience",
      es: "Años de trayectoria profesional",
    },

    description: {
      en: "Technology, IT consulting and digital business.",
      es: "Tecnología, consultoría TI y negocios digitales.",
    },
  },

  {
    value: "2,000+",

    icon: "mdi:shopping-outline",

    label: {
      en: "eCommerce orders processed",
      es: "Pedidos eCommerce procesados",
    },

    description: {
      en: "Digital commerce operations at Frikitec.",
      es: "Operaciones de comercio electrónico en Frikitec.",
    },
  },

  {
    value: "100+",

    icon: "mdi:account-group-outline",

    label: {
      en: "Corporate accounts managed",
      es: "Cuentas corporativas gestionadas",
    },

    description: {
      en: "B2B consulting and technology solutions.",
      es: "Consultoría B2B y soluciones tecnológicas.",
    },
  },

  {
    value: "3",

    icon: "mdi:code-braces",

    label: {
      en: "Web solutions deployed",
      es: "Soluciones web desplegadas",
    },

    description: {
      en: "Production projects for clients in Peru and Costa Rica.",
      es: "Proyectos en producción para clientes de Perú y Costa Rica.",
    },
  },
];

// PROFESSIONAL EXPERIENCE CATALOG

export const experiences: Experience[] = [
  // 01 — BOOSTWEB PERÚ

  {
    id: "boostweb",

    company: {
      name: "BoostWeb Perú",

      industry: {
        en: "Digital Services & Technology Consulting",
        es: "Servicios digitales y consultoría tecnológica",
      },

      location: {
        en: "Peru",
        es: "Perú",
      },

      website: "https://boostwebperu.com/",
    },

    period: {
      start: "2026-07",
    },

    employmentType: "self-employed",

    categories: ["development", "consulting", "management"],

    content: {
      en: {
        role: "Founder & Web Developer",

        headline: "Digital solutions for business growth.",

        description:
          "Founder and web developer focused on designing, developing and deploying digital solutions for businesses in Peru and Costa Rica.",

        responsibilities: [
          "Manage the complete web development lifecycle, from requirements gathering and UX/UI design to production deployment.",

          "Develop responsive web applications and reusable components tailored to business requirements.",

          "Provide technology consulting and prepare digital solution proposals.",

          "Implement external service integrations, lead generation features, technical SEO and web performance improvements.",
        ],

        achievements: [
          "Designed, developed and deployed 3 web solutions in production for clients in Peru and Costa Rica.",

          "Provided technology consulting services to more than 10 clients.",

          "Managed web projects with an average development time of one week.",

          "Optimized 3 web projects through responsive design, technical SEO and web performance best practices.",
        ],

        skills: [
          "Web Development",
          "IT Consulting",
          "Requirements Analysis",
          "Project Management",
          "UX/UI Design",
          "Digital Strategy",
        ],
      },

      es: {
        role: "Fundador y Desarrollador Web",

        headline: "Soluciones digitales para el crecimiento empresarial.",

        description:
          "Fundador y desarrollador web enfocado en diseñar, desarrollar y desplegar soluciones digitales para empresas de Perú y Costa Rica.",

        responsibilities: [
          "Gestionar el ciclo completo de desarrollo web, desde el levantamiento de requerimientos y diseño UX/UI hasta el despliegue en producción.",

          "Desarrollar aplicaciones web responsivas y componentes reutilizables adaptados a los requerimientos del negocio.",

          "Brindar consultoría tecnológica y elaborar propuestas de soluciones digitales.",

          "Implementar integraciones con servicios externos, funcionalidades de captación de clientes, SEO técnico y mejoras de rendimiento web.",
        ],

        achievements: [
          "Diseño, desarrollo y despliegue de 3 soluciones web en producción para clientes de Perú y Costa Rica.",

          "Consultoría tecnológica brindada a más de 10 clientes.",

          "Gestión de proyectos web con un tiempo promedio de desarrollo de una semana.",

          "Optimización de 3 proyectos web mediante diseño responsive, SEO técnico y buenas prácticas de rendimiento.",
        ],

        skills: [
          "Desarrollo Web",
          "Consultoría TI",
          "Análisis de requerimientos",
          "Gestión de proyectos",
          "Diseño UX/UI",
          "Estrategia digital",
        ],
      },
    },

    technologies: [
      "react",
      "typescript",
      "javascript",
      "html",
      "css",
      "vite",
      "wordpress",
      "elementor",
      "figma",
      "googleanalytics",
      "seo",
    ],

    metrics: [
      {
        value: "3",
        label: {
          en: "Web solutions deployed",
          es: "Soluciones web desplegadas",
        },
      },

      {
        value: "10+",
        label: {
          en: "Clients advised",
          es: "Clientes asesorados",
        },
      },

      {
        value: "1",
        label: {
          en: "Week average development time",
          es: "Semana promedio de desarrollo",
        },
      },
    ],

    visibility: {
      published: true,
      featured: true,
      order: 1,
    },
  },

  // 02 — FRIKITEC

  {
    id: "frikitec",

    company: {
      name: "Frikitec Perú EIRL",

      industry: {
        en: "eCommerce & Technology Retail",
        es: "Comercio electrónico y retail tecnológico",
      },

      location: {
        en: "Peru",
        es: "Perú",
      },

      website: "https://www.frikitecperu.com/",
    },

    period: {
      start: "2020-08",
      end: "2026-10",
    },

    employmentType: "full-time",

    categories: ["development", "ecommerce", "management"],

    content: {
      en: {
        role: "IT Manager | eCommerce & Digital Solutions",

        headline: "Technology-driven digital commerce.",

        description:
          "Led the technological development and optimization of an eCommerce platform, aligning digital solutions with operational efficiency, customer experience and business growth.",

        responsibilities: [
          "Manage eCommerce infrastructure and platform development.",

          "Develop custom storefront features using Liquid, JavaScript, HTML5 and CSS3.",

          "Implement business automations and technology integrations.",

          "Optimize customer journeys, conversion tracking and digital commerce performance.",

          "Align technological solutions with commercial and operational objectives.",
        ],

        achievements: [
          "Led the migration of the eCommerce platform from WooCommerce to Shopify.",

          "Managed a catalog of approximately 400 products and more than 2,000 processed orders.",

          "Implemented more than 5 business automations and 3 technology integrations.",

          "Contributed to a 10% increase in sales and a 20% improvement in conversion rates.",

          "Managed the technological infrastructure of an eCommerce business generating PEN 30,000 in monthly revenue.",
        ],

        skills: [
          "eCommerce Management",
          "Digital Transformation",
          "Process Automation",
          "Business Strategy",
          "Conversion Optimization",
          "Technology Management",
        ],
      },

      es: {
        role: "Jefe TI | eCommerce y Soluciones Digitales",

        headline: "Comercio digital impulsado por tecnología.",

        description:
          "Lideré el desarrollo tecnológico y la optimización de una plataforma eCommerce, alineando las soluciones digitales con la eficiencia operativa, la experiencia del cliente y el crecimiento empresarial.",

        responsibilities: [
          "Gestionar la infraestructura tecnológica y el desarrollo de la plataforma eCommerce.",

          "Desarrollar funcionalidades personalizadas mediante Liquid, JavaScript, HTML5 y CSS3.",

          "Implementar automatizaciones comerciales e integraciones tecnológicas.",

          "Optimizar los procesos de compra, seguimiento de conversiones y rendimiento del canal digital.",

          "Alinear las soluciones tecnológicas con los objetivos comerciales y operativos.",
        ],

        achievements: [
          "Liderazgo de la migración de la plataforma eCommerce desde WooCommerce hacia Shopify.",

          "Gestión de un catálogo de aproximadamente 400 productos y más de 2,000 pedidos procesados.",

          "Implementación de más de 5 automatizaciones comerciales y 3 integraciones tecnológicas.",

          "Contribución al crecimiento de ventas en un 10% y a una mejora del 20% en la tasa de conversión.",

          "Gestión de la infraestructura tecnológica de un eCommerce con una facturación mensual de S/ 30,000.",
        ],

        skills: [
          "Gestión eCommerce",
          "Transformación digital",
          "Automatización de procesos",
          "Estrategia empresarial",
          "Optimización de conversiones",
          "Gestión tecnológica",
        ],
      },
    },

    technologies: [
      "shopify",
      "liquid",
      "javascript",
      "html",
      "css",
      "woocommerce",
      "shopifyflow",
      "googleanalytics",
      "metapixel",
      "seo",
    ],

    metrics: [
      {
        value: "2,000+",
        label: {
          en: "Orders processed",
          es: "Pedidos procesados",
        },
      },

      {
        value: "~400",
        label: {
          en: "Products managed",
          es: "Productos gestionados",
        },
      },

      {
        value: "+20%",
        label: {
          en: "Conversion improvement",
          es: "Mejora de conversión",
        },
      },

      {
        value: "+10%",
        label: {
          en: "Sales growth",
          es: "Crecimiento de ventas",
        },
      },

      {
        value: "5+",
        label: {
          en: "Business automations",
          es: "Automatizaciones comerciales",
        },
      },

      {
        value: "3",
        label: {
          en: "Technology integrations",
          es: "Integraciones tecnológicas",
        },
      },
    ],

    visibility: {
      published: true,
      featured: true,
      order: 2,
    },
  },

  // 03 — GRUPO FG

  {
    id: "grupo-fg",

    company: {
      name: "Grupo FG",

      industry: {
        en: "IT Solutions & Corporate Services",
        es: "Soluciones TI y servicios corporativos",
      },

      location: {
        en: "Peru",
        es: "Perú",
      },

      website: "https://grupofg.pe/",
    },

    period: {
      start: "2015-10",
      end: "2020-02",
    },

    employmentType: "full-time",

    categories: ["consulting", "sales"],

    content: {
      en: {
        role: "IT Solutions Consultant",

        headline: "Connecting business needs with technology solutions.",

        description:
          "Managed and developed corporate client relationships through technology consulting and consultative B2B sales strategies.",

        responsibilities: [
          "Manage and develop corporate client accounts.",

          "Provide technology consulting based on business requirements.",

          "Implement consultative B2B sales strategies.",

          "Maintain commercial relationships and support customer retention.",
        ],

        achievements: [
          "Managed a portfolio of more than 100 corporate clients.",

          "Achieved 90% of established sales targets.",

          "Maintained an 80% customer retention rate.",
        ],

        skills: [
          "IT Consulting",
          "B2B Sales",
          "Account Management",
          "Customer Retention",
          "Business Development",
        ],
      },

      es: {
        role: "Consultor TI",

        headline: "Conectando necesidades empresariales con soluciones tecnológicas.",

        description:
          "Gestión y desarrollo de relaciones con clientes corporativos mediante consultoría tecnológica y estrategias de ventas consultivas B2B.",

        responsibilities: [
          "Gestionar y desarrollar cuentas de clientes corporativos.",

          "Brindar consultoría tecnológica según los requerimientos empresariales.",

          "Implementar estrategias de ventas consultivas B2B.",

          "Mantener relaciones comerciales y promover la fidelización de clientes.",
        ],

        achievements: [
          "Gestión de una cartera de más de 100 clientes corporativos.",

          "Cumplimiento del 90% de los objetivos comerciales.",

          "Nivel de fidelización de clientes del 80%.",
        ],

        skills: [
          "Consultoría TI",
          "Ventas B2B",
          "Gestión de cuentas",
          "Fidelización de clientes",
          "Desarrollo de negocios",
        ],
      },
    },

    metrics: [
      {
        value: "100+",
        label: {
          en: "Corporate clients",
          es: "Clientes corporativos",
        },
      },

      {
        value: "90%",
        label: {
          en: "Sales target achievement",
          es: "Cumplimiento comercial",
        },
      },

      {
        value: "80%",
        label: {
          en: "Customer retention",
          es: "Fidelización de clientes",
        },
      },
    ],

    visibility: {
      published: true,
      featured: true,
      order: 3,
    },
  },

  // 04 — GRUPO DELTRON

  {
    id: "grupo-deltron",

    company: {
      name: "Grupo Deltron",

      industry: {
        en: "Technology Distribution",
        es: "Distribución tecnológica",
      },

      location: {
        en: "Peru",
        es: "Perú",
      },

      website: "https://www.deltron.com.pe/",
    },

    period: {
      start: "2011-09",
      end: "2015-10",
    },

    employmentType: "full-time",

    categories: ["consulting", "sales"],

    content: {
      en: {
        role: "IT Solutions Consultant",

        headline: "Technology consulting and corporate business development.",

        description:
          "Provided specialized IT infrastructure consulting and managed corporate accounts within the technology distribution industry.",

        responsibilities: [
          "Manage corporate accounts and business opportunities.",

          "Provide specialized consulting on IT infrastructure solutions.",

          "Prepare technical and commercial proposals.",

          "Manage the complete B2B sales cycle, from prospecting to negotiation and closing.",
        ],

        achievements: [
          "Managed more than 100 corporate accounts.",

          "Managed commercial operations exceeding PEN 300,000.",

          "Achieved 95% of established sales targets.",
        ],

        skills: [
          "Technology Distribution",
          "IT Infrastructure",
          "Technical Presales",
          "Corporate Sales",
          "Negotiation",
          "Account Management",
        ],
      },

      es: {
        role: "Consultor TI",

        headline: "Consultoría tecnológica y desarrollo comercial corporativo.",

        description:
          "Consultoría especializada en soluciones de infraestructura TI y gestión de cuentas corporativas dentro del sector de distribución tecnológica.",

        responsibilities: [
          "Gestionar cuentas corporativas y oportunidades comerciales.",

          "Brindar consultoría especializada en soluciones de infraestructura TI.",

          "Elaborar propuestas técnico-comerciales.",

          "Gestionar el ciclo completo de ventas B2B, desde la prospección hasta la negociación y el cierre.",
        ],

        achievements: [
          "Gestión de más de 100 cuentas corporativas.",

          "Gestión de operaciones comerciales superiores a S/ 300,000.",

          "Cumplimiento del 95% de los objetivos de ventas.",
        ],

        skills: [
          "Distribución tecnológica",
          "Infraestructura TI",
          "Preventa técnica",
          "Ventas corporativas",
          "Negociación",
          "Gestión de cuentas",
        ],
      },
    },

    metrics: [
      {
        value: "100+",
        label: {
          en: "Corporate accounts",
          es: "Cuentas corporativas",
        },
      },

      {
        value: "S/ 300K+",
        label: {
          en: "Commercial operations",
          es: "Operaciones comerciales",
        },
      },

      {
        value: "95%",
        label: {
          en: "Sales target achievement",
          es: "Cumplimiento de ventas",
        },
      },
    ],

    visibility: {
      published: true,
      featured: false,
      order: 4,
    },
  },

  // 05 — HIPERMERCADOS TOTTUS

  {
    id: "tottus",

    company: {
      name: "Hipermercados Tottus",

      industry: {
        en: "Retail & IT Operations",
        es: "Retail y operaciones TI",
      },

      location: {
        en: "Peru",
        es: "Perú",
      },

      website: "https://www.tottus.com.pe/tottus-pe",
    },

    period: {
      start: "2008-02",
      end: "2011-05",
    },

    employmentType: "full-time",

    categories: ["it-support"],

    content: {
      en: {
        role: "IT Support",

        headline: "Technology infrastructure and operational continuity.",

        description:
          "Provided technical support and maintained IT infrastructure in a retail environment, supporting business continuity and daily operations.",

        responsibilities: [
          "Provide technical support to users and workstations.",

          "Administer computer equipment and point-of-sale systems.",

          "Maintain IT infrastructure and manage servers.",

          "Resolve technical incidents and operational issues.",

          "Manage data loading processes and prepare sales reports for management.",
        ],

        achievements: [
          "Provided technical support to more than 50 users.",

          "Administered 100 computer devices, including workstations and POS systems.",

          "Resolved 100 technical incidents.",

          "Supported operational continuity through infrastructure maintenance and sales reporting.",
        ],

        skills: [
          "Technical Support",
          "IT Infrastructure",
          "Server Administration",
          "POS Systems",
          "Incident Management",
          "Operational Reporting",
        ],
      },

      es: {
        role: "Soporte TI",

        headline: "Infraestructura tecnológica y continuidad operativa.",

        description:
          "Soporte técnico y mantenimiento de infraestructura informática en un entorno retail, contribuyendo a la continuidad del negocio y las operaciones diarias.",

        responsibilities: [
          "Brindar soporte técnico a usuarios y estaciones de trabajo.",

          "Administrar equipos informáticos y sistemas de punto de venta.",

          "Mantener la infraestructura informática y gestionar servidores.",

          "Resolver incidencias técnicas y problemas operativos.",

          "Gestionar procesos de carga de datos y generar reportes de ventas para gerencia.",
        ],

        achievements: [
          "Soporte técnico a más de 50 usuarios.",

          "Administración de 100 equipos informáticos, incluyendo estaciones de trabajo y sistemas POS.",

          "Resolución de 100 incidencias técnicas.",

          "Contribución a la continuidad operativa mediante mantenimiento de infraestructura y reportes de ventas.",
        ],

        skills: [
          "Soporte técnico",
          "Infraestructura TI",
          "Administración de servidores",
          "Sistemas POS",
          "Gestión de incidencias",
          "Reportes operativos",
        ],
      },
    },

    metrics: [
      {
        value: "50+",
        label: {
          en: "Users supported",
          es: "Usuarios atendidos",
        },
      },

      {
        value: "100",
        label: {
          en: "Computer devices managed",
          es: "Equipos administrados",
        },
      },

      {
        value: "100",
        label: {
          en: "Incidents resolved",
          es: "Incidencias resueltas",
        },
      },
    ],

    visibility: {
      published: true,
      featured: false,
      order: 5,
    },
  },
];

// DATA ACCESS FUNCTIONS

// Get all published experiences sorted by display order.
export function getPublishedExperiences(): Experience[] {
  return experiences
    .filter((experience) => experience.visibility.published)
    .sort((a, b) => a.visibility.order - b.visibility.order);
}

// Get featured experiences for the homepage.
export function getFeaturedExperiences(limit?: number): Experience[] {
  const featured = getPublishedExperiences().filter((experience) => experience.visibility.featured);

  return typeof limit === "number" ? featured.slice(0, Math.max(0, limit)) : featured;
}

// Get an experience by its unique identifier.
export function getExperienceById(id: string): Experience | undefined {
  return experiences.find((experience) => experience.id === id);
}

// Get published experiences filtered by category.
export function getExperiencesByCategory(category: ExperienceCategory): Experience[] {
  return getPublishedExperiences().filter((experience) => experience.categories.includes(category));
}

// Get current professional positions.
export function getCurrentExperiences(): Experience[] {
  return getPublishedExperiences().filter((experience) => !experience.period.end);
}

// Get all available experience categories.
export function getAvailableExperienceCategories(): ExperienceCategory[] {
  return Array.from(
    new Set(getPublishedExperiences().flatMap((experience) => experience.categories)),
  );
}

// Get general professional metrics.
export function getExperienceMetrics(): ExperienceMetric[] {
  return [...experienceMetrics];
}

// Get localized experience section content.
export function getExperienceContent(locale: Locale): ExperienceSectionContent {
  return experienceContent[locale];
}

// DATE & PERIOD UTILITIES

// Convert a YYYY-MM value into a UTC date.
function parseExperienceDate(value: string): Date {
  const [year, month] = value.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, 1));
}

// Format a professional date according to locale.
export function formatExperienceDate(value: string, locale: Locale): string {
  const date = parseExperienceDate(value);

  return new Intl.DateTimeFormat(locale === "es" ? "es-PE" : "en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// Format a professional experience period.
export function formatExperiencePeriod(period: ExperiencePeriod, locale: Locale): string {
  const start = formatExperienceDate(period.start, locale);

  const end = period.end
    ? formatExperienceDate(period.end, locale)
    : experienceContent[locale].labels.present;

  return `${start} — ${end}`;
}

// Calculate the number of calendar months represented by a professional period.
export function getExperienceDuration(
  period: ExperiencePeriod,
  referenceDate = new Date(),
): {
  years: number;
  months: number;
  totalMonths: number;
} {
  const start = parseExperienceDate(period.start);

  const end = period.end ? parseExperienceDate(period.end) : referenceDate;

  const totalMonths = Math.max(
    0,
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
      end.getUTCMonth() -
      start.getUTCMonth() +
      1,
  );

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    totalMonths,
  };
}

// Format professional duration using localized units and pluralization.
export function formatExperienceDuration(period: ExperiencePeriod, locale: Locale): string {
  const { years, months } = getExperienceDuration(period);

  const formatter = new Intl.NumberFormat(locale === "es" ? "es-PE" : "en-US", {
    style: "unit",
    unit: "year",
    unitDisplay: "long",
  });

  const monthFormatter = new Intl.NumberFormat(locale === "es" ? "es-PE" : "en-US", {
    style: "unit",
    unit: "month",
    unitDisplay: "long",
  });

  const parts: string[] = [];

  if (years > 0) {
    parts.push(formatter.format(years));
  }

  if (months > 0) {
    parts.push(monthFormatter.format(months));
  }

  if (parts.length === 0) {
    return monthFormatter.format(0);
  }

  return new Intl.ListFormat(locale === "es" ? "es-PE" : "en-US", {
    style: "long",
    type: "conjunction",
  }).format(parts);
}
