import { articleUrlSlug } from "./articles";
import type { SitemapEntry } from "./sitemap";

export interface SitemapArticle {
  slug: string;
  title: string;
  status: string;
  published_at: string | null;
  updated_at: string | null;
}

// Page through the public source without retaining the article collection.
export async function* publicArticleEntries(
  readPage: (offset: number, pageSize: number) => Promise<SitemapArticle[]>,
  now: Date,
  pageSize = 500,
): AsyncGenerator<SitemapEntry> {
  for (let offset = 0; ; ) {
    const rows = await readPage(offset, pageSize);
    if (rows.length === 0) return;
    for (const article of rows) {
      const publishedAt = article.published_at ? Date.parse(article.published_at) : NaN;
      if (article.status !== "published" || !Number.isFinite(publishedAt) || publishedAt > now.getTime()) continue;
      const slug = articleUrlSlug(article);
      if (!slug) continue;
      const lastmod = article.updated_at;
      yield {
        path: `/lajme/${encodeURIComponent(slug)}`,
        ...(lastmod && Number.isFinite(Date.parse(lastmod)) ? { lastmod } : {}),
      };
    }
    // The backend may return fewer than requested; only an empty page is final.
    offset += rows.length;
  }
}