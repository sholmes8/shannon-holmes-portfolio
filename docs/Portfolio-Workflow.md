# Portfolio Maintenance and Release Workflow

## Current project state

- Repository: [sholmes8/shannon-holmes-portfolio](https://github.com/sholmes8/shannon-holmes-portfolio)
- Approved implementation branch: `editorial-luxury-resume-reveal`
- Existing production Worker: `shannonholmes`
- Primary domain: <https://shannonholmes.com>
- Secondary domain: <https://www.shannonholmes.com>
- Existing Worker URL: <https://shannonholmes.shannonmholmes208.workers.dev>
- Both custom domains and the Worker URL returned HTTP 200 over verified HTTPS on December 8, 2026. Neither custom domain redirects to the other.
- The live endpoints still serve the previous portfolio; this release candidate has not been deployed.
- Current résumé file: `public/ShannonHolmes-Resume.pdf` (updated December 8, 2026; preserve its filename and contents)
- Production release: not deployed; `v2.0.0-rc.1` remains an engineering checkpoint.
- GitHub Releases `v1.0.0` and `v1.1.0` are published. Publish `v2.0.0` only after successful production deployment.

The Cloudflare dashboard settings were confirmed by the owner: connected repository `sholmes8/shannon-holmes-portfolio`, production branch `main`, non-production branch builds disabled, root directory `/`, build command `bun run build`, deploy command `npx wrangler deploy`, and version command `npx wrangler versions upload`. The dashboard itself was not inspected programmatically.

Preserve the approved editorial design and the historical releases:

- `v1.0.0` — Original Portfolio
- `v1.1.0` — Recruiter Portfolio Refresh
- `v2.0.0-rc.1` — The Professional Edition release candidate

Do not rewrite historical release records, create replacement tags, or claim that the release candidate is deployed.

## Professional information

The current site is reconciled with the updated résumé for seven professional experience entries, education, IBM Introduction to Data Analytics credential, technical skills, leadership roles, email, and social links. The seven-position experience carousel and separate education section remain. The Beyond the Code section keeps its approved two-column Leadership & Community / Entrepreneurship & Vision layout, with Builders Club Instructor represented as leadership content rather than a dated professional position.

Cloudflare Registrar purchase and custom-domain connections are confirmed by the owner. The supplied PDF lists `www.shannonholmes.com`; both `https://shannonholmes.com/` and `https://www.shannonholmes.com/` now pass HTTPS checks. The PDF has been preserved unchanged (SHA-256 `220DE8AAFA48E9481F6AF0A3697C7149D10996FC49D0E66B2727154EF47CA140`).

## Project evidence and links

| Project                           | Verified evidence and limitations                                                                                                                                                                                                                                                                           |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STYLZ Career AI                   | Live early-access interface and public repository. Source describes a React client, Express `POST /optimize` endpoint, OpenAI completion, structured analysis, copy, and text download. The live AI API was not submitted test data.                                                                        |
| STYLZ Pro                         | Résumé-listed product design for requirements, user roles, scheduling workflows, and relational models. No public repository or prototype was located.                                                                                                                                                      |
| STYLZ Studios                     | Public site responds and presents six scenes, motion controls, and a sign-up form. The supplied repository URL returned 404; Cloudflare/D1 behavior and form delivery are not independently verified.                                                                                                       |
| Business Filing Workflow Analysis | `sql-workflow-analysis` contains SQL queries, a CSV dataset, and an Excel dashboard image. `business-filing-processor` is a separate workflow/system analysis repository. Its Power BI and screenshot artifacts are 1 byte and not usable. Avoid confidential employer data and unsupported outcome claims. |
| STEMSync                          | The résumé lists Kotlin, Firebase, and Android Studio. No public repository, demo, or app-store listing was found; available artwork is labeled conceptual.                                                                                                                                                 |
| EHR Data Migration & Analytics    | Explicitly simulated. The public repository contains SQL, CSV, and Excel artifacts. Python/Pandas and Power BI implementation were not present in the inspected repository.                                                                                                                                 |

Use only links that are verified in the project feature data. Do not add dummy URLs, unpublished repositories, unverified store listings, or unsupported production and performance claims. Keep the studio repository, missing STEMSync repository, and missing STYLZ Pro prototype unlinked until they are accessible.

## Local development

Prerequisites: Node.js and Bun. From the repository root:

```powershell
git status --short --branch
bun install --frozen-lockfile
bun run dev
```

Use the local URL printed by Vite. Stop the development server with Ctrl+C. Build and validate before proposing a release:

```powershell
bun run build
bunx tsc --noEmit
bunx eslint src/components/portfolio/About.tsx src/components/portfolio/BeyondCode.tsx src/components/portfolio/Contact.tsx src/components/portfolio/EditorialIntro.tsx src/components/portfolio/Experience.tsx src/components/portfolio/Footer.tsx src/components/portfolio/Hero.tsx src/components/portfolio/Projects.tsx src/components/portfolio/Vision.tsx src/routes/__root.tsx src/routes/index.tsx
git diff --check
```

The lint command targets changed portfolio and route files. Linting the whole portfolio directory also includes unchanged `Section.tsx`, which has pre-existing CRLF/Prettier diagnostics. The package manifest does not define a test script. Record focused browser checks separately rather than describing them as an automated test suite.

## Content, accessibility, and asset checks

- Confirm résumé preview and download both use `public/ShannonHolmes-Resume.pdf`; do not recreate or overwrite the supplied PDF.
- Verify the seven experience records, education, technical index, leadership content, email, and exact user-provided LinkedIn URL against the current résumé.
- Verify project category counts, all six dialogs, project image requests, and every active external URL.
- Test navigation, keyboard focus, dialog Escape behavior, timeline controls, responsive widths, and reduced-motion behavior.
- Keep the contact form transparent: it validates fields and opens a `mailto:` draft. The site does not deliver messages.
- Confirm the favicon, Apple touch icon, canonical URL, and social preview load from the built client assets.
- Do not publish private employer records or raw data. Clearly label conceptual art and simulated projects.

## Final validation — December 8, 2026

- `bun run build` passed and generated `dist/server/wrangler.json` with Worker name `shannonholmes`, both custom-domain bindings, and `workers_dev: true`.
- `bunx tsc --noEmit` passed.
- ESLint passed on the changed portfolio components and route files. The broader directory command also scanned unchanged `src/components/portfolio/Section.tsx` and failed on its existing CRLF/Prettier diagnostics; that file was not changed.
- `git diff --check` passed; Git printed only LF-to-CRLF conversion notices.
- Local rendered metadata uses canonical and `og:url` `https://shannonholmes.com/`; `og:image` and `twitter:image` use the absolute primary-domain social-preview URL.
- All six project cards and images loaded. Each of the six dialogs opened with six detail sections; category filters and active project links remain present. The seven-position professional experience timeline remained intact.
- Favicon variants, Apple touch icon, social-sharing image, and résumé returned HTTP 200 locally. The résumé remained 93,909 bytes with the SHA-256 above.
- Widths 1440, 768, 390, and 320 CSS pixels showed no horizontal document overflow. A delayed-JavaScript check confirmed the server-rendered logo intro is the first view and the portfolio stays hidden before hydration; the metallic-gold bar fills over 8 seconds and the site then opens. Skip and reduced-motion behavior were verified, with no hydration or browser errors. Dialog Escape dismissal, timeline keyboard controls, navigation, and empty/invalid contact validation were also checked; contact continues to open an email draft rather than send a message.
- Both custom domains and the existing `workers.dev` address returned HTTP 200 with TLS verification successful and no redirects. Their current production HTML still identifies the older portfolio, so this is not evidence that the release candidate is deployed.

## Cloudflare deployment review

The authorized Worker-name correction has been applied to `wrangler.jsonc`:

```json
"name": "shannonholmes",
"workers_dev": true,
"routes": [
  { "pattern": "shannonholmes.com", "custom_domain": true },
  { "pattern": "www.shannonholmes.com", "custom_domain": true }
]
```

The explicit custom-domain bindings match the two domains already connected in Cloudflare. `workers_dev: true` retains the existing Worker URL. These are repository configuration changes only; no Cloudflare dashboard settings or infrastructure were changed.

Cloudflare's [Custom Domains documentation](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) permits managing bindings through the dashboard or Wrangler. Wrangler now records the existing bindings as configuration; subsequent deployments should be checked against the dashboard to confirm they remain attached to the existing Worker. See Cloudflare's [source-of-truth guidance](https://developers.cloudflare.com/workers/wrangler/configuration/#source-of-truth).

`package.json` has no deploy script; the configured Workers Builds command is `npx wrangler deploy`. `vite.config.ts` selects the TanStack server entry. Keep the Cloudflare dashboard's confirmed `main` production branch and non-production build setting intact.

## Approval, merge, and publication safeguards

1. Review `git status`, the complete diff, the current README, and the changelog. Do not stage unrelated `src/routeTree.gen.ts` generated-file changes.
2. Obtain explicit approval before staging, committing, pushing, merging, creating `v2.0.0`, or deploying.
3. Before the approved deployment, confirm that the Cloudflare configuration still targets Worker `shannonholmes`, repository `sholmes8/shannon-holmes-portfolio`, and production branch `main`.
4. Deploy only the approved commit using the configured build/deploy commands. Do not create another Worker or modify Cloudflare infrastructure.
5. After deployment, verify the release on both custom domains and the existing `workers.dev` URL; check canonical/social tags, résumé preview/download, project links and images, contact behavior, responsive layout, accessibility, and browser console.
6. Publish GitHub Release `v2.0.0` only after deployment and production checks succeed. Record the deployed commit and actual verification results; keep `v2.0.0-rc.1` as the engineering checkpoint.

Do not report the release candidate as production until those deployment and post-deployment checks have completed.
