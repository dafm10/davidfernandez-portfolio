import { siteConfig } from "@data/site";
import { contactNavigation } from "@data/navigation";
import type { Locale } from "@data/navigation";
import type {
  ContactMethod,
  ContactMethodId,
  ContactAvailability,
  ContactAvailabilityStatus,
  ContactPageContent,
  ContactSubject,
  ContactFormValues,
  ContactFormErrors,
} from "@models/contact";

// FORM CONFIGURATION

export const contactFormConfig = {
  limits: {
    nameMin: 2,
    nameMax: 100,

    emailMax: 254,

    companyMax: 150,

    messageMin: 20,
    messageMax: 3000,
  },

  honeypot: "website",

  timeout: 30000,
} as const;

// Contact service configuration
export const contactServiceConfig = {
  enabled: import.meta.env.PUBLIC_CONTACT_FORM_ENABLED === "true",
  endpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? "",
  turnstile: {
    siteKey: import.meta.env.PUBLIC_TURNSTILE_SITE_KEY ?? "",
  },
} as const;

// PROFESSIONAL AVAILABILITY

export const contactAvailability: ContactAvailability = {
  status: siteConfig.availableForWork ? "available" : "unavailable",

  preferredWorkModes: ["remote"],

  employmentTypes: ["full-time", "contract", "freelance"],

  openToRelocation: false,

  timezone: siteConfig.timezone,

  utcOffset: siteConfig.utcOffset,
};

// CONTACT METHODS

export const contactMethods: ContactMethod[] = [
  // EMAIL

  {
    id: "email",

    type: "email",

    icon: "mdi:email-outline",

    color: "#60A5FA",

    href: `mailto:${siteConfig.email}`,

    content: {
      en: {
        label: "Email",

        value: siteConfig.email,

        description:
          "The best way to contact me about professional opportunities and collaborations.",

        action: "Send an email",
      },

      es: {
        label: "Correo electrónico",

        value: siteConfig.email,

        description:
          "La mejor manera de contactarme para oportunidades y colaboraciones profesionales.",

        action: "Enviar correo",
      },
    },

    featured: true,
    published: true,
    order: 1,
  },

  // LINKEDIN

  {
    id: "linkedin",

    type: "external",

    icon: "mdi:linkedin",

    color: "#0A66C2",

    href: siteConfig.social.linkedin,

    content: {
      en: {
        label: "LinkedIn",

        value: "pfernandzm",

        description: "Connect with me and explore my professional background and experience.",

        action: "Connect on LinkedIn",
      },

      es: {
        label: "LinkedIn",

        value: "pfernandzm",

        description: "Conecta conmigo y conoce mi trayectoria y experiencia profesional.",

        action: "Conectar en LinkedIn",
      },
    },

    featured: true,
    published: true,
    order: 2,
  },

  // GITHUB

  {
    id: "github",

    type: "external",

    icon: "mdi:github",

    color: "#D4D4D8",

    href: siteConfig.social.github,

    content: {
      en: {
        label: "GitHub",

        value: "dafm10",

        description: "Explore my projects, repositories and software development work.",

        action: "Explore GitHub",
      },

      es: {
        label: "GitHub",

        value: "dafm10",

        description: "Explora mis proyectos, repositorios y trabajos de desarrollo de software.",

        action: "Explorar GitHub",
      },
    },

    featured: true,
    published: true,
    order: 3,
  },

  // LOCATION

  {
    id: "location",

    type: "information",

    icon: "mdi:map-marker-outline",

    color: "#34D399",

    content: {
      en: {
        label: "Location",

        value: "Peru",

        description: "Based in Peru and open to working with international teams.",
      },

      es: {
        label: "Ubicación",

        value: "Perú",

        description: "Ubicado en Perú y abierto a trabajar con equipos internacionales.",
      },
    },

    featured: false,
    published: true,
    order: 4,
  },

  // TIMEZONE

  {
    id: "timezone",

    type: "information",

    icon: "mdi:clock-outline",

    color: "#A78BFA",

    content: {
      en: {
        label: "Timezone",

        value: siteConfig.utcOffset,

        description: "Peru Standard Time — America/Lima.",
      },

      es: {
        label: "Zona horaria",

        value: siteConfig.utcOffset,

        description: "Hora estándar de Perú — America/Lima.",
      },
    },

    featured: false,
    published: true,
    order: 5,
  },
];

// LOCALIZED PAGE CONTENT

export const contactContent = {
  // ENGLISH

  en: {
    page: {
      title: "Contact",

      description:
        "Get in touch with David Fernández for remote job opportunities, software development projects, technology consulting and professional collaborations.",

      heading: {
        eyebrow: "Contact",

        title: "Let's build something meaningful.",

        description:
          "I'm open to remote opportunities, professional collaborations and challenging technology projects. Let's connect and explore how we can create value together.",
      },
    },

    home: {
      eyebrow: "Let's connect",

      title: "Have an opportunity in mind?",

      description:
        "Whether you're looking for a developer, an eCommerce specialist or an IT solutions consultant, I'd love to hear about your opportunity.",

      viewAll: "Get in touch",
    },

    information: {
      eyebrow: "Contact information",

      title: "Let's stay connected.",

      description: "Choose the communication channel that works best for you.",

      groups: {
        communication: "Communication channels",
        professional: "Professional information",
      },

      empty: "No contact information is currently available.",
    },

    availability: {
      title: "Professional availability",

      description:
        "Open to opportunities where technology, business experience and continuous learning can make a meaningful impact.",

      statuses: {
        available: "Available for new opportunities",

        limited: "Limited availability",

        unavailable: "Currently unavailable",
      },

      labels: {
        workMode: "Preferred work mode",

        employmentType: "Employment type",

        timezone: "Timezone",

        relocation: "Open to relocation",
      },

      workModes: {
        remote: "Remote",

        hybrid: "Hybrid",

        onsite: "On-site",
      },

      employmentTypes: {
        "full-time": "Full-time",

        "part-time": "Part-time",

        contract: "Contract",

        freelance: "Freelance",
      },

      relocation: {
        available: "Open to relocation",

        unavailable: "Not currently considering relocation",
      },
    },

    form: {
      eyebrow: "Send a message",

      title: "Tell me about your opportunity.",

      description:
        "Complete the form below with your contact information and a brief description of your opportunity or project.",

      fields: {
        name: {
          label: "Full name",

          placeholder: "John Smith",
        },

        email: {
          label: "Email address",

          placeholder: "john@company.com",
        },

        company: {
          label: "Company (optional)",

          placeholder: "Company name",
        },

        subject: {
          label: "Subject",

          placeholder: "Select a reason for contacting me",
        },

        message: {
          label: "Your message",

          placeholder: "Tell me about your opportunity, project or collaboration...",

          help: "Between 20 and 3000 characters.",
        },
      },

      subjects: {
        "job-opportunity": "Job opportunity",

        "freelance-project": "Freelance project",

        "professional-collaboration": "Professional collaboration",

        "technology-consulting": "Technology consulting",

        other: "Other inquiries",
      },

      actions: {
        submit: "Send message",

        submitting: "Sending message...",

        reset: "Send another message",
      },

      validation: {
        required: "This field is required.",

        invalidEmail: "Please enter a valid email address.",

        invalidSubject: "Please select a valid subject.",

        nameTooShort: "Please enter at least 2 characters.",

        messageTooShort: "Please enter at least 20 characters.",

        messageTooLong: "Your message cannot exceed 3000 characters.",
      },

      messages: {
        success: "Your message has been submitted successfully. Thank you for getting in touch.",

        error: "Your message could not be submitted. Please try again.",

        networkError: "A connection error occurred. Please check your connection and try again.",

        unavailable:
          "The contact form is currently unavailable. Please contact me directly by email.",
      },

      privacy: "Your contact information is used to respond to your inquiry.",

      requiredFields: "* Required fields",

      security: {
        title: "Security verification",
        description: "Protected against automated and fraudulent submissions.",
        loading: "Loading security verification...",
        verified: "Security verification completed.",
        expired: "Security verification expired. Please try again.",
        error: "Security verification failed.",
        required: "Please complete the security verification.",
        retry: "Retry verification",
        unavailable: "Security verification is currently unavailable.",
      },

      apiErrors: {
        badRequest: "The request could not be processed.",
        forbidden: "Security verification failed. Please try again.",
        validation: "Please review the form fields.",
        rateLimit: "Too many requests. Please try again later.",
        serverError: "Unable to send your message. Please try again later.",
        timeout: "The request timed out. Please try again.",
      },
    },

    actions: {
      sendEmail: "Send email",

      copyEmail: "Copy email address",

      emailCopied: "Email address copied",

      connect: "Connect with me",

      viewProfile: "View profile",

      viewResume: "View resume",

      getInTouch: "Get in touch",
    },
  },

  // SPANISH

  es: {
    page: {
      title: "Contacto",

      description:
        "Contacta con David Fernández para oportunidades laborales remotas, proyectos de desarrollo de software, consultoría tecnológica y colaboraciones profesionales.",

      heading: {
        eyebrow: "Contacto",

        title: "Construyamos algo que genere valor.",

        description:
          "Estoy abierto a oportunidades remotas, colaboraciones profesionales y proyectos tecnológicos desafiantes. Conectemos y exploremos cómo podemos generar valor juntos.",
      },
    },

    home: {
      eyebrow: "Conectemos",

      title: "¿Tienes una oportunidad en mente?",

      description:
        "Si buscas un desarrollador, un especialista en eCommerce o un consultor de soluciones TI, me gustaría conocer tu oportunidad.",

      viewAll: "Contáctame",
    },

    information: {
      eyebrow: "Información de contacto",

      title: "Mantengámonos conectados.",

      description: "Elige el canal de comunicación que mejor se adapte a tus necesidades.",

      groups: {
        communication: "Canales de comunicación",
        professional: "Información profesional",
      },

      empty: "Actualmente no hay información de contacto disponible.",
    },

    availability: {
      title: "Disponibilidad profesional",

      description:
        "Abierto a oportunidades donde la tecnología, la experiencia empresarial y el aprendizaje continuo puedan generar un impacto positivo.",

      statuses: {
        available: "Disponible para nuevas oportunidades",

        limited: "Disponibilidad limitada",

        unavailable: "Actualmente no disponible",
      },

      labels: {
        workMode: "Modalidad de trabajo preferida",

        employmentType: "Tipo de contratación",

        timezone: "Zona horaria",

        relocation: "Disponibilidad para reubicación",
      },

      workModes: {
        remote: "Remoto",

        hybrid: "Híbrido",

        onsite: "Presencial",
      },

      employmentTypes: {
        "full-time": "Tiempo completo",

        "part-time": "Tiempo parcial",

        contract: "Por contrato",

        freelance: "Freelance",
      },

      relocation: {
        available: "Disponible para reubicación",

        unavailable: "Actualmente no considero una reubicación",
      },
    },

    form: {
      eyebrow: "Enviar un mensaje",

      title: "Cuéntame sobre tu oportunidad.",

      description:
        "Completa el siguiente formulario con tus datos de contacto y una breve descripción de tu oportunidad o proyecto.",

      fields: {
        name: {
          label: "Nombre completo",

          placeholder: "Juan Pérez",
        },

        email: {
          label: "Correo electrónico",

          placeholder: "juan@empresa.com",
        },

        company: {
          label: "Empresa (opcional)",

          placeholder: "Nombre de la empresa",
        },

        subject: {
          label: "Asunto",

          placeholder: "Selecciona un motivo de contacto",
        },

        message: {
          label: "Tu mensaje",

          placeholder: "Cuéntame sobre tu oportunidad, proyecto o colaboración...",

          help: "Entre 20 y 3000 caracteres.",
        },
      },

      subjects: {
        "job-opportunity": "Oportunidad laboral",

        "freelance-project": "Proyecto freelance",

        "professional-collaboration": "Colaboración profesional",

        "technology-consulting": "Consultoría tecnológica",

        other: "Otras consultas",
      },

      actions: {
        submit: "Enviar mensaje",

        submitting: "Enviando mensaje...",

        reset: "Enviar otro mensaje",
      },

      validation: {
        required: "Este campo es obligatorio.",

        invalidEmail: "Introduce un correo electrónico válido.",

        invalidSubject: "Selecciona un asunto válido.",

        nameTooShort: "Introduce al menos 2 caracteres.",

        messageTooShort: "Introduce al menos 20 caracteres.",

        messageTooLong: "Tu mensaje no puede superar los 3000 caracteres.",
      },

      messages: {
        success: "Tu mensaje se ha enviado correctamente. Gracias por ponerte en contacto conmigo.",

        error: "No se pudo enviar tu mensaje. Inténtalo nuevamente.",

        networkError:
          "Se produjo un error de conexión. Comprueba tu conexión e inténtalo nuevamente.",

        unavailable:
          "El formulario de contacto no está disponible actualmente. Puedes contactarme directamente por correo electrónico.",
      },

      privacy: "Tus datos de contacto se utilizan para responder a tu consulta.",

      requiredFields: "* Campos obligatorios",

      security: {
        title: "Verificación de seguridad",
        description: "Protegido contra envíos automatizados y fraudulentos.",
        loading: "Cargando verificación de seguridad...",
        verified: "Verificación de seguridad completada.",
        expired: "La verificación ha expirado. Inténtalo nuevamente.",
        error: "La verificación de seguridad ha fallado.",
        required: "Completa la verificación de seguridad.",
        retry: "Reintentar verificación",
        unavailable: "La verificación de seguridad no está disponible.",
      },

      apiErrors: {
        badRequest: "No se pudo procesar la solicitud.",
        forbidden: "La verificación de seguridad ha fallado. Inténtalo nuevamente.",
        validation: "Revisa los campos del formulario.",
        rateLimit: "Demasiadas solicitudes. Inténtalo más tarde.",
        serverError: "No se pudo enviar tu mensaje. Inténtalo más tarde.",
        timeout: "La solicitud excedió el tiempo de espera. Inténtalo nuevamente.",
      },
    },

    actions: {
      sendEmail: "Enviar correo",

      copyEmail: "Copiar correo electrónico",

      emailCopied: "Correo electrónico copiado",

      connect: "Conecta conmigo",

      viewProfile: "Ver perfil",

      viewResume: "Ver currículum",

      getInTouch: "Contáctame",
    },
  },
} satisfies Record<Locale, ContactPageContent>;

// CONTACT METHOD HELPERS

export function getPublishedContactMethods(): ContactMethod[] {
  return contactMethods.filter((method) => method.published).sort((a, b) => a.order - b.order);
}

export function getFeaturedContactMethods(limit?: number): ContactMethod[] {
  const methods = getPublishedContactMethods().filter((method) => method.featured);

  return limit === undefined ? methods : methods.slice(0, limit);
}

export function getContactMethodById(id: ContactMethodId): ContactMethod | undefined {
  return getPublishedContactMethods().find((method) => method.id === id);
}

export function getActionableContactMethods(): ContactMethod[] {
  return getPublishedContactMethods().filter(
    (method) => method.type !== "information" && Boolean(method.href),
  );
}

export function getInformationalContactMethods(): ContactMethod[] {
  return getPublishedContactMethods().filter((method) => method.type === "information");
}

export function getContactMethodCount(): number {
  return getPublishedContactMethods().length;
}

// LOCALIZATION HELPERS

export function getContactContent(locale: Locale): ContactPageContent {
  return contactContent[locale];
}

export function getContactPath(locale: Locale): string {
  return contactNavigation.href[locale];
}

// AVAILABILITY HELPERS

export function getContactAvailability(): ContactAvailability {
  return contactAvailability;
}

export function getContactAvailabilityStatus(): ContactAvailabilityStatus {
  return contactAvailability.status;
}

export function isAvailableForContact(): boolean {
  return contactAvailability.status !== "unavailable";
}

export function getContactAvailabilityLabel(locale: Locale): string {
  return contactContent[locale].availability.statuses[contactAvailability.status];
}

// FORM HELPERS

export function getContactSubjects(): ContactSubject[] {
  return [
    "job-opportunity",
    "freelance-project",
    "professional-collaboration",
    "technology-consulting",
    "other",
  ];
}

export function getContactSubjectOptions(locale: Locale): {
  value: ContactSubject;
  label: string;
}[] {
  return getContactSubjects().map((subject) => ({
    value: subject,

    label: contactContent[locale].form.subjects[subject],
  }));
}

export function isValidContactSubject(value: string): value is ContactSubject {
  return getContactSubjects().some((subject) => subject === value);
}

export function getDefaultContactFormValues(): ContactFormValues {
  return {
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  };
}

// FORM VALIDATION

export function validateContactForm(
  values: ContactFormValues,
  locale: Locale = "en",
): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const t = contactContent[locale].form.validation;

  const limits = contactFormConfig.limits;

  const name = values.name.trim();

  const email = values.email.trim();

  const company = values.company.trim();

  const message = values.message.trim();

  const tooLong =
    locale === "es"
      ? "El contenido supera la longitud permitida."
      : "The content exceeds the allowed length.";

  // Name

  if (!name) {
    errors.name = t.required;
  } else if (name.length < limits.nameMin) {
    errors.name = t.nameTooShort;
  } else if (name.length > limits.nameMax) {
    errors.name = tooLong;
  }

  // Email

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!email) {
    errors.email = t.required;
  } else if (email.length > limits.emailMax || !emailPattern.test(email)) {
    errors.email = t.invalidEmail;
  }

  // Company

  if (company.length > limits.companyMax) {
    errors.company = tooLong;
  }

  // Subject

  if (!values.subject) {
    errors.subject = t.required;
  } else if (!isValidContactSubject(values.subject)) {
    errors.subject = t.invalidSubject;
  }

  // Message

  if (!message) {
    errors.message = t.required;
  } else if (message.length < limits.messageMin) {
    errors.message = t.messageTooShort;
  } else if (message.length > limits.messageMax) {
    errors.message = t.messageTooLong;
  }

  return errors;
}
