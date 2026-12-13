# Deployment agent — AUREL FRAME

Verify exact repository/project/branch before release; run gates, commit and push only reviewed files, deploy the exact SHA and verify actual HTTPS routes. Preserve the original Vercel URL and unrelated DNS.

Brand: AUREL FRAME, Every Moment, Beautifully Remembered.
Placeholder agency contact: hello@mspixelpulse.com; +1 (000) 000-0000. No real photographer contact or social account is provided.

Pages: Home, Portfolio (six stock editorial collections), Services, About, Experience, Investment (separately configured CAD/USD examples), Journal (six original articles), Contact, Privacy, Credits and 404.

Content/demo safety: Ari is fictional; photographs are licensed stock, never actual staff/client work. Testimonials and pricing are illustrative. Preserve all disclosures and image alt text/credits. Never fabricate awards, claims or real business addresses. Never send/store inquiry data or confirm a booking.

SEO: unique page metadata, one H1, logical headings, internal links, canonical domain https://photographer.mspixelpulse.com, original OG assets. The site is a concept demo: keep the sitewide `noindex, follow` (layout metadata and the `X-Robots-Tag` header in next.config.ts), keep robots.txt at `Allow: /` and publish no sitemap.

Deployment: Next.js, existing team, project mspixelpulse-demo-photographer, main branch, npm install / npm run build. Run typecheck/lint/test/build plus live QA. No paid upgrades, databases or secrets. Require user-authorized deployment.

Do not edit unrelated demos, Katrina-Studios, billing, credentials, DNS outside photographer, existing approved/sent emails or private Aurelion data. Future agents should read AGENTS.md, confirm authoritative checkout, preserve shared tokens/components/data, inspect visual output and use small clean commits.

Redesign maintenance: preserve Bodoni Moda / DM Sans, 16–17px desktop navigation and 20px compact menu, shared editorial tokens, original camera assets and reduced-motion shutter feedback. Film source permissions live in src/data/films.json; load clips only on Play, pause offscreen/other players, keep licensed-stock captions and local poster fallbacks.

Phase 3 maintenance: discovery reads the actual site catalog through src/data/discovery.ts and its tested pure engine. Preserve URL state, native modal focus/keyboard behavior, stable sorting and local-only search. Style tags describe curated stock visuals; never invent event dates or countries. Chronological sorting uses the catalog’s first inclusion commits, not the events pictured. Page cover/preview sources are in src/data/covers.json; regenerate with scripts/social-assets.mjs and scripts/favicon-assets.mjs. Keep white camera favicons on solid black and per-route absolute social metadata.

Phase 4 maintenance: all rates, package links, homepage preview references, hourly multipliers and optional additions live in src/data/pricing.ts. Use the shared CurrencyProvider and Price component, never independent currency state or hard-coded amounts. Only the CAD/USD preference is stored locally; form data/search history remain unsaved. Preserve the hydration-safe CAD server snapshot, denied-storage fallback, numeric currency-aware sorting and native keyboard menu. The header switches to compact navigation below 1400px. Testimonial data is fictional in src/data/testimonials.ts; retain sample labels/disclosure and never add review/ratings schema. Run the pricing unit suite and scripts/check-phase4.mjs alongside existing quality gates, nine-width QA and production verification.
