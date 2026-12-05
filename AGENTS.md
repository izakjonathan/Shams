# Repository engineering rules
Start from the current working commit and inspect before editing. Preserve the yellow/black design, typography, public URLs, accessibility and established motion/viewport behaviour.

Use `src/app` for Next.js entrypoints only. Colocate domain implementation and tests in `src/features`; share code only across unrelated features. Prefer Server Components; isolate browser interaction in small Client Components. Keep PostgreSQL, credentials and admin authorization server-only.

Authorize every action/handler, validate untrusted fields on the server, and never trust hidden form JSON as the original record. Save content, its exact recovery snapshot and audit record atomically. Require the current record version. Preserve stable IDs and intentional drafts/archives. Add migrations; never rewrite applied SQL/checksums. Never execute tests against production.

Run lint, typecheck, unit tests, build and appropriate SQL/browser checks. Record skipped or unavailable checks honestly. Update README, changelog, architecture/testing/workflow docs and relevant decisions/plans. Review final diff for secrets, unrelated changes and boundary/security regressions. Do not commit secrets, generated build outputs or dependencies. Never push/deploy or change production data without task authorization.


## Shams for Humanity

- Repository is `izakjonathan/shams`. Production is `https://shams-nine-rho.vercel.app`. Check the current remote `main`, package version, GitHub checks and Vercel deployment before relying on any handover report.
- Use Node.js 24 and `npm ci`. Run `npm run verify` and the isolated database tests described in `docs/testing.md`. Include mobile WebKit and desktop Chromium for public UI changes.
- Keep primary navigation to Home (`/`), Events in Denmark (`/events/denmark`) and Events in UK (`/events/uk`). Preserve artist URLs, old Copenhagen fragment links, legal/contact routes, the gallery slideshow, the editorial curtain, reduced-motion safeguards and browser history.
- Legacy artist, programme, ticket and FAQ records belong to Denmark. Keep their stable IDs and media paths. Denmark event details use the fixed `page-events-denmark` record. UK events use `page-uk-event-<uuid>` records and confirmed dates only. Store new content through the versioned admin writer and verify it through normal public and draft-preview reads.
- Never run tests, seeds, publication alignment or record repair against production without explicit authorization for that operation. Verify a Vercel PR preview and all required checks before merging an authorized release.
