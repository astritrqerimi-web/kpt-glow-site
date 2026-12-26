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
    al: "Shërbime kontabiliteti në Kosovë — KPT Consulting",
    en: "Accounting & Bookkeeping Services in Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Kontabilitet për biznese në Kosovë: mbajtje e librave kontabël, evidenca financiare dhe raportime mujore nga KPT Consulting në Fushë Kosovë. Kërkoni konsultë falas.",
    en: "Accounting for businesses in Kosovo: bookkeeping, financial records and monthly reporting by KPT Consulting in Fushë Kosovë. Request a free consultation.",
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
      al: "KPT Consulting është kompani e specializuar në kontabilitet, shërbime tatimore dhe konsulencë për biznese, me zyrë në Fushë Kosovë. Ne mbajmë librat kontabël, evidencat financiare dhe raportimet mujore të biznesit tuaj.",
      en: "KPT Consulting is a company specialised in accounting, tax services and business consulting, with its office in Fushë Kosovë. We keep your company's books and financial records and prepare its monthly reporting.",
    },
    {
      al: "Qëllimi ynë është t'i ndihmojmë bizneset t'i menaxhojnë financat me saktësi, transparencë dhe efikasitet, në përputhje me legjislacionin në fuqi në Kosovë.",
      en: "Our aim is to help businesses manage their finances with accuracy, transparency and efficiency, in line with the legislation in force in Kosovo.",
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
        al: "Raportime mujore që ju japin pasqyrë të qartë të gjendjes financiare të biznesit.",
        en: "Monthly reports that give you a clear view of your company's financial position.",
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
      al: "Biznese që operojnë në Kosovë dhe duan që librat kontabël t'u mbahen nga profesionistë.",
      en: "Businesses operating in Kosovo that want their books kept by professionals.",
    },
    {
      al: "Biznese të reja, të cilave u ndihmojmë edhe me regjistrimin dhe hapat e parë.",
      en: "New businesses, which we also help with registration and their first steps.",
    },
    {
      al: "Biznese me punonjës, që kanë nevojë edhe për administrimin e pagave dhe kontributeve.",
      en: "Businesses with employees that also need payroll and contributions administered.",
    },
    {
      al: "Biznese që duan kontabilitetin, deklarimet tatimore dhe TVSH-në në një vend.",
      en: "Businesses that want accounting, tax filings and VAT handled in one place.",
    },
  ],
  processTitle: { al: "Si funksionon bashkëpunimi", en: "How working with us starts" },
  process: [
    {
      title: { al: "Kërkoni një konsultë falas", en: "Request a free consultation" },
      text: {
        al: "Caktoni një termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "Book an appointment through the contact form, call us or message us on WhatsApp.",
      },
    },
    {
      title: { al: "Flasim për biznesin tuaj", en: "We talk about your business" },
      text: {
        al: "Në konsultë diskutojmë nevojat e biznesit tuaj dhe cilat shërbime ju duhen: vetëm kontabilitet, apo edhe deklarime tatimore, paga dhe pasqyra financiare.",
        en: "In the consultation we discuss what your business needs and which services fit: accounting only, or also tax filings, payroll and financial statements.",
      },
    },
    {
      title: { al: "Mbajmë kontabilitetin tuaj", en: "We keep your accounts" },
      text: {
        al: "Mbajmë librat kontabël dhe evidencat financiare të biznesit tuaj dhe përgatisim raportimet mujore.",
        en: "We keep your company's books and financial records and prepare the monthly reporting.",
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
        al: "Shërbimi përfshin mbajtjen profesionale të librave kontabël, të evidencave financiare dhe raportimet mujore për biznesin tuaj.",
        en: "The service covers professional bookkeeping, keeping your financial records and monthly reporting for your business.",
      },
    },
    {
      title: {
        al: "A i përgatitni edhe deklarimet tatimore dhe TVSH-në?",
        en: "Do you also prepare tax filings and VAT returns?",
      },
      text: {
        al: "Po. KPT Consulting përgatit dhe dorëzon deklarimet tatimore, TVSH-në dhe raportet për ATK-në. Afatet kryesore i gjeni në faqen tonë të afateve të deklarimit.",
        en: "Yes. KPT Consulting prepares and submits tax filings, VAT returns and reports to the Tax Administration of Kosovo. The main deadlines are on our filing deadlines page.",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Afatet e deklarimit në Kosovë", en: "Filing deadlines in Kosovo" } },
    },
    {
      title: { al: "A merreni edhe me pagat e punonjësve?", en: "Do you also handle employee payroll?" },
      text: {
        al: "Po. Administrojmë pagat, kontributet dhe detyrimet që lidhen me punonjësit. Për një llogaritje të shpejtë bruto–neto mund ta përdorni kalkulatorin tonë të pagës.",
        en: "Yes. We administer salaries, contributions and the obligations related to employees. For a quick gross-to-net calculation you can use our salary calculator.",
      },
      link: { to: "/llogarite-pagen", label: { al: "Kalkulatori i pagës në Kosovë", en: "Kosovo salary calculator" } },
    },
    {
      title: { al: "A përgatitni pasqyra financiare vjetore?", en: "Do you prepare annual financial statements?" },
      text: {
        al: "Po. Hartojmë pasqyrat financiare vjetore në përputhje me standardet ndërkombëtare të raportimit financiar.",
        en: "Yes. We prepare annual financial statements in accordance with international financial reporting standards.",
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
        al: "Kërkoni një konsultë falas: caktoni një termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "Request a free consultation: book an appointment through the contact form, call us or message us on WhatsApp.",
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
  ],
  contactTitle: { al: "Të dhënat e kompanisë", en: "Company details" },
  closingTitle: { al: "Flisni me një kontabilist në Fushë Kosovë", en: "Talk to an accountant in Fushë Kosovë" },
  closingText: {
    al: "Na tregoni për biznesin tuaj dhe caktoni një konsultë falas me ekipin e KPT Consulting.",
    en: "Tell us about your business and book a free consultation with the KPT Consulting team.",
  },
};
