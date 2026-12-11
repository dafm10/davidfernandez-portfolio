export const siteConfig = {
  name: "David Fernández",
  brand: "df.",
  domain: "davidfernandez.si",
  url: "https://davidfernandez.si",
  email: "hola@davidfernandez.si",

  role: "Full Stack Developer",

  location: "Peru",
  timezone: "America/Lima",
  utcOffset: "UTC−5",

  social: {
    github: "https://github.com/dafm10",
    linkedin: "https://www.linkedin.com/in/pfernandzm/",
  },

  availableForWork: true,

  profile: {
    en: {
      role: "Full Stack Developer",
      description: "Full Stack Developer, eCommerce Specialist & IT Solutions Consultant.",
      location: "Peru",
    },

    es: {
      role: "Desarrollador Full Stack",
      description:
        "Desarrollador Full Stack, especialista en eCommerce y consultor de soluciones TI.",
      location: "Perú",
    },
  },
} as const;
