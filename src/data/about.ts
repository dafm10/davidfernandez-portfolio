
import type { Locale } from "@data/navigation";

export type AboutExpertiseId =
  | "development"
  | "ecommerce"
  | "business";

interface AboutExpertise {
  id: AboutExpertiseId;
  title: string;
  description: string;
  technologies: string[];
}

interface AboutContent {
  heading: {
    eyebrow: string;
    title: string;
    description: string;
  };

  introduction: {
    title: string;
    paragraphs: string[];
  };

  experience: {
    value: string;
    label: string;
  };

  expertise: AboutExpertise[];

  visual: {
    imageAlt: string;
    imagePlaceholder: string;
  };

  actions: {
    about: string;
    resume: string;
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

    narrative: string[];
  };

  cta: {
    title: string;
    description: string;
    availability: string;
    unavailable: string;
  };
}

export const aboutContent = {
  en: {
    heading: {
      eyebrow: "01 — About me",

      title: "More than just code.",

      description:
        "Combining technology, business experience and modern software development.",
    },

    introduction: {
      title: "Where business meets technology.",

      paragraphs: [
        "I'm David Fernández, a Full Stack Developer with over 15 years of professional experience in technology, business and digital commerce.",

        "My background allows me to approach software development from both a technical and business perspective, turning real-world challenges into practical digital solutions.",
      ],
    },

    experience: {
      value: "15+",
      label: "Years of professional experience",
    },

    expertise: [
      {
        id: "development",

        title: "Full Stack Development",

        description:
          "Building modern web applications, responsive interfaces and API integrations.",

        technologies: [
          "React",
          "TypeScript",
          "Python",
          "Django",
          "PostgreSQL",
        ],
      },

      {
        id: "ecommerce",

        title: "eCommerce & Shopify",

        description:
          "Developing and optimizing online stores, integrations and automated business processes.",

        technologies: [
          "Shopify",
          "Liquid",
          "JavaScript",
          "REST APIs",
        ],
      },

      {
        id: "business",

        title: "Business & IT Solutions",

        description:
          "Connecting technology with business objectives through practical, customer-focused digital solutions.",

        technologies: [
          "IT Consulting",
          "Process Optimization",
          "Digital Strategy",
        ],
      },
    ],

    visual: {
      imageAlt: "Professional portrait of David Fernández",

      imagePlaceholder: "Professional portrait",
    },

    actions: {
      about: "More about me",
      resume: "View resume",
      contact: "Let's connect",
    },

    page: {
      title: "About me",

      description:
        "Learn more about David Fernández, his professional journey, technical background and business-oriented approach to software development.",

      heading: {
        eyebrow: "About me",

        title: "My journey beyond the code.",

        description:
          "Technology, entrepreneurship and continuous learning.",
      },

      narrative: [
        "My professional journey began in information technology, technical support and corporate sales, where I developed a strong understanding of how technology supports business operations.",

        "Through my experience in business management and eCommerce, I gained hands-on knowledge of digital platforms, customer experience, process optimization and technology integration.",

        "I later expanded my technical background into modern full stack development, working with technologies such as React, TypeScript, Python, Django and PostgreSQL.",

        "Today, I combine my business experience with software development to build digital solutions focused on usability, efficiency and real business value.",

        "I am interested in collaborating with remote teams, contributing to meaningful projects and continuously improving my technical and professional skills.",
      ],
    },

    cta: {
      title: "Let's build something together.",

      description:
        "Open to new challenges, remote collaboration and projects that create meaningful business value.",

      availability: "Available for remote opportunities",

      unavailable: "Currently unavailable",
    },
  },

  es: {
    heading: {
      eyebrow: "01 — Sobre mí",

      title: "Más que solo código.",

      description:
        "Combinando tecnología, experiencia empresarial y desarrollo de software moderno.",
    },

    introduction: {
      title: "Donde los negocios se encuentran con la tecnología.",

      paragraphs: [
        "Soy David Fernández, desarrollador Full Stack con más de 15 años de experiencia profesional en tecnología, negocios y comercio digital.",

        "Mi trayectoria me permite abordar el desarrollo de software desde una perspectiva técnica y empresarial, transformando desafíos reales en soluciones digitales prácticas.",
      ],
    },

    experience: {
      value: "15+",
      label: "Años de experiencia profesional",
    },

    expertise: [
      {
        id: "development",

        title: "Desarrollo Full Stack",

        description:
          "Desarrollo de aplicaciones web modernas, interfaces adaptables e integración de APIs.",

        technologies: [
          "React",
          "TypeScript",
          "Python",
          "Django",
          "PostgreSQL",
        ],
      },

      {
        id: "ecommerce",

        title: "eCommerce y Shopify",

        description:
          "Desarrollo y optimización de tiendas virtuales, integraciones y automatización de procesos empresariales.",

        technologies: [
          "Shopify",
          "Liquid",
          "JavaScript",
          "REST APIs",
        ],
      },

      {
        id: "business",

        title: "Negocios y soluciones TI",

        description:
          "Conecto la tecnología con los objetivos empresariales mediante soluciones digitales prácticas y orientadas al cliente.",

        technologies: [
          "Consultoría TI",
          "Optimización de procesos",
          "Estrategia digital",
        ],
      },
    ],

    visual: {
      imageAlt: "Retrato profesional de David Fernández",

      imagePlaceholder: "Fotografía profesional",
    },

    actions: {
      about: "Conoce más sobre mí",
      resume: "Ver currículum",
      contact: "Conversemos",
    },

    page: {
      title: "Sobre mí",

      description:
        "Conoce a David Fernández, su trayectoria profesional, formación tecnológica y enfoque empresarial aplicado al desarrollo de software.",

      heading: {
        eyebrow: "Sobre mí",

        title: "Mi trayectoria más allá del código.",

        description:
          "Tecnología, emprendimiento y aprendizaje continuo.",
      },

      narrative: [
        "Mi trayectoria profesional comenzó en el sector de tecnologías de la información, soporte técnico y ventas corporativas, donde desarrollé una sólida comprensión de cómo la tecnología contribuye a las operaciones empresariales.",

        "A través de mi experiencia en gestión empresarial y comercio electrónico, adquirí conocimientos prácticos sobre plataformas digitales, experiencia del cliente, optimización de procesos e integración tecnológica.",

        "Posteriormente, amplié mi formación técnica hacia el desarrollo Full Stack moderno, trabajando con tecnologías como React, TypeScript, Python, Django y PostgreSQL.",

        "Actualmente, combino mi experiencia empresarial con el desarrollo de software para construir soluciones digitales enfocadas en la usabilidad, la eficiencia y la generación de valor para los negocios.",

        "Me interesa colaborar con equipos remotos, contribuir a proyectos que generen impacto y continuar fortaleciendo mis capacidades técnicas y profesionales.",
      ],
    },
    cta: {
      title: "Construyamos algo juntos.",

      description:
        "Abierto a nuevos desafíos, colaboración remota y proyectos que generen valor para los negocios.",

      availability: "Disponible para trabajo remoto",

      unavailable: "Actualmente no disponible",
    },
  },
} satisfies Record<Locale, AboutContent>;
