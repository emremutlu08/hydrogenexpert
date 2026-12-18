# HydrogenExpert Implementation Notes

Status: Active
Last updated: 2026-09-26
Owner: Agent
Source of truth: `package.json`, current code, agent analysis

## Purpose

This file captures implementation rules for the HydrogenExpert Next.js site.

## Runtime Shape

- Framework: Next.js App Router.
- Language: TypeScript.
- UI: React with shared components and Tailwind CSS through `app/globals.css`.
- Hosting: Vercel.
- Data: Supabase for posts, leads, and durable rate limiting.
- Security: shared helpers in `lib/security.ts` plus headers in `next.config.ts`.
- Node runtime: Vercel is configured for Node 24.x; GitHub scheduled validation uses Node 24; `package.json` allows Node `>=22.12 <25` so supported local Node 22 development can load the ESM-only parser used by `sanitize-html` while deployment stays on the Node 24 line.

Use `package.json` for exact versions.

## Script Source of Truth

Use `package.json` for exact scripts. Current important scripts include:

- `npm run dev`
- `npm run build`
- `npm run lint`
- `npm run test`
- `npm run typecheck`
- `npm run validate:content`
- `npm run audit:shopify-claims`
- `npm run verify:commercial-launch`
- `npm run verify:internal-links`
- `npm run indexnow:ping`
- `npm run report:traffic`
- `npm run seo:opportunities`

## Dependency Notes

- Keep `@types/node` on the Node 24 line while Vercel is configured for Node 24.x.
- Keep `eslint` on version 9 until the Next-managed ESLint plugin chain supports ESLint 10 without invalid peer dependencies.
- The 2026-06-15 safe refresh moved `@supabase/supabase-js` to `2.108.2`, `@tailwindcss/postcss` and `tailwindcss` to `4.3.1`, `@types/node` to `24.13.2`, `playwright` to `1.61.0`, `vitest` to `4.1.9`, and pinned `esbuild` to `0.28.1` through `overrides` to clear the transitive audit finding.
- The 2026-08-04 security refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` to `16.3.0`, React and React DOM to `19.2.8`, and the PostCSS override to `8.5.25`; the lockfile also carries the fixed `brace-expansion` and `js-yaml` transitives required for a clean audit.
- The 2026-08-05 safe refresh moved `@supabase/supabase-js` and its aligned client packages from `2.108.2` to `2.112.0`; the new Node `>=22.0.0` requirement remains inside the repository's declared runtime range.
- The 2026-08-07 safe refresh moved `@supabase/supabase-js` and its aligned client packages from `2.112.0` to `2.112.2`.
- The 2026-08-08 safe styling-toolchain refresh moved `@tailwindcss/postcss` and `tailwindcss` from `4.3.1` to `4.3.3` while keeping the existing Tailwind 4 line and PostCSS override unchanged.
- The 2026-08-09 safe refresh moved ESLint from `9.39.4` to `9.39.5` while keeping the Next-compatible ESLint 9 line and aligned `@eslint/js` and `@eslint/eslintrc` packages.
- The 2026-08-10 safe test-tooling refresh moved `playwright` and `playwright-core` from `1.61.1` to `1.62.1` without changing the install-script set or any other transitive package.
- The 2026-08-11 safe tooling refresh moved `tsx` from `4.22.4` to `4.23.12` without changing its Node `>=18.0.0` or `esbuild ~0.28.0` compatibility boundary.
- The 2026-08-12 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.112.2` to `2.112.3` while keeping the Node `>=22.0.0` requirement and install-script set unchanged.
- The 2026-08-15 security refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.0` to `16.3.1`, updated the PostCSS override from `8.5.25` to `8.5.26`, and resolved the `nanoid` high-severity advisory by moving the transitive package from `3.3.17` to `3.3.18`.
- The 2026-08-18 safe patch refresh moved the `esbuild` override from `0.28.1` to `0.28.2` for upstream TypeScript, JavaScript, and CSS correctness fixes.
- The 2026-08-19 safe test-tooling refresh moved Vitest and its seven version-coupled `@vitest/*` packages from `4.1.9` to `4.1.11`. The lockfile intentionally keeps Vite `8.1.0`, Rolldown `1.1.3`, and Lightning CSS `1.32.0` until their broader resolver update receives a separate compatibility review.
- The 2026-08-23 safe patch refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.1` to stable `16.3.2`, a non-prerelease bug-fix backport, while preserving React `19.2.8` and the declared Node range.
- The 2026-08-24 type refresh moved `@types/react-dom` from `19.2.4` to `19.2.5`; runtime React and React DOM remain on `19.2.8`.
- The 2026-08-25 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.112.3` to `2.112.4` while keeping the Node `>=22.0.0` requirement and install-script set unchanged.
- The 2026-08-26 security refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.2` to stable `16.3.3` to include the official critical RCE fixes for Windows-hosted servers and AVIF image optimization.
- The 2026-08-31 safe tooling refresh moved `tsx` from `4.23.12` to `4.23.13` to bound the shared transform cache without changing its Node `>=18.0.0` or `esbuild ~0.28.0` compatibility boundary.
- The 2026-09-02 security refresh moved `sanitize-html` from `2.17.5` to `2.17.7` and narrowed the supported Node range from `>=22 <25` to `>=22.12 <25` so the ESM-only `htmlparser2` 12 parser loads without flags. The patch clears the SVG animation URL-scheme bypass advisory and includes the parser-level raw-text security fixes from `2.17.6`.
- The 2026-09-03 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.112.4` to stable `2.114.0`. The fixed-version client family keeps its Node `>=22.0.0` requirement; the release adds opt-in Realtime wait support and Storage object-versioning APIs, fixes failed WebAuthn factor enrollment cleanup, and patches upstream Browserslist advisories without changing this repository's existing Supabase calls.
- The 2026-09-04 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.114.0` to stable `2.115.0`, adding the opt-in PostgREST `getOpenApiSpec()` API while keeping the Node `>=22.0.0` requirement. It also moved `@types/react-dom` from `19.2.5` to `19.2.7` to align the React 19.2 server-rendering declarations without changing runtime React packages.
- The 2026-09-06 safe test-tooling refresh moved `playwright` and `playwright-core` from `1.62.1` to stable `1.63.0`. The update retains Node `>=20`, removes Playwright's unused optional `fsevents@2.3.2` record, and does not add install scripts, deprecated packages, peer conflicts, or application-code changes.
- The 2026-09-07 safe framework refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.3` to stable `16.3.4`. The follow-up patch re-enables AVIF image optimization and backports three bug fixes while keeping React `19.2.8`, the declared Node range, a single Sharp `0.35.4` runtime, and the existing install-script set.
- The 2026-09-08 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.115.0` to stable `2.116.0`, adding opt-in MFA recovery-code and Storage lifecycle/versioned-URL APIs plus Auth and Storage fixes while keeping the Node `>=22.0.0` requirement. It also moved the PostCSS override from `8.5.26` to `8.5.28` to include the upstream type-regression fix without changing the existing PostCSS 8 line.
- The 2026-09-09 security refresh moved the transitive ESLint dependency `js-yaml` from `4.3.1` to the fixed stable `4.3.2` release for GHSA-2883-xcg3-v3hh. The lockfile-only update keeps the existing ESLint 9 dependency range, package count, peer graph, deprecated-package set, and install-script set unchanged.
- The 2026-09-13 safe refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.4` to stable `16.3.5`, including the official image-cache, standalone adapter, CSP nonce, and `use cache` backports while retaining React `19.2.8`, Node `>=22.12 <25`, a single Sharp `0.35.4` runtime, and the existing install-script set.
- The 2026-09-13 type refresh moved `@types/node` from `24.13.3` to `24.13.4`, plus aligned `@types/react` and `@types/react-dom` from `19.2.18` and `19.2.7` to `19.3.0`. Runtime React packages remain on `19.2.8`; the lockfile keeps the peer graph and package count stable.
- The 2026-09-14 runtime refresh moved React and React DOM from `19.2.8` to stable `19.3.0` and Scheduler from `0.27.0` to `0.28.0`. Next.js `16.3.5` accepts the React 19 line; the isolated lockfile delta keeps the package count, peer graph, deprecated-package set, install-script set, and single React runtime unchanged.
- The 2026-09-18 type refresh moved the locked `@types/node` package from `24.13.4` to stable `24.13.5`. The patch makes `child_process.ForkOptions` inherit `CommonOptions` to expose `windowsHide`; it retains the Node 24 type line, existing manifest range, dependency graph, package count, runtime versions, and install-script set.
- The 2026-09-20 safe test-tooling refresh moved the locked `tsx` package from `4.23.13` to stable `4.23.14`. The release keeps Node `>=18.0.0`, `esbuild ~0.28.0`, optional `fsevents ~2.3.3`, the package count, and the existing install-script set unchanged.
- The 2026-09-23 safe refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.5` to stable `16.3.6`, and moved `@supabase/supabase-js` plus its five aligned client packages from `2.116.0` to stable `2.117.0`. React `19.3.0`, Node `>=22.12 <25`, the peer graph, and the existing install-script set remain unchanged.
- The 2026-09-24 safe patch refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.117.0` to stable `2.117.1`. The package family remains on Node `>=22.0.0`; the six-record lockfile delta, peer graph, and existing install-script set remain unchanged, with no application-code changes.
- The 2026-09-26 safe patch/type refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.117.1` to stable `2.117.2`, and moved `@types/node` from `24.13.6` to stable `24.19.0` with `undici-types` from `7.18.2` to `7.24.6`. The Node `>=22.12 <25` range, peer graph, 562 lockfile records, deprecated-package set, and four existing install-script records remain unchanged, with no application-code changes.
- The 2026-09-28 safe transitive patch refresh moved `sharp` from `0.35.4` to stable `0.35.5` with its aligned platform binaries and libvips packages, `@eslint/eslintrc` from `3.3.6` to `3.3.7`, and `nanoid` from `3.3.18` to `3.3.19`. The lockfile remains at 562 records, the Node `>=22.12 <25` range and peer graph are unchanged, the four existing install-script records remain unchanged, and no application code changed.
- The 2026-10-01 security and safe patch refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.6` to stable `16.3.8`, `sanitize-html` from `2.17.7` to stable `2.18.0`, and `@types/sanitize-html` from `2.16.1` to `2.16.2`. The `sanitize-html` parser chain now uses `htmlparser2` 12 with the existing Node `>=22.12 <25` boundary; stable `brace-expansion` overrides at `1.1.21` and `5.0.12` clear the transitive audit finding. React `19.3.0`, the peer graph, the four existing install-script records, and the supported runtime boundary remain unchanged.
- The 2026-10-10 safe refresh moved `@supabase/supabase-js` and its five aligned client packages from `2.117.2` to stable `2.117.3`, `@types/node` from `24.19.0` to `24.19.2`, and Playwright plus `playwright-core` from `1.63.0` to `1.64.0`. It pinned `source-map-js` to fixed `1.2.2` through `overrides`, clearing the runtime audit finding while retaining the Node `>=22.12 <25` range, peer graph, and existing install-script set; the remaining five dev-only audit findings are in the Next ESLint chain and have no safe fixed version in the current line.
- The 2026-10-13 safe framework refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.3.8` to stable `16.4.0`. React `19.3.0`, Node `>=22.12 <25`, the resolved peer graph, the four existing install-script records, and application behavior remain unchanged; the five dev-only Next ESLint audit findings remain because npm's suggested fix is an unsupported downgrade to `eslint-config-next` `14.2.35`.
- The 2026-10-15 safe patch refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.4.0` to stable `16.4.1`, Playwright from `1.64.0` to `1.64.1`, and `sanitize-html` from `2.18.0` to `2.18.1`. It retained React `19.3.0`, the Node `>=22.12 <25` range, the clean peer graph, and the four existing install-script records; the runtime audit remains clean while the five dev-only Next ESLint findings stay deferred.
- The 2026-10-17 safe patch/minor refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.4.1` to stable `16.4.2`, React and React DOM from `19.3.0` to stable `19.3.1`, and `@supabase/supabase-js` plus its five aligned client packages from `2.117.3` to stable `2.118.0`. It retained Node `>=22.12 <25`, a clean peer graph, the four existing install-script records, and the single React runtime; the runtime audit remains clean while the five dev-only Next ESLint findings stay deferred. Vitest `4.1.12` remains deferred because its resolver update broadens the Vite, Rolldown, and Lightning CSS chain beyond the established compatibility boundary.
- The 2026-10-24 safe security refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.4.2` to stable `16.4.3`, and pinned transitive `zod` from `4.4.3` to fixed stable `4.6.6` through `overrides`. Node `>=22.12 <25`, the clean peer graph, the single React runtime, and the four existing install-script records remain unchanged. Node `24.21.0` and npm `11.19.0` passed clean `npm ci --ignore-scripts`, runtime audit with 0 vulnerabilities, lint, typecheck, 44 test files and 198 tests, content validation, Shopify claim audit, local internal-link verification for 54 sitemap and 77 internal URLs with Supabase-dependent routes deferred, and a 73-page production build. Full audit retains only the three dev-toolchain findings in Vitest/Vite; Vitest `4.1.12` remains deferred because its resolver update broadens the Vite, Rolldown, and Lightning CSS chain. The newer Anthropic SDK `1.x` major line remains deferred.
- The 2026-11-30 safe security refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.4.3` to stable `16.4.6`; `@supabase/supabase-js` and its aligned client packages from `2.118.0` to `2.120.0`; and `sanitize-html` from `2.18.1` to `2.18.2`. It also moved `@vercel/speed-insights` to `2.1.1`, Tailwind and `@tailwindcss/postcss` to `4.3.5`, `@types/node` to `24.19.4`, `@types/react` to `19.3.3`, and Playwright plus `playwright-core` to `1.65.1`. Vitest remains at `4.1.11`, because `4.1.12` broadens the Vite and Rolldown resolver chain beyond the established compatibility boundary. The Node 24 type line, React runtime, Node `>=22.12 <25` range, and ESLint 9 line remain unchanged. Newer Anthropic 0.x releases, ESLint 10, TypeScript 7, Node types 26, and the broader Vite resolver update remain separate compatibility reviews.
- The 2026-12-05 safe framework refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.4.6` to stable `16.5.0`. React `19.3.1`, the Node `>=22.12 <25` range, TypeScript `6.0.3`, ESLint 9, the single React runtime, and the established Vite/Rolldown resolver boundary remain unchanged. Next 16.5 adds the `@next/safe-image-optimization` package and updates its optional Sharp line from `0.35.5` to `0.35.6`; the full audit remains at the PR baseline of 9 moderate, 1 high, and 1 critical dev/transitive findings while the runtime audit remains clean.
- The 2026-12-12 safe test-tooling refresh moved Playwright and `playwright-core` from `1.65.1` to stable `1.66.0`. The Node `>=20` compatibility boundary, peer graph, four existing install-script records, and application code remain unchanged; the runtime audit remains clean while the full audit stays at 9 moderate, 1 high, and 1 critical dev/transitive findings.
- The 2026-12-16 safe patch refresh moved Next.js, `@next/third-parties`, and `eslint-config-next` from `16.5.1` to stable `16.5.2`, and the aligned Supabase client family from `2.120.0` to `2.120.1`. React `19.3.1`, Node `>=22.12 <25`, TypeScript `6.0.3`, ESLint 9, the four install-script records, and the established Vite/Rolldown resolver boundary remain unchanged.
- Keep deferring the newer `@anthropic-ai/sdk` 0.x minor line for a separate compatibility review.

## Implementation Rules

- Keep route behavior stable during architecture refactors.
- Do not change public copy as part of a structural refactor unless the task explicitly requires it.
- Keep shared metadata helpers and structured-data builders centralized.
- Use existing shared components before adding new page-local patterns.
- For Shopify/Hydrogen claims, read `agent-docs/CONTENT-GOVERNANCE.md` first.
- For UI/image work, read `agent-docs/DESIGN.md` first.
- Do not publish public blog posts without explicit user request and real source material.

## API Rules

- API routes must return no-store headers unless there is a specific reason not to.
- Use shared security helpers from `lib/security.ts`.
- Lead capture and cron-style endpoints should use durable rate limiting where available, with in-memory fallback only as backup.
- Cloudflare Turnstile is active only when both `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are configured.

## Analytics And Reporting Rules

- Google Analytics is opt-in. Do not load it until `hydrogenexpert.analyticsConsent.v1` is `granted`; Vercel Analytics and Speed Insights remain the cookie-free baseline.
- Use one canonical event for each lead-funnel step: `lead_form_view`, `lead_form_start`, `lead_form_submit_success`, and `lead_form_submit_error`.
- Use `scope_review_cta_click` for internal or package scope-review intent and `external_contact_click` for LinkedIn or Upwork destinations.
- Never send names, email addresses, store URLs, message text, or other direct identifiers as analytics parameters. Use `source_kind`, `source_path`, `cta_destination`, and `package_name` for attribution context.
- `npm run report:traffic` reads GA4, Search Console, production health, Supabase aggregate lead counts when available, and PageSpeed/CrUX when quota is available. It must label unavailable sources explicitly and must not substitute invented or manually entered metrics. Use `--strict` for the weekly core-source gate, `--defer-supabase` only after an explicit user deferral, and `--require-pagespeed` during the performance phase.
- `npm run seo:opportunities` combines 90-day Search Console query/page evidence with read-only Google Ads Keyword Planner metrics for the United States, United Kingdom, Canada, and Australia. It may use a manual English Keyword Planner CSV through `-- --planner-csv <path>` when API access is unavailable; raw account exports stay ignored and must not be committed.
- The keyword opportunity report is decision support only. It may recommend refreshing, protecting, validating, or reviewing cannibalization, but it must not create ads, publish content, change indexing, or treat Google Ads competition and bids as SEO difficulty scores.

## Architecture Direction

- `components/ServiceLandingPage.tsx` should become a thin shell over focused service page sections.
- The canonical service registry is `features/services/registry/`; import it directly (the `lib/services.ts` compatibility surface was removed on 2026-07-04).
- Large content registries should move toward feature/domain folders.
- Compatibility re-exports are acceptable during staged migrations, but must be removed once imports stabilize.
