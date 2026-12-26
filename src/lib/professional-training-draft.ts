import type { Bilingual } from "@/lib/site-content";

/**
 * Internal copy draft only. This module is intentionally not imported by a
 * route, homepage link, sitemap or structured-data helper. Nothing here is an
 * available course, enrollment offer or public Service declaration.
 */
export const PROFESSIONAL_TRAINING_DRAFT = {
  status: "draft",
  discovery: { publicRoute: false, sitemap: false, serviceStructuredData: false },
  requestedPaths: {
    al: "/sherbime/trajnime-profesionale",
    en: "/en/services/professional-training",
  },
  title: {
    al: "Trajnime profesionale — të planifikuara",
    en: "Professional training — planned",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. planifikon për të ardhmen kurse të dedikuara në kontabilitet, tatime dhe pasqyra financiare. Këto kurse aktualisht nuk ofrohen.",
      en: "KPT Consulting L.L.C. plans dedicated accounting, taxation and financial statement courses for the future. These courses are not currently available.",
    },
    {
      al: "Kurse individuale, grupore ose korporative, forma online ose me prezencë fizike, certifikata pjesëmarrjeje dhe opsione regjistrimi nuk janë ende të disponueshme. Oraret dhe çmimet nuk janë përcaktuar.",
      en: "Individual, group or corporate courses, online or in-person delivery, participation certificates and enrollment options are not yet available. Schedules and prices have not been set.",
    },
  ],
  plannedTitle: { al: "Fushat e planifikuara", en: "Planned subject areas" },
  plannedTopics: [
    {
      title: { al: "Kontabilitet", en: "Accounting" },
      text: {
        al: "Kurs i dedikuar kontabilitetit i planifikuar për të ardhmen; nuk është aktualisht i disponueshëm.",
        en: "A dedicated accounting course planned for the future; it is not currently available.",
      },
    },
    {
      title: { al: "Tatime", en: "Taxation" },
      text: {
        al: "Kurs i dedikuar tatimeve i planifikuar për të ardhmen; nuk është aktualisht i disponueshëm.",
        en: "A dedicated taxation course planned for the future; it is not currently available.",
      },
    },
    {
      title: { al: "Pasqyra financiare", en: "Financial statements" },
      text: {
        al: "Kurs i dedikuar pasqyrave financiare i planifikuar për të ardhmen; nuk është aktualisht i disponueshëm.",
        en: "A dedicated financial statements course planned for the future; it is not currently available.",
      },
    },
  ],
  currentSoftwareTraining: {
    title: { al: "Trajnimi gjatë implementimit të programit", en: "Training during software implementation" },
    text: {
      al: "Trajnimi i punonjësve të klientit për përdorimin e programit financiar gjatë implementimit mbetet shërbim aktual dhe është i ndarë nga kurset e ardhshme profesionale.",
      en: "Training client employees to use financial software during implementation remains a current service and is separate from future professional courses.",
    },
    link: {
      path: "/sherbime/program-financiar-digjitalizim",
      label: { al: "Shiko shërbimin e programit financiar", en: "See the financial software service" },
    },
  },
  related: [
    { path: "/sherbime/kontabilitet", label: { al: "Kontabiliteti", en: "Accounting" } },
    { path: "/sherbime/deklarime-tatimore-tvsh", label: { al: "Deklarimet tatimore dhe TVSH", en: "Tax filings and VAT" } },
    { path: "/sherbime/program-financiar-digjitalizim", label: { al: "Programi financiar dhe digjitalizimi", en: "Financial software and digitalisation" } },
  ],
  faq: [
    {
      title: { al: "Çfarë trajnimesh ofron KPT Consulting?", en: "What training does KPT Consulting provide?" },
      text: {
        al: "Aktualisht ofrohet trajnim i punonjësve të klientit për program financiar gjatë implementimit. Kurset e dedikuara në kontabilitet, tatime dhe pasqyra financiare janë vetëm të planifikuara dhe nuk ofrohen ende.",
        en: "Client-employee financial software training is currently provided during implementation. Dedicated accounting, taxation and financial statement courses are only planned and are not yet available.",
      },
    },
    {
      title: { al: "A ofroni kurse kontabiliteti?", en: "Do you offer accounting courses?" },
      text: {
        al: "Kursi i dedikuar i kontabilitetit planifikohet për të ardhmen dhe aktualisht nuk ofrohet. Detajet e kursit nuk janë publikuar.",
        en: "The dedicated accounting course is planned for the future and is not currently available. Course details have not been published.",
      },
    },
    {
      title: { al: "A ofroni kurse për tatime?", en: "Do you offer taxation courses?" },
      text: {
        al: "Kursi i dedikuar i tatimeve planifikohet për të ardhmen dhe aktualisht nuk ofrohet. Nuk ka datë, çmim ose regjistrim të publikuar.",
        en: "The dedicated taxation course is planned for the future and is not currently available. No date, price or enrollment has been published.",
      },
    },
    {
      title: { al: "A ofroni kurse për pasqyra financiare?", en: "Do you offer financial statement courses?" },
      text: {
        al: "Kursi i dedikuar i pasqyrave financiare planifikohet për të ardhmen dhe aktualisht nuk ofrohet. Formatet dhe detajet nuk janë përcaktuar.",
        en: "The dedicated financial statement course is planned for the future and is not currently available. Formats and details have not been set.",
      },
    },
    {
      title: { al: "A mund të organizoni trajnim për stafin e kompanisë?", en: "Can you organise training for company staff?" },
      text: {
        al: "Formatet korporative të kurseve nuk janë ende të disponueshme. Trajnimi i punonjësve të klientit për program financiar gjatë implementimit mbetet i disponueshëm si pjesë e atij shërbimi.",
        en: "Corporate course formats are not yet available. Client-employee financial software training during implementation remains available as part of that service.",
      },
    },
    {
      title: { al: "A mund të marr pjesë pa përvojë paraprake?", en: "Can I participate without previous experience?" },
      text: {
        al: "Kurset dhe regjistrimet nuk janë ende të disponueshme, ndaj kërkesat për pjesëmarrje nuk janë përcaktuar.",
        en: "Courses and enrollment are not yet available, so participation requirements have not been set.",
      },
    },
    {
      title: { al: "A ofroni kurse online ose me prezencë fizike?", en: "Do you offer online or in-person courses?" },
      text: {
        al: "Formatet online dhe me prezencë fizike për kurset e ardhshme nuk janë ende të disponueshme.",
        en: "Online and in-person formats for future courses are not yet available.",
      },
    },
    {
      title: { al: "Si mund të regjistrohem dhe a jepet certifikatë?", en: "How can I enroll, and is a certificate provided?" },
      text: {
        al: "Nuk ka opsione regjistrimi ose certifikata pjesëmarrjeje të disponueshme. Për trajnimin aktual të programit financiar gjatë implementimit, konsulta e parë është falas; vetë trajnimi nuk paraqitet si falas.",
        en: "No enrollment options or participation certificates are available. For current financial software training during implementation, the first consultation is free; the training itself is not presented as free.",
      },
    },
  ],
} satisfies {
  status: "draft";
  discovery: { publicRoute: false; sitemap: false; serviceStructuredData: false };
  requestedPaths: { al: string; en: string };
  title: Bilingual;
  intro: Bilingual[];
  plannedTitle: Bilingual;
  plannedTopics: { title: Bilingual; text: Bilingual }[];
  currentSoftwareTraining: {
    title: Bilingual;
    text: Bilingual;
    link: { path: string; label: Bilingual };
  };
  related: { path: string; label: Bilingual }[];
  faq: { title: Bilingual; text: Bilingual }[];
};
