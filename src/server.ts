import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import homepageStyles from "./styles.css?inline";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Public marketing pages are identical for every visitor, so their SSR output is
 * safe to hold at the edge. The browser still revalidates on every navigation
 * (`max-age=0, must-revalidate`), while the CDN serves a warm copy for a minute
 * and keeps serving it while it refreshes in the background. This removes the
 * full backend round trip from the critical path of a cold page load.
 */
const CACHEABLE_PATHS = /^\/(?:$|lajme(?:\/|$)|rreth-nesh$|sherbimet$|kontakt$)/;
const HTML_CACHE_CONTROL =
  "public, max-age=0, must-revalidate, s-maxage=60, stale-while-revalidate=86400, stale-if-error=604800";
const CDN_CACHE_CONTROL =
  "public, s-maxage=60, stale-while-revalidate=86400, stale-if-error=604800";

function isPubliclyCacheable(request: Request): boolean {
  if (request.method !== "GET") return false;
  if (request.headers.get("authorization")) return false;
  const cookie = request.headers.get("cookie") ?? "";
  // Any signed-in visitor (admin) always gets a freshly rendered page.
  if (cookie.includes("sb-") || cookie.includes("supabase")) return false;
  const { pathname, search } = new URL(request.url);
  if (search) return false;
  return CACHEABLE_PATHS.test(pathname);
}

function isHtmlResponse(response: Response): boolean {
  return (response.headers.get("content-type") ?? "").includes("text/html");
}

const STYLESHEET_LINK = /<link\s+rel="stylesheet"\s+href="[^"]+"[^>]*>/;

/**
 * The external stylesheet is render-blocking and otherwise competes with the
 * low-priority module preloads on a cold mobile connection. Inline that same
 * generated CSS only in the homepage's server HTML: no extra request, no style
 * changes, and no CSS string added to the browser's JavaScript bundle.
 *
 * Only the head is held until the stylesheet tag arrives; the SSR body keeps
 * streaming. Other routes retain the cached external stylesheet.
 */
function inlineHomepageStyles(response: Response): Response {
  if (!response.body) return response;

  const text = response.body.pipeThrough(new TextDecoderStream());
  let pending = "";
  let headProcessed = false;

  const injected = text.pipeThrough(new TransformStream<string, string>({
    transform(chunk, controller) {
      if (headProcessed) {
        controller.enqueue(chunk);
        return;
      }

      pending += chunk;
      const hasStylesheet = STYLESHEET_LINK.test(pending);
      // Stop looking once the head has passed, even if a future template omits
      // the stylesheet link. The size guard prevents an unexpected template
      // from ever buffering the whole page.
      if (!hasStylesheet && !pending.includes("</head>") && pending.length < 262_144) return;

      const html = hasStylesheet
        ? pending.replace(STYLESHEET_LINK, `<style data-homepage-inline>${homepageStyles}</style>`)
        : pending;
      controller.enqueue(html);
      pending = "";
      headProcessed = true;
    },
    flush(controller) {
      if (pending) controller.enqueue(pending);
    },
  }));

  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("etag");
  return new Response(injected.pipeThrough(new TextEncoderStream()), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

function shouldInlineHomepageStyles(request: Request, response: Response): boolean {
  return request.method === "GET" &&
    new URL(request.url).pathname === "/" &&
    response.status === 200 &&
    isHtmlResponse(response) &&
    !response.headers.has("content-encoding") &&
    response.body !== null;
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      const rendered = shouldInlineHomepageStyles(request, normalized)
        ? inlineHomepageStyles(normalized)
        : normalized;

      // Only annotate the cache-control header: the CDN handles storage. Never
      // buffer the streamed SSR body through the Cache API — that stalls the
      // response.
      if (
        isPubliclyCacheable(request) &&
        rendered.status === 200 &&
        isHtmlResponse(rendered) &&
        !rendered.headers.has("set-cookie")
      ) {
        const headers = new Headers(rendered.headers);
        headers.set("cache-control", HTML_CACHE_CONTROL);
        // Some hosting layers rewrite `cache-control` for HTML. These CDN-scoped
        // directives are honoured independently, so the edge still serves a warm
        // copy even when the browser header is normalised downstream.
        headers.set("cdn-cache-control", CDN_CACHE_CONTROL);
        headers.set("cloudflare-cdn-cache-control", CDN_CACHE_CONTROL);
        return new Response(rendered.body, {
          status: rendered.status,
          statusText: rendered.statusText,
          headers,
        });
      }

      return rendered;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};

