import type { MouseEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { localizePath } from "@/lib/locale-url";
import { scrollToSection } from "@/lib/scroll-to-section";
import { companyQuery, pick } from "@/lib/site-content";
import { SOURCE_HREF_EN, type ServicePageContent } from "@/lib/service-pages";
import { BUSINESS_HOURS, COMPANY_LEGAL_NAME } from "@/lib/business-info";

const linkClass = "inline-flex items-center gap-1.5 text-sm font-medium text-primary underline underline-offset-4";
const h2Class = "text-2xl tracking-normal";

/** Goes to the existing contact form on the homepage. */
function ConsultButton({ label }: { label: string }) {
  const { lang } = useI18n();
  const navigate = useNavigate();
  const onClick = async (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    await navigate({ to: "/" });
    setTimeout(() => scrollToSection("kontakt"), 80);
  };
  return (
    <a
      href={`${localizePath("/", lang)}#kontakt`}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-elegant"
      style={{ background: "var(--gradient-brand)" }}
    >
      {label}
      <ArrowRight className="h-4 w-4" />
    </a>
  );
}

export function ServicePage({ content }: { content: ServicePageContent }) {
  const { lang } = useI18n();
  const { data: company } = useSuspenseQuery(companyQuery());
  const tx = (value: Parameters<typeof pick>[0]) => pick(value, lang);

  return (
    <article className="container-page py-10 md:py-14">
      <div className="mx-auto max-w-[1000px]">
        <header>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
            <BookOpen className="h-4 w-4" />
            {tx(content.eyebrow)}
          </span>
          <h1 className="mt-4 text-4xl leading-tight tracking-normal md:text-5xl">{tx(content.h1)}</h1>
          {content.intro.map((paragraph, i) => (
            <p key={i} className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">{tx(paragraph)}</p>
          ))}
          <div className="mt-7"><ConsultButton label={tx(content.cta)} /></div>
        </header>

        <section aria-labelledby="service-included" className="mt-12 border-t border-border pt-8">
          <h2 id="service-included" className={h2Class}>{tx(content.includedTitle)}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {content.included.map((item, i) => (
              <div key={i} className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-soft">
                <h3 className="text-base font-semibold tracking-normal">{tx(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(item.text)}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="service-audience" className="mt-10 border-t border-border pt-8">
          <h2 id="service-audience" className={h2Class}>{tx(content.audienceTitle)}</h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {content.audience.map((line, i) => (
              <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm leading-relaxed text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{tx(line)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="service-process" className="mt-10 border-t border-border pt-8">
          <h2 id="service-process" className={h2Class}>{tx(content.processTitle)}</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {content.process.map((step, i) => (
              <li key={i} className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-soft">
                <span className="text-xs font-semibold text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-base font-semibold tracking-normal">{tx(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(step.text)}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="service-related" className="mt-10 border-t border-border pt-8">
          <h2 id="service-related" className={h2Class}>{tx(content.relatedTitle)}</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{tx(content.relatedIntro)}</p>
          <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
            {content.related.map((item, i) => (
              <div key={i} className="min-w-0">
                <h3 className="text-base font-semibold tracking-normal">{tx(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(item.text)}</p>
                {item.link && (
                  <Link to={item.link.to} className={`mt-2 ${linkClass}`}>{tx(item.link.label)}</Link>
                )}
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="service-questions" className="mt-10 border-t border-border pt-8">
          <h2 id="service-questions" className={h2Class}>{tx(content.faqTitle)}</h2>
          <div className="mt-6 space-y-6">
            {content.faq.map((item, i) => (
              <div key={i}>
                <h3 className="text-base font-semibold tracking-normal">{tx(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{tx(item.text)}</p>
                {item.link && (
                  <Link to={item.link.to} className={`mt-2 ${linkClass}`}>{tx(item.link.label)}</Link>
                )}
              </div>
            ))}
            {content.sourceNote && (
              <div className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                <p>{tx(content.sourceNote.text)}</p>
                <p className="mt-2">
                  {tx(content.sourceNote.label)}
                  {content.sourceNote.links.map((source) => (
                    <a
                      key={source.href}
                      className="mr-4 inline-block font-medium text-primary underline underline-offset-4"
                      href={lang === "en" ? (SOURCE_HREF_EN[source.href] ?? source.href) : source.href}
                    >
                      {tx(source.label)}
                    </a>
                  ))}
                </p>
              </div>
            )}
          </div>
        </section>

        <section aria-labelledby="service-about" className="mt-10 border-t border-border pt-8">
          <div className="grid gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="min-w-0">
              <h2 id="service-about" className={h2Class}>{tx(content.aboutTitle)}</h2>
              {content.about.map((paragraph, i) => (
                <p key={i} className="mt-4 text-sm leading-relaxed text-muted-foreground">{tx(paragraph)}</p>
              ))}
            </div>
            <div className="min-w-0 rounded-lg border border-border bg-card p-5 shadow-soft">
              <h3 className="text-base font-semibold tracking-normal">{tx(content.contactTitle)}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="font-medium text-foreground">{company.legalName || COMPANY_LEGAL_NAME}</li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{company.address}</span>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="transition hover:text-primary">{company.phone}</a>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <a href={`mailto:${company.email}`} className="break-words transition hover:text-primary">{company.email}</a>
                </li>
                <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{tx(company.workingHours || BUSINESS_HOURS)}</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="service-closing" className="mt-10 rounded-lg border border-border border-t-4 border-t-primary bg-card p-6 shadow-soft md:p-8">
          <h2 id="service-closing" className={h2Class}>{tx(content.closingTitle)}</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{tx(content.closingText)}</p>
          <div className="mt-6"><ConsultButton label={tx(content.cta)} /></div>
        </section>
      </div>
    </article>
  );
}
