import { test } from "node:test";
import { deepStrictEqual, ok, strictEqual } from "node:assert";
import { heroSources, isDefaultHero, responsiveWidthsFor } from "./hero-image";

const KEY = "/storage/v1/object/public/site-images/hero/1783424929273-17c7vx.png";

test("the stored default artwork uses optimized variants on any backend host", () => {
  for (const host of ["https://ulqjwinmuxijumrvsnaq.supabase.co", "https://c--x-prod.lovable.cloud"]) {
    strictEqual(isDefaultHero(host + KEY), true);
    const s = heroSources(host + KEY);
    ok(s.avifSrcSet?.includes("1536w"));
    ok(!s.src.includes(".png"));
  }
  strictEqual(isDefaultHero(null), true);
});

test("the preload resolves to the same srcset the picture uses", () => {
  const s = heroSources(undefined);
  strictEqual(s.preload?.imageSrcSet, s.avifSrcSet);
});

test("a plain custom upload is served once through the cached proxy", () => {
  const s = heroSources("https://h.supabase.co/storage/v1/object/public/site-images/hero/1-abc.png");
  deepStrictEqual(s, { src: "/api/public/img/hero/1-abc.png" });
});

test("an upload with generated variants gets a responsive srcset", () => {
  const s = heroSources("https://h.supabase.co/storage/v1/object/public/site-images/hero/1-abc-rw1200.webp");
  strictEqual(s.src, "/api/public/img/hero/1-abc-rw1200.webp");
  strictEqual(
    s.webpSrcSet,
    "/api/public/img/hero/1-abc-rw768.webp 768w, /api/public/img/hero/1-abc-rw1024.webp 1024w, /api/public/img/hero/1-abc-rw1200.webp 1200w",
  );
  strictEqual(s.avifSrcSet, undefined);
});

test("variant widths never exceed the uploaded picture", () => {
  deepStrictEqual(responsiveWidthsFor(4000), [768, 1024, 1536]);
  deepStrictEqual(responsiveWidthsFor(900), [768, 900]);
  deepStrictEqual(responsiveWidthsFor(600), [600]);
});
