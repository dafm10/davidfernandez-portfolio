export type Locale = "en" | "es";

export interface NavigationItem {
  id: string;
  label: Record<Locale, string>;
  href: Record<Locale, string>;
}

// Keep trailing slashes consistent with canonical URLs and sitemap entries.
export const navigation: NavigationItem[] = [
  {
    id: "home",
    label: {
      en: "Home",
      es: "Inicio",
    },
    href: {
      en: "/",
      es: "/es/",
    },
  },
  {
    id: "about",
    label: {
      en: "About",
      es: "Sobre mí",
    },
    href: {
      en: "/about/",
      es: "/es/sobre-mi/",
    },
  },
  {
    id: "projects",
    label: {
      en: "Projects",
      es: "Proyectos",
    },
    href: {
      en: "/projects/",
      es: "/es/proyectos/",
    },
  },
  {
    id: "experience",
    label: {
      en: "Experience",
      es: "Experiencia",
    },
    href: {
      en: "/experience/",
      es: "/es/experiencia/",
    },
  },
  {
    id: "resume",
    label: {
      en: "Resume",
      es: "Curriculum",
    },
    href: {
      en: "/resume/",
      es: "/es/curriculum/",
    },
  },
];

export const contactNavigation: NavigationItem = {
  id: "contact",
  label: {
    en: "Contact",
    es: "Contacto",
  },
  href: {
    en: "/contact/",
    es: "/es/contacto/",
  },
};

export const languages = {
  en: {
    label: "English",
    shortLabel: "EN",
  },
  es: {
    label: "Español",
    shortLabel: "ES",
  },
} as const;
