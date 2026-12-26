import type { HeroTrustContent } from "@/lib/site-content";

/**
 * The trust strip is stored twice: the publicly readable record holds only the
 * items shown on the site, and a record only administrators can read holds the
 * full list, hidden items included. Hidden items must never be written to the
 * public record, because anyone can read it directly.
 */
export const HERO_TRUST_PUBLIC_KEY = "hero_trust";
export const HERO_TRUST_ADMIN_KEY = "hero_trust_admin";

export function publicHeroTrust(content: HeroTrustContent): HeroTrustContent {
  return { ...content, items: (content.items ?? []).filter((item) => item.is_active === true) };
}
