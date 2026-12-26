import type { Bilingual } from "@/lib/site-content";
import type { ServicePagePath } from "@/lib/service-page-links";

/**
 * Copy for the dedicated service pages. Every statement here restates what the
 * site already says about KPT Consulting or what the owner confirmed — nothing
 * about prices, guarantees or client numbers. Statements about tax law carry
 * their official source and review date in `sourceNote`.
 */

type InternalLink = { to: "/afatet-e-deklarimit" | "/llogarite-pagen" | ServicePagePath; label: Bilingual };
type Item = { title: Bilingual; text: Bilingual; link?: InternalLink };
type SourceNote = { text: Bilingual; label: Bilingual; links: { label: Bilingual; href: string }[] };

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
  /** Official sources and review date for any tax-law statement on the page. */
  sourceNote?: SourceNote;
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
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve tatimore dhe TVSH-së", en: "See the tax filing and VAT service" },
      },
    },
    {
      title: { al: "Menaxhimi i pagave", en: "Payroll" },
      text: {
        al: "Administrim i pagave, kontributeve dhe detyrimeve që lidhen me punonjësit tuaj.",
        en: "Administration of salaries, contributions and the obligations related to your employees.",
      },
      link: { to: "/sherbime/menaxhimi-i-pagave", label: { al: "Shiko shërbimin e menaxhimit të pagave", en: "See the payroll management service" } },
    },
    {
      title: { al: "Pasqyrat financiare vjetore", en: "Annual financial statements" },
      text: {
        al: "Përgatitje e pasqyrave vjetore, dorëzim në ATK, korrigjim dhe ndihmë me raportimin sipas kërkesave të KKRF-së.",
        en: "Annual statement preparation, ATK submission, corrections and reporting assistance under applicable KKRF requirements.",
      },
      link: {
        to: "/sherbime/pasqyra-financiare",
        label: { al: "Shiko shërbimin e pasqyrave financiare", en: "See the financial statements service" },
      },
    },
    {
      title: { al: "Regjistrimi i biznesit", en: "Business registration" },
      text: {
        al: "Përgatitje e dokumenteve dhe ndihmë me regjistrimin në ARBK për biznese të reja.",
        en: "Document preparation and assistance with ARBK registration for new businesses.",
      },
      link: {
        to: "/sherbime/regjistrim-biznesi",
        label: { al: "Shiko shërbimin e regjistrimit të biznesit", en: "See the business registration service" },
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

const ATK_GENERAL = "https://www.atk-ks.org/portfolio/informata-te-pergjithshme-per-tatimet-ne-kosove/";
const ATK_GENERAL_EN = "https://www.atk-ks.org/en/portfolio/informata-te-pergjithshme-per-tatimet-ne-kosove/";
const VAT_LAW = "https://gzk.rks-gov.net/ActDocumentDetail.aspx?ActID=11015";
const VAT_LAW_EN = "https://gzk.rks-gov.net/ActDocumentDetail.aspx?ActID=11015&langid=2";
const ATK_PAYROLL_NOTICE = "https://www.atk-ks.org/njoftim-per-tatimpagues-ndryshohen-shkallet-e-tatimit-per-te-ardhurat-personale/";
const ATK_PAYROLL_NOTICE_EN = "https://www.atk-ks.org/en/notice-to-taxpayers-personal-income-tax-rates-are-changed/";

/**
 * Services confirmed by the owner on 2026-12-26. VAT Law Articles 4, 6–8, 26
 * and 53–54, amendment 08/L-276, and the ATK guidance were reviewed that date.
 */
export const TAX_VAT_PAGE: ServicePageContent = {
  path: "/sherbime/deklarime-tatimore-tvsh",
  seoTitle: {
    al: "Deklarime tatimore dhe TVSH në Prishtinë — KPT Consulting",
    en: "Tax Filing & VAT Services in Pristina — KPT Consulting",
  },
  seoDescription: {
    al: "Përgatitje dhe dorëzim i deklaratave tatimore në ATK, regjistrim dhe deklarim i TVSH-së, korrigjim i deklaratave dhe këshillim tatimor në Prishtinë dhe Fushë Kosovë. Konsulta e parë është falas.",
    en: "Preparation and submission of tax declarations to ATK, VAT registration and VAT returns, corrections and tax advisory in Pristina and Fushë Kosovë. The first consultation is free.",
  },
  breadcrumb: { al: "Deklarime tatimore dhe TVSH", en: "Tax filings and VAT" },
  serviceType: { al: "Deklarime tatimore dhe TVSH", en: "Tax filing and VAT services" },
  eyebrow: { al: "Shërbimet · Tatime dhe TVSH", en: "Services · Tax and VAT" },
  h1: {
    al: "Deklarime tatimore dhe TVSH për biznese në Kosovë",
    en: "Tax filing and VAT services for businesses in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. përgatit dhe dorëzon në Administratën Tatimore të Kosovës (ATK) deklaratat tatimore që vlejnë për biznesin tuaj — mujore, tremujore dhe vjetore. Ofrojmë edhe regjistrimin për TVSH, deklarimin e TVSH-së, korrigjimin e deklaratave dhe këshillim tatimor.",
      en: "KPT Consulting L.L.C. prepares and submits to the Tax Administration of Kosovo (ATK) the tax declarations that apply to your business — monthly, quarterly and annual. We also handle VAT registration, VAT returns, corrections to declarations and tax advisory.",
    },
    {
      al: "Zyra jonë është në Fushë Kosovë dhe shërbejmë kryesisht klientë në Prishtinë dhe Fushë Kosovë. Klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti. Konsulta e parë është falas.",
      en: "Our office is in Fushë Kosovë and we primarily serve clients in Pristina and Fushë Kosovë. Clients elsewhere in Kosovo are served on a case-by-case basis. The first consultation is free.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Çfarë përfshijnë shërbimet tatimore", en: "What the tax services include" },
  included: [
    {
      title: { al: "Përgatitja dhe dorëzimi i deklaratave në ATK", en: "Preparing and submitting declarations to ATK" },
      text: {
        al: "Përgatisim dhe dorëzojmë në ATK të gjitha deklaratat tatimore që vlejnë për biznesin tuaj.",
        en: "We prepare and submit to ATK all the tax declarations that apply to your business.",
      },
    },
    {
      title: { al: "Deklarata mujore, tremujore dhe vjetore", en: "Monthly, quarterly and annual declarations" },
      text: {
        al: "Përgatisim deklaratat mujore, tremujore dhe vjetore, sipas detyrimeve që vlejnë për secilin biznes.",
        en: "We prepare monthly, quarterly and annual declarations, as applicable to each business.",
      },
    },
    {
      title: { al: "Regjistrimi për TVSH dhe deklarimi i TVSH-së", en: "VAT registration and VAT returns" },
      text: {
        al: "Bëjmë regjistrimin e biznesit për TVSH dhe përgatisim e dorëzojmë deklaratat e TVSH-së.",
        en: "We register your business for VAT and prepare and submit its VAT returns.",
      },
    },
    {
      title: { al: "Korrigjimi i deklaratave dhe çështjet me ATK-në", en: "Corrections and issues with ATK" },
      text: {
        al: "Ju ndihmojmë në korrigjimin e deklaratave tatimore dhe në zgjidhjen e çështjeve tatimore me ATK-në.",
        en: "We assist with correcting tax declarations and resolving tax-related issues with ATK.",
      },
    },
    {
      title: { al: "Planifikim dhe këshillim tatimor", en: "Tax planning and advisory" },
      text: {
        al: "Ofrojmë planifikim tatimor dhe këshillim për çështjet tatimore të biznesit tuaj.",
        en: "We provide tax planning and advice on your business's tax matters.",
      },
    },
    {
      title: { al: "Raportet tatimore", en: "Tax reports" },
      text: {
        al: "Përgatisim raportet tatimore përkatëse për biznesin tuaj.",
        en: "We prepare the relevant tax reports for your business.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime dhe mjete që lidhen me tatimet", en: "Services and tools related to tax" },
  relatedIntro: {
    al: "Deklarimet tatimore mbështeten në kontabilitet të rregullt dhe shpesh shkojnë bashkë me shërbime të tjera të KPT Consulting:",
    en: "Tax filings rely on orderly accounting and often go together with other KPT Consulting services:",
  },
  related: [
    {
      title: { al: "Kontabilitet dhe mbajtje e librave", en: "Accounting and bookkeeping" },
      text: {
        al: "Mbajtje e librave kontabël dhe evidencave financiare, me raporte mujore për të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
        en: "Bookkeeping and financial records, with monthly reports covering revenue, expenses, profit and tax liabilities.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Afatet e deklarimit në ATK", en: "ATK filing deadlines" },
      text: {
        al: "Tabela e afateve të deklarimit dhe e normave tatimore në Kosovë, me numërues për afatet e radhës.",
        en: "The table of filing deadlines and tax rates in Kosovo, with countdowns to the next deadlines.",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Shiko afatet e deklarimit", en: "See the filing deadlines" } },
    },
    {
      title: { al: "Menaxhimi i pagave", en: "Payroll" },
      text: {
        al: "Administrim i pagave, kontributeve dhe detyrimeve që lidhen me punonjësit tuaj.",
        en: "Administration of salaries, contributions and the obligations related to your employees.",
      },
      link: { to: "/sherbime/menaxhimi-i-pagave", label: { al: "Shiko shërbimin e menaxhimit të pagave", en: "See the payroll management service" } },
    },
    {
      title: { al: "Pasqyrat financiare vjetore", en: "Annual financial statements" },
      text: {
        al: "Përgatitje e pasqyrave vjetore, dorëzim në ATK, korrigjim dhe ndihmë me raportimin sipas kërkesave të KKRF-së.",
        en: "Annual statement preparation, ATK submission, corrections and reporting assistance under applicable KKRF requirements.",
      },
      link: {
        to: "/sherbime/pasqyra-financiare",
        label: { al: "Shiko shërbimin e pasqyrave financiare", en: "See the financial statements service" },
      },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: ACCOUNTING_PAGE.audience,
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Mbledhja e dokumenteve dhe fillimi i bashkëpunimit", en: "Document collection and start of collaboration" },
      text: {
        al: "Mbledhim dokumentet e nevojshme dhe fillojmë bashkëpunimin. Dokumentet mund t’i dorëzoni me email, personalisht ose përmes programit kontabël.",
        en: "We collect the necessary documents and start working together. You can submit documents by email, in person or through accounting software.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për deklarimet tatimore dhe TVSH-në në Kosovë",
    en: "Frequently asked questions about tax filings and VAT in Kosovo",
  },
  faq: [
    {
      title: {
        al: "Çfarë përfshihet në shërbimin e deklarimeve tatimore?",
        en: "What is included in the tax filing service?",
      },
      text: {
        al: "Shërbimi përfshin përgatitjen dhe dorëzimin në ATK të të gjitha deklaratave tatimore që vlejnë për biznesin tuaj — mujore, tremujore dhe vjetore — si dhe përgatitjen e raporteve tatimore përkatëse. Ofrojmë edhe regjistrimin për TVSH, korrigjimin e deklaratave, ndihmë për çështjet tatimore me ATK-në dhe planifikim e këshillim tatimor.",
        en: "The service covers preparing and submitting to ATK all the tax declarations that apply to your business — monthly, quarterly and annual — and preparing the relevant tax reports. We also offer VAT registration, corrections to declarations, help with tax-related issues with ATK, and tax planning and advisory.",
      },
    },
    {
      title: {
        al: "Si mund të më ndihmojë KPT Consulting me deklarimin e TVSH-së?",
        en: "How can KPT Consulting help me with VAT returns?",
      },
      text: {
        al: "Bëjmë regjistrimin e biznesit tuaj për TVSH dhe përgatisim e dorëzojmë deklaratat e TVSH-së në ATK. Nëse një deklaratë e dorëzuar duhet korrigjuar, ju ndihmojmë edhe me korrigjimin.",
        en: "We register your business for VAT and prepare and submit its VAT returns to ATK. If a submitted return needs correcting, we help with the correction as well.",
      },
    },
    {
      title: {
        al: "Kur duhet të regjistrohet biznesi për TVSH dhe kur deklarohet TVSH-ja?",
        en: "When must a business register for VAT, and when is VAT declared?",
      },
      text: {
        al: "Sipas nenit 6 të Ligjit Nr. 05/L-037, personi i tatueshëm që zhvillon në mënyrë të pavarur aktivitet ekonomik duhet të regjistrohet për TVSH kur qarkullimi brenda vitit kalendarik tejkalon 30,000 euro. Qarkullimi përfshin furnizimet e tatueshme dhe të liruara; vetëm pjesa e furnizimit që shkakton tejkalimin merret parasysh për TVSH. Neni 7 kërkon njoftimin e ATK-së brenda 15 ditëve kalendarike nga lindja e detyrimit, ndërsa regjistrimi hyn në fuqi në datën e tejkalimit. Personat që nuk janë të vendosur në Kosovë regjistrohen nga fillimi i aktivitetit ekonomik në Kosovë, përveç kur kryejnë vetëm furnizime ndaj pranuesit që është i obliguar të paguajë TVSH-në sipas nenit 52, nënparagrafët 1.2 dhe 1.3. Neni 8 lejon regjistrimin vullnetar për personin që plotëson kushtet e nenit 4, por jo kërkesat e regjistrimit të nenit 6; regjistrimi vlen nga data e pranimit të kërkesës. Sipas nenit 26, norma standarde është 18%, ndërsa norma e reduktuar 8% vlen vetëm për furnizimet dhe importet e përcaktuara aty. Në përgjithësi, periudha tatimore është muaji kalendarik (neni 53), ndërsa deklarata dhe pagesa bëhen më së voni më 20 të muajit vijues (neni 54). ATK parasheh formularin TV, librin e blerjes (LB) dhe librin e shitjes (LSH) për deklaruesit e TVSH-së nga data 1 deri më 20 të muajit vijues. Detyrimet konkrete varen nga rrethanat e biznesit.",
        en: "Under Article 6 of Law No. 05/L-037, a taxable person independently carrying on an economic activity must register for VAT when turnover exceeds €30,000 within the calendar year. Turnover includes taxable and exempt supplies; only the part of the supply that causes the threshold to be exceeded is taken into account for VAT. Article 7 requires notification to ATK within 15 calendar days of the obligation arising, while registration takes effect on the date the threshold is exceeded. Persons not established in Kosovo register from the start of their economic activity in Kosovo, except where they only make supplies to a recipient liable to pay VAT under Article 52, sub-paragraphs 1.2 and 1.3. Article 8 allows voluntary registration for a person who meets the conditions of Article 4 but not the registration requirements of Article 6; registration takes effect when ATK receives the request. Under Article 26, the standard rate is 18%, while the reduced 8% rate applies only to the supplies and imports listed there. The tax period is generally the calendar month (Article 53), and the return and payment are due by the 20th of the following month (Article 54). ATK lists the VAT return form (TV), purchase book (LB) and sales book (LSH) for VAT declarants from the 1st to the 20th of the following month. Specific obligations depend on the business's circumstances.",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Shiko të gjitha afatet e deklarimit", en: "See all filing deadlines" } },
    },
    {
      title: {
        al: "Çfarë dokumentesh duhen për përgatitjen e deklaratave?",
        en: "What documents are needed to prepare the declarations?",
      },
      text: {
        al: "Sipas biznesit dhe detyrimeve tatimore të klientit, KPT Consulting zakonisht merr: faturat e shitjes, faturat e blerjes, ekstraktet bankare, kuponët fiskalë, dokumentet e importit dhe eksportit, si dhe evidencat e pagave. Dokumentet e sakta të nevojshme varen nga rrethanat tuaja dhe nga deklaratat që vlejnë për biznesin; i përcaktojmë së bashku në konsultën e parë. Dokumentet mund t’i dorëzoni me email, personalisht ose përmes programit kontabël.",
        en: "Depending on the client's business and tax obligations, KPT Consulting typically receives sales invoices, purchase invoices, bank statements, fiscal receipts, import and export documents, and payroll records. The exact documents required depend on your circumstances and the declarations that apply to your business; we go through them together at the first consultation. You can submit documents by email, in person or through accounting software.",
      },
    },
    {
      title: {
        al: "A mund të më ndihmoni me deklarimet në ATK?",
        en: "Can you help me with declarations to ATK?",
      },
      text: {
        al: "Po. Përgatisim dhe dorëzojmë deklaratat tatimore në ATK, ju ndihmojmë të korrigjoni deklaratat e dorëzuara dhe të zgjidhni çështjet tatimore me ATK-në.",
        en: "Yes. We prepare and submit tax declarations to ATK, help you correct submitted declarations and help resolve tax-related issues with ATK.",
      },
    },
    {
      title: {
        al: "A ofroni shërbime për biznese individuale dhe Sh.P.K.?",
        en: "Do you serve individual businesses and limited liability companies?",
      },
      text: {
        al: "Po. Punojmë me biznese individuale, shoqëri me përgjegjësi të kufizuar (Sh.P.K.), organizata joqeveritare (OJQ) dhe kompani me pronësi të huaj.",
        en: "Yes. We work with individual businesses, limited liability companies (Sh.P.K.), non-governmental organisations (NGOs) and foreign-owned companies.",
      },
    },
    {
      title: {
        al: "Si mund ta rezervoj konsultimin e parë?",
        en: "How can I book the first consultation?",
      },
      text: {
        al: "Konsulta e parë është falas. Caktoni një termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "The first consultation is free. Book an appointment through the contact form, call us or message us on WhatsApp.",
      },
    },
  ],
  sourceNote: {
    text: {
      al: "Pragu, regjistrimi, normat dhe afatet e TVSH-së u kontrolluan kundrejt Ligjit Nr. 05/L-037 dhe udhëzimeve zyrtare të ATK-së më 26 dhjetor 2026. Kjo faqe është udhëzuese dhe nuk zëvendëson këshillën profesionale për rastin tuaj.",
      en: "The VAT threshold, registration rules, rates and filing deadlines were checked against Law No. 05/L-037 and official ATK guidance on 26 December 2026. This page is a guide and does not replace professional advice for your case.",
    },
    label: { al: "Burimet zyrtare: ", en: "Official sources: " },
    links: [
      {
        label: { al: "Ligji Nr. 05/L-037 për TVSH — Gazeta Zyrtare", en: "Law No. 05/L-037 on VAT — Official Gazette" },
        href: VAT_LAW,
      },
      {
        label: { al: "ATK — Informata të përgjithshme për tatimet në Kosovë", en: "ATK — General information on taxes in Kosovo" },
        href: ATK_GENERAL,
      },
    ],
  },
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Flisni me një këshilltar tatimor në Fushë Kosovë", en: "Talk to a tax advisor in Fushë Kosovë" },
  closingText: {
    al: "Na tregoni për biznesin tuaj dhe caktoni një konsultë falas me ekipin e KPT Consulting.",
    en: "Tell us about your business and book a free consultation with the KPT Consulting team.",
  },
};

/**
 * Payroll services confirmed by the owner on 2026-12-26. Salary-tax bands,
 * standard pension contributions and WM/CM deadlines were checked against
 * current ATK guidance and its Law No. 08/L-142 notice on the same date.
 */
export const PAYROLL_PAGE: ServicePageContent = {
  path: "/sherbime/menaxhimi-i-pagave",
  seoTitle: {
    al: "Menaxhimi i Pagave në Prishtinë — KPT Consulting",
    en: "Payroll Management in Pristina, Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Menaxhim pagash në Prishtinë dhe Fushë Kosovë: llogaritje e pagave bruto e neto, tatime, kontribute pensionale, deklarime në ATK dhe ndihmë me EDI. Konsulta e parë është falas.",
    en: "Payroll services in Pristina and Fushë Kosovë: gross and net salary calculations, salary tax, pension contributions, ATK filings and EDI assistance. The first consultation is free.",
  },
  breadcrumb: { al: "Menaxhimi i pagave", en: "Payroll management" },
  serviceType: { al: "Menaxhim pagash dhe kontribute pensionale", en: "Payroll management and pension contributions" },
  eyebrow: { al: "Shërbimet · Paga", en: "Services · Payroll" },
  h1: {
    al: "Menaxhim i pagave për biznese në Kosovë",
    en: "Payroll management for businesses in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. ofron shërbime të menaxhimit të pagave në Kosovë. Përgatisim pagat mujore, llogarisim tatimin në paga dhe kontributet pensionale, deklarojmë pagat në ATK në emër të klientëve dhe ndihmojmë me regjistrimin e punonjësve në EDI.",
      en: "KPT Consulting L.L.C. provides payroll management services in Kosovo. We prepare monthly payroll, calculate salary tax and pension contributions, file payroll declarations with ATK on behalf of clients, and assist with employee registration in EDI.",
    },
    {
      al: "Llogaritja mund të përfshijë edhe bonuset, orët shtesë dhe kompensimet, kur aplikohen. Zyra jonë është në Fushë Kosovë dhe shërbejmë kryesisht klientë në Prishtinë e Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti. Konsulta e parë është falas.",
      en: "Calculations can also include bonuses, overtime and compensation where applicable. Our office is in Fushë Kosovë, and we primarily serve clients in Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis. The first consultation is free.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Çfarë përfshin menaxhimi i pagave", en: "What payroll management includes" },
  included: [
    {
      title: { al: "Përgatitja mujore e pagave", en: "Monthly payroll preparation" },
      text: {
        al: "Përgatisim listën mujore të pagave dhe llogarisim pagën bruto e neto për punonjësit.",
        en: "We prepare the monthly payroll list and calculate gross and net salaries for employees.",
      },
    },
    {
      title: { al: "Tatimi në paga dhe kontributet pensionale", en: "Salary tax and pension contributions" },
      text: {
        al: "Llogarisim tatimin në paga dhe kontributet pensionale të punëmarrësit e punëdhënësit.",
        en: "We calculate salary tax and employee and employer pension contributions.",
      },
    },
    {
      title: { al: "Deklarimi i pagave në ATK", en: "Payroll declarations to ATK" },
      text: {
        al: "Përgatisim dhe dorëzojmë deklarimet e pagave në ATK në emër të klientëve.",
        en: "We prepare and submit payroll declarations to ATK on behalf of clients.",
      },
    },
    {
      title: { al: "Regjistrimi i punonjësve në EDI", en: "Employee registration in EDI" },
      text: {
        al: "Ju ndihmojmë me regjistrimin e punonjësve në sistemin elektronik EDI.",
        en: "We assist with registering employees in the EDI electronic system.",
      },
    },
    {
      title: { al: "Bonuset, orët shtesë dhe kompensimet", en: "Bonuses, overtime and compensation" },
      text: {
        al: "I përfshijmë bonuset, orët shtesë dhe kompensimet në llogaritjen e pagave, kur aplikohen.",
        en: "We include bonuses, overtime and compensation in payroll calculations where applicable.",
      },
    },
  ],
  relatedTitle: { al: "Mjete dhe shërbime që lidhen me pagat", en: "Payroll tools and related services" },
  relatedIntro: {
    al: "Përdorni kalkulatorin për një përllogaritje orientuese ose shikoni shërbimet që plotësojnë administrimin e pagave:",
    en: "Use the calculator for an indicative calculation or explore the services that complement payroll administration:",
  },
  related: [
    {
      title: { al: "Kalkulatori i pagës bruto e neto", en: "Gross and net salary calculator" },
      text: {
        al: "Llogaritni pagën bruto në neto ose neto në bruto dhe shikoni tatimin, kontributet pensionale dhe koston për punëdhënësin.",
        en: "Calculate gross-to-net or net-to-gross salary and see salary tax, pension contributions and the employer cost.",
      },
      link: { to: "/llogarite-pagen", label: { al: "Hap kalkulatorin e pagës", en: "Open the salary calculator" } },
    },
    {
      title: { al: "Kontabilitet dhe mbajtje e librave", en: "Accounting and bookkeeping" },
      text: {
        al: "Mbajtje e librave kontabël dhe evidencave financiare, me raporte mujore për të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
        en: "Bookkeeping and financial records, with monthly reports covering revenue, expenses, profit and tax liabilities.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Deklarime tatimore dhe TVSH", en: "Tax filings and VAT" },
      text: {
        al: "Përgatitje dhe dorëzim i deklaratave tatimore në ATK, regjistrim për TVSH, korrigjim deklaratash dhe këshillim tatimor.",
        en: "Preparation and submission of tax declarations to ATK, VAT registration, corrections and tax advisory.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve tatimore dhe TVSH-së", en: "See the tax filing and VAT service" },
      },
    },
    {
      title: { al: "Afatet e deklarimit në ATK", en: "ATK filing deadlines" },
      text: {
        al: "Shikoni afatet mujore për pagat dhe kontributet pensionale, së bashku me afatet e tjera të deklarimit.",
        en: "See the monthly payroll and pension contribution deadlines alongside other filing deadlines.",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Shiko afatet e deklarimit", en: "See the filing deadlines" } },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: ACCOUNTING_PAGE.audience,
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Mbledhja e të dhënave dhe fillimi i bashkëpunimit", en: "Data collection and start of collaboration" },
      text: {
        al: "Përcaktojmë të dhënat dhe dokumentet e nevojshme për pagat e biznesit tuaj dhe fillojmë bashkëpunimin.",
        en: "We agree on the payroll data and documents needed for your business and start working together.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për menaxhimin e pagave në Kosovë",
    en: "Frequently asked questions about payroll management in Kosovo",
  },
  faq: [
    {
      title: { al: "Çfarë përfshihet në menaxhimin e pagave?", en: "What does payroll management include?" },
      text: {
        al: "Përfshin përgatitjen mujore të pagave, llogaritjen e tatimit në paga dhe kontributeve pensionale, deklarimet e pagave në ATK në emër të klientëve, ndihmë për regjistrimin e punonjësve në EDI dhe llogaritjen e bonuseve, orëve shtesë e kompensimeve, kur aplikohen.",
        en: "It includes monthly payroll preparation, salary tax and pension contribution calculations, payroll declarations to ATK on behalf of clients, assistance with employee registration in EDI, and calculations including bonuses, overtime and compensation where applicable.",
      },
    },
    {
      title: { al: "Si llogaritet paga bruto dhe neto?", en: "How are gross and net salary calculated?" },
      text: {
        al: "Paga bruto është shuma para zbritjeve. Paga e tatueshme llogaritet pas zbritjes së kontributit pensional të punëmarrësit, ndërsa paga neto është shuma që mbetet pas tatimit në paga. Sipas ATK-së, për punëdhënësin primar shkallët mujore janë 0% për pjesën e pagës së tatueshme deri në 250 euro, 8% për pjesën mbi 250 deri në 450 euro dhe 10% për pjesën mbi 450 euro. Për punëdhënësin sekondar, tatimi është 10% e pagës së tatueshme. Kontributi i punëdhënësit është kosto shtesë dhe nuk zbritet nga paga neto.",
        en: "Gross salary is the amount before deductions. Taxable salary is calculated after deducting the employee pension contribution, and net salary is the amount remaining after salary tax. Under ATK guidance, the monthly bands for a primary employer are 0% on the taxable salary portion up to €250, 8% on the portion above €250 up to €450, and 10% on the portion above €450. For a secondary employer, tax is 10% of taxable salary. The employer contribution is an additional cost and is not deducted from net salary.",
      },
      link: { to: "/llogarite-pagen", label: { al: "Llogarit pagën me kalkulatorin", en: "Calculate your salary with the calculator" } },
    },
    {
      title: { al: "Si trajtohen kontributet pensionale?", en: "How are pension contributions handled?" },
      text: {
        al: "I llogarisim së bashku me pagën mujore. Sipas udhëzimeve të ATK-së, kontributi standard është 5% e pagës bruto nga punëmarrësi dhe 5% e pagës bruto nga punëdhënësi. Kontributi i punëmarrësit zbritet nga paga bruto para llogaritjes së tatimit, ndërsa kontributi i punëdhënësit është kosto shtesë. Rastet me kontribute shtesë ose rrethana të veçanta kërkojnë verifikim profesional.",
        en: "We calculate them together with monthly payroll. Under ATK guidance, the standard contribution is 5% of gross salary from the employee and 5% of gross salary from the employer. The employee contribution is deducted from gross salary before tax is calculated, while the employer contribution is an additional cost. Cases involving additional contributions or special circumstances require professional review.",
      },
    },
    {
      title: { al: "A ndihmoni me deklarimin e pagave në ATK?", en: "Do you help with payroll declarations to ATK?" },
      text: {
        al: "Po. Përgatisim dhe dorëzojmë deklarimet e pagave në ATK në emër të klientëve. ATK parasheh pasqyrën mujore WM/CM për tatimin në paga dhe kontributet pensionale nga data 1 deri më 15 të muajit vijues për muajin paraprak. Edhe transferimi i tatimit dhe kontributeve bëhet deri më 15 të muajit vijues.",
        en: "Yes. We prepare and submit payroll declarations to ATK on behalf of clients. ATK schedules the monthly WM/CM statement for salary tax and pension contributions from the 1st to the 15th of the following month for the previous month. The tax and contributions must also be transferred by the 15th of the following month.",
      },
      link: { to: "/afatet-e-deklarimit", label: { al: "Shiko afatet mujore të deklarimit", en: "See the monthly filing deadlines" } },
    },
    {
      title: { al: "Çfarë dokumentesh duhen për përgatitjen e pagave?", en: "What documents are needed to prepare payroll?" },
      text: {
        al: "Dokumentet dhe të dhënat e nevojshme varen nga biznesi, punonjësit dhe elementët që përfshihen në pagë. Listën për rastin tuaj e përcaktojmë gjatë konsultës së parë, pa paracaktuar një listë të njëjtë për çdo klient.",
        en: "The documents and data needed depend on the business, its employees and the elements included in pay. We agree the list for your case during the first consultation rather than assuming the same list applies to every client.",
      },
    },
    {
      title: { al: "A mund t’ia delegoj KPT Consulting administrimin e pagave?", en: "Can I delegate payroll administration to KPT Consulting?" },
      text: {
        al: "Po. Mund ta delegoni përgatitjen mujore të pagave, llogaritjet dhe deklarimet në ATK te KPT Consulting. Pas konsultës së parë biem dakord për shërbimet dhe mënyrën e bashkëpunimit.",
        en: "Yes. You can delegate monthly payroll preparation, calculations and ATK declarations to KPT Consulting. After the first consultation, we agree on the services and how we will work together.",
      },
    },
    {
      title: { al: "A ofroni konsultim fillestar falas?", en: "Do you offer a free initial consultation?" },
      text: {
        al: "Po, konsulta e parë është falas. Caktoni termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp.",
        en: "Yes, the first consultation is free. Book an appointment through the contact form, call us or message us on WhatsApp.",
      },
    },
  ],
  sourceNote: {
    text: {
      al: "Normat e tatimit në paga, kontributet pensionale dhe afatet u kontrolluan kundrejt udhëzimeve aktuale të ATK-së dhe njoftimit për Ligjin Nr. 08/L-142 më 26 dhjetor 2026. Trajtimi i rasteve të veçanta kërkon verifikim profesional; kjo faqe nuk zëvendëson këshillën profesionale.",
      en: "Salary tax rates, pension contributions and deadlines were checked against current ATK guidance and its Law No. 08/L-142 notice on 26 December 2026. Special cases require professional review; this page does not replace professional advice.",
    },
    label: { al: "Burimet zyrtare: ", en: "Official sources: " },
    links: [
      {
        label: { al: "ATK — Informata të përgjithshme për tatimet në Kosovë", en: "ATK — General information on taxes in Kosovo" },
        href: ATK_GENERAL,
      },
      {
        label: { al: "ATK — Ndryshimi i shkallëve të tatimit në të ardhurat personale", en: "ATK — Personal income tax rate changes" },
        href: ATK_PAYROLL_NOTICE,
      },
    ],
  },
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Flisni me një kontabilist për paga në Fushë Kosovë", en: "Talk to a payroll accountant in Fushë Kosovë" },
  closingText: {
    al: "Na tregoni për biznesin dhe punonjësit tuaj dhe caktoni një konsultë falas me ekipin e KPT Consulting.",
    en: "Tell us about your business and employees and book a free consultation with the KPT Consulting team.",
  },
};

const ARBK_NEW_BUSINESS = "https://arbk.rks-gov.net/Page/33";
const ARBK_REGISTRATION_INSTRUCTION =
  "https://arbk.rks-gov.net/desk/inc/media/DF57BA8E-5E07-4D71-9C50-DDD3E076D92E.pdf";
const ARBK_BUSINESS_TYPES = "https://arbk.rks-gov.net/Page/32";
const ATK_BUSINESS_REG =
  "https://crmm.atk-ks.org/sq/Public/InteractiveTaxGuide?ParentId=dc947c5e-572b-49bc-2bbc-08dbf7d6e537&StartingQuestionId=ccdcdbeb-40ed-4b6a-bf28-08dbea708546";
const ATK_BUSINESS_REG_EN =
  "https://crmm.atk-ks.org/en/Public/InteractiveTaxGuide?ParentId=dc947c5e-572b-49bc-2bbc-08dbf7d6e537&StartingQuestionId=ccdcdbeb-40ed-4b6a-bf28-08dbea708546";

/**
 * Business-registration services confirmed by the owner on 2026-12-26.
 * Procedures and document requirements were checked against ARBK and ATK on
 * the same date. No processing time, approval or fixed-fee promise is made.
 */
export const BUSINESS_REGISTRATION_PAGE: ServicePageContent = {
  path: "/sherbime/regjistrim-biznesi",
  seoTitle: {
    al: "Regjistrim Biznesi në Prishtinë dhe Kosovë — KPT Consulting",
    en: "Business Registration in Pristina, Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Ndihmë me regjistrimin në ARBK, biznes individual, Sh.P.K., themelues të huaj dhe dokumentet e themelimit në Prishtinë, Fushë Kosovë dhe Kosovë.",
    en: "Assistance with ARBK registration, individual businesses, LLCs, foreign founders and incorporation documents in Pristina, Fushë Kosovë and Kosovo.",
  },
  breadcrumb: { al: "Regjistrimi i biznesit", en: "Business registration" },
  serviceType: { al: "Regjistrim biznesi dhe krijim kompanie", en: "Business registration and company formation" },
  eyebrow: { al: "Shërbimet · Regjistrim biznesi", en: "Services · Business registration" },
  h1: {
    al: "Regjistrim biznesi dhe krijim kompanie në Kosovë",
    en: "Business registration and company formation in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. ndihmon me regjistrimin e biznesit në ARBK, përgatitjen e dokumenteve të themelimit dhe aplikimeve për biznes individual dhe Sh.P.K. Ndihmojmë gjithashtu themeluesit e huaj që krijojnë kompani në Kosovë.",
      en: "KPT Consulting L.L.C. assists with ARBK business registration, incorporation documents and registration applications for individual businesses and LLCs. We also assist foreign founders establishing companies in Kosovo.",
    },
    {
      al: "Zyra jonë është në Fushë Kosovë dhe shërbejmë kryesisht klientë në Prishtinë e Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti. Pas regjistrimit, ofrojmë ndihmë tatimore, përfshirë regjistrimin për TVSH kur aplikohet. Konsulta e parë është falas.",
      en: "Our office is in Fushë Kosovë, and we primarily serve clients in Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis. After registration, we provide tax assistance, including VAT registration where applicable. The first consultation is free.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Çfarë përfshin regjistrimi i biznesit", en: "What business registration assistance includes" },
  included: [
    {
      title: { al: "Ndihmë me regjistrimin në ARBK", en: "Assistance with ARBK registration" },
      text: {
        al: "Udhëzim dhe ndihmë praktike për përgatitjen dhe paraqitjen e aplikimit për regjistrim të biznesit të ri.",
        en: "Guidance and practical assistance with preparing and submitting an application to register a new business.",
      },
    },
    {
      title: { al: "Biznes individual dhe Sh.P.K.", en: "Individual business and LLC registration" },
      text: {
        al: "Ndihmë me regjistrimin e bizneseve individuale dhe shoqërive me përgjegjësi të kufizuar (Sh.P.K.).",
        en: "Assistance with registering individual businesses and limited liability companies (Sh.P.K.).",
      },
    },
    {
      title: { al: "Themelues të huaj", en: "Foreign founders" },
      text: {
        al: "Ndihmë për themeluesit e huaj që krijojnë kompani në Kosovë, përfshirë shqyrtimin e dokumenteve përkatëse.",
        en: "Assistance for foreign founders establishing companies in Kosovo, including review of the applicable documents.",
      },
    },
    {
      title: { al: "Dokumentet e themelimit", en: "Incorporation documents" },
      text: {
        al: "Përgatitje e dokumenteve të themelimit dhe aplikimeve për regjistrim sipas formës së zgjedhur të biznesit.",
        en: "Preparation of incorporation documents and registration applications for the chosen form of business.",
      },
    },
    {
      title: { al: "Ndihmë tatimore pas regjistrimit", en: "Post-registration tax assistance" },
      text: {
        al: "Vazhdim me hapat tatimorë pas regjistrimit, përfshirë regjistrimin për TVSH kur aplikohet.",
        en: "Continuation with post-registration tax steps, including VAT registration where applicable.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime pas krijimit të biznesit", en: "Services after your business is established" },
  relatedIntro: {
    al: "Pas regjistrimit, KPT Consulting mund të vazhdojë me kontabilitetin dhe detyrimet tatimore të biznesit tuaj:",
    en: "After registration, KPT Consulting can continue with your business’s accounting and tax obligations:",
  },
  related: [
    {
      title: { al: "Kontabiliteti dhe evidenca", en: "Accounting and bookkeeping" },
      text: {
        al: "Vazhdoni me evidencën e rregullt financiarë dhe raportimin mujor pas krijimit të biznesit.",
        en: "Continue with organised financial records and monthly reporting after the business is established.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Deklarimet tatimore dhe TVSH", en: "Tax filings and VAT" },
      text: {
        al: "Ndihmë me regjistrimin për TVSH, deklarimet dhe detyrimet tatimore pas krijimit të biznesit.",
        en: "Assistance with VAT registration, tax filings and obligations after the business is established.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve tatimore dhe TVSH-së", en: "See the tax filing and VAT service" },
      },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: [
    {
      al: "Persona që planifikojnë të hapin biznes individual në Kosovë.",
      en: "People planning to start an individual business in Kosovo.",
    },
    {
      al: "Themelues që po krijojnë shoqëri me përgjegjësi të kufizuar (Sh.P.K.).",
      en: "Founders establishing a limited liability company (Sh.P.K.).",
    },
    {
      al: "Pronarë të huaj që duan të krijojnë kompani në Kosovë.",
      en: "Foreign owners who want to establish a company in Kosovo.",
    },
    {
      al: "Biznese të reja që kanë nevojë për ndihmë me hapat tatimorë pas regjistrimit.",
      en: "New businesses that need assistance with post-registration tax steps.",
    },
  ],
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Aplikimi dhe hapat pas regjistrimit", en: "Application and post-registration steps" },
      text: {
        al: "Përgatisim dokumentet dhe aplikimin për regjistrim; pas regjistrimit, vazhdojmë me ndihmën tatimore të marrëveshur.",
        en: "We prepare the incorporation documents and registration application, then continue with the agreed post-registration tax assistance.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për regjistrimin e biznesit në Kosovë",
    en: "Frequently asked questions about business registration in Kosovo",
  },
  faq: [
    {
      title: { al: "Si hapet një biznes në Kosovë?", en: "How do you start a business in Kosovo?" },
      text: {
        al: "Së pari përcaktohet forma e biznesit dhe përgatiten formulari dhe dokumentet përkatëse. Aplikimi për regjistrim bëhet në ARBK, në një qendër komunale ose përmes kanaleve elektronike që ofron ARBK. Pas regjistrimit biznesi merr numrin unik identifikues (NUI); sipas udhëzimit të ATK-së, në atë moment biznesi regjistrohet edhe në ATK. Më pas shqyrtohen detyrimet tatimore dhe regjistrimi për TVSH, kur aplikohet.",
        en: "First, determine the business form and prepare the applicable form and documents. The registration application is made to ARBK at a municipal centre or through ARBK’s electronic channels. Once registered, the business receives its unique identification number (NUI); according to ATK guidance, the business is also registered with ATK at that point. Its tax obligations and VAT registration, where applicable, are then reviewed.",
      },
    },
    {
      title: { al: "Çfarë dokumentesh nevojiten për regjistrim?", en: "What documents are needed for registration?" },
      text: {
        al: "Për biznesin individual, ARBK liston formularin B dhe dokumentin e identifikimit. Për Sh.P.K., dokumentet kryesore përfshijnë formularin A0, marrëveshjen e inkorporimit ose aktin e themelimit kur ka një themelues, statutin dhe kopjet e dokumenteve të identifikimit të themeluesve dhe përfaqësuesve të autorizuar. Dokumentet shtesë varen nga forma ligjore dhe rrethanat; listën e saktë e shqyrtojmë para aplikimit.",
        en: "For an individual business, ARBK lists Form B and an identification document. For an LLC, the main documents include Form A0, the incorporation agreement or founding act where there is one founder, the statute, and copies of the founders’ and authorised representatives’ identification documents. Additional documents depend on the legal form and circumstances; we review the exact list before applying.",
      },
    },
    {
      title: { al: "A ndihmoni me aplikimin dhe dokumentet për ARBK?", en: "Do you help with the ARBK application and documents?" },
      text: {
        al: "Po. Ndihmojmë me përgatitjen e dokumenteve të themelimit, plotësimin e aplikimit dhe hapat praktikë të regjistrimit për biznesin individual dhe Sh.P.K. Ne ndihmojmë me procesin, por vendimi për regjistrim i takon ARBK-së.",
        en: "Yes. We assist with incorporation documents, completing the application and the practical registration steps for individual businesses and LLCs. We assist with the process, but the registration decision rests with ARBK.",
      },
    },
    {
      title: { al: "Cila është ndryshimi mes biznesit individual dhe Sh.P.K.?", en: "What is the difference between an individual business and an LLC?" },
      text: {
        al: "Sipas ARBK-së, pronari i biznesit individual ka përgjegjësi të pakufizuar për borxhet e biznesit. Sh.P.K. themelohet nga një ose disa themelues dhe ka dokumente formale themelimi, përfshirë marrëveshjen ose aktin e themelimit dhe statutin. Zgjedhja e formës duhet të bazohet në rrethanat, përgjegjësitë dhe mënyrën e planifikuar të menaxhimit të biznesit.",
        en: "According to ARBK, an individual business owner has unlimited liability for the business’s debts. An LLC is established by one or more founders and has formal incorporation documents, including the incorporation agreement or founding act and the statute. The appropriate form depends on the circumstances, responsibilities and planned management of the business.",
      },
    },
    {
      title: { al: "A mund të themelojnë kompani pronarët e huaj në Kosovë?", en: "Can foreign owners establish a company in Kosovo?" },
      text: {
        al: "Po, KPT Consulting ndihmon themeluesit e huaj që krijojnë kompani në Kosovë. Sipas udhëzimit të ARBK-së, për aksionar shtetas i huaj kërkohet kopje e pasaportës; kur themeluesi është shoqëri e huaj tregtare, kërkohen certifikata e regjistrimit dhe informatat e biznesit jo më të vjetra se tre muaj. Kërkesat shtesë dhe forma e dokumenteve shqyrtohen sipas rastit.",
        en: "Yes, KPT Consulting assists foreign founders establishing companies in Kosovo. Under ARBK’s instruction, a foreign-citizen shareholder must provide a passport copy; where the founder is a foreign business organisation, its registration certificate and business information no more than three months old are required. Additional requirements and document formats are reviewed case by case.",
      },
    },
    {
      title: { al: "Çfarë ndodh me tatimet pas regjistrimit të biznesit?", en: "What happens with taxes after the business is registered?" },
      text: {
        al: "ATK sqaron se me lëshimin e NUI-t nga ARBK biznesi regjistrohet edhe në ATK. Pastaj shqyrtojmë detyrimet për mbajtjen e dokumentacionit, deklarimet dhe pagesat. Regjistrimi për TVSH nuk duhet ngatërruar me regjistrimin në ARBK: ai bëhet kur kërkohet ose kur aplikohet vullnetarisht, sipas rrethanave. KPT ndihmon me regjistrimin për TVSH dhe deklarimet vazhdimëse kur aplikohen.",
        en: "ATK explains that the business is also registered with ATK when ARBK issues its NUI. We then review record-keeping, filing and payment obligations. VAT registration should not be confused with ARBK registration: it is completed when required or through voluntary registration, depending on the circumstances. KPT assists with VAT registration and ongoing filings where applicable.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Mëso për deklarimet dhe TVSH-në", en: "Learn about tax filings and VAT" },
      },
    },
    {
      title: { al: "A është konsultimi fillestar falas?", en: "Is the initial consultation free?" },
      text: {
        al: "Po, konsulta e parë është falas. Mund të diskutojmë formën e biznesit, dokumentet dhe hapat e regjistrimit pa asnjë detyrim nga ana juaj.",
        en: "Yes, the first consultation is free. We can discuss the business form, documents and registration steps with no obligation on your part.",
      },
    },
  ],
  sourceNote: {
    text: {
      al: "Procedurat dhe dokumentet u kontrolluan kundrejt burimeve zyrtare të ARBK-së dhe ATK-së më 26 dhjetor 2026. Kërkesat e veçanta të dokumenteve dhe zgjedhja e formës ligjore kërkojnë shqyrtim profesional sipas rastit; kjo faqe nuk zëvendëson këshillën profesionale.",
      en: "Procedures and documents were checked against official ARBK and ATK sources on 26 December 2026. Case-specific document requirements and the choice of legal form require professional review; this page does not replace professional advice.",
    },
    label: { al: "Burimet zyrtare: ", en: "Official sources: " },
    links: [
      {
        label: { al: "ARBK — Regjistrimi i biznesit të ri", en: "ARBK — New business registration" },
        href: ARBK_NEW_BUSINESS,
      },
      {
        label: { al: "ARBK — Udhëzimi Administrativ Nr. 01/2021", en: "ARBK — Administrative Instruction No. 01/2021" },
        href: ARBK_REGISTRATION_INSTRUCTION,
      },
      {
        label: { al: "ARBK — Llojet e bizneseve", en: "ARBK — Types of businesses" },
        href: ARBK_BUSINESS_TYPES,
      },
      {
        label: { al: "ATK — Regjistrimi i biznesit dhe tatimi", en: "ATK — Business and tax registration" },
        href: ATK_BUSINESS_REG,
      },
    ],
  },
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Planifikoni hapjen e biznesit në Kosovë?", en: "Planning to start a business in Kosovo?" },
  closingText: {
    al: "Na tregoni për biznesin që planifikoni dhe caktoni një konsultë falas me ekipin e KPT Consulting në Fushë Kosovë.",
    en: "Tell us about your planned business and book a free consultation with the KPT Consulting team in Fushë Kosovë.",
  },
};

const FINANCIAL_REPORTING_LAW = "https://gzk.rks-gov.net/ActDetail.aspx?ActID=16268";
const FINANCIAL_REPORTING_LAW_EN = "https://gzk.rks-gov.net/ActDetail.aspx?ActID=16268&langid=2";
const FINANCIAL_REPORTING_AMENDMENT = "https://gzk.rks-gov.net/ActDetail.aspx?ActID=119828";
const FINANCIAL_REPORTING_INSTRUCTION =
  "https://mf.rks-gov.net/desk/content/media/5f32bc4b-3ec3-4885-bc91-04c983eab9e5.pdf";
const ATK_FINANCIAL_STATEMENTS =
  "https://www.atk-ks.org/njoftim-per-tatimpagues-deklaroni-pasqyrat-financiare-permes-sistemit-elektronik-edi-2/";
const ATK_FINANCIAL_STATEMENTS_EN =
  "https://www.atk-ks.org/en/notice-to-taxpayers-declare-financial-statements-through-the-electronic-system-edi/";

/**
 * Annual financial statement services confirmed by the owner on 2026-12-26.
 * Financial analysis is paid; the initial consultation remains free. Legal
 * wording was checked against official Kosovo sources on the same date.
 */
export const FINANCIAL_STATEMENTS_PAGE: ServicePageContent = {
  path: "/sherbime/pasqyra-financiare",
  seoTitle: {
    al: "Pasqyra Financiare në Prishtinë dhe Kosovë — KPT Consulting",
    en: "Financial Statements in Pristina, Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Përgatitje e pasqyrave financiare vjetore, dorëzim në ATK, raportim KKRF, korrigjime dhe analizë financiare me pagesë në Prishtinë e Fushë Kosovë.",
    en: "Annual financial statement preparation, ATK submission, KKRF reporting assistance, corrections and paid financial analysis in Pristina and Fushë Kosovë.",
  },
  breadcrumb: { al: "Pasqyra financiare", en: "Financial statements" },
  serviceType: { al: "Përgatitje dhe raportim i pasqyrave financiare", en: "Financial statement preparation and reporting" },
  eyebrow: { al: "Shërbimet · Pasqyra financiare", en: "Services · Financial statements" },
  h1: {
    al: "Përgatitja e pasqyrave financiare vjetore në Kosovë",
    en: "Annual financial statement preparation in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. përgatit pasqyrat financiare vjetore, i dorëzon ato në ATK në emër të klientëve dhe ndihmon me raportimin financiar sipas kërkesave të zbatueshme të KKRF-së. Kur identifikohen gabime, ndihmojmë me korrigjimin e pasqyrave financiare.",
      en: "KPT Consulting L.L.C. prepares annual financial statements, submits them to ATK on behalf of clients and assists with financial reporting under applicable KKRF requirements. When errors are identified, we assist with correcting financial statements.",
    },
    {
      al: "Ofrojmë gjithashtu analizë financiare të fitimit, shpenzimeve dhe gjendjes së përgjithshme financiare si shërbim me pagesë. Konsulta e parë mbetet falas. Zyra jonë është në Fushë Kosovë dhe shërbejmë kryesisht klientë në Prishtinë e Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti.",
      en: "We also provide financial analysis of profit, expenses and the business’s overall financial position as a paid service. The initial consultation remains free. Our office is in Fushë Kosovë, and we primarily serve clients in Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Çfarë përfshin shërbimi i pasqyrave financiare", en: "What the financial statements service includes" },
  included: [
    {
      title: { al: "Përgatitja e pasqyrave vjetore", en: "Annual financial statement preparation" },
      text: {
        al: "Përgatitja e pasqyrave financiare vjetore sipas të dhënave dhe kërkesave raportuese të biznesit tuaj.",
        en: "Preparation of annual financial statements using your business’s data and applicable reporting requirements.",
      },
    },
    {
      title: { al: "Dorëzimi në ATK", en: "Submission to ATK" },
      text: {
        al: "Dorëzimi i pasqyrave financiare në ATK në emër të klientëve, sipas procedurës përkatëse.",
        en: "Submission of financial statements to ATK on behalf of clients using the applicable procedure.",
      },
    },
    {
      title: { al: "Raportimi sipas KKRF-së", en: "KKRF financial reporting assistance" },
      text: {
        al: "Ndihmë me raportimin financiar sipas kërkesave të zbatueshme të Këshillit të Kosovës për Raportim Financiar.",
        en: "Assistance with financial reporting under applicable Kosovo Council for Financial Reporting requirements.",
      },
    },
    {
      title: { al: "Korrigjimi i pasqyrave", en: "Financial statement corrections" },
      text: {
        al: "Korrigjim i pasqyrave financiare kur identifikohen gabime, pas shqyrtimit të rrethanave dhe procedurës përkatëse.",
        en: "Correction of financial statements when errors are identified, following review of the circumstances and applicable procedure.",
      },
    },
    {
      title: { al: "Analiza financiare — shërbim me pagesë", en: "Financial analysis — paid service" },
      text: {
        al: "Analizë e fitimit, shpenzimeve dhe gjendjes së përgjithshme financiare. Ky shërbim ofrohet me pagesë dhe nuk është konsulta falas.",
        en: "Analysis of profit, expenses and the overall financial position. This is a paid service and is not the free consultation.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime që lidhen me raportimin financiar", en: "Services related to financial reporting" },
  relatedIntro: {
    al: "Pasqyrat financiare mbështeten në evidencat, detyrimet tatimore dhe fazën e biznesit tuaj:",
    en: "Financial statements build on your records, tax obligations and the stage of your business:",
  },
  related: [
    {
      title: { al: "Kontabiliteti dhe mbajtja e librave", en: "Accounting and bookkeeping" },
      text: {
        al: "Evidencat financiare dhe librat kontabël formojnë bazën për përgatitjen e pasqyrave vjetore.",
        en: "Financial records and accounting books provide the basis for preparing annual statements.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Deklarimet tatimore dhe TVSH", en: "Tax filings and VAT" },
      text: {
        al: "Ndihmë me deklarimet tatimore, regjistrimin për TVSH dhe çështjet me ATK.",
        en: "Assistance with tax filings, VAT registration and matters with ATK.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve tatimore dhe TVSH-së", en: "See the tax filing and VAT service" },
      },
    },
    {
      title: { al: "Regjistrimi i biznesit", en: "Business registration" },
      text: {
        al: "Ndihmë me krijimin e biznesit dhe hapat fillestarë para fillimit të raportimit financiar.",
        en: "Assistance with establishing a business and the initial steps before financial reporting begins.",
      },
      link: {
        to: "/sherbime/regjistrim-biznesi",
        label: { al: "Shiko shërbimin e regjistrimit të biznesit", en: "See the business registration service" },
      },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: [
    {
      al: "Biznese individuale dhe Sh.P.K. që përgatisin pasqyra financiare vjetore.",
      en: "Individual businesses and LLCs preparing annual financial statements.",
    },
    {
      al: "Biznese që kërkojnë ndihmë me dorëzimin e pasqyrave në ATK.",
      en: "Businesses seeking assistance with submitting statements to ATK.",
    },
    {
      al: "Biznese që kanë nevojë për korrigjim ose ndihmë me raportimin sipas KKRF-së.",
      en: "Businesses needing corrections or assistance with KKRF reporting.",
    },
    {
      al: "Pronarë që kërkojnë analizë me pagesë të fitimit, shpenzimeve dhe gjendjes financiare.",
      en: "Owners seeking paid analysis of profit, expenses and financial position.",
    },
  ],
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Përgatitja dhe dorëzimi", en: "Preparation and submission" },
      text: {
        al: "Përcaktojmë të dhënat e nevojshme, përgatisim pasqyrat dhe vazhdojmë me dorëzimin ose analizën me pagesë sipas marrëveshjes.",
        en: "We agree on the required data, prepare the statements and continue with submission or paid analysis as agreed.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për pasqyrat financiare në Kosovë",
    en: "Frequently asked questions about financial statements in Kosovo",
  },
  faq: [
    {
      title: { al: "Çfarë janë pasqyrat financiare?", en: "What are financial statements?" },
      text: {
        al: "Pasqyrat financiare paraqesin pozicionin financiar, performancën dhe rrjedhjen e parave të biznesit për periudhën raportuese. Përgatitja e tyre është e ndarë nga analiza financiare: e para harton raportet, ndërsa analiza me pagesë ndihmon për të interpreuar fitimin, shpenzimet dhe gjendjen financiare.",
        en: "Financial statements present the business’s financial position, performance and cash flows for the reporting period. Their preparation is separate from financial analysis: preparation produces the reports, while paid analysis helps interpret profit, expenses and financial position.",
      },
    },
    {
      title: { al: "Çfarë përfshihet në pasqyrat financiare vjetore?", en: "What is included in annual financial statements?" },
      text: {
        al: "Ligji Nr. 06/L-032 përfshin pasqyrën e pozitës financiare, pasqyrën e të ardhurave përmbledhëse, pasqyrën e rrjedhës së parasë, pasqyrën e ndryshimeve në ekuitet dhe shënimet sqaruese. Formati dhe kërkesat e thjeshtuara mund të ndryshojnë sipas klasifikimit të ndërmarrjes; përcaktojmë komponentet e aplikueshme për biznesin tuaj.",
        en: "Law No. 06/L-032 includes the statement of financial position, statement of comprehensive income, cash flow statement, statement of changes in equity and explanatory notes. Format and simplified requirements may vary by entity classification; we determine the components applicable to your business.",
      },
    },
    {
      title: { al: "Cilat dokumente duhen për përgatitjen e tyre?", en: "What documents are needed to prepare them?" },
      text: {
        al: "Dokumentet dhe të dhënat varen nga evidencat, aktiviteti dhe kërkesat raportuese të biznesit. Listën e saktë e përcaktojmë gjatë konsultës së parë pas shqyrtimit të rastit, pa paracaktuar një listë të njëjtë për çdo klient.",
        en: "The documents and data depend on the business’s records, activity and reporting requirements. We agree on the exact list during the initial consultation after reviewing the case, rather than assuming one list applies to every client.",
      },
    },
    {
      title: { al: "A ndihmoni me raportimin dhe deklarimin në ATK?", en: "Do you help with reporting and filing to ATK?" },
      text: {
        al: "Po. Përgatitim pasqyrat financiare dhe i dorëzojmë ato në ATK në emër të klientëve. ATK ofron deklarimin elektronik përmes EDI-së; para dorëzimit shqyrtojmë kërkesat aktuale për kategorinë dhe rrethanat e biznesit tuaj.",
        en: "Yes. We prepare financial statements and submit them to ATK on behalf of clients. ATK provides electronic filing through EDI; before submission, we review the current requirements for your business’s category and circumstances.",
      },
    },
    {
      title: { al: "A mund të ndihmoni me korrigjimin e pasqyrave financiare?", en: "Can you help correct financial statements?" },
      text: {
        al: "Po. Kur identifikohen gabime, shqyrtojmë të dhënat dhe ndihmojmë me korrigjimin e pasqyrave financiare. Hapat e korrigjimit varen nga gabimi, kanali i dorëzimit dhe rregullat që aplikohen për rastin.",
        en: "Yes. When errors are identified, we review the data and assist with correcting financial statements. The correction steps depend on the error, submission channel and rules applicable to the case.",
      },
    },
    {
      title: { al: "A ofroni shërbime për biznese individuale dhe Sh.P.K.?", en: "Do you provide services for individual businesses and LLCs?" },
      text: {
        al: "Po. Ndihmojmë bizneset individuale dhe Sh.P.K. me përgatitjen, dorëzimin dhe korrigjimin e pasqyrave financiare, si dhe me raportimin sipas kërkesave të zbatueshme të KKRF-së.",
        en: "Yes. We assist individual businesses and LLCs with preparing, submitting and correcting financial statements, as well as reporting under applicable KKRF requirements.",
      },
    },
    {
      title: { al: "Çfarë përfshin analiza financiare dhe a është falas?", en: "What does financial analysis include, and is it free?" },
      text: {
        al: "Analiza financiare shqyrton fitimin, shpenzimet dhe gjendjen e përgjithshme financiare të biznesit. Është shërbim me pagesë dhe nuk përfshihet falas në konsultën fillestare ose në përgatitjen e pasqyrave. Çmimi dhe fushëveprimi përcaktohen në ofertë.",
        en: "Financial analysis reviews the business’s profit, expenses and overall financial position. It is a paid service and is not included free in the initial consultation or statement preparation. Its price and scope are set out in the quotation.",
      },
    },
    {
      title: { al: "Si mund të rezervoj konsultimin e parë falas?", en: "How can I book the first free consultation?" },
      text: {
        al: "Konsulta e parë është falas. Caktoni termin përmes formularit të kontaktit, na telefononi ose na shkruani në WhatsApp. Pas konsultës, përgatisim marrëveshjen dhe ofertën për shërbimet e kërkuara; analiza financiare mbetet shërbim me pagesë.",
        en: "The first consultation is free. Book an appointment through the contact form, call us or message us on WhatsApp. After the consultation, we prepare an agreement and quotation for the requested services; financial analysis remains a paid service.",
      },
    },
  ],
  sourceNote: {
    text: {
      al: "Përmbajtja e pasqyrave dhe dorëzimi elektronik u kontrolluan kundrejt ligjit, amendamentit të vitit 2026, udhëzimit raportues dhe udhëzimit të ATK-së më 26 dhjetor 2026. Klasifikimi, standardet dhe format e aplikueshme, afatet dhe kërkesat për rishikim ose auditim kërkojnë shqyrtim profesional sipas rastit; kjo faqe nuk zëvendëson këshillën profesionale.",
      en: "Statement content and electronic submission were checked against the law, its 2026 amendment, the reporting instruction and ATK guidance on 26 December 2026. Classification, applicable standards and formats, deadlines and review or audit requirements require case-specific professional review; this page does not replace professional advice.",
    },
    label: { al: "Burimet zyrtare: ", en: "Official sources: " },
    links: [
      {
        label: { al: "Ligji Nr. 06/L-032 për Kontabilitet, Raportim Financiar dhe Auditim", en: "Law No. 06/L-032 on Accounting, Financial Reporting and Auditing" },
        href: FINANCIAL_REPORTING_LAW,
      },
      {
        label: { al: "Ligji Nr. 10/L-025 — amendamenti i vitit 2026", en: "Law No. 10/L-025 — 2026 amendment" },
        href: FINANCIAL_REPORTING_AMENDMENT,
      },
      {
        label: { al: "Udhëzimi Administrativ MF Nr. 07/2019", en: "Administrative Instruction MF No. 07/2019" },
        href: FINANCIAL_REPORTING_INSTRUCTION,
      },
      {
        label: { al: "ATK — Deklarimi i pasqyrave financiare përmes EDI-së", en: "ATK — Financial statement filing through EDI" },
        href: ATK_FINANCIAL_STATEMENTS,
      },
    ],
  },
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Flisni me një kontabilist për pasqyra financiare", en: "Talk to an accountant about financial statements" },
  closingText: {
    al: "Na tregoni për biznesin dhe kërkesat raportuese të vitit dhe caktoni një konsultë falas me ekipin e KPT Consulting në Fushë Kosovë.",
    en: "Tell us about your business and annual reporting requirements and book a free consultation with the KPT Consulting team in Fushë Kosovë.",
  },
};

/**
 * Tax and financial consulting services confirmed by the owner on 2026-12-26.
 * Only the services explicitly identified by the owner are labelled paid; no
 * price is given for planning, budgeting or cash-flow planning.
 */
export const TAX_FINANCIAL_CONSULTING_PAGE: ServicePageContent = {
  path: "/sherbime/konsulence-tatimore-financiare",
  seoTitle: {
    al: "Konsulencë Tatimore dhe Financiare në Kosovë — KPT Consulting",
    en: "Tax & Financial Consulting in Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Konsulencë tatimore, planifikim financiar, buxhetim vjetor, fluks i parasë dhe analizë financiare me pagesë në Prishtinë e Fushë Kosovë. Konsulta e parë falas.",
    en: "Tax advisory, financial planning, annual budgeting, cash flow planning and paid financial analysis in Pristina and Fushë Kosovë. The first consultation is free.",
  },
  breadcrumb: { al: "Konsulencë tatimore dhe financiare", en: "Tax and financial consulting" },
  serviceType: { al: "Konsulencë tatimore dhe financiare për biznese", en: "Tax and financial consulting for businesses" },
  eyebrow: { al: "Shërbimet · Konsulencë", en: "Services · Consulting" },
  h1: {
    al: "Konsulencë tatimore dhe financiare për biznese në Kosovë",
    en: "Tax and financial consulting for businesses in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. ofron këshillim tatimor, planifikim tatimor, planifikim financiar dhe buxhetim vjetor, planifikim të fluksit të parasë dhe konsulencë financiare. Ndihmojmë gjithashtu me korrigjimin e deklarimeve tatimore dhe çështjet tatimore me ATK.",
      en: "KPT Consulting L.L.C. provides tax advisory and planning, financial planning and annual budgeting, cash flow planning and financial consulting. We also assist with correcting tax declarations and resolving tax-related issues with ATK.",
    },
    {
      al: "Këshillimi për reduktimin e kostos dhe përfitueshmërinë, parashikimet financiare për investime e zgjerim, konsulenca e vazhdueshme financiare dhe analiza financiare janë shërbime me pagesë. Konsulta e parë është falas. Shërbejmë kryesisht në Prishtinë dhe Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti.",
      en: "Cost-reduction and profitability advisory, financial forecasts for investment and expansion, ongoing financial consulting and financial analysis are paid services. The first consultation is free. We primarily serve Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Shërbimet e konsulencës tatimore dhe financiare", en: "Tax and financial consulting services" },
  included: [
    {
      title: { al: "Këshillim dhe planifikim tatimor", en: "Tax advisory and planning" },
      text: {
        al: "Këshillim për detyrimet tatimore dhe planifikim sipas rrethanave të biznesit, i ndarë nga përgatitja rutinë e deklarimeve tatimore.",
        en: "Advice on tax obligations and planning based on the business’s circumstances, separate from routine tax-return preparation.",
      },
    },
    {
      title: { al: "Planifikim financiar dhe buxhetim vjetor", en: "Financial planning and annual budgeting" },
      text: {
        al: "Përgatitje e planit financiar dhe buxhetit vjetor për të organizuar të hyrat, shpenzimet dhe prioritetet e biznesit gjatë vitit.",
        en: "Preparation of a financial plan and annual budget to organise revenue, expenses and business priorities throughout the year.",
      },
    },
    {
      title: { al: "Kosto dhe përfitueshmëri — shërbim me pagesë", en: "Cost and profitability advisory — paid service" },
      text: {
        al: "Shqyrtim i kostove, të hyrave dhe përfitueshmërisë për këshillim mbi reduktimin e kostos dhe vendimet financiare. Ky shërbim është me pagesë dhe nuk garanton rezultat të caktuar.",
        en: "Review of costs, revenue and profitability to advise on cost reduction and financial decisions. This is a paid service and does not guarantee a particular result.",
      },
    },
    {
      title: { al: "Parashikime financiare — shërbim me pagesë", en: "Financial forecasting — paid service" },
      text: {
        al: "Parashikime financiare për investime dhe zgjerim të biznesit, për të shqyrtuar skenarë dhe nevojat financiare. Ky shërbim është me pagesë dhe nuk garanton performancë të ardhshme.",
        en: "Financial forecasts for investments and business expansion to review scenarios and financing needs. This is a paid service and does not guarantee future performance.",
      },
    },
    {
      title: { al: "Planifikimi i fluksit të parasë", en: "Cash flow planning" },
      text: {
        al: "Planifikim i hyrjeve dhe daljeve të parasë për të ndjekur likuiditetin, periudhat e pagesave dhe nevojat e parashikuara të biznesit.",
        en: "Planning cash inflows and outflows to monitor liquidity, payment periods and the business’s anticipated needs.",
      },
    },
    {
      title: { al: "Konsulencë e vazhdueshme — shërbim me pagesë", en: "Ongoing financial consulting — paid service" },
      text: {
        al: "Konsulencë financiare mujore ose sipas kërkesës për çështjet që lindin gjatë aktivitetit të biznesit. Ky shërbim ofrohet me pagesë.",
        en: "Financial consulting monthly or on request for matters arising during business operations. This is a paid service.",
      },
    },
    {
      title: { al: "Analiza financiare — shërbim me pagesë", en: "Financial analysis — paid service" },
      text: {
        al: "Analizë e të hyrave, shpenzimeve, fitimit dhe gjendjes së përgjithshme financiare të biznesit. Analiza financiare është shërbim me pagesë.",
        en: "Analysis of the business’s revenue, expenses, profit and overall financial position. Financial analysis is a paid service.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime që lidhen me konsulencën", en: "Services related to consulting" },
  relatedIntro: {
    al: "Konsulenca mbështetet në evidencat dhe raportet e biznesit, ndërsa deklarimet rutinë janë shërbim i veçantë:",
    en: "Consulting builds on the business’s records and reports, while routine filings are a separate service:",
  },
  related: [
    {
      title: { al: "Kontabiliteti dhe mbajtja e librave", en: "Accounting and bookkeeping" },
      text: {
        al: "Evidencat financiare dhe raportet mujore për të hyrat, shpenzimet, fitimin dhe detyrimet tatimore.",
        en: "Financial records and monthly reports covering revenue, expenses, profit and tax liabilities.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Deklarimet tatimore dhe TVSH", en: "Tax filings and VAT" },
      text: {
        al: "Përgatitja dhe dorëzimi i deklarimeve, regjistrimi për TVSH dhe ndihma me korrigjimet dhe çështjet në ATK.",
        en: "Preparation and submission of declarations, VAT registration and assistance with corrections and ATK matters.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve tatimore dhe TVSH-së", en: "See the tax filing and VAT service" },
      },
    },
    {
      title: { al: "Pasqyrat financiare vjetore", en: "Annual financial statements" },
      text: {
        al: "Përgatitja dhe dorëzimi i pasqyrave vjetore, korrigjimet dhe raportimi sipas kërkesave të zbatueshme të KKRF-së.",
        en: "Preparation and submission of annual statements, corrections and reporting under applicable KKRF requirements.",
      },
      link: {
        to: "/sherbime/pasqyra-financiare",
        label: { al: "Shiko shërbimin e pasqyrave financiare", en: "See the financial statements service" },
      },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: ACCOUNTING_PAGE.audience,
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Përcaktimi i nevojave dhe fillimi", en: "Needs assessment and getting started" },
      text: {
        al: "Përcaktojmë të dhënat dhe dokumentet e nevojshme për rastin tuaj dhe fillojmë shërbimin sipas marrëveshjes.",
        en: "We identify the data and documents needed for your case and begin the service as agreed.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për konsulencën tatimore dhe financiare",
    en: "Frequently asked questions about tax and financial consulting",
  },
  faq: [
    {
      title: { al: "Çfarë përfshihet në konsulencën tatimore?", en: "What does tax consulting include?" },
      text: {
        al: "Përfshin këshillim për detyrimet tatimore, planifikim tatimor dhe ndihmë me korrigjimin e deklarimeve ose çështjet tatimore me ATK. Përgatitja dhe dorëzimi rutinë i deklarimeve janë pjesë e shërbimit të deklarimeve tatimore dhe TVSH-së.",
        en: "It includes advice on tax obligations, tax planning and assistance with correcting declarations or resolving tax issues with ATK. Routine preparation and submission of declarations is part of the separate tax filing and VAT service.",
      },
      link: {
        to: "/sherbime/deklarime-tatimore-tvsh",
        label: { al: "Shiko shërbimin e deklarimeve", en: "See the tax filing service" },
      },
    },
    {
      title: { al: "Si mund të ndihmojë KPT Consulting me planifikimin tatimor?", en: "How can KPT Consulting help with tax planning?" },
      text: {
        al: "Shqyrtojmë rrethanat dhe detyrimet tatimore të biznesit për të ofruar këshillim dhe planifikim sipas rregullave që aplikohen për rastin. Këshilla dhe hapat konkretë përcaktohen pas shqyrtimit të biznesit tuaj.",
        en: "We review the business’s circumstances and tax obligations to provide advice and planning under the rules applicable to the case. Specific advice and steps are determined after reviewing your business.",
      },
    },
    {
      title: { al: "A ndihmoni kur biznesi ka probleme me deklarimet tatimore?", en: "Do you help when a business has problems with tax declarations?" },
      text: {
        al: "Po. Ndihmojmë me korrigjimin e deklarimeve tatimore dhe zgjidhjen e çështjeve tatimore me ATK. Procedura varet nga deklarata, gabimi dhe rrethanat e rastit.",
        en: "Yes. We assist with correcting tax declarations and resolving tax-related issues with ATK. The procedure depends on the declaration, the error and the circumstances of the case.",
      },
    },
    {
      title: { al: "Çfarë përfshijnë planifikimi financiar dhe buxhetimi vjetor?", en: "What do financial planning and annual budgeting include?" },
      text: {
        al: "Planifikimi financiar organikon qëllimet dhe burimet financiare, ndërsa buxheti vjetor paraqet të hyrat dhe shpenzimet e planifikuara për vitin. Këto ndihmojnë për të ndjekur shpenzimet dhe prioritetet, pa garantuar një rezultat të caktuar.",
        en: "Financial planning organises financial goals and resources, while the annual budget sets out planned revenue and expenses for the year. These help monitor spending and priorities without guaranteeing a particular outcome.",
      },
    },
    {
      title: { al: "Si funksionon këshillimi për kosto dhe përfitueshmëri?", en: "How does cost and profitability advisory work?" },
      text: {
        al: "Shqyrtojmë kostot, të hyrat, shpenzimet dhe fitimin për të identifikuar çështje dhe mundësi për vendime më të informuara. Ky është shërbim me pagesë; çdo ndryshim varet nga vendimet dhe rrethanat e biznesit.",
        en: "We review costs, revenue, expenses and profit to identify issues and opportunities for better-informed decisions. This is a paid service; any change depends on the business’s decisions and circumstances.",
      },
    },
    {
      title: { al: "Çfarë janë parashikimet financiare dhe planifikimi i fluksit të parasë?", en: "What are financial forecasts and cash flow planning?" },
      text: {
        al: "Parashikimet financiare paraqesin skenarë për investime ose zgjerim dhe janë shërbim me pagesë. Planifikimi i fluksit të parasë organikon hyrjet dhe daljet e parave për të ndjekur likuiditetin dhe pagesat e planifikuara. Parashikimet nuk janë garanci për performancën e ardhshme.",
        en: "Financial forecasts present scenarios for investment or expansion and are a paid service. Cash flow planning organises cash inflows and outflows to monitor liquidity and planned payments. Forecasts do not guarantee future performance.",
      },
    },
    {
      title: { al: "A janë analiza financiare dhe konsulenca e vazhdueshme shërbime me pagesë?", en: "Are financial analysis and ongoing consulting paid services?" },
      text: {
        al: "Po. Analiza financiare e të hyrave, shpenzimeve, fitimit dhe gjendjes financiare është me pagesë. Edhe konsulenca financiare mujore ose sipas kërkesës është shërbim me pagesë; konsulta e parë mbetet falas.",
        en: "Yes. Financial analysis of revenue, expenses, profit and financial position is paid. Financial consulting monthly or on request is also a paid service; the first consultation remains free.",
      },
    },
    {
      title: { al: "Cilat dokumente duhen për konsultim?", en: "What documents are needed for consulting?" },
      text: {
        al: "Dokumentet varen nga shërbimi dhe rrethanat e biznesit. Për çështje tatimore, zakonisht merren faturat e shitjes dhe blerjes, ekstraktet bankare, kuponët fiskalë, dokumentet e importit dhe eksportit si dhe evidencat e pagave. Për konsulencë financiare, të dhënat e nevojshme përcaktohen pas shqyrtimit të rastit.",
        en: "The documents depend on the service and the business’s circumstances. For tax matters, typical documents include sales and purchase invoices, bank statements, fiscal receipts, import and export documents, and payroll records. For financial consulting, the required data is identified after reviewing the case.",
      },
    },
    {
      title: { al: "A është konsultimi i parë falas?", en: "Is the first consultation free?" },
      text: {
        al: "Po, konsulta e parë është falas. Kjo nuk përfshin analizën financiare, këshillimin për kosto dhe përfitueshmëri, parashikimet financiare apo konsulencën e vazhdueshme, të cilat janë me pagesë. Çmimet për planifikimin financiar, buxhetimin vjetor dhe planifikimin e fluksit të parasë nuk janë përcaktuar.",
        en: "Yes, the first consultation is free. It does not include financial analysis, cost and profitability advisory, financial forecasts or ongoing consulting, which are paid services. Pricing for financial planning, annual budgeting and cash flow planning has not been specified.",
      },
    },
  ],
  sourceNote: {
    text: {
      al: "Udhëzimi i përgjithshëm i ATK-së u kontrollua më 26 dhjetor 2026. Detyrimet dhe procedurat tatimore varen nga biznesi dhe rrethanat e rastit; kërkesat konkrete ligjore ose tatimore kërkojnë shqyrtim profesional.",
      en: "ATK’s general guidance was reviewed on 26 December 2026. Tax obligations and procedures depend on the business and the circumstances of the case; specific legal or tax requirements need professional review.",
    },
    label: { al: "Burimi zyrtar: ", en: "Official source: " },
    links: [
      {
        label: { al: "ATK — Informata të përgjithshme për tatimet në Kosovë", en: "ATK — General tax information for Kosovo" },
        href: ATK_GENERAL,
      },
    ],
  },
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Flisni me një këshilltar tatimor dhe financiar", en: "Talk to a tax and financial advisor" },
  closingText: {
    al: "Na tregoni për biznesin dhe çështjen që doni të shqyrtoni dhe caktoni konsultën e parë falas me ekipin e KPT Consulting në Fushë Kosovë.",
    en: "Tell us about your business and the matter you want to review, and book a free initial consultation with the KPT Consulting team in Fushë Kosovë.",
  },
};

/**
 * Financial software services confirmed by the owner on 2026-12-26. No brands,
 * licensing terms, prices, support hours or outcome guarantees are stated.
 */
export const FINANCIAL_SOFTWARE_PAGE: ServicePageContent = {
  path: "/sherbime/program-financiar-digjitalizim",
  seoTitle: {
    al: "Program Financiar dhe Digjitalizim në Kosovë — KPT Consulting",
    en: "Financial Software & Digitalisation in Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Instalim dhe konfigurim programesh financiare, digjitalizim kontabiliteti, migrim të dhënash, trajnim stafi dhe mbështetje në Prishtinë e Fushë Kosovë.",
    en: "Financial software installation and configuration, accounting digitalisation, data migration, staff training and support in Pristina and Fushë Kosovë.",
  },
  breadcrumb: { al: "Program financiar dhe digjitalizim", en: "Financial software and digitalisation" },
  serviceType: { al: "Implementim programesh financiare dhe digjitalizim", en: "Financial software implementation and digitalisation" },
  eyebrow: { al: "Shërbimet · Program dhe digjitalizim", en: "Services · Software and digitalisation" },
  h1: {
    al: "Program financiar dhe digjitalizim i kontabilitetit në Kosovë",
    en: "Financial software implementation and business digitalisation in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. instalon dhe konfiguron programe financiare, ndihmon kalimin nga kontabiliteti manual në atë digjital dhe migron të dhënat nga programet kontabël ekzistuese në sisteme të reja.",
      en: "KPT Consulting L.L.C. installs and configures financial software, assists with moving from manual to digital accounting, and migrates data from existing accounting software to new systems.",
    },
    {
      al: "Ofrojmë trajnim për punonjësit e klientit dhe mbështetje teknike e funksionale pas implementimit. Konsulta e parë është falas. Shërbejmë kryesisht në Prishtinë dhe Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti.",
      en: "We provide training for client employees and technical and functional support after implementation. The first consultation is free. We primarily serve Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Shërbimet e programit financiar dhe digjitalizimit", en: "Financial software and digitalisation services" },
  included: [
    {
      title: { al: "Instalim dhe konfigurim", en: "Installation and configuration" },
      text: {
        al: "Instalimi dhe konfigurimi i programit financiar sipas nevojave të përcaktuara për biznesin tuaj.",
        en: "Installation and configuration of financial software according to the identified needs of your business.",
      },
    },
    {
      title: { al: "Kalimi në kontabilitet digjital", en: "Transition to digital accounting" },
      text: {
        al: "Ndihmë për kalimin nga evidencat manuale në kontabilitet digjital dhe organizimin e proceseve në program financiar.",
        en: "Assistance with moving from manual records to digital accounting and organising processes in financial software.",
      },
    },
    {
      title: { al: "Trajnimi i punonjësve", en: "Employee training" },
      text: {
        al: "Trajnim i punonjësve të klientit për përdorimin e programit financiar në punët që u takojnë.",
        en: "Training for client employees on using financial software for their assigned work.",
      },
    },
    {
      title: { al: "Mbështetje pas implementimit", en: "Post-implementation support" },
      text: {
        al: "Mbështetje teknike dhe funksionale pas implementimit për çështjet që lidhen me përdorimin e sistemit.",
        en: "Technical and functional support after implementation for matters related to using the system.",
      },
    },
    {
      title: { al: "Migrimi i të dhënave", en: "Data migration" },
      text: {
        al: "Migrim i të dhënave nga programi kontabël ekzistues në sistemin e ri, sipas të dhënave dhe sistemeve të përfshira.",
        en: "Migration of data from your existing accounting software to the new system, based on the data and systems involved.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime që lidhen me digjitalizimin", en: "Services related to digitalisation" },
  relatedIntro: {
    al: "Programi financiar mbështet punën e përditshme, ndërsa shërbimet e tjera të KPT Consulting ndjekin nevojat kontabël dhe financiare:",
    en: "Financial software supports day-to-day work, while KPT Consulting’s other services address accounting and financial needs:",
  },
  related: [
    {
      title: { al: "Kontabiliteti dhe mbajtja e librave", en: "Accounting and bookkeeping" },
      text: {
        al: "Mbajtja e librave kontabël, evidencave financiare dhe raporteve mujore për biznesin.",
        en: "Bookkeeping, financial records and monthly business reports.",
      },
      link: {
        to: "/sherbime/kontabilitet",
        label: { al: "Shiko shërbimin e kontabilitetit", en: "See the accounting service" },
      },
    },
    {
      title: { al: "Menaxhimi i pagave", en: "Payroll management" },
      text: {
        al: "Përgatitja e pagave, llogaritjet, deklarimet në ATK dhe ndihma me regjistrimin e punonjësve në EDI.",
        en: "Payroll preparation, calculations, ATK declarations and assistance with employee registration in EDI.",
      },
      link: {
        to: "/sherbime/menaxhimi-i-pagave",
        label: { al: "Shiko shërbimin e menaxhimit të pagave", en: "See the payroll management service" },
      },
    },
    {
      title: { al: "Konsulenca tatimore dhe financiare", en: "Tax and financial consulting" },
      text: {
        al: "Planifikim tatimor dhe financiar, buxhetim vjetor, fluks i parasë, analizë financiare dhe konsulencë.",
        en: "Tax and financial planning, annual budgeting, cash flow, financial analysis and consulting.",
      },
      link: {
        to: "/sherbime/konsulence-tatimore-financiare",
        label: { al: "Shiko shërbimin e konsulencës", en: "See the consulting service" },
      },
    },
  ],
  audienceTitle: ACCOUNTING_PAGE.audienceTitle,
  audience: ACCOUNTING_PAGE.audience,
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Implementimi dhe mbështetja", en: "Implementation and support" },
      text: {
        al: "Vazhdojmë me instalimin, konfigurimin, migrimin dhe trajnim sipas marrëveshjes, pastaj ofrojmë mbështetje teknike e funksionale pas implementimit.",
        en: "We proceed with the agreed installation, configuration, migration and training, then provide technical and functional support after implementation.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për programet financiare dhe digjitalizimin",
    en: "Frequently asked questions about financial software and digitalisation",
  },
  faq: [
    {
      title: { al: "Çfarë programesh financiare përdor KPT Consulting?", en: "What financial software does KPT Consulting use?" },
      text: {
        al: "KPT Consulting përdor programe të ndryshme kontabël të ofruara nga partnerët e saj. Programi dhe konfigurimi për rastin tuaj shqyrtohen sipas nevojave dhe sistemit ekzistues, pa paracaktuar një markë të vetme.",
        en: "KPT Consulting uses various accounting programs supplied by its partners. The software and configuration for your case are reviewed according to your needs and existing system, without assuming a single brand.",
      },
    },
    {
      title: { al: "Si ndihmon digjitalizimi i kontabilitetit biznesin?", en: "How does accounting digitalisation help a business?" },
      text: {
        al: "Digjitalizimi organikon evidencat dhe proceset kontabël në një sistem digjital. Kalimi nga regjistrimet manuale mund të ndihmojë në qasjen dhe ndjekjen e të dhënave; përfitimet praktike varen nga proceset dhe përdorimi i biznesit tuaj.",
        en: "Digitalisation organises accounting records and processes in a digital system. Moving from manual records can help with accessing and tracking data; the practical benefits depend on your business’s processes and usage.",
      },
    },
    {
      title: { al: "A ndihmoni me implementimin e programeve financiare?", en: "Do you help implement financial software?" },
      text: {
        al: "Po. Ofrojmë instalim dhe konfigurim, ndihmë me kalimin nga kontabiliteti manual, migrim të dhënash, trajnim të punonjësve dhe mbështetje teknike e funksionale pas implementimit.",
        en: "Yes. We provide installation and configuration, assistance with moving from manual accounting, data migration, employee training, and technical and functional support after implementation.",
      },
    },
    {
      title: { al: "A mund të kaloj nga evidencat manuale në një program financiar?", en: "Can I move from manual records to financial software?" },
      text: {
        al: "Po. Ndihmojmë me kalimin nga kontabiliteti manual në atë digjital. Në konsultën e parë shqyrtojmë evidencat dhe proceset ekzistuese për të përcaktuar hapat e nevojshëm për rastin tuaj.",
        en: "Yes. We assist with moving from manual to digital accounting. At the first consultation, we review your existing records and processes to identify the steps needed for your case.",
      },
    },
    {
      title: { al: "A mund të përdor programin tim ekzistues?", en: "Can I keep using my existing software?" },
      text: {
        al: "Kjo varet nga programi, të dhënat dhe qëllimi i ndryshimit. Ofrojmë migrim nga programi kontabël ekzistues në sisteme të reja; gjatë shqyrtimit përcaktojmë çfarë të dhënash dhe sistemi përfshihet, pa garantuar përputhje me çdo program.",
        en: "That depends on the software, data and intended change. We provide migration from existing accounting software to new systems; during the review, we identify the data and systems involved without guaranteeing compatibility with every program.",
      },
    },
    {
      title: { al: "A ofroni trajnim për stafin?", en: "Do you provide staff training?" },
      text: {
        al: "Po. Trajnojmë punonjësit e klientit për përdorimin e programit financiar. Përmbajtja e trajtimit përcaktohet sipas sistemit dhe punëve që stafi do të kryejë.",
        en: "Yes. We train client employees to use financial software. The training content is based on the system and the work employees will perform.",
      },
    },
    {
      title: { al: "A ofroni mbështetje pas implementimit?", en: "Do you provide support after implementation?" },
      text: {
        al: "Po. Ofrojmë mbështetje teknike dhe funksionale pas implementimit. Nevojat e mbështetjes për rastin tuaj shqyrtohen sipas sistemit dhe çështjeve që lindin gjatë përdorimit.",
        en: "Yes. We provide technical and functional support after implementation. Support needs for your case are reviewed according to the system and issues arising during use.",
      },
    },
    {
      title: { al: "A është konsultimi i parë falas?", en: "Is the first consultation free?" },
      text: {
        al: "Po, konsulta e parë është falas. Në të shqyrtojmë programin, evidencat dhe nevojat tuaja për implementim, migrim, trajnim ose mbështetje, pastaj biem dakord për shërbimet.",
        en: "Yes, the first consultation is free. We review your software, records and needs for implementation, migration, training or support, then agree on the services.",
      },
    },
  ],
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Planifikoni digjitalizimin e kontabilitetit?", en: "Planning to digitalise your accounting?" },
  closingText: {
    al: "Na tregoni për evidencat, programin dhe nevojat e biznesit tuaj dhe caktoni konsultën e parë falas me KPT Consulting në Fushë Kosovë.",
    en: "Tell us about your records, software and business needs, and book a free initial consultation with KPT Consulting in Fushë Kosovë.",
  },
};

/**
 * Grant and subsidy consulting services confirmed by the owner on 2026-12-26.
 * Four services are explicitly paid; opportunity-search pricing is unspecified.
 * No funding call, eligibility rule, deadline or approval outcome is asserted.
 */
export const GRANTS_SUBSIDIES_PAGE: ServicePageContent = {
  path: "/sherbime/grante-subvencione",
  seoTitle: {
    al: "Grante dhe Subvencione për Biznese në Kosovë — KPT Consulting",
    en: "Grant & Subsidy Application Consulting in Kosovo — KPT Consulting",
  },
  seoDescription: {
    al: "Ndihmë për gjetjen e granteve dhe subvencioneve në Kosovë. Aplikimet, planet e biznesit, projeksionet, dokumentacioni dhe raportimi janë me pagesë. Konsulta e parë falas.",
    en: "Assistance finding business grants and subsidies in Kosovo. Applications, business plans, projections, documentation and reporting are paid services. The first consultation is free.",
  },
  breadcrumb: { al: "Grante dhe subvencione", en: "Grants and subsidies" },
  serviceType: { al: "Konsulencë për aplikime për grante dhe subvencione", en: "Grant and subsidy application consulting" },
  eyebrow: { al: "Shërbimet · Grante dhe subvencione", en: "Services · Grants and subsidies" },
  h1: {
    al: "Konsulencë për grante dhe subvencione për biznese në Kosovë",
    en: "Grant and subsidy application consulting for businesses in Kosovo",
  },
  intro: [
    {
      al: "KPT Consulting L.L.C. ndihmon bizneset e reja dhe ekzistuese në gjetjen e granteve dhe subvencioneve relevante, përgatitjen e aplikimeve, planet e biznesit dhe projeksionet financiare, dokumentacionin e aplikimit dhe raportimin financiar pas miratimit të grantit.",
      en: "KPT Consulting L.L.C. assists new and existing businesses with finding relevant grants and subsidies, preparing applications, business plans and financial projections, application documentation, and financial reporting after grant approval.",
    },
    {
      al: "Konsulta e parë është falas. Përgatitja e aplikimit, planet e biznesit dhe projeksionet financiare, dokumentacioni dhe raportimi pas miratimit janë shërbime me pagesë. Çmimi për ndihmën në gjetjen e mundësive të financimit nuk është i specifikuar. Shërbejmë kryesisht në Prishtinë dhe Fushë Kosovë; klientët në pjesë të tjera të Kosovës i shërbejmë rast pas rasti.",
      en: "The first consultation is free. Application preparation, business plans and financial projections, documentation and post-approval reporting are paid services. Pricing for assistance with finding funding opportunities has not been specified. We primarily serve Pristina and Fushë Kosovë; clients elsewhere in Kosovo are served on a case-by-case basis.",
    },
  ],
  cta: ACCOUNTING_PAGE.cta,
  includedTitle: { al: "Shërbimet për grante dhe subvencione", en: "Grant and subsidy consulting services" },
  included: [
    {
      title: { al: "Gjetja e granteve dhe subvencioneve", en: "Finding grants and subsidies" },
      text: {
        al: "Ndihmë për identifikimin e mundësive relevante të financimit për biznesin tuaj dhe shqyrtimin e udhëzimeve të thirrjeve të publikuara.",
        en: "Assistance identifying relevant funding opportunities for your business and reviewing the guidance of published calls.",
      },
    },
    {
      title: { al: "Përgatitja e aplikimit — shërbim me pagesë", en: "Grant application preparation — paid service" },
      text: {
        al: "Përgatitje e aplikimit për grant ose subvencion sipas kërkesave të thirrjes përkatëse. Ky shërbim është me pagesë.",
        en: "Preparation of a grant or subsidy application according to the requirements of the relevant call. This is a paid service.",
      },
    },
    {
      title: { al: "Plan biznesi dhe projeksione — shërbim me pagesë", en: "Business plan and projections — paid service" },
      text: {
        al: "Përgatitje e planit të biznesit dhe projeksioneve financiare që kërkohen për aplikimin. Ky shërbim është me pagesë.",
        en: "Preparation of the business plan and financial projections required for the application. This is a paid service.",
      },
    },
    {
      title: { al: "Dokumentacioni i aplikimit — shërbim me pagesë", en: "Application documentation — paid service" },
      text: {
        al: "Përgatitje e dokumentacionit të aplikimit sipas listës dhe udhëzimeve të thirrjes përkatëse. Ky shërbim është me pagesë.",
        en: "Preparation of application documentation according to the checklist and guidance of the relevant call. This is a paid service.",
      },
    },
    {
      title: { al: "Raportimi pas miratimit — shërbim me pagesë", en: "Post-approval reporting — paid service" },
      text: {
        al: "Ndihmë me raportimin financiar pas miratimit të grantit, sipas kërkesave të financuesit dhe marrëveshjes përkatëse. Ky shërbim është me pagesë.",
        en: "Assistance with financial reporting after grant approval, according to the funder’s requirements and the relevant agreement. This is a paid service.",
      },
    },
  ],
  relatedTitle: { al: "Shërbime që lidhen me aplikimet për grante", en: "Services related to grant applications" },
  relatedIntro: {
    al: "Planet, projeksionet dhe raportimi mbështeten në të dhënat financiare dhe dokumentet e biznesit:",
    en: "Plans, projections and reporting draw on the business’s financial data and documents:",
  },
  related: [
    {
      title: { al: "Konsulenca tatimore dhe financiare", en: "Tax and financial consulting" },
      text: {
        al: "Planifikim financiar, buxhetim vjetor, parashikime për investime dhe zgjerim, fluks i parasë dhe analizë financiare.",
        en: "Financial planning, annual budgeting, forecasts for investment and expansion, cash flow and financial analysis.",
      },
      link: {
        to: "/sherbime/konsulence-tatimore-financiare",
        label: { al: "Shiko shërbimin e konsulencës financiare", en: "See the financial consulting service" },
      },
    },
    {
      title: { al: "Regjistrimi i biznesit", en: "Business registration" },
      text: {
        al: "Ndihmë me regjistrimin në ARBK, dokumentet e themelimit dhe ndihmën tatimore pas regjistrimit për bizneset e reja.",
        en: "Assistance with ARBK registration, incorporation documents and post-registration tax assistance for new businesses.",
      },
      link: {
        to: "/sherbime/regjistrim-biznesi",
        label: { al: "Shiko shërbimin e regjistrimit të biznesit", en: "See the business registration service" },
      },
    },
    {
      title: { al: "Pasqyrat financiare vjetore", en: "Annual financial statements" },
      text: {
        al: "Përgatitje dhe dorëzim i pasqyrave financiare, korrigjime dhe analizë e gjendjes financiare të biznesit.",
        en: "Preparation and submission of financial statements, corrections and analysis of the business’s financial position.",
      },
      link: {
        to: "/sherbime/pasqyra-financiare",
        label: { al: "Shiko shërbimin e pasqyrave financiare", en: "See the financial statements service" },
      },
    },
  ],
  audienceTitle: { al: "Për kë është ky shërbim", en: "Who this service is for" },
  audience: [
    {
      al: "Biznese të reja që eksplorojnë mundësi grantesh dhe subvencionesh.",
      en: "New businesses exploring grant and subsidy opportunities.",
    },
    {
      al: "Biznese ekzistuese që përgatisin një projekt ose investim për aplikim.",
      en: "Existing businesses preparing a project or investment for an application.",
    },
    {
      al: "Aplikues që kanë nevojë për plan biznesi, projeksione financiare ose dokumentacion.",
      en: "Applicants who need a business plan, financial projections or documentation.",
    },
    {
      al: "Përfitues të granteve që kanë nevojë për ndihmë me raportimin financiar pas miratimit.",
      en: "Grant recipients who need assistance with financial reporting after approval.",
    },
  ],
  processTitle: ACCOUNTING_PAGE.processTitle,
  process: [
    ...ACCOUNTING_PAGE.process.slice(0, 2),
    {
      title: { al: "Përgatitja dhe mbështetja", en: "Preparation and support" },
      text: {
        al: "Përgatisim aplikimin, planin, projeksionet ose dokumentacionin sipas marrëveshjes dhe kërkesave të thirrjes. Pas miratimit, ndihmojmë me raportimin financiar kur kjo përfshihet në shërbimin e dakordësuar.",
        en: "We prepare the application, plan, projections or documentation as agreed and according to the call requirements. After approval, we assist with financial reporting when included in the agreed service.",
      },
    },
  ],
  faqTitle: {
    al: "Pyetje të shpeshta për grante dhe subvencione për biznese",
    en: "Frequently asked questions about business grants and subsidies",
  },
  faq: [
    {
      title: { al: "Çfarë ndihme ofron KPT Consulting për grante dhe subvencione?", en: "What grant and subsidy assistance does KPT Consulting provide?" },
      text: {
        al: "Ndihmojmë në gjetjen e mundësive relevante, përgatitjen e aplikimeve, planet e biznesit dhe projeksionet financiare, dokumentacionin e aplikimit dhe raportimin financiar pas miratimit të grantit.",
        en: "We assist with finding relevant opportunities, preparing applications, business plans and financial projections, application documentation, and financial reporting after grant approval.",
      },
    },
    {
      title: { al: "Si ndihmoni në gjetjen e granteve për biznese në Kosovë?", en: "How do you help find grants for businesses in Kosovo?" },
      text: {
        al: "Shqyrtojmë aktivitetin, projektin dhe nevojat e biznesit për të identifikuar mundësi relevante dhe për të lexuar udhëzimet e thirrjeve të publikuara. Kjo faqe nuk paraqet thirrje konkrete dhe nuk garanton që një thirrje e përshtatshme të jetë e hapur në çdo kohë.",
        en: "We review the business’s activity, project and needs to identify relevant opportunities and read the guidance of published calls. This page does not list specific calls or guarantee that a suitable call is open at any given time.",
      },
    },
    {
      title: { al: "A ndihmoni bizneset e reja me aplikime për grante?", en: "Do you help new businesses with grant applications?" },
      text: {
        al: "Po, bizneset e reja mund të ndihmohen me gjetjen e mundësive dhe përgatitjen e aplikimit, planit të biznesit, projeksioneve dhe dokumentacionit. E drejta për të aplikuar dhe kushtet e pranueshmërisë përcaktohen nga thirrja konkrete, jo nga KPT Consulting.",
        en: "Yes, new businesses can receive assistance with finding opportunities and preparing the application, business plan, projections and documentation. Eligibility and conditions are determined by the specific call, not by KPT Consulting.",
      },
    },
    {
      title: { al: "Çfarë përfshin përgatitja e aplikimit për grant?", en: "What does grant application preparation include?" },
      text: {
        al: "Përfshin përgatitjen e aplikimit sipas formularëve, pyeteve dhe udhëzimeve të thirrjes përkatëse, në bashkëpunim me të dhënat e biznesit. Përgatitja e aplikimit është shërbim me pagesë dhe nuk është garanci për miratim.",
        en: "It includes preparing the application according to the relevant call’s forms, questions and guidance, using the business’s information. Application preparation is a paid service and does not guarantee approval.",
      },
    },
    {
      title: { al: "A përgatisni plane biznesi dhe projeksione financiare për grante?", en: "Do you prepare business plans and financial projections for grants?" },
      text: {
        al: "Po. Përgatisim planin e biznesit dhe projeksionet financiare që kërkohen për aplikimin, bazuar në të dhënat e biznesit dhe kërkesat e thirrjes. Ky është shërbim me pagesë; projeksionet janë vlerësime dhe nuk garantojnë rezultate financiare ose miratim.",
        en: "Yes. We prepare the business plan and financial projections required for the application, based on the business’s information and call requirements. This is a paid service; projections are estimates and do not guarantee financial results or approval.",
      },
    },
    {
      title: { al: "Cilat dokumente duhen për aplikim?", en: "What documents are needed for an application?" },
      text: {
        al: "Dokumentet varen nga thirrja, projekti dhe rrethanat e biznesit. Pas shqyrtimit të udhëzimeve përkatëse, ndihmojmë me përgatitjen e dokumentacionit të kërkuar. Përgatitja e dokumentacionit është shërbim me pagesë.",
        en: "The documents depend on the call, project and business’s circumstances. After reviewing the relevant guidance, we assist with preparing the required documentation. Documentation preparation is a paid service.",
      },
    },
    {
      title: { al: "A ofroni ndihmë pas miratimit të grantit?", en: "Do you provide assistance after grant approval?" },
      text: {
        al: "Po. Ndihmojmë me raportimin financiar pas miratimit, sipas kërkesave të financuesit dhe marrëveshjes së grantit. Ky është shërbim me pagesë dhe përqendrohet në ndihmën me raportimin, jo në vendimmarrjen e financuesit.",
        en: "Yes. We assist with financial reporting after approval, according to the funder’s requirements and grant agreement. This is a paid service focused on reporting assistance, not the funder’s decision-making.",
      },
    },
    {
      title: { al: "A garantohet miratimi i grantit ose subvencionit?", en: "Is grant or subsidy approval guaranteed?" },
      text: {
        al: "Jo. Vlerësimin dhe vendimin e miratimit i bën institucioni financues sipas thirrjes dhe kritereve përkatëse. KPT Consulting ofron ndihmë profesionale në përgatitje dhe raportim, por nuk garanton miratim ose financim.",
        en: "No. The funding institution assesses the application and decides on approval under the relevant call and criteria. KPT Consulting provides professional preparation and reporting assistance but does not guarantee approval or funding.",
      },
    },
    {
      title: { al: "A është konsulta e parë falas dhe cilat shërbime janë me pagesë?", en: "Is the first consultation free, and which services are paid?" },
      text: {
        al: "Konsulta e parë është falas. Përgatitja e aplikimit, plani i biznesit dhe projeksionet financiare, dokumentacioni i aplikimit dhe raportimi financiar pas miratimit janë me pagesë. Çmimi për ndihmën në gjetjen e granteve dhe subvencioneve nuk është i specifikuar dhe shërbimi nuk paraqitet si falas.",
        en: "The first consultation is free. Application preparation, the business plan and financial projections, application documentation and post-approval financial reporting are paid. Pricing for assistance finding grants and subsidies has not been specified, and the service is not presented as free.",
      },
    },
  ],
  aboutTitle: ACCOUNTING_PAGE.aboutTitle,
  about: ACCOUNTING_PAGE.about,
  contactTitle: ACCOUNTING_PAGE.contactTitle,
  closingTitle: { al: "Po përgatiteni një aplikim për grant ose subvencion?", en: "Preparing a grant or subsidy application?" },
  closingText: {
    al: "Na tregoni për biznesin, projektin dhe fazën e aplikimit dhe caktoni konsultën e parë falas me KPT Consulting në Fushë Kosovë.",
    en: "Tell us about your business, project and application stage, and book a free initial consultation with KPT Consulting in Fushë Kosovë.",
  },
};

/** English visitors get the English versions of the official sources. */
export const SOURCE_HREF_EN: Readonly<Record<string, string>> = {
  [ATK_GENERAL]: ATK_GENERAL_EN,
  [ATK_PAYROLL_NOTICE]: ATK_PAYROLL_NOTICE_EN,
  [ATK_BUSINESS_REG]: ATK_BUSINESS_REG_EN,
  [FINANCIAL_REPORTING_LAW]: FINANCIAL_REPORTING_LAW_EN,
  [ATK_FINANCIAL_STATEMENTS]: ATK_FINANCIAL_STATEMENTS_EN,
  [VAT_LAW]: VAT_LAW_EN,
};
