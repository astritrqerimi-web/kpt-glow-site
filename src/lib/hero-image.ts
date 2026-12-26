import avif768 from "@/assets/hero/hero-768.avif.asset.json";
import avif1024 from "@/assets/hero/hero-1024.avif.asset.json";
import avif1536 from "@/assets/hero/hero-1536.avif.asset.json";
import webp768 from "@/assets/hero/hero-768.webp.asset.json";
import webp1024 from "@/assets/hero/hero-1024.webp.asset.json";
import webp1536 from "@/assets/hero/hero-1536.webp.asset.json";
import { cachedImageUrl } from "@/lib/image-url";

/**
 * Fallback `src` for the default hero. It is the 58 KB WebP rendition, never
 * the 1.7 MB source PNG: every browser that cannot pick a `<source>` still
 * decodes WebP.
 */
export const DEFAULT_HERO_URL = webp1536.url;

export const HERO_SIZES = "(max-width: 640px) 92vw, (max-width: 1024px) 55vw, 640px";

export const HERO_AVIF_SRCSET = [
  `${avif768.url} 768w`,
  `${avif1024.url} 1024w`,
  `${avif1536.url} 1536w`,
].join(", ");

export const HERO_WEBP_SRCSET = [
  `${webp768.url} 768w`,
  `${webp1024.url} 1024w`,
  `${webp1536.url} 1536w`,
].join(", ");

const STORAGE_MARKER = "/storage/v1/object/public/site-images/";

/**
 * Storage keys holding the same artwork as the bundled default hero (the copy
 * referenced from the CMS). Matched by key, never by full URL: the published
 * build rewrites the backend host inside the bundle, so a full-URL comparison
 * silently fails in production and the 1.7 MB PNG is served instead.
 */
const DEFAULT_HERO_KEYS = new Set<string>(["hero/1783424929273-17c7vx.png"]);

function storageKey(url: string): string | null {
  const i = url.indexOf(STORAGE_MARKER);
  if (i === -1) return null;
  const key = url.slice(i + STORAGE_MARKER.length).split(/[?#]/)[0] ?? "";
  return key || null;
}

/** Only the known default hero artwork has pre-generated AVIF/WebP variants. */
export function isDefaultHero(url?: string | null) {
  if (!url) return true;
  const key = storageKey(url);
  return key !== null && DEFAULT_HERO_KEYS.has(key);
}

/** Widths the admin uploader generates for a hero picture. */
export const RESPONSIVE_WIDTHS = [768, 1024, 1536] as const;
const RESPONSIVE_NAME = /^(.*)-rw(\d+)\.webp$/;

/** File names of the variants stored next to an upload whose largest width is `maxWidth`. */
export function responsiveWidthsFor(maxWidth: number): number[] {
  const top = Math.min(maxWidth, RESPONSIVE_WIDTHS[RESPONSIVE_WIDTHS.length - 1] ?? maxWidth);
  return [...RESPONSIVE_WIDTHS.filter((w) => w < top), top];
}

export function responsiveKey(base: string, width: number): string {
  return `${base}-rw${width}.webp`;
}

export interface HeroSources {
  /** `src` of the `<img>` (fallback when no `<source>` applies). */
  src: string;
  avifSrcSet?: string;
  webpSrcSet?: string;
  /** Head preload that resolves to the same file the `<picture>` picks. */
  preload?: { href: string; type: string; imageSrcSet: string };
}

/**
 * Resolves what the hero `<picture>` should request for a stored image URL:
 *  - default artwork → bundled AVIF/WebP at three widths;
 *  - admin upload with generated variants (`…-rw1536.webp`) → WebP srcset;
 *  - any other upload → the single file, through the long-cache image proxy.
 */
export function heroSources(url?: string | null): HeroSources {
  if (isDefaultHero(url)) {
    return {
      src: DEFAULT_HERO_URL,
      avifSrcSet: HERO_AVIF_SRCSET,
      webpSrcSet: HERO_WEBP_SRCSET,
      preload: { href: avif1024.url, type: "image/avif", imageSrcSet: HERO_AVIF_SRCSET },
    };
  }
  const src = cachedImageUrl(url) ?? DEFAULT_HERO_URL;
  const key = url ? storageKey(url) : null;
  const match = key ? RESPONSIVE_NAME.exec(key) : null;
  const max = match ? Number(match[2]) : 0;
  if (!match || !Number.isFinite(max) || max < 1) return { src };
  const base = match[1] ?? "";
  const webpSrcSet = responsiveWidthsFor(max)
    .map((w) => `/api/public/img/${responsiveKey(base, w)} ${w}w`)
    .join(", ");
  return { src, webpSrcSet, preload: { href: src, type: "image/webp", imageSrcSet: webpSrcSet } };
}
