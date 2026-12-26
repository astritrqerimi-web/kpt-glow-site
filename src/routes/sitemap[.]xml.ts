import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { publicArticleEntries } from "@/lib/sitemap-articles";
import { localizePath } from "@/lib/locale-url";

// The primary domain: the bare domain permanently redirects here, and every
// page canonical uses it, so sitemap URLs are the canonical ones.
const BASE_URL = "https://www.kptconsulting.al";
const ARTICLE_ROUTE = "/lajme/$slug";
const NO_CACHE = {
  "Cache-Control": "no-store",
  "CDN-Cache-Control": "no-store",
  "Cloudflare-CDN-Cache-Control": "no-store",
};

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        try {
          const router = await getRouterInstance();
          // Each public page is listed at its Albanian address and its English one.
          // Articles are published in Albanian, so only their Albanian address is listed.
          const entries = sitemapStaticPaths(router).flatMap(path =>
            localizePath(path, "en") === path ? [{ path }] : [{ path }, { path: localizePath(path, "en") }]);
          const now = new Date();
          let articles: AsyncGenerator<SitemapEntry> | undefined;
          if (isSitemapRouteIncluded(router.routesById[ARTICLE_ROUTE])) {
            const url = process.env["SUPABASE_URL"];
            const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
            if (!url || !key) throw new Error("Public sitemap connection is not configured");
            const { createClient } = await import("@supabase/supabase-js");
            const db = createClient(url, key, {
              auth: { persistSession: false, autoRefreshToken: false },
              global: { fetch: (input, init) => {
                const headers = new Headers(init?.headers);
                if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
                headers.set("apikey", key);
                return fetch(input, { ...init, headers });
              } },
            });
            articles = publicArticleEntries(async (offset, pageSize) => {
              const { data, error } = await db.from("articles")
                .select("slug,title,status,published_at,updated_at")
                .eq("status", "published").not("published_at", "is", null)
                .lte("published_at", now.toISOString()).order("id")
                .range(offset, offset + pageSize - 1);
              if (error) throw error;
              return data ?? [];
            }, now);
          }
          // Verify public data access before returning a successful response.
          const first = await articles?.next();
          const encoder = new TextEncoder();
          const seen = new Set<string>();
          const open = sitemapXML(BASE_URL, []).replace(/<\/urlset>$/, "");
          const fragment = (entry: SitemapEntry) => {
            if (seen.has(entry.path)) return "";
            seen.add(entry.path);
            return sitemapXML(BASE_URL, [entry]).slice(open.length).replace(/<\/urlset>$/, "");
          };
          const articleFragment = (entry: SitemapEntry) => {
            const slug = decodeURIComponent(entry.path.slice("/lajme/".length));
            const location = router.buildLocation({ to: ARTICLE_ROUTE, params: { slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, ARTICLE_ROUTE);
            return path ? fragment({ ...entry, path }) : "";
          };
          // Pull one XML fragment at a time so slow readers do not buffer the feed.
          async function* xmlChunks() {
            yield open;
            for (const entry of entries) yield fragment(entry);
            if (first && !first.done) yield articleFragment(first.value);
            if (articles) for await (const entry of articles) yield articleFragment(entry);
            yield "</urlset>";
          }
          const chunks = xmlChunks();
          const body = new ReadableStream<Uint8Array>({
            async pull(controller) {
              try {
                const chunk = await chunks.next();
                if (chunk.done) controller.close();
                else controller.enqueue(encoder.encode(chunk.value));
              } catch (error) {
                console.error("Sitemap stream failed", error);
                controller.error(error);
              }
            },
            async cancel() { await chunks.return(undefined); await articles?.return(undefined); },
          });
          return new Response(body, { headers: { ...NO_CACHE, "Content-Type": "application/xml; charset=utf-8" } });
        } catch (error) {
          console.error("Sitemap unavailable", error);
          return new Response("Sitemap temporarily unavailable", { status: 503, headers: NO_CACHE });
        }
      },
    },
  },
});