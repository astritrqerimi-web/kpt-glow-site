import type { Lang } from "@/lib/i18n";
import { BUSINESS_OPENING_HOURS, COMPANY_LEGAL_NAME } from "@/lib/business-info";
import { localizePath } from "@/lib/locale-url";
import { absoluteUrl, breadcrumbJsonLd, localeHead } from "@/lib/seo";
import type { ServicePageContent } from "@/lib/service-pages";
import { pick } from "@/lib/site-content";

/** Title, description, canonical, hreflang and structured data of a service page. */
export function servicePageHead(content: ServicePageContent, lang: Lang) {
  const locale = localeHead(lang, content.path);
  const title = pick(content.seoTitle, lang);
  const description = pick(content.seoDescription, lang);
  const provider = { "@id": absoluteUrl("/#business") };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...locale.meta,
    ],
    links: locale.links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: pick(content.h1, lang),
          serviceType: pick(content.serviceType, lang),
          description,
          url: locale.canonical,
          inLanguage: lang,
          areaServed: [
            { "@type": "City", name: "Prishtinë" },
            { "@type": "City", name: "Fushë Kosovë" },
          ],
          provider: {
            "@type": "AccountingService",
            ...provider,
            name: "KPT Consulting",
            legalName: COMPANY_LEGAL_NAME,
            openingHoursSpecification: BUSINESS_OPENING_HOURS,
            url: absoluteUrl("/"),
          },
          // The confirmed parts of the service, exactly as the page lists them.
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: pick(content.includedTitle, lang),
            itemListElement: content.included.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: pick(item.title, lang),
                description: pick(item.text, lang),
                provider,
              },
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            [lang === "en" ? "Home" : "Ballina", localizePath("/", lang)],
            [pick(content.breadcrumb, lang), localizePath(content.path, lang)],
          ]),
        ),
      },
    ],
  };
}
