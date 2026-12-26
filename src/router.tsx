import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";
import { routeTree } from "./routeTree.gen";
import { isLocalizablePath, linkLang, localizePath, splitLocalePath } from "@/lib/locale-url";

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        // Data fetched during SSR is dehydrated into the HTML and reused on the
        // client, so the first client render paints identical markup (no CLS,
        // no hydration suspense fallback).
        staleTime: 60_000,
      },
    },
  });

  // Set right after creation; read lazily so links follow the current address.
  let currentPublicPath: () => string = () => "/";

  const router = createRouter({
    routeTree,
    // English pages share the Albanian route files: `/en/x` is matched as `/x`,
    // and links built while browsing in English keep the `/en` prefix.
    rewrite: {
      input: ({ url }) => {
        const { lang, path } = splitLocalePath(url.pathname);
        if (lang !== "en") return undefined;
        url.pathname = path;
        return url;
      },
      output: ({ url }) => {
        if (linkLang(currentPublicPath()) !== "en" || !isLocalizablePath(url.pathname)) return undefined;
        url.pathname = localizePath(url.pathname, "en");
        return url;
      },
    },
    context: { queryClient },
    scrollRestoration: true,
    // Prefetch the next page's code + data as soon as the user shows intent
    // (hover/touchstart on a link) — makes in-site navigation feel instant.
    defaultPreload: "intent",
    defaultPreloadDelay: 50,
    defaultPreloadStaleTime: 30_000,
  });

  currentPublicPath = () => router.history.location.pathname;

  setupRouterSsrQueryIntegration({ router, queryClient });

  return router;
};
