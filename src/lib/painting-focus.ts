/** Paths kept as public painting-focused services after the site reposition. */

const PAINTING_PREFIXES = ["/painting/", "/access-solutions/"] as const;

const PAINTING_HUBS = new Set([
  "/painting-services",
  "/access-solutions",
]);

export function isPaintingFocusedPath(path: string): boolean {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (PAINTING_HUBS.has(normalized)) return true;
  return PAINTING_PREFIXES.some((prefix) => normalized.startsWith(prefix));
}
