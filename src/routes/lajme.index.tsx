import { breadcrumbJsonLd, localeHead } from "@/lib/seo";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Search, Newspaper, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { articlesListQuery, categoriesQuery, categoryName } from "@/lib/articles";
import { ArticleCard } from "@/components/site/ArticleCard";
import { useI18n } from "@/lib/i18n";

const PAGE_SIZE = 12;

type ListSearch = { cat?: string; q?: string; sort?: "newest" | "oldest"; page?: number };

const DEFAULTS = { cat: "all", q: "", sort: "newest" as const, page: 1 };

/** Resolves the effective (defaulted) values from a sparse search object. */
function resolve(search: ListSearch) {
  return {
    cat: search.cat ?? DEFAULTS.cat,
    q: search.q ?? DEFAULTS.q,
    sort: search.sort ?? DEFAULTS.sort,
    page: search.page ?? DEFAULTS.page,
  };
}

// Hand-rolled validator (same defaults/fallbacks as before) so the schema
// library stays out of the critical bundle. Default values are intentionally
// omitted from the URL so /lajme never 307-redirects to a fully-expanded query.
function validateListSearch(search: Record<string, unknown>): ListSearch {
  const page = Number(search.page);
  const out: ListSearch = {};
  if (typeof search.cat === "string" && search.cat && search.cat !== DEFAULTS.cat)
    out.cat = search.cat;
  if (typeof search.q === "string" && search.q) out.q = search.q;
  if (search.sort === "oldest") out.sort = "oldest";
  if (Number.isInteger(page) && page > 1) out.page = page;
  return out;
}


export const Route = createFileRoute("/lajme/")({
  staticData: { sitemap: true },
  validateSearch: validateListSearch,

  loaderDeps: ({ search }) => resolve(search),
  loader: async ({ context, deps }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(categoriesQuery()),
      context.queryClient.ensureQueryData(
        articlesListQuery({
          category: deps.cat,
          q: deps.q,
          sort: deps.sort,
          page: deps.page,
          pageSize: PAGE_SIZE,
        }),
      ),
    ]);
  },
  head: ({ match }) => {
    const lang = match.context.lang;
    const en = lang === "en";
    const locale = localeHead(lang, "/lajme");
    const title = en ? "News & Announcements — KPT Consulting" : "Lajme & Njoftime — KPT Consulting";
    return {
      meta: [
        { title },
        {
          name: "description",
          content: en
            ? "The latest news and announcements from KPT Consulting — tax and legal updates, Tax Administration of Kosovo notices, VAT, subsidies and professional developments for businesses in Kosovo."
            : "Lajmet dhe njoftimet më të fundit nga KPT Consulting — përditësime tatimore, ligjore, ATK, TVSH, subvencione dhe zhvillime profesionale për biznese në Kosovë.",
        },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content: en
            ? "Legal and tax updates for businesses — Tax Administration notices, VAT, subsidies, laws and announcements."
            : "Përditësime ligjore dhe tatimore për biznese — ATK, TVSH, subvencione, ligje dhe njoftime.",
        },
        { property: "og:type", content: "website" },
        ...locale.meta,
      ],
      links: locale.links,
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            en
              ? breadcrumbJsonLd([["Home", "/en"], ["News & Announcements", "/en/lajme"]])
              : breadcrumbJsonLd([["Ballina", "/"], ["Lajme & Njoftime", "/lajme"]]),
          ),
        },
      ],
    };
  },
  component: LajmePage,
});

function LajmePage() {
  const { t, lang } = useI18n();
  const search = resolve(Route.useSearch());
  const navigate = useNavigate({ from: "/lajme/" });
  const [qInput, setQInput] = useState(search.q);

  useEffect(() => {
    setQInput(search.q);
  }, [search.q]);

  const { data: categories = [] } = useQuery(categoriesQuery());
  const { data, isLoading } = useQuery(
    articlesListQuery({
      category: search.cat,
      q: search.q,
      sort: search.sort,
      page: search.page,
      pageSize: PAGE_SIZE,
    }),
  );

  const totalPages = Math.max(1, Math.ceil((data?.total ?? 0) / PAGE_SIZE));
  const items = data?.items ?? [];

  const setParam = (updates: Partial<ReturnType<typeof resolve>>) => {
    navigate({
      search: (prev: ListSearch) => {
        const next = { ...resolve(prev), ...updates, page: updates.page ?? 1 };
        // Keep default values out of the URL (avoids redirect-y, noisy links).
        return {
          cat: next.cat === DEFAULTS.cat ? undefined : next.cat,
          q: next.q ? next.q : undefined,
          sort: next.sort === DEFAULTS.sort ? undefined : next.sort,
          page: next.page > 1 ? next.page : undefined,
        };
      },
    });
  };


  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setParam({ q: qInput });
  };

  return (
    <>
      {/* Header */}
      <section className="container-page pt-16 md:pt-24 pb-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block text-xs uppercase tracking-[0.18em] text-primary font-medium">
            {t("news.eyebrow")}
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground">
            {t("news.pageTitle")}
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-foreground">
            {t("news.pageSubtitle")}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="container-page">
        <div className="rounded-2xl border border-border/60 bg-background/60 backdrop-blur-xl p-4 md:p-5 shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category pills */}
            <div className="flex flex-wrap gap-2">
              <FilterPill
                active={search.cat === "all"}
                onClick={() => setParam({ cat: "all" })}
              >
                {t("news.filter.all")}
              </FilterPill>
              {categories.map((c) => (
                <FilterPill
                  key={c.slug}
                  active={search.cat === c.slug}
                  onClick={() => setParam({ cat: c.slug })}
                >
                  {categoryName(c, lang)}
                </FilterPill>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="sort" className="text-xs text-muted-foreground">
                {t("news.sort")}
              </label>
              <select
                id="sort"
                value={search.sort}
                onChange={(e) =>
                  setParam({ sort: e.target.value as "newest" | "oldest" })
                }
                className="rounded-full border border-border bg-background px-3 py-1.5 text-sm"
              >
                <option value="newest">{t("news.sort.newest")}</option>
                <option value="oldest">{t("news.sort.oldest")}</option>
              </select>
            </div>
          </div>

          {/* Search */}
          <form onSubmit={submitSearch} className="mt-4 relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              aria-label={t("news.searchLabel")}
              value={qInput}
              onChange={(e) => setQInput(e.target.value)}
              placeholder={t("news.searchPlaceholder")}
              className="w-full rounded-full border border-border bg-background pl-11 pr-32 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full px-4 py-1.5 text-sm font-medium text-white shadow-soft"
              style={{ background: "var(--gradient-brand)" }}
            >
              {t("news.searchBtn")}
            </button>
          </form>
        </div>
      </section>

      {/* Grid */}
      <section className="container-page py-12 md:py-16">
        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : items.length === 0 ? (
          <div className="mx-auto max-w-md text-center py-20">
            <div
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-white"
              style={{ background: "var(--gradient-brand)" }}
            >
              <Newspaper className="h-7 w-7" />
            </div>
            <p className="mt-6 text-lg font-medium text-foreground">
              {t("news.empty.title")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("news.empty.desc")}
            </p>
          </div>
        ) : (
          <>
            <h2 className="mb-8 text-2xl font-semibold tracking-tight text-foreground">
              {t("news.listTitle")}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((a) => (
                <ArticleCard key={a.id} article={a} categories={categories} />
              ))}
            </div>

            {totalPages > 1 && (
              <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Pagination">
                <button
                  disabled={search.page <= 1}
                  onClick={() => setParam({ page: search.page - 1 })}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-4 py-2 text-sm disabled:opacity-40 hover:bg-muted transition"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {t("news.prev")}
                </button>
                <span className="text-sm text-muted-foreground px-3">
                  {search.page} / {totalPages}
                </span>
                <button
                  disabled={search.page >= totalPages}
                  onClick={() => setParam({ page: search.page + 1 })}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-4 py-2 text-sm disabled:opacity-40 hover:bg-muted transition"
                >
                  {t("news.next")}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
        active
          ? "text-white shadow-soft"
          : "border border-border bg-background/70 text-foreground/80 hover:bg-muted"
      }`}
      style={active ? { background: "var(--gradient-brand)" } : undefined}
    >
      {children}
    </button>
  );
}
