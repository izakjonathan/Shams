## 2.11.0

- Added three primary routes for Home, Denmark and UK, with country-specific metadata and sitemap entries.
- Moved Copenhagen content to Denmark and kept existing artist URLs and bookmarked section links.
- Added Denmark event settings and a UK event collection with drafts, preview, publication, revision history and date-based listings.
- Kept the gallery and newsletter on Home and preserved the shared curtain, splash and reduced-motion behavior.

## 2.10.27 — Animation lifecycle and media delivery hardening

- Gallery now pauses automatically when off-screen or in a hidden tab, and defaults to paused for Reduce Motion; explicit manual resume remains possible.
- Gallery preloads and decodes responsive high-quality media before changing slides, retains the previous image during a crossfade, skips failed images, and uses bounded waits for slow requests.
- Uses responsive Next/Image gallery derivatives (quality 90) instead of eagerly downloading multiple full-resolution originals; originals remain in storage.
- Query-only navigation bypasses the curtain; native browser Back/Forward scroll restoration is preserved; `popstate` cancels an in-flight curtain.
- Dynamically inserted reveal targets are observed without hiding already-visible content; reduced-motion and focus safeguards remain.
- Shortened first-visit splash minimum hold, refreshed gallery/route/reveal motion tests and replaced outdated motion documentation.

## 2.10.26 — Gallery image fidelity and centred controls

- Replaced text-glyph gallery navigation with consistently centred, accessible SVG icons.
- Served gallery image files without an extra Next.js lossy compression pass, preserving uploaded source pixels. This can increase image transfer sizes; upload appropriately sized, high-quality originals.
- Increased the high-resolution upload optimisation target to 3200px and high-quality WebP encoding for images over 8 MB; images at or below 8 MB are unchanged.
- Added a non-blocking low-resolution warning to the admin uploader. Existing low-resolution images cannot be made sharp by a code change.

## 2.10.25 — Reliable gallery autoplay

- Removed image `onLoad` readiness gating from the homepage gallery timer. The carousel advances every 4.8 seconds whenever two or more images are available, independent of browser image-loading callbacks.
- Removed automatic pause on hover, section visibility, and OS Reduce Motion (the reduced-motion CSS still removes fades). Kept pause on hidden browser tabs and added an explicit accessible Pause/Resume button.
- Preserved previous/next controls and failed-image skipping. When an active image fails, the gallery moves to the next usable image.
- Added a warning in the Gallery admin page if fewer than two records are published; a one-image collection cannot cycle.
- Updated Playwright gallery regression coverage and static audit assertions.

## 2.10.24 — Admin mobile zoom and gallery refresh

- Prevent iOS Safari focus zoom on admin inputs by using 16px controls.
- Eagerly load adjacent gallery images, skip failed images, and add previous/next controls.
- Invalidate the public homepage when gallery records change; warn when the site uses local content.
- Add one-step Save & publish for new gallery images.

## 2.10.21 — Public content read compatibility hotfix

Fixed a production regression in 2.10.20: strict write-size limits were also being applied to existing database records on public reads, producing HTTP 500 errors for records with more than 250 keys. Public readers now use the same structural and media safety validation without applying the newer write-only budget. New/edited content still goes through all size/complexity checks. Added a regression test for oversized legacy records and invalid fields. No database migration or content deletion is required. Retains the 2.10.20 Gallery upload workflow.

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

## 2.10.5 — Simple single-page content editor

Admin now opens a compact, mobile-oriented list of expandable sections. Homepage copy, artists, gallery, programme, tickets, FAQs and contact/information pages have inline forms. Save returns to the edited section with confirmation. New collection entries save as drafts and have an explicit Publish button. Published record saves retain publication. Status actions and revision history are in More options. Reordering locks the collection and atomically writes changed positions, recovery snapshots and audit entries; tied positions are normalized. Contact and legal page editing uses labelled fields instead of JSON.

Homepage copy is a validated `page` record with stable ID `page-home` and no slug. Existing databases need no new SQL type or migration for it. Until this record is first saved/published, the existing canonical homepage copy renders. Its first save uses the standard authenticated atomic writer and creates a published record; existing homepage edits use strict versions. Database-mode public reads consume published homepage copy and page cache invalidation. Local mode remains canonical/read-only. Other event date/location details, fixed ticket section copy and navigation remain code/config managed. Images use existing local media paths; uploads are not introduced.


## 2.10.4 — Frontend editing view

The admin landing page renders the shared public homepage with section controls and direct record edit links. Gallery controls follow the current slide; FAQs and programme filters remain interactive. Navigation uses the public paper colour and typography. Drafts and archives remain available in collection editors, while the landing preview shows published content. Homepage hero/about/mission/event/newsletter copy remains code-managed; this release does not add database fields for that copy. Save, publication, authorization, revisions and concurrency checks are unchanged.
# Changelog

## 2.10.3 — Admin login storage recovery

- Separates genuine login limits from unavailable security storage/configuration; database failures no longer tell users to wait 15 minutes.
- After credentials verify, a missing login-counter table can be provisioned transactionally under the migration lock. This touches only login security storage, not editorial records or the migration ledger. Other database/permission failures remain fail-closed.
- Uses typed counter RETURNING rows and rejects malformed responses as storage errors, instead of incorrectly blocking every login.
- Adds Vercel's overwritten forwarded-IP header fallback and built-server form-post tests for wrong credentials, missing-table recovery, session creation and actual attempt limiting.


## 2.10.2 — Custom record media fallback

- Corrects the remaining public-read failure when neither saved media nor a matching canonical asset is available. Such records now render a bundled neutral star placeholder with truthful alternative text; their content/publication/database values are preserved.
- Adds database-mode HTTP coverage for a custom artist without a canonical entry, plus unit checks for missing/invalid fallbacks.
- Advances artist/gallery cache generations.


## 2.10.1 — Production media compatibility fix

- Corrects the strict image-validation regression observed after deploying 2.10.0: existing unsupported artist/gallery media renders using the same record’s canonical local asset, retaining every editorial field and leaving stored data unchanged. Saves still reject unsupported media; records without a valid matching fallback still fail explicitly.
- Fixes CLI JSONB parameter encoding with explicit tx.json wrappers for content, revision and audit objects.
- Bumps artist/gallery cache generations and adds a legacy-media regression test.
- Renders the social-preview star with the existing icon SVG path, avoiding the failed external dynamic glyph download.


## 2.10.0 — Handover candidate

- Relocates baseline code into src/app and feature domains; adds required handover documentation.
- Adds reproducible lockfile, Node 24, patched Next/Drizzle, lint/unit/SQL quality gates.
- Hardens sessions, shared login throttle and default read-only previews.
- Makes save/restore revisions and audit writes atomic with locked version checks; missing-only studio seed preserves edits.
- Adds migration 0003, migration serialization, maintenance row locks and refreshed database verification.
- Uses published data for sitemap/event structured data, checks draft-preview identity, removes archived-page fallback and immediately expires publication cache tags.
- Adds bounded public cache revalidation, accurate studio database counts, safe action feedback, URL/media validation and gallery pause controls.
- Retains existing visual design and public routes. Runtime audit clean; development advisories and real PostgreSQL/browser/production gates remain documented.



## v2.9.4 — Canonical Database Shape Completion

- Completes only missing fields in older Neon JSON payloads from the current checked-in canonical baseline before validation.
- Existing database/editorial values always win; missing defaults no longer crash public rendering.
- Extends Database — Repair Records to permanently backfill missing canonical fields as well as authoritative metadata, with revision and audit protection.
- Extends Database — Verify to detect missing canonical top-level fields.
- Forces database-backed public routes to render at runtime so a live database inconsistency cannot fail the Vercel production build during prerender.
- Bumps public-content cache generations to prevent stale invalid records from surviving the repair.

## 2.9.4 — Database record normalization and repair

- Made database columns authoritative for record metadata at the public read boundary.
- Normalizes legacy/malformed JSON metadata before canonical validation.
- Normalizes database records when opened in admin and older revision snapshots when restored.
- Added manual **Database — Repair Records** GitHub Action for existing Neon data.
- Repair preserves editorial fields and status while recording revision snapshots and audit entries.
- Extended database verification to fail on JSON/database metadata drift.

## 2.9.2 — Seed publication alignment

- Baseline seed records now publish to match the currently visible local public site.
- Added safe status-only GitHub publication alignment for databases seeded before v2.9.2.
- Alignment preserves record content, drafts and archives, while recording revisions and audit entries.
- Added baseline publication verification mode.


## 2.9.1 — GitHub Actions database administration

- Added manual Migrate, Verify, and Seed database workflows for iPad-first operation.
- Added a deterministic migration registry with SHA-256 checksum protection.
- Added read-only schema, index, and migration verification.
- Added safe initial seeding with explicit opt-in before refreshing an existing database.
- Added a versioned canonical seed snapshot and GitHub actor attribution in the audit log.

## 2.9.0 — Revision history and rollback governance

- Added append-only content revision snapshots.
- Added global and record-specific revision history workspaces.
- Added stale-safe, validated one-click rollback.
- Preserves the current state before restoring an older revision.
- Revalidates public content and records audit attribution after restore.

## 2.8.0 — Gallery admin and publishing integration

- Added a dedicated admin gallery workspace with ordering, status, image path, alt text, and previews.
- Added gallery records to database seeding, validation, audit logging, Draft Mode, and targeted cache invalidation.
- Public database mode can now power the homepage gallery with published records.
- Extended the media QA workspace to include gallery assets.
- Preserved the approved public gallery animation and stable rendering architecture.


## 2.7.0 — Event atmosphere gallery

- Added a full-viewport gallery directly before the Artists section.
- Added all 14 supplied Day Tripping photographs as optimized WebP assets.
- Added smooth opacity-only crossfades and a centered yellow Agilera “Shams” overlay.
- Added viewport-aware playback, background-tab pausing, and reduced-motion fallback.
- Extended the typed content repository and validation for gallery records.

## 2.6.1

- Added a new lower-section-only scroll reveal controller.
- Kept Hero and About permanently visible.
- Disabled reveal on iOS WebKit and under reduced motion.
- Prevented hydration blinking by making concealment opt-in after initial viewport classification.
- Preserved the stable no-scroll-guard and compositor-safe gradient architecture.

## 2.6.0
- Added structured type-specific admin forms.
- Added artist media metadata previews and a media QA workspace.
- Preserved canonical validation and publishing governance.


## 2.5.0 — Stable visual restoration

- Restored the approved stronger gradient presence from the stable v2.4.9 baseline.
- Set gradient size to 1.5 and strength to 1.2.
- Replaced runtime scale enlargement with direct gradient-layer geometry and wash overscan.
- Kept startup scroll mutation, hero blur, and splash-entry transforms removed.
- Preserved the stable opacity-only splash handoff and all public/admin architecture.

## 2.4.9 — Diagnostic initial-paint isolation

- Removed the startup scroll guard and all initial-load scroll mutation.
- Temporarily restored gradient size to 1 and removed global transform enlargement.
- Disabled hero blur.
- Simplified splash animation to a single opacity dissolve.

# Changelog

## 2.9.1 — GitHub Actions database administration

- Added manual Migrate, Verify, and Seed database workflows for iPad-first operation.
- Added a deterministic migration registry with SHA-256 checksum protection.
- Added read-only schema, index, and migration verification.
- Added safe initial seeding with explicit opt-in before refreshing an existing database.
- Added a versioned canonical seed snapshot and GitHub actor attribution in the audit log.

## 2.4.6 — Deterministic startup scroll guard

- Installs a pre-hydration head script that pins direct loads and reloads to `scrollY = 0` until startup is complete.
- Preserves native browser back/forward restoration and direct hash navigation.
- Prevents Safari's delayed native scroll restoration from racing the splash handoff.
- Disables scroll anchoring only while the startup guard is active.

## 2.4.5 — Production runtime-boundary hardening

- Moved database public reads into a dedicated server-only adapter.
- Lazy-loads PostgreSQL and Drizzle only when database content mode is selected.
- Added explicit Node runtimes for public database pages, admin, and Draft Mode preview routes.
- Externalized the Node-only `postgres` driver from Next.js server bundles.
- Added runtime-boundary audits to prebuild and release verification.
- Added conditional Vercel `npm ci` support once a lockfile is committed.
- Preserved all approved public, Safari, transition, preview, and admin behavior.

## 2.4.1 — Server/client content-boundary fix

- Removed the server-only public repository from the shared content barrel imported by Client Components.
- Added an explicit `src/features/content/server.ts` entry for database-backed public content.
- Prevented `next/headers`, Drizzle, and the Node PostgreSQL driver from entering client and Edge bundles.
- Consolidated cache tags and added regression audit guards.
- Preserved the v2.4.0 public-content source switch, Draft Mode preview, and targeted revalidation.

## 2.3.0 — Admin publishing and governance workflow

- Added explicit save, publish, draft, and archive actions.
- Added protected record previews and a database audit-log workspace.
- Added stale-edit and duplicate-slug protection.
- Fixed FAQ and information-page admin routing.
- Preserved the public frontend and verification foundation.

## 2.2.0 — Verification and regression foundation

- Added Playwright smoke projects for Chromium and mobile WebKit.
- Added first/repeat splash lifecycle tests.
- Added menu, artist navigation, legal footer return, programme, reduced-motion, contact, and admin-route smoke coverage.
- Added an opt-in visual regression harness for approved public surfaces.
- Added a unified release verification command.
- Added a GitHub Actions quality gate with traces and report artifacts.
- Added deployment, preview verification, real-device, and rollback documentation.
- Preserved all approved visual, Safari, transition, content, and admin systems.

## 2.1.9 — Constitution alignment phase one

- Added type-specific validation before admin database writes.
- Constrained admin status values to canonical content statuses.
- Reused one safe focus-restoration helper for same-route and cross-route navigation.
- Corrected gradient strength above 1 using bounded opacity plus saturation/contrast.
- Derived seed audit metadata from the package version.
- Removed the unused previous splash JPEG.
- Pinned Node 22.
- Added a documented regression QA matrix.
- Corrected release-documentation drift.

## 2.1.8 — Splash refresh and gradient update

- Replaced the splash artwork.
- Set global gradient size to 1.5 and strength to 1.2.
- Updated the splash session key for the new artwork.

## 2.1.7 — Permanent footer canvas fix

- Replaced exact-document-bottom-only detection with visual-viewport footer-contact detection.
- Added a conditional non-layout black underlay at footer contact.
