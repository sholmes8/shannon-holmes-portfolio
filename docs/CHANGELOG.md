# Changelog

Track implementation and release separately. A local implementation is not a production release.

## Unreleased — Final production-readiness implementation

**Branch:** `editorial-luxury-resume-reveal`

**Status:** Implemented and locally verified; deployment has not occurred. No files are staged, and no commit, push, merge, release, or deployment was performed.

**Release history:** GitHub Releases `v1.0.0` and `v1.1.0` are published. `v2.0.0-rc.1` remains an engineering checkpoint; publish `v2.0.0` only after successful production deployment.

### Completed implementation

- Reconciled professional details, education, credentials, technical skills, leadership, location, email, and the user-provided LinkedIn URL with the December 8, 2026 résumé. The current carousel has seven professional positions, with Builders Club Instructor retained only in leadership content; education remains separate.
- Updated Beyond the Code to the approved two-column Leadership & Community / Entrepreneurship & Vision content, exact closing statement, and mobile stacking.
- Made the logo intro the server-rendered first view to prevent the portfolio appearing before the loader. The visible metallic-gold progress bar matches the SH monogram and fills over 8 seconds; animation end advances to the site, with a timer fallback. Skip remains available, while reduced-motion and hash-linked visits bypass the intro.
- Preserved `public/ShannonHolmes-Resume.pdf` unchanged. The portfolio preview points to that PDF and the download link retains its `download` attribute.
- Recovered and documented the six projects with an objective, approach, technology, functionality, architecture, evidence/limits, status, and relevant verified links where available. Kept the business-filing analytics separate from the workflow-system analysis and labeled EHR as simulated.
- Added authentic Career AI, STYLZ Studios, filing-analysis, and simulated EHR captures. Clearly labeled the STYLZ Pro and STEMSync images as conceptual.
- Added the signature favicon sizes, Apple touch icon, branded 1200×630 sharing image, Open Graph/Twitter metadata, and canonical metadata using the verified primary domain, `https://shannonholmes.com/`.
- Added Escape handling to the opening dialog. The existing email-draft contact behavior remains transparent and does not claim delivery.
- Increased shared editorial micro-label line-height to prevent small labels and experience dates from appearing clipped.
- Changed the Wrangler Worker name to `shannonholmes`, explicitly enabled `workers_dev`, and declared custom-domain bindings for `shannonholmes.com` and `www.shannonholmes.com`. No Cloudflare infrastructure was changed.
- Updated the README and maintenance workflow for the purchased custom domains, confirmed Cloudflare Workers Builds configuration, release status, and declarative domain bindings.
- Aligned the active design brief and implementation plan with the seven-position chronology and repository-only Wrangler routing change; historical release records remain unchanged.

### Current local verification

- `bun run build` passed, including the generated Cloudflare Worker bundle.
- `bunx tsc --noEmit` passed.
- Focused ESLint on all changed portfolio components and route files passed. The broader directory lint command also included unchanged `src/components/portfolio/Section.tsx` and failed on its pre-existing CRLF/Prettier diagnostics.
- `git diff --check` passed. Git emitted only its existing LF-to-CRLF conversion notices.
- Audited visible text at 1440, 768, 390, and 320 CSS pixels; no visible clipping or horizontal overflow was found. The only clipping-ancestor match is the intentionally visually hidden accessible page title.
- Browser checks confirmed six project cards and images, six project dialogs with six detail sections each, active/omitted project links, Escape dismissal, and no placeholder copy. The seven professional experience entries remained present.
- Mobile navigation opened and closed correctly and navigated to `#work`. The experience timeline responded to ArrowRight, End, and Home; reduced-motion mode used immediate scrolling. The seven professional experience entries remained present.
- Desktop, tablet, and mobile widths (1440, 768, 390, and 320 CSS pixels) had no horizontal document overflow. Reduced-motion mode, navigation, keyboard dialog dismissal, timeline keyboard controls, and invalid contact validation were checked.
- A delayed-JavaScript browser check showed the server-rendered logo intro before hydration with the portfolio hidden. The gold bar reached about halfway at 4 seconds and the site appeared at 8 seconds; Skip worked, reduced-motion bypassed the intro, and no hydration or browser errors were observed.
- The résumé preview opened with `/ShannonHolmes-Resume.pdf`; the resource returned HTTP 200, `application/pdf`, 93,909 bytes. The download link/attribute was verified and clicked, but this browser session did not expose a Playwright download event; confirm an actual download in a normal browser before release.
- Empty/invalid contact form input was rejected. A valid submission was intentionally not triggered because that opens the visitor's email application.
- Favicon variants, Apple touch icon, social preview, and résumé requests all returned HTTP 200. Locally rendered metadata uses `https://shannonholmes.com/` for the canonical URL and `og:url`, and the absolute primary-domain social preview URL for both `og:image` and `twitter:image`.
- The existing Worker URL and both custom domains returned HTTP 200 with successful TLS verification and no redirects. The live pages still show the previous portfolio title; the release candidate has not been deployed.
- The production build generated `dist/server/wrangler.json` with Worker name `shannonholmes`, both custom-domain bindings, and `workers_dev: true`. The supplied résumé remains 93,909 bytes with SHA-256 `220DE8AAFA48E9481F6AF0A3697C7149D10996FC49D0E66B2727154EF47CA140`.
- No browser console errors were captured during the local interaction checks.
- The package has no test script. Repository-wide lint has pre-existing formatting/line-ending diagnostics; the targeted changed-source lint passes.

### Link and evidence limits

- Verified active links: STYLZ Career AI demo/repository; STYLZ Studios site; SQL analysis and related workflow-analysis repositories; simulated EHR repository. The public website responds for STYLZ Studios, but its supplied source repository returned 404.
- The LinkedIn URL is exactly the user-supplied URL; automated access was blocked, so its destination was not independently confirmed.
- No public STYLZ Pro prototype or STEMSync repository/demo was found. STEMSync's Kotlin/Firebase/Android Studio stack is résumé-listed, not independently verified from source.
- The Career AI AI-flow was not exercised with submitted data. Cloudflare/D1 behavior and sign-up delivery for STYLZ Studios remain unverified. The inspected EHR repository supports SQL/CSV/Excel artifacts but did not substantiate Python/Pandas or Power BI implementation.

### Remaining production approval

- The owner confirmed the primary `shannonholmes.com` domain and secondary `www.shannonholmes.com` domain are connected to the existing Worker. Both pass HTTPS checks; the PDF was preserved unchanged.
- Wrangler now includes `workers_dev: true` and custom-domain bindings for `shannonholmes.com` and `www.shannonholmes.com`, matching the owner's existing dashboard-managed bindings. This only changes repository configuration; no Cloudflare infrastructure was modified.
- The owner confirmed the Workers Builds production branch is `main`, preview builds are disabled, and the build/deploy/version commands and root directory. No dashboard changes were made.
- Both custom domains and the existing `workers.dev` URL still serve the previous portfolio. No production deployment has occurred. Deploy only after explicit approval and publish `v2.0.0` only after successful post-deployment checks.
- Contact delivery remains a `mailto:` draft, not server-side message delivery.

## Unreleased — Recruiter Portfolio Refresh (December 2026)

**Branch:** `recruiter-portfolio-refresh`  
**Draft PR:** https://github.com/sholmes8/shannon-holmes-portfolio/pull/3

### Recorded draft work

- Updated homepage introduction, VetsEZ experience, employment dates, education and technical skills.
- Added leadership content and revised project case studies.
- Replaced simulated contact-form success with a mailto workflow; corrected social links and metadata.
- Changed warm palette to monochrome and restored original hero layout, animations and section order following feedback.
- User cloned the repository into Downloads; subsequent local edits and documentation commit are not verified.
- `npm install` failed on a TanStack React Start / Vite peer dependency conflict; use the repository's Bun lockfile instead. Bun installation and successful build are not confirmed in this record.

### Release status

Draft source changes were saved remotely. Build testing, final resume replacement, actual Cloudflare deployment configuration and publication remain unverified. Do not treat this as a production release.

## Baseline — Existing portfolio

**Branch:** `main`  
**Existing shared URL:** https://shannonholmes.shannonmholmes208.workers.dev

Original portfolio with existing React/TanStack components, project features, motion and Cloudflare hosting. Preserve as a reference and recovery point. Historical deployment dates and current production commit have not been independently confirmed.

## Entry template

```markdown
## YYYY-MM-DD — Milestone name

- Branch:
- Commit / PR:
- Added / changed / fixed:
- Verification performed:
- Known issues / next steps:
- Deployment status:
```
