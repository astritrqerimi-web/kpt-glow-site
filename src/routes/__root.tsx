import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import manropeWoff2 from "@fontsource/manrope/files/manrope-latin-600-normal.woff2?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ParticleBackground } from "@/components/site/ParticleBackground";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { getSupabase } from "@/lib/supabase-lazy";
import { LazyToaster } from "@/components/site/LazyToaster";
import { companyQuery, footerQuery } from "@/lib/site-content";
import { useSuspenseQuery } from "@tanstack/react-query";
import { I18nProvider } from "@/lib/i18n";
import { Analytics } from "@/components/site/Analytics";
import { langFromHref } from "@/lib/locale-url";


/** True when this browser holds a saved sign-in (the auth client's own storage key). */
function hasStoredSession(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("sb-") && key.endsWith("-auth-token")) return true;
    }
  } catch {
    // Storage blocked: no persisted session can exist.
  }
  return false;
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-display text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Faqja nuk u gjet</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Faqja që kërkuat nuk ekziston ose është zhvendosur.
        </p>
        <div className="mt-6">
          <Link to="/" className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium text-white" style={{ background: "var(--gradient-brand)" }}>
            Kthehu në Ballinë
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Kjo faqe nuk u ngarkua
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Diçka nuk shkoi si duhet. Provoni të rifreskoni ose kthehuni në ballinë.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium text-white"
            style={{ background: "var(--gradient-brand)" }}
          >
            Provo përsëri
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-full border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted">
            Ballina
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "google-site-verification", content: "FYWfkT9NSusCm8__RcflLRZxB8A6FBmgN27gKCPTZNg" },
      { name: "facebook-domain-verification", content: "hd4hl4Ogx2qe07qhlzmk64c3bnluyv" },
      { name: "author", content: "KPT Consulting" },
      { name: "keywords", content: "kontabilitet, tatime, TVSH, konsulence biznesi, Kosove, Fushe Kosove, KPT Consulting" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "sq_AL" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/64ccb311-1b6d-4fb6-bc2e-40aeddb29b2d" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/64ccb311-1b6d-4fb6-bc2e-40aeddb29b2d" },
    ],
    links: [
      { rel: "preload", as: "font", type: "font/woff2", href: manropeWoff2, crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico?v=7", sizes: "any" },
      { rel: "shortcut icon", href: "/favicon.ico?v=7" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png?v=7" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=7" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/kpt-favicon-v7-48.png" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/kpt-favicon-v7-96.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=7" },
      { rel: "manifest", href: "/manifest.webmanifest?v=7" },
      { rel: "preconnect", href: "https://ulqjwinmuxijumrvsnaq.supabase.co", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://ulqjwinmuxijumrvsnaq.supabase.co" },
      { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
      { rel: "dns-prefetch", href: "https://www.google-analytics.com" },
    ],
    // GA4 is loaded lazily on idle from <Analytics /> so it never blocks first paint.

  }),
  // Language of the requested address, available to every page's head().
  beforeLoad: ({ location }) => ({ lang: langFromHref(location.publicHref) }),
  loader: async ({ context }) => {
    // Site chrome (header/footer) data — awaited so the footer renders at its
    // final height in the SSR HTML instead of growing after hydration.
    await Promise.all([
      context.queryClient.ensureQueryData(companyQuery()),
      context.queryClient.ensureQueryData(footerQuery()),
    ]);
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const lang = useRouterState({ select: (s) => langFromHref(s.location.publicHref) });
  return (
    <html lang={lang}>
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();

  // Anonymous visitors never need the auth client (≈53 KB compressed), so it is
  // only fetched on the sign-in/admin pages or when a saved session exists.
  const onAuthArea = useRouterState({
    select: (s) => s.location.pathname.startsWith("/auth") || s.location.pathname.startsWith("/admin"),
  });

  useEffect(() => {
    if (!onAuthArea && !hasStoredSession()) return;
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    void getSupabase().then((supabase) => {
      if (cancelled) return;
      const { data: sub } = supabase.auth.onAuthStateChange((event) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      });
      unsubscribe = () => sub.subscription.unsubscribe();
    });
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [router, queryClient, onAuthArea]);

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <Analytics />
        <SiteChrome>
          <Outlet />
        </SiteChrome>
        <LazyToaster position="top-right" />
      </I18nProvider>
    </QueryClientProvider>

  );
}

function SiteChrome({ children }: { children: ReactNode }) {
  // Admin/auth routes hide the chrome
  const router = useRouter();
  const pathname = router.state.location.pathname;
  const chromeless = pathname.startsWith("/auth") || pathname.startsWith("/admin");
  if (chromeless) {
    return (
      <>
        <ParticleBackground />
        <div className="relative min-h-screen">{children}</div>
      </>
    );
  }
  return <PublicChrome>{children}</PublicChrome>;
}

function PublicChrome({ children }: { children: ReactNode }) {
  const { data: company } = useSuspenseQuery(companyQuery());
  return (
    <>
      <ParticleBackground />
      <div className="relative flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer company={company} />
      </div>
      <WhatsAppButton phone={company.whatsapp} />
    </>
  );
}
