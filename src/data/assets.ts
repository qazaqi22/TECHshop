// Prefixes local public paths (e.g. "/images/x.webp") with the site's base path.
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL;
  if (!path.startsWith("/") || path.startsWith(base)) return path;
  return base + path.slice(1);
}
