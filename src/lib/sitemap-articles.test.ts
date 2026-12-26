import { test } from "node:test";
import { deepStrictEqual, rejects } from "node:assert";
import { publicArticleEntries, type SitemapArticle } from "./sitemap-articles";

const now = new Date("2026-12-26T11:49:00Z");
const article = (patch: Partial<SitemapArticle> = {}): SitemapArticle => ({
  slug: "public-news", title: "Public news", status: "published",
  published_at: "2026-12-25T12:00:00Z", updated_at: "2026-12-25T13:00:00Z", ...patch,
});
async function collectAsync<T>(source: AsyncIterable<T>): Promise<T[]> {
  const result: T[] = [];
  for await (const item of source) result.push(item);
  return result;
}
async function collect(rows: SitemapArticle[]) {
  return collectAsync(publicArticleEntries(async offset => offset === 0 ? rows : [], now));
}

test("publishing adds an article; unpublishing or deleting removes it on the next read", async () => {
  deepStrictEqual((await collect([article()])).map(entry => entry.path), ["/lajme/public-news"]);
  deepStrictEqual(await collect([article({ status: "draft" })]), []);
  deepStrictEqual(await collect([]), []);
});
test("scheduled, future and undated articles are not public sitemap entries", async () => {
  deepStrictEqual(await collect([
    article({ status: "scheduled" }), article({ published_at: "2026-12-27T00:00:00Z" }),
    article({ published_at: null }), article({ published_at: "invalid" }),
  ]), []);
});
test("every public page is read even when the backend returns short pages", async () => {
  const offsets: number[] = [];
  const rows = await collectAsync(publicArticleEntries(async offset => {
    offsets.push(offset);
    return offset < 3 ? [article({ slug: `news-${offset}` })] : [];
  }, now, 2));
  deepStrictEqual(offsets, [0, 1, 2, 3]);
  deepStrictEqual(rows.map(row => row.path), ["/lajme/news-0", "/lajme/news-1", "/lajme/news-2"]);
});
test("legacy blank slugs use the public article page's title fallback", async () => {
  deepStrictEqual((await collect([article({ slug: "", title: "Njoftim për tatimpagues" })])).map(row => row.path), ["/lajme/njoftim-per-tatimpagues"]);
});
test("lastmod comes only from an actual valid article update timestamp", async () => {
  deepStrictEqual(await collect([article({ updated_at: null })]), [{ path: "/lajme/public-news" }]);
  deepStrictEqual((await collect([article()])).map(row => row.lastmod), ["2026-12-25T13:00:00Z"]);
});
test("public source failures propagate rather than silently emitting an empty article feed", async () => {
  await rejects(collectAsync(publicArticleEntries(async () => { throw new Error("Public read failed"); }, now)), /Public read failed/);
});