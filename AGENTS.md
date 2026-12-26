<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Managed app emails use the server-only template helper and per-feature triggers; do not create queues or a generic browser send endpoint because this project uses synchronous managed delivery.
- Preserve the entities v4 resolution aliases and server-only environment loading in Vite because email rendering must work without exposing credentials.
- Let /lovable/* requests pass through app middleware unchanged because managed email endpoints authenticate their own callers.
- Keep all six scaffolded authentication email actions with the managed handler; share email-safe brand tokens between templates so branding stays consistent without altering auth dispatch.
- Declare managed email route options inline in createFileRoute so TanStack code splitting cannot introduce initialization cycles.
- Salary calculator rules and bilingual copy live in one validated site_content record; a shared cent-based payroll engine drives both conversion modes and tests, while existing admin RLS controls edits.
- Visitor contribution controls override pension rates only for the current calculation, never persist them; missing new bilingual keys use their defaults so older saved configurations remain valid.
- Payroll calculations and PDF exports run in the browser without AI or paid per-use calls; PDF generation uses the same calculated result and embedded Unicode fonts, with brand colors derived from site tokens.
- Filing countdown groups share the existing filing_deadlines content record and admin permissions; a tested civil-date engine handles recurrence separately from bilingual display, avoiding DST errors and schema changes.
- Homepage header links use native router scroll reset for cross-route navigation and prevent same-route navigation before smooth scrolling, avoiding timing races and interrupted animations.
- Serve /sitemap.xml dynamically from router sitemap decisions and session-free, paginated public article reads, without stale caching or a competing static file, so publication changes appear on the next request and private routes stay excluded.
- English pages are the same route files served under `/en` via the router's `rewrite` option (`src/lib/locale-url.ts`); language comes from the address, never from storage during rendering, so server HTML, canonical and hreflang always match the URL.
- Match stored media by its storage key, never by full backend URL, because the published build rewrites the backend host inside the bundle.
- Pages whose English address is translated (not just `/en`-prefixed) are declared once in the path map in `src/lib/locale-url.ts`; routes, canonical, hreflang, sitemap and the language switch all derive from it, so never hard-code an English path elsewhere.
- Service page copy lives in `src/lib/service-pages.ts` and renders through the shared `ServicePage` component; homepage card links come from the separate `service-page-links.ts` so page copy stays out of the homepage bundle.
