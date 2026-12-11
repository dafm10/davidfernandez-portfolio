import type { ImageMetadata } from "astro";

const projectImages = import.meta.glob<ImageMetadata>(
  "/src/assets/images/projects/**/*.{webp,jpg,jpeg,png}",
  {
    eager: true,
    import: "default",
  },
);

// Resolve a local project image.

export function getProjectImage(src?: string): ImageMetadata | undefined {
  if (!src) return undefined;

  const normalizedPath = src.replace(/^\/+/, "");

  return projectImages[`/src/assets/images/projects/${normalizedPath}`];
}
