import type { Locale } from "@data/navigation";

import type {
  Resume,
  ResumeId,
  ResumeDocument,
  ResumeLanguage,
  ResumeStatus,
  ResumePageContent,
  Localized,
} from "@models/resume";

// LOCALIZED PAGE CONTENT

export const resumeContent = {
  en: {
    page: {
      title: "Resume Center",

      description:
        "Explore and download my professional resumes in software development, eCommerce and IT consulting, available in English and Spanish.",

      heading: {
        eyebrow: "Resume Center",

        title: "The right profile for the right opportunity.",

        description:
          "Explore my professional resumes tailored to different roles, industries and business needs. Choose the profile and language that best match your opportunity.",
      },

      catalog: {
        eyebrow: "Professional profiles",

        title: "Choose the resume that fits your needs.",

        description:
          "Each professional profile is available in English and Spanish. Select your preferred document language, preview the resume or download the PDF directly.",
      },

      stats: {
        profiles: "Professional profiles",
        documents: "Resume documents",
        languages: "Languages",
      },
    },

    home: {
      eyebrow: "Resume Center",

      title: "The right profile for the right opportunity.",

      description:
        "Explore my professional resumes in software development, eCommerce and IT consulting. Choose the profile and language that best match your opportunity.",

      viewAll: "Explore Resume Center",
    },

    labels: {
      primary: "Primary resume",
      featured: "Featured",
      language: "Language",
      documentLanguage: "Document language",
      format: "Format",
      fileSize: "File size",
      pages: "Pages",
      lastUpdated: "Last updated",
      version: "Version",
      technologies: "Technologies",
      skills: "Professional skills",
      highlights: "Key highlights",
      targetRoles: "Target roles",
      available: "Available",
      updating: "Updating",
      unavailable: "Unavailable",
    },

    languages: {
      en: "English",
      es: "Spanish",
    },

    actions: {
      download: "Download CV",
      preview: "Preview",
      openInNewTab: "Open in new tab",
      closePreview: "Close preview",
      contact: "Get in touch",
      viewExperience: "View professional experience",
    },

    preview: {
      title: "Resume preview",
      description: "Review the selected professional resume before downloading it.",
      fallback:
        "If your browser does not support PDF previews, you can open the document in a new tab or download it directly.",
      unavailable: "This resume is currently unavailable. Please check back later.",
    },

    empty: {
      title: "No resumes available",
      description: "Professional resumes will be available here soon.",
    },

    cta: {
      eyebrow: "Let's connect",
      title: "Looking for the right talent?",
      description:
        "I'm interested in professional opportunities where software development, technology consulting and business experience can create meaningful results.",
      availability: "Available for new opportunities",
    },
  },

  es: {
    page: {
      title: "Centro de currículums",

      description:
        "Explora y descarga mis currículums profesionales en desarrollo de software, eCommerce y consultoría TI, disponibles en inglés y español.",

      heading: {
        eyebrow: "Centro de currículums",

        title: "El perfil adecuado para cada oportunidad.",

        description:
          "Explora mis currículums profesionales adaptados a diferentes roles, industrias y necesidades empresariales. Elige el perfil y el idioma que mejor se ajusten a tu oportunidad.",
      },

      catalog: {
        eyebrow: "Perfiles profesionales",

        title: "Elige el currículum que mejor se adapte a tus necesidades.",

        description:
          "Cada perfil profesional cuenta con una versión en inglés y español. Selecciona el idioma del documento, consulta su vista previa o descarga directamente el PDF.",
      },

      stats: {
        profiles: "Perfiles profesionales",
        documents: "Documentos CV",
        languages: "Idiomas",
      },
    },

    home: {
      eyebrow: "Centro de currículums",

      title: "El perfil adecuado para cada oportunidad.",

      description:
        "Explora mis currículums profesionales en desarrollo de software, eCommerce y consultoría TI. Elige el perfil y el idioma que mejor se adapten a tu oportunidad.",

      viewAll: "Explorar centro de currículums",
    },

    labels: {
      primary: "CV principal",
      featured: "Destacado",
      language: "Idioma",
      documentLanguage: "Idioma del documento",
      format: "Formato",
      fileSize: "Tamaño del archivo",
      pages: "Páginas",
      lastUpdated: "Última actualización",
      version: "Versión",
      technologies: "Tecnologías",
      skills: "Competencias profesionales",
      highlights: "Aspectos destacados",
      targetRoles: "Puestos objetivo",
      available: "Disponible",
      updating: "En actualización",
      unavailable: "No disponible",
    },

    languages: {
      en: "Inglés",
      es: "Español",
    },

    actions: {
      download: "Descargar CV",
      preview: "Vista previa",
      openInNewTab: "Abrir en una nueva pestaña",
      closePreview: "Cerrar vista previa",
      contact: "Contáctame",
      viewExperience: "Ver experiencia profesional",
    },

    preview: {
      title: "Vista previa del currículum",

      description: "Revisa el currículum profesional seleccionado antes de descargarlo.",

      fallback:
        "Si tu navegador no admite la visualización de PDF, puedes abrir el documento en una nueva pestaña o descargarlo directamente.",

      unavailable:
        "Este currículum no está disponible actualmente. Vuelve a consultarlo más adelante.",
    },

    empty: {
      title: "No hay currículums disponibles",

      description: "Los currículums profesionales estarán disponibles próximamente.",
    },

    cta: {
      eyebrow: "Conectemos",

      title: "¿Buscas el talento adecuado?",

      description:
        "Me interesan oportunidades profesionales donde el desarrollo de software, la consultoría tecnológica y la experiencia empresarial puedan generar resultados de valor.",

      availability: "Disponible para nuevas oportunidades",
    },
  },
} satisfies Record<Locale, ResumePageContent>;

// RESUME STATUS LABELS

export const resumeStatuses = {
  available: {
    en: "Available",
    es: "Disponible",
  },

  updating: {
    en: "Updating",
    es: "En actualización",
  },

  unavailable: {
    en: "Unavailable",
    es: "No disponible",
  },
} satisfies Record<ResumeStatus, Localized<string>>;

// DOCUMENT FACTORY

type ResumeDocumentMetadata = Partial<
  Pick<ResumeDocument, "size" | "pages" | "updatedAt" | "version" | "status">
>;

// Generate a resume document using a consistent filename and public URL.
function createResumeDocument(
  id: ResumeId,
  language: ResumeLanguage,
  metadata: ResumeDocumentMetadata = {},
): ResumeDocument {
  const filename = `david-fernandez-${id}-${language}.pdf`;

  return {
    language,
    format: "pdf",

    path: `/resumes/${language}/${filename}`,

    filename,

    status: "available",

    ...metadata,
  };
}

// PROFESSIONAL RESUME CATALOG

export const resumes: Resume[] = [
  // 01 — FULL STACK DEVELOPER

  {
    id: "full-stack-developer",
    icon: "mdi:code-braces",
    color: "#60A5FA",
    content: {
      en: {
        title: "Full Stack Developer",
        subtitle: "Web Development & IT Solutions",
        description:
          "Professional profile focused on building modern web applications, integrating frontend and backend technologies, and transforming business requirements into functional digital solutions.",
        highlights: [
          "Specialized Full Stack development training at Tecsup.",
          "Development and deployment of web solutions for clients in Peru and Costa Rica.",
          "Experience with reusable components, external integrations and responsive interfaces.",
          "Over 15 years of professional experience in technology and business.",
        ],

        skills: [
          "Frontend Development",
          "Backend Development",
          "API Integration",
          "Responsive Design",
          "Requirements Analysis",
          "Project Management",
        ],

        targetRoles: [
          "Full Stack Developer",
          "Frontend Developer",
          "React Developer",
          "Python Developer",
          "Web Developer",
          "Junior Software Developer",
        ],
      },

      es: {
        title: "Desarrollador Full Stack",

        subtitle: "Desarrollo web y soluciones TI",

        description:
          "Perfil profesional orientado a construir aplicaciones web modernas, integrar tecnologías frontend y backend, y transformar requerimientos empresariales en soluciones digitales funcionales.",

        highlights: [
          "Formación especializada en desarrollo Full Stack en Tecsup.",

          "Desarrollo y despliegue de soluciones web para clientes de Perú y Costa Rica.",

          "Experiencia con componentes reutilizables, integraciones externas e interfaces responsivas.",

          "Más de 15 años de trayectoria profesional en tecnología y negocios.",
        ],

        skills: [
          "Desarrollo Frontend",
          "Desarrollo Backend",
          "Integración de APIs",
          "Diseño responsive",
          "Análisis de requerimientos",
          "Gestión de proyectos",
        ],

        targetRoles: [
          "Desarrollador Full Stack",
          "Desarrollador Frontend",
          "Desarrollador React",
          "Desarrollador Python",
          "Desarrollador Web",
          "Desarrollador de Software Junior",
        ],
      },
    },

    technologies: [
      "react",
      "typescript",
      "javascript",
      "python",
      "django",
      "postgresql",
      "restapi",
      "tailwindcss",
      "git",
      "github",
    ],

    documents: {
      en: createResumeDocument("full-stack-developer", "en"),

      es: createResumeDocument("full-stack-developer", "es"),
    },

    visibility: {
      published: true,
      featured: true,
      primary: true,
      order: 1,
    },
  },

  // 02 — ECOMMERCE DEVELOPER

  {
    id: "ecommerce-developer",

    icon: "mdi:shopping-outline",

    color: "#95BF47",

    content: {
      en: {
        title: "eCommerce Developer",

        subtitle: "Shopify & Digital Solutions Specialist",

        description:
          "Professional profile focused on developing, managing and optimizing eCommerce platforms through custom development, business automation, analytics and customer experience improvements.",

        highlights: [
          "Over 6 years of experience with eCommerce platforms.",

          "Led the migration of an eCommerce platform from WooCommerce to Shopify.",

          "Managed approximately 400 products and more than 2,000 orders.",

          "Contributed to a 10% increase in sales and a 20% improvement in conversion rates.",

          "Implemented business automations and technology integrations.",
        ],

        skills: [
          "eCommerce Management",
          "Shopify Theme Customization",
          "Conversion Rate Optimization",
          "Marketing Automation",
          "Digital Analytics",
          "Technical SEO",
        ],

        targetRoles: [
          "eCommerce Developer",
          "Shopify Developer",
          "Shopify Specialist",
          "WooCommerce Developer",
          "eCommerce Specialist",
          "Digital Solutions Specialist",
        ],
      },

      es: {
        title: "Desarrollador eCommerce",

        subtitle: "Especialista en Shopify y soluciones digitales",

        description:
          "Perfil profesional enfocado en desarrollar, gestionar y optimizar plataformas de comercio electrónico mediante desarrollo personalizado, automatización comercial, analítica y mejoras en la experiencia del cliente.",

        highlights: [
          "Más de 6 años de experiencia con plataformas eCommerce.",

          "Liderazgo en la migración de una plataforma eCommerce desde WooCommerce hacia Shopify.",

          "Gestión de aproximadamente 400 productos y más de 2,000 pedidos.",

          "Contribución al crecimiento de ventas en un 10% y a una mejora del 20% en la tasa de conversión.",

          "Implementación de automatizaciones comerciales e integraciones tecnológicas.",
        ],

        skills: [
          "Gestión eCommerce",
          "Personalización de temas Shopify",
          "Optimización de conversiones",
          "Automatización de marketing",
          "Analítica digital",
          "SEO técnico",
        ],

        targetRoles: [
          "Desarrollador eCommerce",
          "Desarrollador Shopify",
          "Especialista Shopify",
          "Desarrollador WooCommerce",
          "Especialista eCommerce",
          "Especialista en soluciones digitales",
        ],
      },
    },

    technologies: [
      "shopify",
      "liquid",
      "woocommerce",
      "wordpress",
      "elementor",
      "javascript",
      "html",
      "css",
      "shopifyflow",
      "googleanalytics",
      "metapixel",
      "seo",
    ],

    documents: {
      en: createResumeDocument("ecommerce-developer", "en"),

      es: createResumeDocument("ecommerce-developer", "es"),
    },

    visibility: {
      published: true,
      featured: true,
      primary: false,
      order: 2,
    },
  },

  // 03 — IT SOLUTIONS CONSULTANT

  {
    id: "it-solutions-consultant",

    icon: "mdi:briefcase-outline",

    color: "#A78BFA",

    content: {
      en: {
        title: "IT Solutions Consultant",

        subtitle: "Business Development & Digital Transformation",

        description:
          "Professional profile combining technology consulting, consultative B2B sales, IT infrastructure and digital transformation to deliver business-oriented solutions and measurable results.",

        highlights: [
          "Over 15 years of professional experience in technology and business.",

          "Management of more than 100 corporate accounts.",

          "Achievement of up to 95% of established sales targets.",

          "Experience in IT infrastructure and technical-commercial proposals.",

          "Technology consulting and digital transformation initiatives.",
        ],

        skills: [
          "IT Consulting",
          "B2B Sales",
          "Account Management",
          "Technical Presales",
          "Business Development",
          "Digital Transformation",
          "IT Infrastructure",
          "Strategic Planning",
        ],

        targetRoles: [
          "IT Solutions Consultant",
          "Technology Consultant",
          "IT Business Analyst",
          "Technical Account Manager",
          "Presales Consultant",
          "Digital Transformation Consultant",
        ],
      },

      es: {
        title: "Consultor de Soluciones TI",

        subtitle: "Desarrollo de negocios y transformación digital",

        description:
          "Perfil profesional que combina consultoría tecnológica, ventas consultivas B2B, infraestructura TI y transformación digital para implementar soluciones orientadas al negocio y generar resultados medibles.",

        highlights: [
          "Más de 15 años de trayectoria profesional en tecnología y negocios.",

          "Gestión de más de 100 cuentas corporativas.",

          "Cumplimiento de hasta el 95% de los objetivos comerciales.",

          "Experiencia en infraestructura TI y propuestas técnico-comerciales.",

          "Consultoría tecnológica e iniciativas de transformación digital.",
        ],

        skills: [
          "Consultoría TI",
          "Ventas B2B",
          "Gestión de cuentas",
          "Preventa técnica",
          "Desarrollo de negocios",
          "Transformación digital",
          "Infraestructura TI",
          "Planificación estratégica",
        ],

        targetRoles: [
          "Consultor de Soluciones TI",
          "Consultor Tecnológico",
          "Analista de Negocios TI",
          "Gestor de Cuentas Técnicas",
          "Consultor de Preventa",
          "Consultor de Transformación Digital",
        ],
      },
    },

    technologies: ["shopify", "wordpress", "restapi", "googleanalytics", "seo"],

    documents: {
      en: createResumeDocument("it-solutions-consultant", "en"),

      es: createResumeDocument("it-solutions-consultant", "es"),
    },

    visibility: {
      published: true,
      featured: true,
      primary: false,
      order: 3,
    },
  },
];

// DATA ACCESS FUNCTIONS

// Get all published resume profiles.
export function getPublishedResumes(): Resume[] {
  return resumes
    .filter((resume) => resume.visibility.published)
    .sort((a, b) => a.visibility.order - b.visibility.order);
}

// Get featured resume profiles.
export function getFeaturedResumes(limit?: number): Resume[] {
  const featured = getPublishedResumes().filter((resume) => resume.visibility.featured);

  return typeof limit === "number" ? featured.slice(0, Math.max(0, limit)) : featured;
}

// Get the primary professional resume.
export function getPrimaryResume(): Resume | undefined {
  return getPublishedResumes().find((resume) => resume.visibility.primary);
}

// Get a resume by its unique identifier.
export function getResumeById(id: ResumeId): Resume | undefined {
  return resumes.find((resume) => resume.id === id);
}

// Get a specific resume document.
export function getResumeDocument(
  id: ResumeId,
  language: ResumeLanguage,
): ResumeDocument | undefined {
  return getResumeById(id)?.documents[language];
}

// Get all documents from published resumes.
export function getPublishedResumeDocuments(): ResumeDocument[] {
  return getPublishedResumes().flatMap((resume) => Object.values(resume.documents));
}

// Get documents available for downloading.
export function getAvailableResumeDocuments(language?: ResumeLanguage): ResumeDocument[] {
  return getPublishedResumeDocuments().filter(
    (document) => document.status === "available" && (!language || document.language === language),
  );
}

// Get published profiles with an available document in the selected language.
export function getAvailableResumes(language: ResumeLanguage): Resume[] {
  return getPublishedResumes().filter(
    (resume) => resume.documents[language].status === "available",
  );
}

// Check whether a resume document is available.
export function isResumeAvailable(id: ResumeId, language: ResumeLanguage): boolean {
  const resume = getResumeById(id);

  return resume?.visibility.published === true && resume.documents[language].status === "available";
}

// Get the number of published resume profiles.
export function getResumeCount(): number {
  return getPublishedResumes().length;
}

// Get the number of published resume documents.
export function getResumeDocumentCount(): number {
  return getPublishedResumeDocuments().length;
}

// Get the available document languages.
export function getResumeLanguages(): ResumeLanguage[] {
  return ["en", "es"];
}

// Get localized resume page content.
export function getResumeContent(locale: Locale): ResumePageContent {
  return resumeContent[locale];
}

// LOCALIZED ROUTES

export function getResumePath(locale: Locale): string {
  return locale === "es" ? "/es/curriculum/" : "/resume/";
}

// DOCUMENT FORMATTING UTILITIES

// Format a document size expressed in bytes.
export function formatResumeFileSize(bytes: number, locale: Locale = "en"): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return "—";
  }

  const units = ["B", "KB", "MB", "GB"];

  const unitIndex =
    bytes === 0
      ? 0
      : Math.min(units.length - 1, Math.max(0, Math.floor(Math.log(bytes) / Math.log(1024))));

  const value = bytes / 1024 ** unitIndex;

  const formattedValue = new Intl.NumberFormat(locale === "es" ? "es-PE" : "en-US", {
    maximumFractionDigits: unitIndex === 0 ? 0 : 1,
  }).format(value);

  return `${formattedValue} ${units[unitIndex]}`;
}

// Format a document update date.
export function formatResumeUpdatedAt(value: string, locale: Locale = "en"): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return "—";
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return "—";
  }

  return new Intl.DateTimeFormat(locale === "es" ? "es-PE" : "en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

// Format the total number of document pages.
export function formatResumePageCount(pages: number, locale: Locale = "en"): string {
  if (!Number.isInteger(pages) || pages < 1) {
    return "—";
  }

  const label =
    locale === "es" ? (pages === 1 ? "página" : "páginas") : pages === 1 ? "page" : "pages";

  return `${pages} ${label}`;
}
