import type {
  SeoLocale,
  SeoPage,
  SeoDefaults,
  SeoMetadata,
  LocalizedSeoDefaults,
  LocalizedSeoMetadata,
} from "../types/seo";

export const seoDefaults = {
  en: {
    siteName: "David Fernández",
    author: "David Fernández",
    title: "David Fernández | Full Stack Developer",
    description:
      "Full Stack Developer and eCommerce Specialist focused on React, TypeScript, Python, Django and digital solutions. Explore my projects and professional experience.",
    ogLocale: "en_US",
    ogType: "website",
    twitterCard: "summary_large_image",
    image: "/images/seo/og-default-en.jpg",
    imageAlt: "David Fernández, Full Stack Developer and eCommerce Specialist.",
  },

  es: {
    siteName: "David Fernández",
    author: "David Fernández",
    title: "David Fernández | Desarrollador Full Stack",
    description:
      "Desarrollador Full Stack y especialista en eCommerce, enfocado en React, TypeScript, Python, Django y soluciones digitales. Conoce mis proyectos y experiencia profesional.",
    ogLocale: "es_PE",
    ogType: "website",
    twitterCard: "summary_large_image",
    image: "/images/seo/og-default-es.jpg",
    imageAlt: "David Fernández, desarrollador Full Stack y especialista en eCommerce.",
  },
} satisfies LocalizedSeoDefaults;

// Get default SEO configuration by locale
export function getSeoDefaults(locale: SeoLocale = "en"): SeoDefaults {
  return seoDefaults[locale];
}

type StaticSeoPage = Exclude<SeoPage, "project-detail">;

// Page-specific SEO metadata
export const pageSeo = {
  home: {
    en: {
      title: "Full Stack Developer & eCommerce Specialist | David Fernández",
      description:
        "Full Stack Developer specializing in React, TypeScript, Python, " +
        "Django and eCommerce. Explore my projects and professional experience.",
    },
    es: {
      title: "Desarrollador Full Stack y Especialista eCommerce | David Fernández",
      description:
        "Desarrollador Full Stack especializado en React, TypeScript, Python, " +
        "Django y eCommerce. Conoce mis proyectos y experiencia profesional.",
    },
  },

  about: {
    en: {
      title: "About Me | David Fernández",
      description:
        "Learn about my professional background in software development, " +
        "eCommerce, IT consulting and digital business solutions.",
    },
    es: {
      title: "Sobre mí | David Fernández",
      description:
        "Conoce mi trayectoria profesional en desarrollo de software, " +
        "comercio electrónico, consultoría TI y soluciones digitales.",
    },
  },

  projects: {
    en: {
      title: "Software Development Projects | David Fernández",
      description:
        "Explore my portfolio of web applications, eCommerce platforms, " +
        "full stack development projects and digital solutions.",
    },
    es: {
      title: "Proyectos de Desarrollo Web y Software | David Fernández",
      description:
        "Explora mi portafolio de aplicaciones web, plataformas eCommerce, " +
        "proyectos Full Stack y soluciones digitales.",
    },
  },

  experience: {
    en: {
      title: "Professional Experience | David Fernández",
      description:
        "Discover my professional experience in software development, " +
        "technology consulting, eCommerce and business management.",
    },
    es: {
      title: "Experiencia Profesional | David Fernández",
      description:
        "Descubre mi experiencia profesional en desarrollo de software, " +
        "consultoría tecnológica, comercio electrónico y gestión empresarial.",
    },
  },

  resume: {
    en: {
      title: "Resume & Professional Profile | David Fernández",
      description:
        "View and download my resume, including technical skills, " +
        "professional experience, education and certifications.",
    },
    es: {
      title: "Currículum y Perfil Profesional | David Fernández",
      description:
        "Consulta y descarga mi currículum, con experiencia profesional, " +
        "habilidades técnicas, formación académica y certificaciones.",
    },
  },

  contact: {
    en: {
      title: "Contact & Professional Opportunities | David Fernández",
      description:
        "Get in touch for software development, eCommerce projects, " +
        "remote job opportunities and professional collaborations.",
    },
    es: {
      title: "Contacto y Oportunidades Profesionales | David Fernández",
      description:
        "Contacta conmigo para proyectos de software, comercio electrónico, " +
        "oportunidades laborales remotas y colaboraciones profesionales.",
    },
  },
} satisfies Record<StaticSeoPage, LocalizedSeoMetadata>;

// Get page-specific metadata by locale
export function getPageSeo(page: StaticSeoPage, locale: SeoLocale = "en"): SeoMetadata {
  return {
    ...pageSeo[page][locale],
    schemaType: page === "about" ? "ProfilePage" : "WebPage",
  };
}

// Generate SEO metadata for individual projects
export function getProjectSeo(
  title: string,
  description: string,
  locale: SeoLocale = "en",
): SeoMetadata {
  const defaults = getSeoDefaults(locale);

  const projectTitle = title.trim();

  const projectDescription = description.trim() || defaults.description;

  return {
    title: projectTitle ? `${projectTitle} | ${defaults.siteName}` : defaults.title,

    description: projectDescription,

    ogType: "website",
    schemaType: "CreativeWork",

    noIndex: false,
    noFollow: false,
  };
}
