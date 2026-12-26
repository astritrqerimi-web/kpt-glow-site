import type { Bilingual } from "@/lib/site-content";
import type { ServicePagePath } from "@/lib/service-page-links";

/**
 * Copy for the dedicated service pages. Every statement here restates what the
 * site already says about KPT Consulting (service descriptions, the About
 * section, the hero) — nothing about prices, guarantees or client numbers.
 */

type InternalLink = { to: "/afatet-e-deklarimit" | "/llogarite-pagen"; label: Bilingual };
type Item = { title: Bilingual; text: Bilingual; link?: InternalLink };

export interface ServicePageContent {
  path: ServicePagePath;
  seoTitle: Bilingual;
  seoDescription: Bilingual;
  breadcrumb: Bilingual;
  serviceType: Bilingual;
  eyebrow: Bilingual;
  h1: Bilingual;
  intro: Bilingual[];
  cta: Bilingual;
  includedTitle: Bilingual;
  included: Item[];
  relatedTitle: Bilingual;
  relatedIntro: Bilingual;
  related: Item[];
  audienceTitle: Bilingual;
  audience: Bilingual[];
  processTitle: Bilingual;
  process: Item[];
  faqTitle: Bilingual;
  faq: Item[];
  aboutTitle: Bilingual;
  about: Bilingual[];
  contactTitle: Bilingual;
  closingTitle: Bilingual;
  closingText: Bilingual;
}

export const ACCOUNTING_PAGE: ServicePageContent = {
  path: "/sherbime/kontabilitet",
  seoTitle: {
    al: "Kontabilitet në Prishtinë dhe Fushë Kosovë — KPT Consulting",
    en: "Accounting & Bookkeeping in Pristina, Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Shërbime kontabiliteti në Prishtinë dhe Fushë Kosovë: libra kontabël, evidenca financiare dhe raporte mujore për të hyrat, shpenzimet, fitimin dhe detyrimet tatimore. Konsulta e parë është falas.",
    en: "Accounting services in Pristina and Fushë Kosovë: bookkeeping, financial records and monthly reports covering revenue, expenses, profit and tax liabilities. The first consultation is free.",
  },
  breadcrumb: { al: "Kontabilitet dhe mbajtje e librave", en: "Accounting and bookkeeping" },
  serviceType: { al: "Kontabilitet dhe mbajtje e librave kontabël", en: "Accounting and bookkeeping" },
  eyebrow: { al: "Shërbimet · Kontabilitet", en: "Services · Accounting" },
  h1: {
    al: "Shërbime kontabiliteti dhe mbajtje e librave në Kosovë",
    en: "Accounting and bookkeeping services in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. ofron shërbime kontabiliteti dhe mbajtje të librave kontabël, me zyrë në Fushë Kosovë. Ne mbajmë evidencat financiare dhe përgatisim raportet mujore për të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
      en: "KPT Consulting L.L.C. provides accounting and bookkeeping services, with its office in Fushë Kosovë. We keep financial records and prepare monthly reports covering revenue, expenses, profit and tax liabilities.",
    },
    {
      al: "Shërbejmë kryesisht klientë në Prishtinë dhe Fushë Kosovë. Klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti. Konsulta e parë është falas.",
      en: "We primarily serve clients in Pristina and Fushë Kosovë. Clients elsewhere in Kosovo are served on a case-by-case basis. The first consultation is free.",
    },
  ],
  cta: { al: "Kërko konsultë falas", en: "Request a free consultation" },
  includedTitle: { al: "Çfarë përfshin shërbimi i kontabilitetit", en: "What the accounting service includes" },
  included: [
    {
      title: { al: "Mbajtja e librave kontabël", en: "Bookkeeping" },
      text: {
        al: "Mbajtje profesionale e librave kontabël të biznesit tuaj.",
        en: "Professional keeping of your company's accounting books.",
      },
    },
    {
      title: { al: "Evidencat financiare", en: "Financial records" },
      text: {
        al: "Mbajtja e evidencave financiare të biznesit, të rregullta dhe të përditësuara.",
        en: "Your company's financial records, kept in order and up to date.",
      },
    },
    {
      title: { al: "Raportime mujore", en: "Monthly reporting" },
      text: {
        al: "Raportet mujore përfshijnë të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
        en: "Monthly reports include revenue, expenses, profit and tax liabilities.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime që plotësojnë kontabilitetin", en: "Services that complement accounting" },
  relatedIntro: {
    al: "Kontabiliteti shpesh shkon bashkë me shërbime të tjera që KPT Consulting i ofron për biznese:",
    en: "Accounting often goes together with other services KPT Consulting provides for businesses:",
  },
  related: [
    {
      title: { al: "Deklarime tatimore dhe TVSH", en: "Tax filings and VAT" },
      text: {
        al: "Përgatitje dhe dorëzim i deklarimeve tatimore, TVSH-së dhe raporteve për Administratën Tatimore të Kosovës (ATK).",
        en: "Preparation and submission of tax filings, VAT returns and reports to the Tax Administration of Kosovo (ATK).",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Shiko afatet e deklarimit", en: "See the filing deadlines" } },
    },
    {
      title: { al: "Menaxhimi i pagave", en: "Payroll" },
      text: {
        al: "Administrim i pagave, kontributeve dhe detyrimeve që lidhen me punonjësit tuaj.",
        en: "Administration of salaries, contributions and the obligations related to your employees.",
      },
      link: { to: "/llogarite-pagen", label: { al: "Hap kalkulatorin e pagës", en: "Open the salary calculator" } },
    },
    {
      title: { al: "Pasqyrat financiare vjetore", en: "Annual financial statements" },
      text: {
        al: "Hartimi i pasqyrave financiare vjetore në përputhje me standardet ndërkombëtare të raportimit financiar.",
        en: "Preparation of annual financial statements in accordance with international financial reporting standards.",
      },
    },
    {
      title: { al: "Regjistrimi i biznesit", en: "Business registration" },
      text: {
        al: "Ndihmë në themelimin dhe regjistrimin e biznesit sipas legjislacionit në fuqi.",
        en: "Help with founding and registering a business under the legislation in force.",
      },
    },
  ],
  audienceTitle: { al: "Për kë është i përshtatshëm ky shërbim", en: "Who this service is suitable for" },
  audience: [
    {
      al: "Biznese individuale.",
      en: "Individual businesses.",
    },
    {
      al: "Shoqëri me përgjegjësi të kufizuar (Sh.P.K.).",
      en: "Limited liability companies (Sh.P.K.).",
    },
    {
      al: "Organizata joqeveritare (OJQ).",
      en: "Non-governmental organisations (NGOs).",
    },
    {
      al: "Kompani me pronësi të huaj.",
      en: "Foreign-owned companies.",
    },
  ],
  processTitle: { al: "Si funksionon bashkëpunimi", en: "How working with us starts" },
  process: [
    {
      title: { al: "Konsulta e parë falas", en: "Initial free consultation" },
      text: {
        al: "Caktoni një termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "Book an appointment through the contact form, call us or message us on WhatsApp.",
      },
    },
    {
      title: { al: "Marrëveshja për shërbimet", en: "Agreement on services" },
      text: {
        al: "Pas konsultës, biem dakord për shërbimet që do të ofrojmë për biznesin tuaj.",
        en: "After the consultation, we agree on the services we will provide for your business.",
      },
    },
    {
      title: { al: "Mbledhja e dokumenteve dhe fillimi i bashkëpunimit", en: "Document collection and start of collaboration" },
      text: {
        al: "Mbledhim dokumentet kontabël dhe fillojmë bashkëpunimin. Dokumentet mund t’i dorëzoni me email, personalisht ose përmes programit kontabël.",
        en: "We collect the accounting documents and start working together. You can submit documents by email, in person or through accounting software.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për kontabilitetin e bizneseve në Kosovë",
    en: "Frequently asked questions about accounting for businesses in Kosovo",
  },
  faq: [
    {
      title: {
        al: "Çfarë përfshin shërbimi i kontabilitetit te KPT Consulting?",
        en: "What does KPT Consulting's accounting service include?",
      },
      text: {
        al: "Shërbimi përfshin mbajtjen e librave kontabël dhe evidencave financiare. Raportet mujore përfshijnë të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
        en: "The service covers bookkeeping and financial records. Monthly reports include revenue, expenses, profit and tax liabilities.",
      },
    },
    {
      title: {
        al: "Si mund t’i dorëzoj dokumentet kontabël?",
        en: "How can I submit accounting documents?",
      },
      text: {
        al: "Dokumentet mund t’i dorëzoni me email, personalisht ose përmes programit kontabël.",
        en: "You can submit documents by email, in person or through accounting software.",
      },
    },
    {
      title: { al: "Çfarë programesh kontabël përdorni?", en: "What accounting software do you use?" },
      text: {
        al: "KPT Consulting përdor programe të ndryshme kontabël të ofruara nga partnerët e saj.",
        en: "KPT Consulting uses various accounting programs provided by its partners.",
      },
    },
    {
      title: { al: "Në cilat zona ofroni shërbime kontabiliteti?", en: "Where do you provide accounting services?" },
      text: {
        al: "Zonat kryesore të shërbimit janë Prishtina dhe Fushë Kosova. Klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti.",
        en: "Our primary service areas are Pristina and Fushë Kosovë. Clients elsewhere in Kosovo are served on a case-by-case basis.",
      },
    },
    {
      title: { al: "Kush e udhëheq KPT Consulting?", en: "Who leads KPT Consulting?" },
      text: {
        al: "KPT Consulting udhëhiqet nga MSc. oec. Astrit Qerimi, Kontabilist i certifikuar dhe Këshilltar Tatimor i certifikuar, dhe MSc. oec. Diana Aliu-Qerimi, e diplomuar në Fakultetin e Ekonomisë, me përvojë në kontabilitet, financa dhe këshillim tatimor.",
        en: "KPT Consulting is led by MSc. oec. Astrit Qerimi, Certified Accountant and Certified Tax Advisor, and MSc. oec. Diana Aliu-Qerimi, a graduate of the Faculty of Economics with experience in accounting, finance and tax advisory.",
      },
    },
    {
      title: { al: "Si mund të filloj bashkëpunimin?", en: "How do I get started?" },
      text: {
        al: "Fillojmë me një konsultë të parë falas, pastaj biem dakord për shërbimet dhe mbledhim dokumentet kontabël për të nisur bashkëpunimin. Për konsultë, përdorni formularin e kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "We start with a free initial consultation, then agree on services and collect the accounting documents to begin working together. To arrange the consultation, use the contact form, call us or message us on WhatsApp.",
      },
    },
  ],
  aboutTitle: { al: "Rreth KPT Consulting", en: "About KPT Consulting" },
  about: [
    {
      al: "KPT Consulting udhëhiqet nga MSc. oec. Astrit Qerimi, Kontabilist i certifikuar dhe Këshilltar Tatimor i certifikuar, me përvojë në ofrimin e zgjidhjeve financiare dhe tatimore për biznese.",
      en: "KPT Consulting is led by MSc. oec. Astrit Qerimi, Certified Accountant and Certified Tax Advisor, with experience in delivering financial and tax solutions for businesses.",
    },
    {
      al: "Së bashku me MSc. oec. Diana Aliu-Qerimi, e diplomuar në Fakultetin e Ekonomisë, me përvojë në kontabilitet, financa dhe këshillim tatimor, ekipi punon me fokus në saktësi, integritet dhe profesionalizëm.",
      en: "Together with MSc. oec. Diana Aliu-Qerimi, a graduate of the Faculty of Economics with experience in accounting, finance and tax advisory, the team works with a focus on accuracy, integrity and professionalism.",
    },
    {
      al: "Kompania konfirmon certifikime nga SCAAK dhe IKAF.",
      en: "The company confirms certifications from SCAAK and IKAF.",
    },
  ],
  contactTitle: { al: "Të dhënat e kompanisë", en: "Company details" },
  closingTitle: { al: "Flisni me një kontabilist në Fushë Kosovë", en: "Talk to an accountant in Fushë Kosovë" },
  closingText: {
    al: "Na tregoni për biznesin tuaj dhe caktoni një konsultë falas me ekipin e KPT Consulting.",
    en: "Tell us about your business and book a free consultation with the KPT Consulting team.",
  },
};
