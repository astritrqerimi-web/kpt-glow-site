import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/site/ServicePage";
import { absoluteUrl, breadcrumbJsonLd, localeHead } from "@/lib/seo";
import { localizePath } from "@/lib/locale-url";
import { ACCOUNTING_PAGE } from "@/lib/service-pages";
import { companyQuery, pick } from "@/lib/site-content";

const PATH = ACCOUNTING_PAGE.path;

export const Route = createFileRoute("/sherbime/kontabilitet")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(companyQuery()),
  head: ({ match }) => {
    const lang = match.context.lang;
    const locale = localeHead(lang, PATH);
    const title = pick(ACCOUNTING_PAGE.seoTitle, lang);
    const description = pick(ACCOUNTING_PAGE.seoDescription, lang);
    const publicPath = localizePath(PATH, lang);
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
            name: pick(ACCOUNTING_PAGE.h1, lang),
            serviceType: pick(ACCOUNTING_PAGE.serviceType, lang),
            description,
            url: locale.canonical,
            inLanguage: lang,
            areaServed: { "@type": "Country", name: "Kosovo" },
            provider: {
              "@type": "AccountingService",
              "@id": absoluteUrl("/#business"),
              name: "KPT Consulting",
              url: absoluteUrl("/"),
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd([
              [lang === "en" ? "Home" : "Ballina", localizePath("/", lang)],
              [pick(ACCOUNTING_PAGE.breadcrumb, lang), publicPath],
            ]),
          ),
        },
      ],
    };
  },
  component: () => <ServicePage content={ACCOUNTING_PAGE} />,
});
