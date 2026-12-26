import type { Lang } from "@/lib/i18n";

/**
 * Albanian pages live at their original addresses (`/llogarite-pagen`); the
 * English version of the same page lives under `/en` (`/en/llogarite-pagen`).
 * The router strips the prefix before matching, so both share one route file.
 */
const EN_PREFIX = "/en";

/** Splits a public pathname into its language and the route path it maps to. */
export function splitLocalePath(pathname: string): { lang: Lang; path: string } {
  if (pathname === EN_PREFIX || pathname === `${EN_PREFIX}/`) return { lang: "en", path: "/" };
  if (pathname.startsWith(`${EN_PREFIX}/`)) return { lang: "en", path: pathname.slice(EN_PREFIX.length) };
  return { lang: "sq", path: pathname };
}

/** Language of a public href (path, or absolute URL). */
export function langFromHref(href: string): Lang {
  try {
    return splitLocalePath(new URL(href, "http://localhost").pathname).lang;
  } catch {
    return "sq";
  }
}

/** Public pages that exist in both languages (route paths, without `/en`). */
export function isLocalizablePath(path: string): boolean {
  return (
    path === "/" ||
    path === "/lajme" ||
    path.startsWith("/lajme/") ||
    path === "/llogarite-pagen" ||
    path === "/afatet-e-deklarimit"
  );
}

/** Public address of a route path in the given language. */
export function localizePath(path: string, lang: Lang): string {
  if (lang !== "en" || !isLocalizablePath(path)) return path;
  return path === "/" ? EN_PREFIX : `${EN_PREFIX}${path}`;
}

/**
 * Browser-only: the language a pending language switch is navigating to. While
 * set, links are built for that language instead of the current address. Never
 * set during server rendering (only from a click or a mount effect).
 */
let pendingLang: Lang | null = null;
export function setPendingLang(lang: Lang | null) {
  pendingLang = lang;
}
/** Language that links should be built for, given the current public path. */
export function linkLang(currentPublicPath: string): Lang {
  return pendingLang ?? langFromHref(currentPublicPath);
}
