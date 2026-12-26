import { breadcrumbJsonLd, localeHead } from "@/lib/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { CalendarClock, Percent } from "lucide-react";
import { deadlinesQuery } from "@/lib/deadlines-content";
import { useI18n } from "@/lib/i18n";
import { DeadlineCountdowns } from "@/components/site/DeadlineCountdowns";

export const Route = createFileRoute("/afatet-e-deklarimit")({
  staticData: { sitemap: true },
  loader: ({ context }) => context.queryClient.ensureQueryData(deadlinesQuery()),
  head: ({ match }) => {
    const lang = match.context.lang;
    const en = lang === "en";
    const locale = localeHead(lang, "/afatet-e-deklarimit");
    const title = en
      ? "Tax deadlines in Kosovo: VAT, payroll and filings — KPT Consulting"
      : "Afatet tatimore në Kosovë: TVSH, paga dhe deklarime — KPT Consulting";
    const description = en
      ? "When are taxes filed in Kosovo? Deadlines for VAT, payroll and pension contributions, quarterly and annual filings, with a calendar and explanations based on Tax Administration of Kosovo sources."
      : "Kur deklarohen tatimet në Kosovë? Afatet për TVSH, paga e kontribute pensionale, deklarime tremujore dhe vjetore, me kalendar dhe shpjegime sipas burimeve të ATK-së.";
    const ogDescription = en
      ? "Deadlines for VAT, payroll and pension contributions and quarterly and annual filings in Kosovo, with a calendar and explanations based on Tax Administration of Kosovo sources."
      : "Afatet për TVSH, paga e kontribute pensionale dhe deklarime tremujore e vjetore në Kosovë, me kalendar dhe shpjegime sipas burimeve të ATK-së.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: ogDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...locale.meta,
      ],
      links: locale.links,
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify(
          en
            ? breadcrumbJsonLd([["Home", "/en"], ["Filing deadlines", "/en/afatet-e-deklarimit"]])
            : breadcrumbJsonLd([["Ballina", "/"], ["Afatet e deklarimit", "/afatet-e-deklarimit"]]),
        ),
      }],
    };
  },
  component: FilingDeadlinesPage,
});

const thClass = "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground";
const tdClass = "px-4 py-3 text-sm align-top";

function FilingDeadlinesPage() {
  const { data } = useSuspenseQuery(deadlinesQuery());
  const { lang } = useI18n();
  const al = lang === "sq";
  const { deadlines, rates } = data;

  return (
    <section className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-[1000px]">
        <div className="mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
            <CalendarClock className="h-4 w-4" />
            {al ? "Tatime & Kontribute" : "Taxes & Contributions"}
          </span>
          <h1 className="mt-4 text-4xl leading-tight md:text-5xl tracking-normal">
            {al ? deadlines.titleAl : deadlines.titleEn}{!(al ? deadlines.titleAl : deadlines.titleEn).toLowerCase().includes(al ? "kosov" : "kosovo") && (al ? " në Kosovë" : " in Kosovo")}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            {al
              ? "Kur duhet të deklaroni dhe paguani TVSH-në, tatimin në paga dhe kontributet pensionale? Gjeni afatet mujore, tremujore dhe vjetore në Kosovë, datën e ardhshme dhe shpjegime për periudhën që deklarohet."
              : "When should you declare and pay VAT, wage tax and pension contributions? Find Kosovo’s monthly, quarterly and annual filing deadlines, the next due date and explanations of the reporting period."}
          </p>
        </div>

        <DeadlineCountdowns groups={data.countdowns} al={al} />

        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
          {al
            ? "Afatet mujore i referohen muajit paraprak; afatet tremujore janë në muajin pas përfundimit të tremujorit. Rreshtat LB/LSH me afatin 20 vlejnë për deklaruesit e TVSH-së; për personat e tjerë, ATK përcakton deklarim tremujor deri më 15 të muajit pas tremujorit."
            : "Monthly deadlines cover the previous month; quarterly deadlines fall in the month after the quarter ends. The LB/LSH rows with a deadline of the 20th apply to VAT declarants; for other persons, TAK specifies quarterly filing by the 15th of the month after the quarter."}
        </p>
        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-soft">
          <table className="w-full min-w-[640px] border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className={thClass}>{al ? "Nr" : "No."}</th>
                <th className={thClass}>{al ? "Emërtimi i Formularit" : "Form Name"}</th>
                <th className={thClass}>{al ? "Shkurtesa" : "Abbreviation"}</th>
                <th className={thClass}>{al ? "Afati i deklarimit dhe pagesës" : "Declaration and payment deadline"}</th>
                <th className={thClass}>{al ? "Mënyra e deklarimit" : "Filing method"}</th>
              </tr>
            </thead>
            <tbody>
              {deadlines.rows.map((r, i) => (
                <tr key={i} className="border-b border-border/60 last:border-0 hover:bg-muted/30">
                  <td className={`${tdClass} text-muted-foreground`}>{i + 1}</td>
                  <td className={`${tdClass} font-medium`}>{al ? r.formAl : r.formEn}</td>
                  <td className={`${tdClass} whitespace-nowrap font-semibold text-primary`}>{r.abbr}</td>
                  <td className={tdClass}>{al ? r.deadlineAl : r.deadlineEn}</td>
                  <td className={tdClass}>{al ? r.methodAl : r.methodEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-muted-foreground">{al ? deadlines.noteAl : deadlines.noteEn}</p>

        <section aria-labelledby="deadline-questions" className="mt-10 space-y-5">
          <h2 id="deadline-questions" className="text-2xl tracking-normal">{al ? "Pyetje për afatet tatimore në Kosovë" : "Questions about Kosovo tax deadlines"}</h2>
          {[
            { q: al ? "Kur deklarohen pagat dhe kontributet pensionale?" : "When are wages and pension contributions declared?", a: al ? "WM/CM deklarohen nga data 1 deri më 15 të muajit vijues për muajin paraprak. Edhe pasqyra mujore WR ka afatin 15 të muajit vijues." : "WM/CM are filed from the 1st to the 15th of the following month for the previous month. The monthly WR statement also has a deadline of the 15th of the following month." },
            { q: al ? "Cili është afati i deklarimit të TVSH-së?" : "What is the VAT filing deadline?", a: al ? "Formulari TV deklarohet nga data 1 deri më 20 të muajit vijues për muajin paraprak. Për deklaruesit e TVSH-së, librat e blerjes dhe shitjes (LB/LSH) deklarohen deri më 20 të çdo muaji." : "The TV form is filed from the 1st to the 20th of the following month for the previous month. VAT declarants also file purchase and sales ledgers (LB/LSH) by the 20th of each month." },
            { q: al ? "Kur përfundojnë afatet tremujore?" : "When are quarterly filings due?", a: al ? "IR, IS, IL, QS dhe QL deklarohen nga data 1 deri më 15 të muajit pas përfundimit të tremujorit: 15 prill, 15 korrik, 15 tetor dhe 15 janar të vitit pasues, para shtyrjeve për ditë jo pune." : "IR, IS, IL, QS and QL are filed from the 1st to the 15th of the month after the quarter ends: 15 April, 15 July, 15 October and 15 January of the following year, before non-working-day adjustments." },
            { q: al ? "Kur deklarohen tatimet vjetore PD dhe CD?" : "When are annual PD and CD returns filed?", a: al ? "Deklaratat vjetore PD dhe CD dorëzohen nga 1 janari deri më 31 mars të vitit pasues për vitin paraprak. Për shembull, deklarimi për vitin 2026 bëhet nga 1 janari deri më 31 mars 2027, në mungesë të një shtyrjeje zyrtare." : "Annual PD and CD returns are filed from 1 January to 31 March of the following year for the previous year. For example, the 2026 return is filed from 1 January to 31 March 2027, unless an official extension applies." },
            { q: al ? "Çfarë ndodh kur afati bie në ditë jo pune?" : "What happens when a deadline falls on a non-working day?", a: al ? "Sipas ATK-së, kur data ligjore nuk është ditë pune në Kosovë, afati kalon në ditën e parë të punës pas saj. Numëruesi këtu përshtat të shtunën dhe të dielën; nuk përfshin automatikisht festat zyrtare ose shtyrjet e posaçme. Kontrolloni kalendarin dhe njoftimet e ATK-së për datën përfundimtare." : "According to TAK, when the statutory date is not a working day in Kosovo, the deadline moves to the next working day. This countdown adjusts Saturdays and Sundays; it does not automatically include public holidays or special extensions. Check TAK’s calendar and announcements for the final date." },
          ].map(({ q, a }) => <div key={q}>
            <h3 className="text-base font-semibold tracking-normal">{q}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a}</p>
          </div>)}
          <div className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
            <p>{al ? "Afatet bazë u kontrolluan kundrejt burimeve të ATK-së më 26 dhjetor 2026. Kjo faqe është udhëzuese; detyrimet varen nga statusi juaj tatimor." : "Standard deadlines were checked against TAK sources on 26 December 2026. This page is a guide; obligations depend on your tax status."}</p>
            <p className="mt-2">{al ? "Burimet zyrtare: " : "Official sources: "}<a className="font-medium text-primary underline underline-offset-4" href="https://www.atk-ks.org/portfolio/informata-te-pergjithshme-per-tatimet-ne-kosove/">{al ? "Tabela e afateve të ATK-së" : "TAK filing deadlines table"}</a>{" · "}<a className="font-medium text-primary underline underline-offset-4" href="https://crmm.atk-ks.org/sq/Public/InteractiveTaxGuide?ParentId=a27f7663-052f-4a61-2fca-08dba4862e41&StartingQuestionId=e4dea38e-c11a-4376-2fc7-08dba4862e41">{al ? "Udhëzuesi për formularët dhe periudhat" : "Guide to forms and reporting periods"}</a>{" · "}<a className="font-medium text-primary underline underline-offset-4" href="https://www.atk-ks.org/my-calendar/">{al ? "Kalendari i ATK-së" : "TAK calendar"}</a></p>
          </div>
        </section>

        <div className="mt-14 mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
            <Percent className="h-4 w-4" />
            {al ? "Shkallët në fuqi" : "Rates in force"}
          </span>
          <h2 className="mt-4 text-3xl leading-tight md:text-4xl tracking-normal">
            {al ? rates.titleAl : rates.titleEn}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border bg-card shadow-soft">
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className={thClass}>{al ? "Lloji i tatimit" : "Tax type"}</th>
                <th className={thClass}>{al ? "Pragu i qarkullimit" : "Turnover threshold"}</th>
                <th className={`${thClass} text-right`}>{al ? "Norma tatimore" : "Tax rate"}</th>
              </tr>
            </thead>
            <tbody>
              {rates.rows.map((r, i) =>
                r.section ? (
                  <tr key={i} className="border-b border-border/60 bg-muted/40">
                    <td colSpan={3} className="px-4 py-2.5 text-center text-sm font-semibold">
                      {al ? r.labelAl : r.labelEn}
                    </td>
                  </tr>
                ) : (
                  <tr key={i} className="border-b border-border/60 last:border-0 hover:bg-muted/30">
                    <td className={`${tdClass} font-medium`}>{al ? r.labelAl : r.labelEn}</td>
                    <td className={`${tdClass} text-muted-foreground`}>{al ? r.thresholdAl : r.thresholdEn}</td>
                    <td className={`${tdClass} text-right font-semibold`}>{r.rate}</td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-muted-foreground">{al ? rates.noteAl : rates.noteEn}</p>
      </div>
    </section>
  );
}
