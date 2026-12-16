import { navigation, contactNavigation } from "@data/navigation";

import type { Locale } from "@data/navigation";

import { getProjectBySlug, getProjectPath, getProjectsPath } from "@data/projects";

// Static localized routes.
const localizedRoutes = [...navigation, contactNavigation];

// Normalize paths for route comparison.
export function normalizePath(path: string): string {
  const normalized = `/${path.replace(/^\/+/, "")}`;

  return normalized.replace(/\/+$/, "") || "/";
}

// Detect the locale from a pathname.
export function getLocaleFromPath(pathname: string): Locale {
  const path = normalizePath(pathname);

  return path === "/es" || path.startsWith("/es/") ? "es" : "en";
}

// Resolve the equivalent localized project route.
function getLocalizedProjectPath(
  pathname: string,
  currentLocale: Locale,
  targetLocale: Locale,
): string | undefined {
  const currentPath = normalizePath(pathname);

  const projectsBasePath = normalizePath(getProjectsPath(currentLocale));

  const projectPrefix = `${projectsBasePath}/`;

  // Only process project detail routes.
  if (!currentPath.startsWith(projectPrefix)) {
    return undefined;
  }

  // Extract the project slug.
  const slug = currentPath.slice(projectPrefix.length);

  // Project detail routes must contain one slug.
  if (!slug || slug.includes("/")) {
    return undefined;
  }

  // Find the project using its current locale.
  const project = getProjectBySlug(slug, currentLocale);

  if (!project) {
    return undefined;
  }

  // Generate the translated project path.
  return getProjectPath(project, targetLocale);
}

// Resolve a localized route without falling back to the home page
export function getLocalizedRoutePath(pathname: string, targetLocale: Locale): string | undefined {
  const currentLocale = getLocaleFromPath(pathname);

  const currentPath = normalizePath(pathname);

  const matchingRoute = localizedRoutes.find(
    (item) => normalizePath(item.href[currentLocale]) === currentPath,
  );

  if (matchingRoute) {
    return `/${matchingRoute.href[targetLocale].replace(/^\/+/, "")}`;
  }

  return getLocalizedProjectPath(pathname, currentLocale, targetLocale);
}

// Resolve the equivalent URL in another language.
// Resolve the equivalent URL in another language
export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const currentLocale = getLocaleFromPath(pathname);

  if (currentLocale === targetLocale) {
    return `/${pathname.replace(/^\/+/, "")}`;
  }

  return getLocalizedRoutePath(pathname, targetLocale) ?? (targetLocale === "es" ? "/es/" : "/");
}

// Determine whether a navigation item is active.
export function isActivePath(pathname: string, href: string): boolean {
  const currentPath = normalizePath(pathname);

  const targetPath = normalizePath(href);

  // Home links require an exact match.
  if (targetPath === "/" || targetPath === "/es") {
    return currentPath === targetPath;
  }

  // Match the route and its descendants.
  return currentPath === targetPath || currentPath.startsWith(`${targetPath}/`);
}
