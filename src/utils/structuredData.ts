import { getSeoDefaults } from "@data/seo";

import type { SeoLocale, SeoSchemaType } from "../types/seo";

interface StructuredDataOptions {
  site: URL;
  canonicalUrl: string;
  locale: SeoLocale;
  title: string;
  description: string;
  schemaType?: SeoSchemaType;
}

// Generate structured data for the portfolio
export function getStructuredData({
  site,
  canonicalUrl,
  locale,
  title,
  description,
  schemaType = "WebPage",
}: StructuredDataOptions) {
  const defaults = getSeoDefaults(locale);
  const siteUrl = site.href;
  const personId = new URL("#person", site).href;
  const websiteId = new URL("#website", site).href;
  const webpageId = `${canonicalUrl}#webpage`;
  const projectId = `${canonicalUrl}#project`;

  const jobTitle = locale === "en" ? "Full Stack Developer" : "Desarrollador Full Stack";

  // Personal identity
  const person = {
    "@type": "Person",
    "@id": personId,
    name: defaults.siteName,
    url: siteUrl,
    jobTitle,
    description: defaults.description,

    sameAs: ["https://github.com/dafm10", "https://www.linkedin.com/in/pfernandzm/"],

    knowsAbout: [
      "Web Development",
      "Full Stack Development",
      "React",
      "TypeScript",
      "JavaScript",
      "Astro",
      "Python",
      "Django",
      "PostgreSQL",
      "REST APIs",
      "Shopify",
      "WordPress",
      "eCommerce",
      "IT Consulting",
    ],
  };

  // Portfolio website
  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    name: defaults.siteName,
    url: siteUrl,
    inLanguage: ["en", "es"],

    publisher: {
      "@id": personId,
    },
  };

  // Current page
  const webpage = {
    "@type": schemaType === "ProfilePage" ? "ProfilePage" : "WebPage",

    "@id": webpageId,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage: locale,

    isPartOf: {
      "@id": websiteId,
    },

    ...(schemaType === "ProfilePage" && {
      mainEntity: {
        "@id": personId,
      },
    }),

    ...(schemaType === "CreativeWork" && {
      mainEntity: {
        "@id": projectId,
      },
    }),
  };

  // Individual portfolio project
  const project = {
    "@type": "CreativeWork",
    "@id": projectId,
    name: title,
    description,
    url: canonicalUrl,
    inLanguage: locale,

    contributor: {
      "@id": personId,
    },

    mainEntityOfPage: {
      "@id": webpageId,
    },
  };

  return {
    "@context": "https://schema.org",

    "@graph": [person, website, webpage, ...(schemaType === "CreativeWork" ? [project] : [])],
  };
}
