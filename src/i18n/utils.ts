import { navigation, contactNavigation } from "@data/navigation";
import type { Locale } from "@data/navigation";

// All available localized navigation routes
const localizedRoutes = [...navigation, contactNavigation];

// Normalize URL paths
export function normalizePath(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

// Detect the locale from the current URL
export function getLocaleFromPath(path: string): Locale {
  const normalizedPath = normalizePath(path);

  return normalizedPath === "/es" || normalizedPath.startsWith("/es/") ? "es" : "en";
}

// Find the equivalent route in the target language
export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const currentPath = normalizePath(pathname);
  const currentLocale = getLocaleFromPath(currentPath);

  if (currentLocale === targetLocale) {
    return pathname;
  }

  const matchedRoute = localizedRoutes.find(
    (route) => normalizePath(route.href[currentLocale]) === currentPath,
  );

  if (matchedRoute) {
    return matchedRoute.href[targetLocale];
  }

  // Fallback to the localized home page
  return targetLocale === "es" ? "/es/" : "/";
}

// Determines whether a navigation link is active.
export function isActivePath(pathname: string, href: string): boolean {
  const currentPath = normalizePath(pathname);
  const targetPath = normalizePath(href);

  // Home pages require an exact match.
  if (targetPath === "/" || targetPath === "/es") {
    return currentPath === targetPath;
  }

  // Match the current page or nested pages.
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}
