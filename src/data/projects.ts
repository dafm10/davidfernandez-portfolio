import type { Locale } from "@data/navigation";
import type { Localized, Project, ProjectCategory, ProjectStatus } from "@models/project";

// PROJECT CATEGORIES

export const projectCategories = {
  "full-stack": {
    en: "Full Stack",
    es: "Full Stack",
  },

  frontend: {
    en: "Frontend",
    es: "Frontend",
  },

  backend: {
    en: "Backend",
    es: "Backend",
  },

  ecommerce: {
    en: "eCommerce",
    es: "eCommerce",
  },

  wordpress: {
    en: "WordPress",
    es: "WordPress",
  },

  automation: {
    en: "Automation",
    es: "Automatización",
  },

  supabase: {
    en: "Supabase",
    es: "Supabase",
  },

  personal: {
    en: "Personal",
    es: "Personal",
  },
} satisfies Record<ProjectCategory, Localized<string>>;

// PROJECT STATUSES

export const projectStatuses = {
  live: {
    en: "Live",
    es: "En producción",
  },

  development: {
    en: "In development",
    es: "En desarrollo",
  },

  completed: {
    en: "Completed",
    es: "Finalizado",
  },

  planned: {
    en: "Planned",
    es: "Planificado",
  },

  archived: {
    en: "Archived",
    es: "Archivado",
  },
} satisfies Record<ProjectStatus, Localized<string>>;

// LOCALIZED SECTION CONTENT

export const projectsContent = {
  en: {
    heading: {
      eyebrow: "02 — Featured projects",
      title: "Selected work.",
      description: "Real projects. Practical solutions. Meaningful results.",
    },

    actions: {
      viewProject: "View case study",
      viewAll: "View all projects",
      visitWebsite: "Visit website",
      viewSource: "View source code",
      viewDemo: "View demo",
      backToProjects: "Back to projects",
      documentation: "Documentation",
    },

    filters: {
      all: "All projects",
      label: "Filter by category",
      empty: "No projects match this category.",
      clear: "Clear filters",
      showing: "Showing {visible} of {total} projects",
    },

    labels: {
      technologies: "Technologies",
      role: "My role",
      company: "Company",
      status: "Status",
      period: "Project period",
      overview: "Overview",
      challenge: "The challenge",
      solution: "The solution",
      contribution: "My contribution",
      features: "Key features",
      architecture: "Technical architecture",
      results: "Results and impact",
      learnings: "Key learnings",
      futureImprovements: "Future improvements",
      gallery: "Project gallery",
      related: "Related projects",
      imagePlaceholder: "Project preview",
      ongoing: "Present",
      featured: "Featured",
      projectList: "Project list",
      emptyTitle: "No projects found",
      caseStudy: "Project case study",
      projectDetails: "Project details",
      onThisPage: "On this page",
      categories: "Categories",
      impact: "Project impact",
    },

    page: {
      title: "Projects",

      description:
        "Explore David Fernández's professional and personal projects in full stack development, eCommerce and digital solutions.",

      heading: {
        eyebrow: "Portfolio",

        title: "Projects and case studies.",

        description:
          "A collection of projects that reflect my technical skills, business experience and problem-solving approach.",
      },
    },
    cta: {
      title: "Have a project in mind?",
      description:
        "I'm open to remote opportunities, new challenges and collaborations that create meaningful business value.",
      action: "Let's connect",
    },

    lightbox: {
      open: "Enlarge image",
      close: "Close image viewer",
      previous: "Previous image",
      next: "Next image",
      zoomIn: "Original size",
      zoomOut: "Fit to screen",
      counter: "{current} of {total}",
    },
  },

  es: {
    heading: {
      eyebrow: "02 — Proyectos destacados",
      title: "Proyectos seleccionados.",
      description: "Proyectos reales. Soluciones prácticas. Resultados que generan valor.",
    },

    actions: {
      viewProject: "Ver caso de estudio",
      viewAll: "Ver todos los proyectos",
      visitWebsite: "Visitar sitio web",
      viewSource: "Ver código fuente",
      viewDemo: "Ver demostración",
      backToProjects: "Volver a proyectos",
      documentation: "Documentación",
    },

    filters: {
      all: "Todos los proyectos",
      label: "Filtrar por categoría",
      empty: "No hay proyectos en esta categoría.",
      clear: "Limpiar filtros",
      showing: "Mostrando {visible} de {total} proyectos",
    },

    labels: {
      technologies: "Tecnologías",
      role: "Mi participación",
      company: "Empresa",
      status: "Estado",
      period: "Periodo del proyecto",
      overview: "Descripción general",
      challenge: "El desafío",
      solution: "La solución",
      contribution: "Mi contribución",
      features: "Funcionalidades principales",
      architecture: "Arquitectura técnica",
      results: "Resultados e impacto",
      learnings: "Aprendizajes",
      futureImprovements: "Mejoras futuras",
      gallery: "Galería del proyecto",
      related: "Proyectos relacionados",
      imagePlaceholder: "Vista previa del proyecto",
      ongoing: "Actualidad",
      featured: "Destacado",
      projectList: "Listado de proyectos",
      emptyTitle: "No se encontraron proyectos",
      caseStudy: "Caso de estudio",
      projectDetails: "Datos del proyecto",
      onThisPage: "En esta página",
      categories: "Categorías",
      impact: "Impacto del proyecto",
    },

    page: {
      title: "Proyectos",

      description:
        "Explora los proyectos profesionales y personales de David Fernández en desarrollo Full Stack, eCommerce y soluciones digitales.",

      heading: {
        eyebrow: "Portafolio",

        title: "Proyectos y casos de estudio.",

        description:
          "Una colección de proyectos que reflejan mis habilidades técnicas, experiencia empresarial y enfoque en la resolución de problemas.",
      },
    },

    cta: {
      title: "¿Tienes un proyecto en mente?",
      description:
        "Estoy abierto a oportunidades de trabajo remoto, nuevos desafíos y colaboraciones que generen valor para los negocios.",
      action: "Conversemos",
    },

    lightbox: {
      open: "Ampliar imagen",
      close: "Cerrar visor de imágenes",
      previous: "Imagen anterior",
      next: "Siguiente imagen",
      zoomIn: "Tamaño original",
      zoomOut: "Ajustar a pantalla",
      counter: "{current} de {total}",
    },
  },
};

// PROJECT CATALOG

export const projects: Project[] = [
  // 01. FRIKITEC PERU
  {
    id: "frikitec",

    slug: {
      en: "frikitec-peru",
      es: "frikitec-peru",
    },

    type: "professional",

    categories: ["ecommerce", "frontend", "automation"],

    status: "live",

    technologies: ["shopify", "liquid", "javascript", "html", "css"],

    company: "Frikitec Perú EIRL",

    content: {
      en: {
        title: "Frikitec Perú",

        subtitle: "eCommerce platform & business automation",

        description:
          "A Shopify-powered eCommerce platform focused on premium technology accessories, customer experience and business process optimization.",

        role: "eCommerce Developer & General Manager",

        caseStudy: {
          overview:
            "Frikitec Perú is a technology store specializing in premium accessories for Apple devices and modern workspaces.",

          challenge:
            "Build and manage a digital commerce operation while improving the shopping experience, reducing repetitive tasks and supporting business growth.",

          solution:
            "Customize and extend the Shopify platform through Liquid development, JavaScript enhancements, third-party integrations and automated commercial workflows.",

          contribution: [
            "Customize Shopify themes and storefront components.",
            "Develop Liquid templates and JavaScript enhancements.",
            "Manage product catalogs and collection structures.",
            "Implement promotional campaigns and automated workflows.",
            "Configure analytics and marketing integrations.",
            "Optimize the customer journey and shopping experience.",
          ],

          features: [
            "Responsive eCommerce storefront.",
            "Custom product and collection templates.",
            "Automated promotional workflows.",
            "Product catalog management.",
            "Email marketing integrations.",
            "Analytics and conversion tracking.",
          ],

          architecture:
            "Shopify provides the managed commerce backend, while Liquid, HTML, CSS and JavaScript support storefront customization. External services extend marketing, analytics and automation capabilities.",

          results: [
            "Managed a catalog of approximately 400 products.",
            "Supported an eCommerce operation with more than 2,000 processed orders.",
            "Implemented automation workflows for recurring commercial processes.",
            "Improved the organization and presentation of the online catalog.",
          ],

          learnings: [
            "Commerce-oriented software development.",
            "Business process automation.",
            "Customer experience optimization.",
            "Integration of commercial and technical workflows.",
          ],

          futureImprovements: [
            "Expand integration and automation capabilities.",
            "Improve data-driven personalization.",
            "Continue storefront performance optimization.",
          ],
        },
      },

      es: {
        title: "Frikitec Perú",

        subtitle: "Plataforma eCommerce y automatización empresarial",

        description:
          "Plataforma de comercio electrónico desarrollada sobre Shopify, especializada en accesorios tecnológicos premium, experiencia del cliente y optimización de procesos empresariales.",

        role: "Desarrollador eCommerce y gerente general",

        caseStudy: {
          overview:
            "Frikitec Perú es una tienda de tecnología especializada en accesorios premium para dispositivos Apple y espacios de trabajo modernos.",

          challenge:
            "Construir y gestionar una operación de comercio electrónico, mejorando la experiencia de compra, reduciendo tareas repetitivas y apoyando el crecimiento del negocio.",

          solution:
            "Personalizar y ampliar las capacidades de Shopify mediante desarrollo en Liquid, mejoras con JavaScript, integraciones externas y automatización de procesos comerciales.",

          contribution: [
            "Personalización de temas y componentes de Shopify.",
            "Desarrollo de plantillas Liquid y mejoras con JavaScript.",
            "Gestión del catálogo y estructura de colecciones.",
            "Implementación de promociones y flujos automatizados.",
            "Configuración de integraciones de marketing y analítica.",
            "Optimización del recorrido y experiencia de compra.",
          ],

          features: [
            "Tienda virtual responsive.",
            "Plantillas personalizadas de productos y colecciones.",
            "Flujos promocionales automatizados.",
            "Gestión del catálogo de productos.",
            "Integraciones de email marketing.",
            "Analítica y seguimiento de conversiones.",
          ],

          architecture:
            "Shopify proporciona el backend de comercio electrónico gestionado, mientras que Liquid, HTML, CSS y JavaScript permiten personalizar la interfaz. Los servicios externos amplían las capacidades de marketing, analítica y automatización.",

          results: [
            "Gestión de un catálogo de aproximadamente 400 productos.",
            "Operación de un comercio electrónico con más de 2,000 pedidos procesados.",
            "Implementación de automatizaciones para procesos comerciales recurrentes.",
            "Mejora de la organización y presentación del catálogo digital.",
          ],

          learnings: [
            "Desarrollo orientado al comercio electrónico.",
            "Automatización de procesos empresariales.",
            "Optimización de la experiencia del cliente.",
            "Integración de procesos comerciales y tecnológicos.",
          ],

          futureImprovements: [
            "Ampliar las capacidades de integración y automatización.",
            "Mejorar la personalización basada en datos.",
            "Continuar optimizando el rendimiento de la tienda.",
          ],
        },
      },
    },

    images: {
      cover: {
        src: "frikitec/cover.webp",

        alt: {
          en: "Frikitec Peru eCommerce storefront",
          es: "Tienda virtual de Frikitec Perú",
        },
      },

      gallery: [
        {
          src: "frikitec/homepage.webp",

          alt: {
            en: "Frikitec homepage",
            es: "Página de inicio de Frikitec",
          },

          caption: {
            en: "Custom Shopify storefront and homepage design.",
            es: "Personalización de la tienda Shopify y diseño de la página de inicio.",
          },
        },

        {
          src: "frikitec/product-page.webp",

          alt: {
            en: "Frikitec product page",
            es: "Página de producto de Frikitec",
          },

          caption: {
            en: "Customized product page and shopping experience.",
            es: "Página de producto personalizada y experiencia de compra.",
          },
        },

        {
          src: "frikitec/mobile.webp",

          alt: {
            en: "Frikitec mobile shopping experience",
            es: "Experiencia de compra móvil de Frikitec",
          },

          caption: {
            en: "Responsive storefront optimized for mobile devices.",
            es: "Tienda responsive optimizada para dispositivos móviles.",
          },
        },

        {
          src: "frikitec/automation.webp",

          alt: {
            en: "Frikitec business automation workflow",
            es: "Flujo de automatización empresarial de Frikitec",
          },

          caption: {
            en: "Automated workflows for recurring eCommerce processes.",
            es: "Flujos automatizados para procesos recurrentes de comercio electrónico.",
          },
        },
      ],
    },

    links: {
      website: "https://www.frikitecperu.com/",
    },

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
    ],

    visibility: {
      published: true,
      featured: true,
      order: 1,
    },
  },

  // 02. BOOSTWEB PERU

  {
    id: "boostweb",

    slug: {
      en: "boostweb-peru",
      es: "boostweb-peru",
    },

    type: "professional",

    categories: ["frontend", "automation"],

    status: "live",

    technologies: ["wordpress", "elementor", "html", "css"],

    company: "BoostWeb Perú",

    content: {
      en: {
        title: "BoostWeb Perú",

        subtitle: "Digital services & lead generation platform",

        description:
          "A corporate website designed to communicate digital services, capture business opportunities and support online customer acquisition.",

        role: "Web Developer & Digital Solutions Consultant",

        caseStudy: {
          overview:
            "BoostWeb Perú provides website development, eCommerce, custom digital solutions and digital marketing services.",

          challenge:
            "Create a professional digital presence that clearly communicates the service portfolio and facilitates contact with potential business customers.",

          solution:
            "Develop a responsive WordPress website using Elementor, supported by SEO configuration, analytics and lead generation integrations.",

          contribution: [
            "Design and develop the corporate website.",
            "Structure the digital services portfolio.",
            "Configure responsive layouts.",
            "Implement contact forms and WhatsApp integration.",
            "Configure SEO and performance tools.",
            "Integrate analytics and conversion tracking.",
          ],

          features: [
            "Responsive corporate website.",
            "Digital service landing pages.",
            "Contact and lead generation forms.",
            "WhatsApp communication channel.",
            "Search engine optimization.",
            "Analytics and marketing integrations.",
          ],

          architecture:
            "WordPress acts as the content management system, with Elementor providing visual page composition. Additional plugins and external services support SEO, caching, analytics and lead capture.",

          results: [
            "Established a professional digital presence.",
            "Centralized the company's service portfolio.",
            "Implemented multiple customer contact channels.",
            "Created a foundation for measurable digital marketing campaigns.",
          ],

          learnings: [
            "Corporate website architecture.",
            "Lead generation workflows.",
            "Technical SEO and web analytics.",
            "Business-oriented user experience design.",
          ],

          futureImprovements: [
            "Expand service landing pages.",
            "Improve lead qualification workflows.",
            "Develop additional automated follow-up processes.",
          ],
        },
      },

      es: {
        title: "BoostWeb Perú",

        subtitle: "Plataforma de servicios digitales y captación de clientes",

        description:
          "Sitio web corporativo diseñado para comunicar servicios digitales, captar oportunidades comerciales y facilitar la adquisición de clientes por internet.",

        role: "Desarrollador web y consultor de soluciones digitales",

        caseStudy: {
          overview:
            "BoostWeb Perú ofrece servicios de desarrollo web, comercio electrónico, soluciones digitales personalizadas y marketing digital.",

          challenge:
            "Crear una presencia digital profesional que comunique claramente los servicios disponibles y facilite el contacto con potenciales clientes empresariales.",

          solution:
            "Desarrollar un sitio web responsive en WordPress utilizando Elementor, complementado con SEO, analítica e integraciones para captación de clientes.",

          contribution: [
            "Diseño y desarrollo del sitio web corporativo.",
            "Estructuración del portafolio de servicios.",
            "Configuración de interfaces responsive.",
            "Implementación de formularios e integración con WhatsApp.",
            "Configuración de herramientas SEO y rendimiento.",
            "Integración de analítica y seguimiento de conversiones.",
          ],

          features: [
            "Sitio web corporativo responsive.",
            "Páginas de servicios digitales.",
            "Formularios de contacto y captación.",
            "Canal de comunicación mediante WhatsApp.",
            "Optimización para motores de búsqueda.",
            "Integraciones de analítica y marketing.",
          ],

          architecture:
            "WordPress funciona como sistema de gestión de contenidos y Elementor permite la composición visual de las páginas. Plugins y servicios externos complementan el SEO, caché, analítica y captación de clientes.",

          results: [
            "Creación de una presencia digital profesional.",
            "Centralización del portafolio de servicios.",
            "Implementación de diferentes canales de contacto.",
            "Creación de una base para campañas de marketing medibles.",
          ],

          learnings: [
            "Arquitectura de sitios web corporativos.",
            "Procesos de captación de clientes.",
            "SEO técnico y analítica web.",
            "Experiencia de usuario orientada a negocios.",
          ],

          futureImprovements: [
            "Ampliar las páginas específicas de servicios.",
            "Mejorar los procesos de calificación de prospectos.",
            "Desarrollar automatizaciones adicionales de seguimiento.",
          ],
        },
      },
    },

    images: {
      cover: {
        src: "boostweb/cover.webp",

        alt: {
          en: "BoostWeb Peru corporate website",
          es: "Sitio web corporativo de BoostWeb Perú",
        },
      },

      gallery: [
        {
          src: "boostweb/homepage.webp",

          alt: {
            en: "BoostWeb Peru homepage",
            es: "Página de inicio de BoostWeb Perú",
          },

          caption: {
            en: "Corporate website designed to showcase digital services and generate business opportunities.",
            es: "Sitio web corporativo diseñado para presentar servicios digitales y generar oportunidades comerciales.",
          },
        },

        {
          src: "boostweb/service.webp",

          alt: {
            en: "BoostWeb digital services page",
            es: "Página de servicios digitales de BoostWeb",
          },

          caption: {
            en: "Dedicated service page developed with WordPress and Elementor, focused on user experience and lead generation.",
            es: "Página de servicios desarrollada con WordPress y Elementor, enfocada en la experiencia del usuario y la captación de clientes.",
          },
        },

        {
          src: "boostweb/mobile.webp",

          alt: {
            en: "BoostWeb responsive mobile website",
            es: "Versión móvil del sitio web de BoostWeb",
          },

          caption: {
            en: "Responsive interface optimized for mobile navigation, accessibility and customer engagement.",
            es: "Interfaz responsive optimizada para la navegación móvil, accesibilidad e interacción con potenciales clientes.",
          },
        },
      ],
    },

    links: {
      website: "https://boostwebperu.com/",
    },

    visibility: {
      published: true,
      featured: true,
      order: 2,
    },
  },

  // 03. POLLOS BERACA

  {
    id: "pollos-beraca",

    slug: {
      en: "pollos-beraca",
      es: "pollos-beraca",
    },

    type: "professional",

    categories: ["frontend", "backend", "supabase"],

    status: "live",

    technologies: ["react", "typescript", "vite", "html", "css"],

    company: "Pollos Beraca",

    content: {
      en: {
        title: "Pollos Beraca",

        subtitle: "Digital catalog & ordering experience",

        description:
          "A responsive React application designed to present a restaurant's product catalog and facilitate orders through WhatsApp.",

        role: "Frontend Developer",

        caseStudy: {
          overview: "A digital ordering experience designed for a food business in Costa Rica.",

          challenge:
            "Simplify product discovery and customer communication through an accessible mobile-first interface.",

          solution:
            "Build a component-based React application using TypeScript and Vite, with a digital catalog and WhatsApp ordering integration.",

          contribution: [
            "Define the frontend project structure.",
            "Develop reusable React components.",
            "Build responsive product catalog interfaces.",
            "Implement WhatsApp ordering actions.",
            "Organize product and business information.",
          ],

          features: [
            "Responsive digital catalog.",
            "Reusable React components.",
            "Product presentation interface.",
            "WhatsApp ordering integration.",
            "Mobile-first navigation.",
          ],

          architecture:
            "A client-side React application built with TypeScript and Vite, organized into reusable components and structured application data.",

          results: [
            "Developed a digital product presentation interface.",
            "Integrated a direct customer ordering channel.",
            "Established a reusable frontend architecture.",
            "Successfully deployed the application to a live production environment.",
          ],

          learnings: [
            "React component composition.",
            "TypeScript-based frontend development.",
            "Responsive interface design.",
            "Business-oriented frontend workflows.",
          ],

          futureImprovements: [
            "Expand menu management capabilities.",
            "Improve order customization.",
            "Integrate analytics for customer interactions.",
          ],
        },
      },

      es: {
        title: "Pollos Beraca",

        subtitle: "Catálogo digital y experiencia de pedidos",

        description:
          "Aplicación responsive desarrollada con React para presentar el catálogo de un restaurante y facilitar los pedidos mediante WhatsApp.",

        role: "Desarrollador Frontend",

        caseStudy: {
          overview:
            "Experiencia digital de pedidos diseñada para un negocio gastronómico de Costa Rica.",

          challenge:
            "Simplificar la exploración de productos y la comunicación con los clientes mediante una interfaz accesible y orientada a dispositivos móviles.",

          solution:
            "Desarrollar una aplicación basada en componentes React, utilizando TypeScript y Vite, con catálogo digital e integración de pedidos mediante WhatsApp.",

          contribution: [
            "Definición de la estructura del proyecto frontend.",
            "Desarrollo de componentes reutilizables en React.",
            "Construcción de interfaces responsive para el catálogo.",
            "Implementación de acciones de pedido mediante WhatsApp.",
            "Organización de información comercial y productos.",
          ],

          features: [
            "Catálogo digital responsive.",
            "Componentes reutilizables en React.",
            "Interfaz de presentación de productos.",
            "Integración de pedidos mediante WhatsApp.",
            "Navegación Mobile First.",
          ],

          architecture:
            "Aplicación React del lado del cliente desarrollada con TypeScript y Vite, organizada mediante componentes reutilizables y datos estructurados.",

          results: [
            "Desarrollo de una interfaz digital de presentación de productos.",
            "Integración de un canal directo de pedidos.",
            "Creación de una arquitectura frontend reutilizable.",
            "Despliegue exitoso de la aplicación en un entorno de producción.",
          ],

          learnings: [
            "Composición de componentes React.",
            "Desarrollo frontend con TypeScript.",
            "Diseño de interfaces responsive.",
            "Flujos frontend orientados a negocios.",
          ],

          futureImprovements: [
            "Ampliar las capacidades de gestión del menú.",
            "Mejorar la personalización de pedidos.",
            "Integrar analítica de interacciones de clientes.",
          ],
        },
      },
    },

    images: {
      cover: {
        src: "pollos-beraca/cover.webp",

        alt: {
          en: "Pollos Beraca digital ordering application",
          es: "Aplicación de pedidos digitales de Pollos Beraca",
        },
      },

      gallery: [
        {
          src: "pollos-beraca/homepage.webp",

          alt: {
            en: "Pollos Beraca homepage",
            es: "Página de inicio de Pollos Beraca",
          },

          caption: {
            en: "Responsive homepage developed with React and TypeScript.",
            es: "Página de inicio responsive desarrollada con React y TypeScript.",
          },
        },

        {
          src: "pollos-beraca/catalog.webp",

          alt: {
            en: "Pollos Beraca digital product catalog",
            es: "Catálogo digital de productos de Pollos Beraca",
          },

          caption: {
            en: "Digital product catalog built with reusable React components.",
            es: "Catálogo digital de productos construido con componentes reutilizables de React.",
          },
        },

        {
          src: "pollos-beraca/mobile.webp",

          alt: {
            en: "Pollos Beraca mobile experience",
            es: "Experiencia móvil de Pollos Beraca",
          },

          caption: {
            en: "Mobile-first interface designed for a seamless browsing and ordering experience.",
            es: "Interfaz Mobile First diseñada para facilitar la navegación y la experiencia de pedidos.",
          },
        },

        {
          src: "pollos-beraca/ordering.webp",

          alt: {
            en: "Pollos Beraca WhatsApp ordering interface",
            es: "Interfaz de pedidos por WhatsApp de Pollos Beraca",
          },

          caption: {
            en: "Integrated ordering experience through WhatsApp.",
            es: "Experiencia de pedidos integrada mediante WhatsApp.",
          },
        },
      ],
    },

    links: {
      website: "https://pollosberacacr.com/",
    },

    visibility: {
      published: true,
      featured: true,
      order: 3,
    },
  },

  // 04. ESENCIA

  {
    id: "esencia",

    slug: {
      en: "esencia",
      es: "esencia",
    },

    type: "professional",

    categories: [
      "full-stack",
      "frontend",
      "backend",
      "supabase",
    ],

    status: "live",

    technologies: [
      "react",
      "typescript",
      "supabase",
      "postgresql",
      "tailwindcss",
    ],

    company: "Esencia | COGOP - PERU",

    content: {
      en: {
        title: "Esencia",

        subtitle: "Event management & attendance control platform",

        description:
          "A full-stack web platform designed to centralize event information, participant registration, attendance tracking and administrative management through an integrated dashboard.",

        role: "Full Stack Developer",

        caseStudy: {
          overview:
            "A comprehensive event management platform developed for Esencia and COGOP Peru, combining a public information website with an integrated administrative system for participant management, registration and attendance control.",

          challenge:
            "Centralize event information and administrative processes in a digital platform that simplifies participant registration, attendance tracking, user management and reporting.",

          solution:
            "Develop a full-stack application using React, TypeScript and Tailwind CSS, integrated with Supabase for backend services, PostgreSQL database management and authentication.",

          contribution: [
            "Design and develop the frontend application.",
            "Implement the public event information website.",
            "Develop the administrative dashboard and management interfaces.",
            "Integrate Supabase backend services and PostgreSQL.",
            "Implement authentication using Supabase Auth.",
            "Develop participant registration and attendance tracking workflows.",
            "Implement bulk registration and administrative reporting interfaces.",
            "Deploy the application to a live production environment.",
          ],

          features: [
            "Responsive public event information website.",
            "Digital participant registration.",
            "Administrative management dashboard.",
            "Bulk participant registration.",
            "Attendance tracking and check-in management.",
            "User authentication and administration.",
            "Administrative reporting interfaces.",
            "Centralized data management with PostgreSQL.",
          ],

          architecture:
            "A full-stack application with a React and TypeScript frontend, styled using Tailwind CSS and integrated with Supabase for backend services, authentication and PostgreSQL data management. The platform combines public-facing interfaces with administrative workflows.",

          results: [
            "Delivered a centralized platform for event information and management.",
            "Implemented digital participant registration workflows.",
            "Established administrative tools for attendance control and reporting.",
            "Integrated authentication and centralized data management.",
            "Successfully deployed the application to a live production environment.",
          ],

          learnings: [
            "Full-stack development with React and Supabase.",
            "Relational database management using PostgreSQL.",
            "Authentication and user management.",
            "Administrative dashboard development.",
            "Business-oriented registration and attendance workflows.",
            "Production deployment of full-stack applications.",
          ],

          futureImprovements: [
            "Expand administrative reporting capabilities.",
            "Improve attendance analytics and data visualization.",
            "Extend event configuration and management capabilities.",
            "Explore additional process automation opportunities.",
          ],
        },

        seo: {
          title: "Esencia | Full Stack Event Management Platform",

          description:
            "Full-stack event management platform built with React, TypeScript, Supabase and PostgreSQL, featuring participant registration, attendance tracking and an administrative dashboard.",
        },
      },

      es: {
        title: "Esencia",

        subtitle: "Plataforma de gestión de eventos y control de asistencia",

        description:
          "Plataforma web full stack diseñada para centralizar la información del evento, el registro de participantes, el control de asistencia y la gestión administrativa mediante un panel integrado.",

        role: "Desarrollador Full Stack",

        caseStudy: {
          overview:
            "Plataforma integral de gestión de eventos desarrollada para Esencia y COGOP Perú, que combina una página web informativa con un sistema administrativo para la gestión de participantes, registros y control de asistencia.",

          challenge:
            "Centralizar la información del evento y los procesos administrativos en una plataforma digital que simplifique el registro de participantes, el control de asistencia, la gestión de usuarios y la generación de reportes.",

          solution:
            "Desarrollar una aplicación full stack utilizando React, TypeScript y Tailwind CSS, integrada con Supabase para los servicios backend, la gestión de bases de datos PostgreSQL y la autenticación.",

          contribution: [
            "Diseño y desarrollo de la aplicación frontend.",
            "Implementación de la página web informativa del evento.",
            "Desarrollo del panel administrativo y sus interfaces de gestión.",
            "Integración de los servicios backend de Supabase y PostgreSQL.",
            "Implementación de autenticación mediante Supabase Auth.",
            "Desarrollo de los flujos de registro y control de asistencia.",
            "Implementación del registro masivo y las interfaces de reportes administrativos.",
            "Despliegue de la aplicación en un entorno de producción.",
          ],

          features: [
            "Página web informativa responsive.",
            "Registro digital de participantes.",
            "Panel de gestión administrativa.",
            "Registro masivo de participantes.",
            "Control de asistencia y gestión de ingresos.",
            "Autenticación y administración de usuarios.",
            "Interfaces de reportes administrativos.",
            "Gestión centralizada de datos mediante PostgreSQL.",
          ],

          architecture:
            "Aplicación full stack con un frontend desarrollado en React y TypeScript, estilizado mediante Tailwind CSS e integrado con Supabase para los servicios backend, autenticación y gestión de datos PostgreSQL. La plataforma combina interfaces públicas con flujos administrativos.",

          results: [
            "Implementación de una plataforma centralizada de información y gestión de eventos.",
            "Digitalización de los procesos de registro de participantes.",
            "Desarrollo de herramientas administrativas para el control de asistencia y reportes.",
            "Integración de autenticación y gestión centralizada de datos.",
            "Despliegue exitoso de la aplicación en un entorno de producción.",
          ],

          learnings: [
            "Desarrollo full stack con React y Supabase.",
            "Gestión de bases de datos relacionales mediante PostgreSQL.",
            "Autenticación y administración de usuarios.",
            "Desarrollo de paneles administrativos.",
            "Implementación de flujos de registro y asistencia orientados a operaciones.",
            "Despliegue de aplicaciones full stack en producción.",
          ],

          futureImprovements: [
            "Ampliar las funcionalidades de reportes administrativos.",
            "Mejorar la analítica de asistencia y visualización de datos.",
            "Extender las capacidades de configuración y gestión de eventos.",
            "Explorar nuevas oportunidades de automatización de procesos.",
          ],
        },

        seo: {
          title: "Esencia | Plataforma de Gestión de Eventos Full Stack",

          description:
            "Plataforma full stack desarrollada con React, TypeScript, Supabase y PostgreSQL para el registro de participantes, control de asistencia y gestión administrativa de eventos.",
        },
      },
    },

    images: {
      cover: {
        src: "esencia/cover.webp",

        alt: {
          en: "Esencia event management platform",
          es: "Plataforma de gestión de eventos Esencia",
        },
      },

      gallery: [
        {
          src: "esencia/homepage.jpg",

          alt: {
            en: "Esencia public event information website",
            es: "Página web informativa del evento Esencia",
          },

          caption: {
            en: "Public website providing event information and participant registration access.",
            es: "Página web pública con información del evento y acceso al registro de participantes.",
          },
        },

        {
          src: "esencia/mobile.webp",

          alt: {
            en: "Esencia responsive mobile experience",
            es: "Experiencia móvil responsive de Esencia",
          },

          caption: {
            en: "Responsive interface designed for mobile devices.",
            es: "Interfaz responsive diseñada para dispositivos móviles.",
          },
        },

        {
          src: "esencia/dashboard.webp",

          alt: {
            en: "Esencia administrative dashboard",
            es: "Panel administrativo de Esencia",
          },

          caption: {
            en: "Centralized administrative dashboard for event operations and participant management.",
            es: "Panel administrativo centralizado para las operaciones del evento y la gestión de participantes.",
          },
        },

        {
          src: "esencia/mass_registration.webp",

          alt: {
            en: "Esencia bulk participant registration interface",
            es: "Interfaz de registro masivo de participantes de Esencia",
          },

          caption: {
            en: "Bulk registration interface designed to simplify participant management.",
            es: "Interfaz de registro masivo diseñada para simplificar la gestión de participantes.",
          },
        },

        {
          src: "esencia/control-chekin.webp",

          alt: {
            en: "Esencia attendance tracking and check-in interface",
            es: "Interfaz de control de asistencia e ingreso de Esencia",
          },

          caption: {
            en: "Attendance control interface for managing participant check-in.",
            es: "Interfaz de control de asistencia para gestionar el ingreso de participantes.",
          },
        },

        {
          src: "esencia/users.webp",

          alt: {
            en: "Esencia user management interface",
            es: "Interfaz de gestión de usuarios de Esencia",
          },

          caption: {
            en: "Administrative interface for managing application users.",
            es: "Interfaz administrativa para gestionar los usuarios de la aplicación.",
          },
        },

        {
          src: "esencia/reports.webp",

          alt: {
            en: "Esencia administrative reporting interface",
            es: "Interfaz de reportes administrativos de Esencia",
          },

          caption: {
            en: "Reporting tools for monitoring event-related information.",
            es: "Herramientas de reportes para supervisar la información relacionada con el evento.",
          },
        },
      ],
    },

    links: {
      website: "https://esencia.cogopperu.com/",
    },

    visibility: {
      published: true,
      featured: true,
      order: 4,
    },
  },

  // 05. PERSONAL PORTFOLIO

  {
    id: "personal-portfolio",

    slug: {
      en: "personal-portfolio",
      es: "portafolio-personal",
    },

    type: "personal",

    categories: ["frontend", "personal"],

    status: "live",

    technologies: ["astro", "typescript", "tailwindcss", "react"],

    content: {
      en: {
        title: "Personal Portfolio",

        subtitle: "Multilingual developer portfolio",

        description:
          "A modern bilingual portfolio built with Astro and TypeScript, focused on reusable architecture, accessibility and professional case studies.",

        role: "Designer & Developer",

        caseStudy: {
          overview:
            "A personal website designed to present my professional experience, technical skills and project contributions to international employers.",

          challenge:
            "Create a consistent professional platform that combines technical expertise, business experience and multilingual content.",

          solution:
            "Develop a modular Astro architecture supported by TypeScript, a custom design system and centralized bilingual data.",

          contribution: [
            "Define the project architecture.",
            "Build a custom design system.",
            "Develop reusable Astro components.",
            "Implement English and Spanish navigation.",
            "Create responsive professional sections.",
            "Manage development using Git and GitHub workflows.",
          ],

          features: [
            "Custom dark design system.",
            "Reusable UI components.",
            "Bilingual navigation and content.",
            "Professional profile pages.",
            "Centralized data architecture.",
            "Responsive layouts.",
          ],

          architecture:
            "A static-first Astro architecture with TypeScript, Tailwind CSS, reusable components and centralized localized content. React is available for interactive components when needed.",

          results: [
            "Established a reusable design system.",
            "Implemented bilingual home and professional profile pages.",
            "Created a modular foundation for future portfolio sections.",
          ],

          learnings: [
            "Astro component architecture.",
            "Static website development.",
            "Internationalization.",
            "Design system development.",
            "Git branching and pull request workflows.",
          ],

          futureImprovements: [
            "Complete the professional project catalog.",
            "Implement individual project case studies.",
            "Add a resume center.",
            "Complete SEO and production deployment.",
          ],
        },
      },

      es: {
        title: "Portafolio personal",

        subtitle: "Portafolio profesional multilingüe",

        description:
          "Portafolio bilingüe moderno desarrollado con Astro y TypeScript, enfocado en arquitectura reutilizable, accesibilidad y casos de estudio profesionales.",

        role: "Diseñador y desarrollador",

        caseStudy: {
          overview:
            "Sitio web personal diseñado para presentar mi experiencia profesional, capacidades técnicas y contribuciones a proyectos ante empleadores internacionales.",

          challenge:
            "Crear una plataforma profesional consistente que combine conocimientos técnicos, experiencia empresarial y contenido multilingüe.",

          solution:
            "Desarrollar una arquitectura modular con Astro, TypeScript, un Design System personalizado y datos bilingües centralizados.",

          contribution: [
            "Definición de la arquitectura del proyecto.",
            "Construcción de un Design System personalizado.",
            "Desarrollo de componentes Astro reutilizables.",
            "Implementación de navegación en inglés y español.",
            "Creación de secciones profesionales responsive.",
            "Gestión del desarrollo mediante Git y GitHub.",
          ],

          features: [
            "Design System personalizado en modo oscuro.",
            "Componentes UI reutilizables.",
            "Navegación y contenido bilingüe.",
            "Páginas de perfil profesional.",
            "Arquitectura de datos centralizada.",
            "Interfaces responsive.",
          ],

          architecture:
            "Arquitectura Astro orientada a generación estática, utilizando TypeScript, Tailwind CSS, componentes reutilizables y contenido localizado centralizado. React está disponible para componentes interactivos cuando sea necesario.",

          results: [
            "Creación de un Design System reutilizable.",
            "Implementación de páginas de inicio y perfil profesional bilingües.",
            "Construcción de una base modular para futuras secciones.",
          ],

          learnings: [
            "Arquitectura de componentes Astro.",
            "Desarrollo de sitios web estáticos.",
            "Internacionalización.",
            "Desarrollo de sistemas de diseño.",
            "Gestión de ramas y Pull Requests con Git.",
          ],

          futureImprovements: [
            "Completar el catálogo de proyectos profesionales.",
            "Implementar casos de estudio individuales.",
            "Incorporar el centro de currículums.",
            "Completar SEO y despliegue a producción.",
          ],
        },
      },
    },

    images: {
      cover: {
        src: "personal-portfolio/cover.webp",

        alt: {
          en: "David Fernandez personal portfolio",
          es: "Portafolio personal de David Fernández",
        },
      },
    },

    visibility: {
      published: true,
      featured: false,
      order: 4,
    },
  },

  // 06. FRONTEND QUIZ APP

  {
    id: "frontend-quiz",

    slug: {
      en: "frontend-quiz-app",
      es: "frontend-quiz-app",
    },

    type: "educational",

    categories: ["frontend", "personal"],

    status: "development",

    technologies: ["html", "css", "javascript"],

    content: {
      en: {
        title: "Frontend Quiz App",

        subtitle: "Interactive educational application",

        description:
          "An educational frontend project inspired by a Frontend Mentor challenge, focused on interactive interfaces and theme management.",

        role: "Frontend Developer",

        caseStudy: {
          overview:
            "A practice project designed to develop frontend skills through an interactive quiz experience.",

          challenge:
            "Translate a visual interface design into a responsive and interactive web application.",

          solution:
            "Develop the interface using HTML, CSS and JavaScript, with reusable visual styles and persistent theme preferences.",

          contribution: [
            "Build the initial welcome interface.",
            "Develop the subject selection layout.",
            "Organize reusable CSS styles.",
            "Implement light and dark theme switching.",
            "Persist the selected theme preference.",
          ],

          features: [
            "Welcome screen.",
            "Subject selection interface.",
            "Light and dark themes.",
            "Responsive layout.",
            "Persistent theme preference.",
          ],

          results: [
            "Implemented the initial quiz interface.",
            "Developed a persistent theme management mechanism.",
            "Improved CSS organization and frontend development practices.",
          ],

          learnings: [
            "Responsive CSS architecture.",
            "DOM manipulation.",
            "Theme state management.",
            "Browser local storage.",
          ],

          futureImprovements: [
            "Complete and validate quiz interactions.",
            "Improve accessibility.",
            "Add comprehensive application testing.",
          ],
        },
      },

      es: {
        title: "Frontend Quiz App",

        subtitle: "Aplicación educativa interactiva",

        description:
          "Proyecto educativo inspirado en un desafío de Frontend Mentor, enfocado en interfaces interactivas y gestión de temas visuales.",

        role: "Desarrollador Frontend",

        caseStudy: {
          overview:
            "Proyecto de práctica diseñado para fortalecer conocimientos frontend mediante una experiencia de cuestionarios interactivos.",

          challenge: "Transformar un diseño visual en una aplicación web responsive e interactiva.",

          solution:
            "Desarrollar la interfaz utilizando HTML, CSS y JavaScript, con estilos reutilizables y persistencia de preferencias visuales.",

          contribution: [
            "Construcción de la interfaz inicial de bienvenida.",
            "Desarrollo de la selección de categorías.",
            "Organización de estilos CSS reutilizables.",
            "Implementación del cambio entre tema claro y oscuro.",
            "Persistencia de la preferencia de tema seleccionada.",
          ],

          features: [
            "Pantalla de bienvenida.",
            "Interfaz de selección de categorías.",
            "Temas claro y oscuro.",
            "Distribución responsive.",
            "Persistencia de preferencias visuales.",
          ],

          results: [
            "Implementación de la interfaz inicial del cuestionario.",
            "Desarrollo de un mecanismo persistente de gestión de temas.",
            "Mejora de la organización CSS y prácticas frontend.",
          ],

          learnings: [
            "Arquitectura CSS responsive.",
            "Manipulación del DOM.",
            "Gestión del estado visual.",
            "Almacenamiento local del navegador.",
          ],

          futureImprovements: [
            "Completar y validar las interacciones del cuestionario.",
            "Mejorar la accesibilidad.",
            "Incorporar pruebas completas de la aplicación.",
          ],
        },
      },
    },

    images: {
      cover: {
        src: "frontend-quiz/cover.webp",

        alt: {
          en: "Frontend Quiz App user interface",
          es: "Interfaz de usuario de Frontend Quiz App",
        },
      },
    },

    visibility: {
      published: true,
      featured: false,
      order: 5,
    },
  },

  // 07. DELTRON API INTEGRATION

  {
    id: "deltron-integration",

    slug: {
      en: "deltron-api-integration",
      es: "integracion-api-deltron",
    },

    type: "professional",

    categories: ["backend", "ecommerce", "automation"],

    status: "development",

    technologies: ["wordpress", "woocommerce"],

    content: {
      en: {
        title: "Deltron API Integration",

        subtitle: "Supplier catalog & inventory integration",

        description:
          "An integration project designed to connect a technology supplier's API with an eCommerce platform.",

        role: "Integration Developer",

        caseStudy: {
          overview:
            "A supplier integration initiative intended to support a technology eCommerce business without maintaining its own physical inventory.",

          challenge:
            "Access supplier product information, pricing and inventory data while limiting the catalog to relevant products and warehouse availability.",

          solution:
            "Validate supplier API capabilities and design a controlled integration process for WooCommerce.",

          contribution: [
            "Validate API authentication.",
            "Test product catalog endpoints.",
            "Validate stock and pricing responses.",
            "Define warehouse and category filtering requirements.",
          ],

          features: [
            "API authentication validation.",
            "Supplier product data retrieval.",
            "Stock availability retrieval.",
            "Pricing data retrieval.",
          ],

          results: [
            "Successfully validated supplier API access.",
            "Retrieved product, pricing and inventory information.",
            "Defined the initial integration requirements.",
          ],

          futureImprovements: [
            "Implement automated catalog synchronization.",
            "Add inventory and pricing update workflows.",
            "Implement product image management.",
            "Develop monitoring and error handling mechanisms.",
          ],
        },
      },

      es: {
        title: "Integración API Deltron",

        subtitle: "Integración de catálogo e inventario de proveedor",

        description:
          "Proyecto de integración diseñado para conectar la API de un proveedor tecnológico con una plataforma de comercio electrónico.",

        role: "Desarrollador de integraciones",

        caseStudy: {
          overview:
            "Iniciativa de integración con proveedores orientada a un comercio electrónico tecnológico sin necesidad de mantener inventario físico propio.",

          challenge:
            "Acceder a información de productos, precios e inventario del proveedor, limitando el catálogo según categorías y disponibilidad de almacén.",

          solution:
            "Validar las capacidades de la API del proveedor y diseñar un proceso de integración controlado con WooCommerce.",

          contribution: [
            "Validación de autenticación de la API.",
            "Pruebas de endpoints del catálogo.",
            "Validación de respuestas de stock y precios.",
            "Definición de requisitos de filtrado por almacén y categoría.",
          ],

          features: [
            "Validación de autenticación API.",
            "Obtención de datos de productos.",
            "Consulta de disponibilidad de stock.",
            "Consulta de información de precios.",
          ],

          results: [
            "Validación satisfactoria del acceso a la API del proveedor.",
            "Obtención de información de productos, precios e inventario.",
            "Definición de los requisitos iniciales de integración.",
          ],

          futureImprovements: [
            "Implementar la sincronización automática del catálogo.",
            "Agregar flujos de actualización de inventario y precios.",
            "Implementar la gestión de imágenes de productos.",
            "Desarrollar mecanismos de monitoreo y gestión de errores.",
          ],
        },
      },
    },

    visibility: {
      published: false,
      featured: false,
      order: 6,
    },
  },

  // 07. BARBERSHOP MANAGEMENT SYSTEM

  {
    id: "barbershop-management",

    slug: {
      en: "barbershop-management-system",
      es: "sistema-gestion-barberias",
    },

    type: "personal",

    categories: ["full-stack", "backend"],

    status: "planned",

    technologies: ["python", "django", "postgresql"],

    content: {
      en: {
        title: "Barbershop Management System",

        subtitle: "Full stack business management application",

        description:
          "A planned web application intended to simplify the management of appointments, customers and business operations for barbershops.",

        role: "Full Stack Developer",

        caseStudy: {
          overview:
            "A planned full stack project focused on solving common operational challenges in barbershop businesses.",

          challenge:
            "Centralize business information and reduce reliance on manual appointment and customer management processes.",

          solution: "Design a web-based management application using Django and PostgreSQL.",

          contribution: [],

          features: [],

          results: [],

          architecture:
            "Proposed architecture based on Django and PostgreSQL, subject to refinement during implementation.",

          futureImprovements: [
            "Define functional and technical requirements.",
            "Implement authentication and authorization.",
            "Develop appointment management.",
            "Develop customer and service management.",
            "Implement reporting capabilities.",
            "Add automated application testing.",
          ],
        },
      },

      es: {
        title: "Sistema de gestión de barberías",

        subtitle: "Aplicación Full Stack de gestión empresarial",

        description:
          "Aplicación web planificada para simplificar la gestión de citas, clientes y operaciones comerciales de barberías.",

        role: "Desarrollador Full Stack",

        caseStudy: {
          overview:
            "Proyecto Full Stack planificado, enfocado en resolver desafíos operativos habituales en negocios de barbería.",

          challenge:
            "Centralizar la información empresarial y reducir la dependencia de procesos manuales de gestión de clientes y citas.",

          solution: "Diseñar una aplicación web de gestión utilizando Django y PostgreSQL.",

          contribution: [],

          features: [],

          results: [],

          architecture:
            "Arquitectura propuesta basada en Django y PostgreSQL, pendiente de refinamiento durante la implementación.",

          futureImprovements: [
            "Definir requisitos funcionales y técnicos.",
            "Implementar autenticación y autorización.",
            "Desarrollar la gestión de citas.",
            "Desarrollar la gestión de clientes y servicios.",
            "Implementar funcionalidades de reportes.",
            "Incorporar pruebas automatizadas.",
          ],
        },
      },
    },

    visibility: {
      published: false,
      featured: false,
      order: 7,
    },
  },
];

// PROJECT HELPER FUNCTIONS

// Return published projects sorted by display order
export function getPublishedProjects(): Project[] {
  return projects
    .filter((project) => project.visibility.published)
    .sort((a, b) => a.visibility.order - b.visibility.order);
}

// Return published featured projects
export function getFeaturedProjects(limit?: number): Project[] {
  const featuredProjects = getPublishedProjects().filter((project) => project.visibility.featured);

  return limit === undefined ? featuredProjects : featuredProjects.slice(0, Math.max(0, limit));
}

// Find a published project by its internal ID.
export function getProjectById(id: string): Project | undefined {
  return getPublishedProjects().find((project) => project.id === id);
}

// Find a published project by its localized slug.
export function getProjectBySlug(slug: string, locale: Locale): Project | undefined {
  return getPublishedProjects().find((project) => project.slug[locale] === slug);
}

//Return published projects matching a category.
export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getPublishedProjects().filter((project) => project.categories.includes(category));
}

// Return unique categories from published projects.
export function getAvailableProjectCategories(): ProjectCategory[] {
  const categories = getPublishedProjects().flatMap((project) => project.categories);

  return [...new Set(categories)];
}

// Generate the localized project catalog URL.
export function getProjectsPath(locale: Locale): string {
  return locale === "es" ? "/es/proyectos/" : "/projects/";
}

// Generate a localized project detail URL.
export function getProjectPath(project: Project, locale: Locale): string {
  const basePath = getProjectsPath(locale);

  return `${basePath}${project.slug[locale]}/`;
}

//Return related published projects ranked by
// the number of shared categories.
export function getRelatedProjects(project: Project, limit = 3): Project[] {
  return getPublishedProjects()
    .filter(
      (item) =>
        item.id !== project.id &&
        item.categories.some((category) => project.categories.includes(category)),
    )
    .map((item) => ({
      project: item,

      score: item.categories.filter((category) => project.categories.includes(category)).length,
    }))
    .sort((a, b) => b.score - a.score || a.project.visibility.order - b.project.visibility.order)
    .slice(0, Math.max(0, limit))
    .map((item) => item.project);
}

// CASE STUDY SECTIONS

export function getCaseStudySections(project: Project, locale: Locale) {
  const study = project.content[locale].caseStudy;
  const labels = projectsContent[locale].labels;

  const sections = [
    {
      id: "overview",
      title: labels.overview,
      content: study.overview,
    },
    {
      id: "challenge",
      title: labels.challenge,
      content: study.challenge,
    },
    {
      id: "solution",
      title: labels.solution,
      content: study.solution,
    },
    {
      id: "contribution",
      title: labels.contribution,
      content: study.contribution,
    },
    {
      id: "architecture",
      title: labels.architecture,
      content: study.architecture,
    },
    {
      id: "features",
      title: labels.features,
      content: study.features,
    },
    {
      id: "results",
      title: labels.results,
      content: study.results,
    },
    {
      id: "learnings",
      title: labels.learnings,
      content: study.learnings,
    },
    {
      id: "future-improvements",
      title: labels.futureImprovements,
      content: study.futureImprovements,
    },
  ];

  return sections.filter((section) => {
    const { content } = section;

    if (typeof content === "string") {
      return content.trim().length > 0;
    }

    return Array.isArray(content) && content.length > 0;
  });
}
