export const technologies = {
  // FRONTEND DEVELOPMENT

  react: {
    name: "React",
    icon: "devicon:react",
    color: "#61DAFB",
  },

  typescript: {
    name: "TypeScript",
    icon: "devicon:typescript",
    color: "#3178C6",
  },

  javascript: {
    name: "JavaScript",
    icon: "devicon:javascript",
    color: "#F7DF1E",
  },

  html: {
    name: "HTML5",
    icon: "devicon:html5",
    color: "#E34F26",
  },

  css: {
    name: "CSS3",
    icon: "devicon:css3",
    color: "#1572B6",
  },

  tailwindcss: {
    name: "Tailwind CSS",
    icon: "devicon:tailwindcss",
    color: "#38BDF8",
  },

  astro: {
    name: "Astro",
    icon: "devicon:astro",
    color: "#FF5D01",
  },

  // BACKEND & DATABASES

  python: {
    name: "Python",
    icon: "devicon:python",
    color: "#3776AB",
  },

  django: {
    name: "Django",
    icon: "simple-icons:django",
    color: "#44B78B",
  },

  postgresql: {
    name: "PostgreSQL",
    icon: "devicon:postgresql",
    color: "#4169E1",
  },

  supabase: {
    name: "Supabase",
    icon: "devicon:supabase",
    color: "#3ECF8E",
  },

  restapi: {
    name: "REST APIs",
    icon: "mdi:api",
    color: "#60A5FA",
  },

  // ECOMMERCE & CMS

  shopify: {
    name: "Shopify",
    icon: "mdi:shopify",
    color: "#95BF47",
  },

  liquid: {
    name: "Liquid",
    icon: "mdi:code-braces",
    color: "#95BF47",
  },

  wordpress: {
    name: "WordPress",
    icon: "devicon:wordpress",
    color: "#21759B",
  },

  woocommerce: {
    name: "WooCommerce",
    icon: "mdi:cart-outline",
    color: "#96588A",
  },

  elementor: {
    name: "Elementor",
    icon: "mdi:page-layout-body",
    color: "#D946EF",
  },

  // DEVELOPMENT TOOLS & WORKFLOW

  git: {
    name: "Git",
    icon: "devicon:git",
    color: "#F05032",
  },

  github: {
    name: "GitHub",
    icon: "mdi:github",
    color: "#FAFAFA",
  },

  vscode: {
    name: "VS Code",
    icon: "devicon:vscode",
    color: "#007ACC",
  },

  figma: {
    name: "Figma",
    icon: "devicon:figma",
    color: "#A259FF",
  },

  vite: {
    name: "Vite",
    icon: "devicon:vitejs",
    color: "#A855F7",
  },

  pnpm: {
    name: "pnpm",
    icon: "devicon:pnpm",
    color: "#F9AD00",
  },

  // AUTOMATION & ARTIFICIAL INTELLIGENCE

  openai: {
    name: "OpenAI",
    icon: "mdi:brain",
    color: "#FAFAFA",
  },

  codex: {
    name: "Codex",
    icon: "mdi:console",
    color: "#60A5FA",
  },

  shopifyflow: {
    name: "Shopify Flow",
    icon: "mdi:source-branch",
    color: "#95BF47",
  },

  // ANALYTICS & DIGITAL MARKETING

  googleanalytics: {
    name: "Google Analytics",
    icon: "mdi:google-analytics",
    color: "#F9AB00",
  },

  googlesearchconsole: {
    name: "Google Search Console",
    icon: "mdi:magnify",
    color: "#4285F4",
  },

  metapixel: {
    name: "Meta Pixel",
    icon: "mdi:chart-timeline-variant",
    color: "#0866FF",
  },

  seo: {
    name: "SEO",
    icon: "mdi:search-web",
    color: "#22C55E",
  },
} as const;

// Automatically infer valid technology identifiers.
export type TechnologyId = keyof typeof technologies;
