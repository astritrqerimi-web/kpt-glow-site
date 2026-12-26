import type { Lang } from "@/lib/i18n";
import { localizePath } from "@/lib/locale-url";

/** The site's primary (canonical) origin; the bare domain redirects here. */
export const SITE_ORIGIN = "https://www.kptconsulting.al";

export function absoluteUrl(path: string): string {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

/** schema.org BreadcrumbList for a trail of `[name, path]` pairs, home first. */
export function breadcrumbJsonLd(trail: ReadonlyArray<readonly [name: string, path: string]>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path),
    })),
  };
}

/**
 * Canonical, og:url/og:locale and reciprocal hreflang links for a page that
 * exists in both languages. `path` is the route path without the `/en` prefix.
 */
export function localeHead(lang: Lang, path: string) {
  const sq = absoluteUrl(path);
  const en = absoluteUrl(localizePath(path, "en"));
  const canonical = lang === "en" ? en : sq;
  return {
    canonical,
    meta: [
      { property: "og:url", content: canonical },
      { property: "og:locale", content: lang === "en" ? "en_US" : "sq_AL" },
    ],
    links: [
      { rel: "canonical", href: canonical },
      { rel: "alternate", hrefLang: "sq", href: sq },
      { rel: "alternate", hrefLang: "en", href: en },
      { rel: "alternate", hrefLang: "x-default", href: sq },
    ],
  };
}
