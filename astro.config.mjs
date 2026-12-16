// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://davidfernandez.si",

  output: "static",

  vite: {
    plugins: [tailwindcss()],
    server: {
      proxy: {
        "/api": {
          target: "http://127.0.0.1:8080",
          changeOrigin: false,
        },
      },
    },
  },

  integrations: [
    react(),
    mdx(),
    icon(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, "") || "/";

        const excludedPaths = ["/design-system", "/404", "/404.html"];

        return !excludedPaths.includes(pathname);
      },

      serialize: (item) => {
        const url = new URL(item.url);

        url.pathname = `${url.pathname.replace(/\/+$/, "")}/`;

        return {
          ...item,
          url: url.href,
        };
      },
    }),
  ],

  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
