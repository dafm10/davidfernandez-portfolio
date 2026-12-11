export const technologies = {
  astro: {
    name: "Astro",
    icon: "devicon:astro",
  },

  react: {
    name: "React",
    icon: "devicon:react",
  },

  typescript: {
    name: "TypeScript",
    icon: "devicon:typescript",
  },

  javascript: {
    name: "JavaScript",
    icon: "devicon:javascript",
  },

  html: {
    name: "HTML5",
    icon: "devicon:html5",
  },

  css: {
    name: "CSS3",
    icon: "devicon:css3",
  },

  tailwind: {
    name: "Tailwind CSS",
    icon: "devicon:tailwindcss",
  },

  python: {
    name: "Python",
    icon: "devicon:python",
  },

  django: {
    name: "Django",
    icon: "devicon-plain:django",
  },

  postgresql: {
    name: "PostgreSQL",
    icon: "devicon:postgresql",
  },

  wordpress: {
    name: "WordPress",
    icon: "devicon:wordpress",
  },

  shopify: {
    name: "Shopify",
    icon: "mdi:shopping",
  },

  git: {
    name: "Git",
    icon: "devicon:git",
  },

  github: {
    name: "GitHub",
    icon: "mdi:github",
  },

  figma: {
    name: "Figma",
    icon: "devicon:figma",
  },

  flutter: {
    name: "Flutter",
    icon: "devicon:flutter",
  },

  dart: {
    name: "Dart",
    icon: "devicon:dart",
  },

  vite: {
    name: "Vite",
    icon: "devicon:vitejs",
  },

  pnpm: {
    name: "pnpm",
    icon: "devicon:pnpm",
  },

  docker: {
    name: "Docker",
    icon: "devicon:docker",
  },

  vscode: {
    name: "VS Code",
    icon: "devicon:vscode",
  },

  elementor: {
    name: "Elementor",
    icon: "mdi:page-layout-body",
  },

  liquid: {
    name: "Liquid",
    icon: "mdi:code-braces",
  },

  woocommerce: {
    name: "WooCommerce",
    icon: "mdi:cart-outline",
  },
} as const;

export type TechnologyId = keyof typeof technologies;

// as const y keyof typeof => TypeScript podrá identificar automáticamente las tecnologías disponibles.
