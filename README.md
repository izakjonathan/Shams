# Shams for Humanity

## v2.11.0

- [Home](/) introduces Shams for Humanity and includes the mission, gallery and newsletter.
- [Events in Denmark](/events/denmark) holds the Copenhagen lineup, programme, venue information, tickets and FAQs.
- [Events in UK](/events/uk) lists upcoming and previous UK events. Each list has an empty state until entries are published.

Use the protected `/admin` content editor. **Denmark event details** controls the event dates, venue, access and optional checkout URL. The Denmark collections control artists, programme, tickets and FAQs. Existing Denmark section headings and hero labels remain in **Homepage** under the fields marked Denmark. Under **UK events**, add a draft, preview it and publish when the first day is confirmed. The last day is optional. Events move to Previous the day after their last day in the UK. Archived events are hidden from the public site.

## 2.10.6 — Multiple admin logins

## 2.10.18 — Sun motif and original header blending

Restored the fixed header’s transparent background and original difference colour blending, removing the section-tone observer. Added a shared decorative four-point SVG sun: the existing header/hero marks now use the same shape, with small About and featured-ticket accents and a faint cropped outline in the manifesto. Most sections remain free of new decoration. Other 2.10.17 refinements remain.

## 2.10.17 — Mobile festival design refinement

Implemented the selected design review items 1, 2, 4, 5, 6, 7, 12, 13, 14 and 15. Event details now accompany the hero title; supporting type is more readable; ticket tiers are compact with shared benefits and the featured tier first in DOM order. Header tones follow section surfaces through IntersectionObserver without colour blending or a scroll listener. Artist names and arrows share a large link with mobile performance metadata. Programme hierarchy, menu Programme link and ticket emphasis, 44px touch targets, content-sized footer and brief signature sun motion complete the pass. The shared opening gradient, gallery imagery, section spacing system and programme-filter layout remain.

## 2.10.16 — One shared paper glow system

Hero/About now use the same three background washes, three independently rotated glow elements, shared theme gradient stops, opacity calculation and responsive geometry as Programme. Removed the separate five-gradient opening recipe and its 72% whole-layer fade. All layers render once on the continuous wrapper, preserving the seamless section join.

## 2.10.15 — Softer opening colour

Reduced the opacity of the complete Hero/About gradient layer from 100% to 72% at the default strength. This softens overlapping yellow cores as well as their edges, allowing the cream base to show throughout the joined surface. The seamless background and mobile layout are preserved.

## 2.10.14 — Balance the opening gradients

Reduced the yellow core from 36% to 26% and softened the middle/outer falloff so more cream shows between the glows. Yellow centres retain their original saturated colour, while the overall composition is less uniformly yellow. The shared seamless Hero/About background and all layout/motion behaviour remain.

## 2.10.13 — Stronger opening yellow fields

Expanded the fully saturated yellow core of the shared Hero/About gradient from 24% to 36%, raised the middle falloff opacity to 95% / 70%, and extended the soft edge to 94%. This produces larger, richer yellow areas while retaining the continuous background, the existing palette and the cream highlights. No new layer, image, animation or dependency is introduced.

## 2.10.12 — Richer opening gradients

Hero and About retain their single seamless background, now using the same fully saturated yellow centres and multi-stop soft falloff as the other paper-section glows. The palette, layout, motion, compact Event Info cards and gallery without its playback button remain. Only the opening background's colour-stop recipe changes.

## 2.10.11 — Gallery button removed

Removed the visible Pause/Resume gallery button and its unused styles. The automatic slideshow, slide count, three-image window, off-screen/hidden-tab suspension and Reduce Motion behaviour remain. Editor-link focus pauses playback until focus leaves.

## 2.10.10 — Seamless hero / About background

Hero and About now sit on one shared, static gradient surface. Their individual background layers no longer restart at the section boundary, so the yellow/paper artwork flows continuously through the join. Palette, typography, content, anchors and animations are preserved. The shared wash uses the existing gradient size/strength controls and introduces no animation or scroll listener.

## 2.10.9 — Compact mobile Event Info

Removed the 270px minimum card height below 760px, reduced heading margins to 14px above / 12px below, and kept 24px of space after the description. Cards size naturally to their content. Desktop/tablet cards retain their existing minimum height and heading spacing. Motion and the black browser canvas are unchanged.

## 2.10.8 — Mobile motion refinement

Faster splash and route transitions, smaller one-shot scroll reveals, staged menu links and CSS icon, hero title entrances, FAQ icon motion and short programme-result transitions. Gallery playback uses at most three mounted slides and follows live motion preferences/page visibility. Black browser canvas retained. Research, design choices and source links are in `docs/MOTION_REVIEW.md`.

## 2.10.7 — Black browser canvas

The viewport theme colour and html/body canvas stay #000000 during initial load, splash handoff, repeat visits, scrolling and admin navigation. Removed DocumentCanvasTone and its scroll sampling/conditional footer underlay. Visible page section colours and layout are unchanged. Safari controls its final native toolbar appearance.

The owner sees an Admins section in the single-page editor. Add an email/password account, reset a password, disable or re-enable access. The existing Vercel-configured login stays the owner and cannot be modified through these forms. Added admins have full content editing access but cannot manage admin accounts. All account actions authorize the owner on the server, enforce the existing preview write policy, normalize emails, validate passwords (15–256 characters), and store unique salted scrypt hashes (N=32768/r=8/p=3) rather than plaintext. Hashes/session-binding data are never selected for UI or written to audit logs.

Database account sessions use the same secure cookie/8-hour duration, with signatures bound to the stored password hash and session version. Every protected request checks the account; password reset, disable and enable invalidate prior sessions. Re-enabling requires a fresh login. Login throttling runs before expensive password hashing. Credentials are rechecked against the account snapshot used to issue the session, closing password-reset races. Account creation/change and safe audit entries commit in one transaction.

New additive migration: 0004_admin_accounts.sql. For a simple first use, an authenticated owner Add admin action can initialize only this security table, under the same advisory lock and with identical DDL as the migration. It does not apply other migrations or modify the migration ledger. Run the normal migration workflow to record 0004; it remains safe after first-use setup. A restricted DB role without CREATE permission requires an operator to apply 0004 before adding accounts. Existing content/audit tables and earlier migrations remain prerequisites. No production deployment or data changes have been performed.

Password parameter source: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html

## 2.10.6 — Simple single-page content editor

Admin now opens a compact, mobile-oriented list of expandable sections. Homepage copy, artists, gallery, programme, tickets, FAQs and contact/information pages have inline forms. Save returns to the edited section with confirmation. New collection entries save as drafts and have an explicit Publish button. Published record saves retain publication. Status actions and revision history are in More options. Reordering locks the collection and atomically writes changed positions, recovery snapshots and audit entries; tied positions are normalized. Contact and legal page editing uses labelled fields instead of JSON.

Homepage copy is a validated `page` record with stable ID `page-home` and no slug. Existing databases need no new SQL type or migration for it. Until this record is first saved/published, the existing canonical homepage copy renders. Its first save uses the standard authenticated atomic writer and creates a published record; existing homepage edits use strict versions. Database-mode public reads consume published homepage copy and page cache invalidation. Local mode remains canonical/read-only. Other event date/location details, fixed ticket section copy and navigation remain code/config managed. Images use existing local media paths; uploads are not introduced.


## 2.10.6 — Frontend editing view

The admin landing page renders the shared public homepage with section controls and direct record edit links. Gallery controls follow the current slide; FAQs and programme filters remain interactive. Navigation uses the public paper colour and typography. Drafts and archives remain available in collection editors, while the landing preview shows published content. Homepage hero/about/mission/event/newsletter copy remains code-managed; this release does not add database fields for that copy. Save, publication, authorization, revisions and concurrency checks are unchanged.
## Project setup
Admin login now distinguishes storage/setup errors from genuine attempt limits and can initialize only missing login-counter storage after configured credentials verify.

A Next.js festival website with a single-administrator PostgreSQL content studio. This handover candidate corrects the deployed 2.10.0 media-validation regression and extends the original 2.9.4 code, preserves its visual system and relocates implementation into feature domains.

**Start with [APPLY_CHANGES.md](APPLY_CHANGES.md) when applying the ZIP. Remove the old root `app/` directory; Next.js otherwise ignores `src/app`.**

Use Node 24 and `npm ci`. Copy `.env.example` to a local environment file, set only development credentials, then `npm run dev`. Public content defaults to the checked-in local baseline. Database mode is selected explicitly with `CONTENT_SOURCE=database`; it requires migrated PostgreSQL and reviewed published records. Database content does not control event dates, home copy, navigation or deployment integrations: these remain checked-in configuration.

Admin requires ADMIN_EMAIL, ADMIN_PASSWORD and a random ADMIN_SESSION_SECRET of at least 32 characters. Configure DATABASE_URL, run `npm run db:migrate`, then `npm run db:verify`. CLI initial seeding refuses a populated database; the authenticated studio Seed button inserts missing records without overwriting edits. Do not refresh production from the baseline. Preview content writes are disabled unless an isolated database is provisioned and ALLOW_PREVIEW_DATABASE_WRITES=true.

Validation: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`; install browsers with `npx playwright install --with-deps chromium webkit`, then `npm run test:e2e`. Database regression tests require an isolated loopback database named shams_test and DATABASE_TEST_URL; run `npm run test:db`. `node scripts/test-db-local.mjs` offers a partial PGlite check, not concurrency/rollback certification. `npm run verify` runs the release and browser gates.

See [HANDOVER_REVIEW.md](HANDOVER_REVIEW.md) for findings, evidence, remaining gates and sources; [architecture](docs/architecture.md), [testing](docs/testing.md), [workflow](docs/development-workflow.md), [handover plan](docs/plans/handover.md), and [decisions](docs/decisions/001-handover.md). Earlier release reports are historical and do not certify this candidate.
