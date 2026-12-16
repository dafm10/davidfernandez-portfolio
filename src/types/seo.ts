import type { Locale } from "@data/navigation";

export type SeoLocale = Locale;

export type SeoPage =
  "home" | "about" | "projects" | "project-detail" | "experience" | "resume" | "contact";

export type OpenGraphType = "website" | "article";

export type TwitterCardType = "summary" | "summary_large_image";

export interface SeoDefaults {
  siteName: string;
  author: string;
  title: string;
  description: string;
  ogLocale: string;
  ogType: OpenGraphType;
  twitterCard: TwitterCardType;
  image: string;
  imageAlt: string;
}

export type SeoSchemaType = "WebPage" | "ProfilePage" | "CreativeWork";

export interface SeoMetadata {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  ogType?: OpenGraphType;
  schemaType?: SeoSchemaType;
  noIndex?: boolean;
  noFollow?: boolean;
}

export type LocalizedSeoDefaults = Record<SeoLocale, SeoDefaults>;

export type LocalizedSeoMetadata = Record<SeoLocale, SeoMetadata>;
