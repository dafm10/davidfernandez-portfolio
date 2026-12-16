import { getLocalizedRoutePath } from "@i18n/utils";

export interface SeoAlternate {
  hreflang: "en" | "es" | "x-default";
  href: string;
}

// Generate an absolute canonical URL
export function getCanonicalUrl(pathname: string, site: URL): string {
  const url = new URL(pathname, site);

  url.pathname = `${url.pathname.replace(/\/+$/, "")}/`;

  url.search = "";
  url.hash = "";

  return url.href;
}

// Generate alternate URLs for localized pages
export function getSeoAlternates(pathname: string, site: URL): SeoAlternate[] {
  const englishPath = getLocalizedRoutePath(pathname, "en");

  const spanishPath = getLocalizedRoutePath(pathname, "es");

  if (!englishPath || !spanishPath) {
    return [];
  }

  const englishUrl = getCanonicalUrl(englishPath, site);

  const spanishUrl = getCanonicalUrl(spanishPath, site);

  return [
    {
      hreflang: "en",
      href: englishUrl,
    },
    {
      hreflang: "es",
      href: spanishUrl,
    },
    {
      hreflang: "x-default",
      href: englishUrl,
    },
  ];
}
