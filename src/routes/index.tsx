import { createFileRoute } from "@tanstack/react-router";
import {
  heroQuery,
  companyQuery,
  trustQuery,
  heroTrustQuery,
  aboutQuery,
  servicesQuery,
  servicesSectionQuery,
  contactSectionQuery,
  newsHomeQuery,
  footerQuery,
} from "@/lib/site-content";
import {
  HeroSection,
  TrustCards,
  AboutSection,
  ServicesSection,
  ContactSection,
} from "@/components/sections/HomeSections";
import { latestArticlesQuery, categoriesQuery } from "@/lib/articles";
import { LatestNewsSection } from "@/components/site/LatestNewsSection";
import { HERO_SIZES, heroSources } from "@/lib/hero-image";
import { localeHead } from "@/lib/seo";


function heroPreloadLinks(heroImage?: string | null) {
  const preload = heroSources(heroImage).preload;
  if (!preload) return [];
  return [
    {
      rel: "preload",
      as: "image",
      href: preload.href,
      type: preload.type,
      imageSrcSet: preload.imageSrcSet,
      imageSizes: HERO_SIZES,
      fetchPriority: "high" as const,
    },
  ];
}

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  loader: async ({ context }) => {
    // Awaited so the data is dehydrated into the SSR HTML — the first client
    // render then matches the server exactly (no post-hydration layout shift).
    const [hero] = await Promise.all([
      context.queryClient.ensureQueryData(heroQuery()),
      context.queryClient.ensureQueryData(companyQuery()),
      context.queryClient.ensureQueryData(trustQuery()),
      context.queryClient.ensureQueryData(heroTrustQuery()),
      context.queryClient.ensureQueryData(aboutQuery()),
      context.queryClient.ensureQueryData(servicesQuery()),
      context.queryClient.ensureQueryData(servicesSectionQuery()),
      context.queryClient.ensureQueryData(contactSectionQuery()),
      context.queryClient.ensureQueryData(newsHomeQuery()),
      context.queryClient.ensureQueryData(latestArticlesQuery(4)),
      context.queryClient.ensureQueryData(categoriesQuery()),
    ]);
    return { heroImage: hero.image ?? null };
  },
  head: ({ loaderData, match }) => {
    const lang = match.context.lang;
    const en = lang === "en";
    const locale = localeHead(lang, "/");
    const title = en
      ? "KPT Consulting — Accounting, Tax & Payroll in Kosovo"
      : "KPT Consulting — Kontabilitet, Tatime & Paga në Kosovë";
    const description = en
      ? "Accounting services, tax consulting, payroll, VAT, business registration and financial consulting in Fushë Kosovë and across Kosovo."
      : "Shërbime kontabiliteti, konsulencë tatimore, paga, TVSH, regjistrim biznesi dhe konsulencë financiare në Fushë Kosovë e mbarë Kosovën.";
    const ogDescription = en
      ? "Accounting services, tax consulting, payroll, VAT, business registration and financial consulting in Kosovo."
      : "Shërbime kontabiliteti, konsulencë tatimore, paga, TVSH, regjistrim biznesi dhe konsulencë financiare në Kosovë.";
    const serviceNames = en
      ? ["Accounting services", "Tax consulting", "Payroll preparation and administration", "Business registration", "VAT services", "Financial consulting", "Professional training"]
      : ["Shërbime kontabiliteti", "Konsulencë tatimore", "Përgatitje dhe administrim i pagave", "Regjistrim biznesi", "Shërbime TVSH", "Konsulencë financiare", "Trajnime profesionale"];
    return {
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content: en
          ? "accounting Kosovo, accounting services, tax consulting, payroll, VAT, business registration, financial consulting, Fushe Kosove, Prishtina"
          : "kontabilitet Kosove, sherbime kontabiliteti, konsulence tatimore, paga, TVSH, regjistrim biznesi, konsulence financiare, Fushe Kosove, Prishtine",
      },
      { property: "og:title", content: title },
      { property: "og:type", content: "website" },
      { property: "og:description", content: ogDescription },
      ...locale.meta,
    ],
    links: [
      ...locale.links,
      // Preloads exactly the candidate set the hero <picture> uses, so the
      // browser fetches one file — never a second copy.
      ...heroPreloadLinks(loaderData?.heroImage),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AccountingService",
          "@id": "https://www.kptconsulting.al/#business",
          name: "KPT Consulting",
          description: en
            ? "Accounting and consulting office in Kosovo: accounting, tax filings, VAT, payroll, business registration and financial consulting."
            : "Zyrë kontabiliteti dhe konsulence në Kosovë: kontabilitet, deklarime tatimore, TVSH, paga, regjistrim biznesi dhe konsulencë financiare.",
          image: "https://www.kptconsulting.al/kpt-favicon-v7-512.png?v=7",
          logo: "https://www.kptconsulting.al/kpt-favicon-v7-512.png?v=7",
          url: "https://www.kptconsulting.al/",
          telephone: "+383 45 555 686",
          email: "info@kptconsulting.al",
          priceRange: "€€",
          currenciesAccepted: "EUR",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rr. e Llapit",
            addressLocality: "Fushë Kosovë",
            addressRegion: "Prishtinë",
            postalCode: "12000",
            addressCountry: "XK",
          },
          geo: { "@type": "GeoCoordinates", latitude: 42.6383, longitude: 21.0967 },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "09:00",
              closes: "17:00",
            },
          ],
          areaServed: [
            { "@type": "Country", name: "Kosovo" },
            { "@type": "City", name: "Prishtinë" },
            { "@type": "City", name: "Fushë Kosovë" },
            { "@type": "City", name: "Ferizaj" },
            { "@type": "City", name: "Prizren" },
            { "@type": "City", name: "Pejë" },
            { "@type": "City", name: "Gjakovë" },
            { "@type": "City", name: "Mitrovicë" },
            { "@type": "City", name: "Gjilan" },
          ],
          knowsLanguage: ["sq", "en"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: en ? "KPT Consulting services" : "Shërbimet e KPT Consulting",
            itemListElement: serviceNames.map((name) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name, areaServed: "Kosovo", provider: { "@id": "https://www.kptconsulting.al/#business" } },
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "KPT Consulting",
          url: "https://www.kptconsulting.al/",
          inLanguage: ["sq", "en"],
        }),
      },
    ],
    };
  },

  component: HomePage,
});

function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustCards />
      <section id="rreth-nesh" className="scroll-mt-24">
        <AboutSection />
      </section>
      <section id="sherbimet" className="scroll-mt-24">
        <ServicesSection />
      </section>
      <LatestNewsSection />
      <section id="kontakt" className="scroll-mt-24">
        <ContactSection />
      </section>
    </>
  );
}

