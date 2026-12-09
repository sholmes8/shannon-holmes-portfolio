# Shannon Holmes — The Professional Edition

A personal portfolio presenting Shannon Holmes's professional profile, experience, selected work, technical capabilities, leadership, and contact information. The repository records three tagged stages of the portfolio's development, ending with **The Professional Edition**, tagged as a release candidate.

> **Release status:** `v2.0.0-rc.1` is a release candidate, not a claim that this design has been released to production. The historical screenshots below are local previews of tagged source.

**Website:** [shannonholmes.com](https://shannonholmes.com/) · [www.shannonholmes.com](https://www.shannonholmes.com/)

## Current portfolio

The Professional Edition follows an eight-part editorial structure: cover/profile, story, education, selected work, experience, technical index, leadership and community, and correspondence.

- Responsive editorial layout with ivory paper, dark typography, restrained gold, and original artwork and photography.
- Server-rendered logo intro with an 8-second metallic-gold loading bar matched to the SH monogram, skip control, responsive anchor navigation, reading progress, and reduced-motion support.
- Profile, education credentials, and approved professional story.
- Six detailed project features with the approved category filters, keyboard-operable dialogs, evidence-based technical details, and clearly labeled conceptual illustrations or authentic project captures.
- Seven-position horizontal professional experience timeline with touch and keyboard controls.
- Technical capabilities index and a two-column leadership/community and entrepreneurship section that stacks on mobile.
- Résumé preview and download integrated into the portfolio without a separate résumé navigation tab.
- Validated contact form that opens an email draft. The site does not send the message or claim delivery.
- SH monogram favicon, Apple touch icon, Open Graph/Twitter metadata, and a branded social-sharing image. Canonical and social-sharing URLs use the verified primary domain, `https://shannonholmes.com/`.

### Selected project features

| Project                           | Evidence and status                                                                                                                                                                                          | Verified links                                                                                                                                                |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STYLZ Career AI                   | Early-access React/Express/OpenAI application. The live interface and source are available; the AI API flow was not exercised.                                                                               | [Live demo](https://stylz-career-ai.vercel.app) · [Source](https://github.com/sholmes8/stylz-career-ai)                                                       |
| STYLZ Pro                         | Product-design concept covering requirements, roles, scheduling workflows, and relational data models. No public repository or prototype was found.                                                          | No verified public link                                                                                                                                       |
| STYLZ Studios                     | Live six-scene studio website. The supplied repository URL returned 404, so the résumé-listed Cloudflare/D1 implementation could not be independently inspected.                                             | [Live site](https://stylzstudios.com)                                                                                                                         |
| Business Filing Workflow Analysis | SQL, CSV, and Excel analysis artifacts are in `sql-workflow-analysis`. `business-filing-processor` is a separate workflow/system analysis repository; its Power BI/dashboard files are not usable artifacts. | [SQL analysis](https://github.com/sholmes8/sql-workflow-analysis) · [Related workflow system analysis](https://github.com/sholmes8/business-filing-processor) |
| STEMSync                          | The updated résumé lists a Kotlin/Firebase/Android Studio application. No public repository, demo, or app-store listing was found.                                                                           | No verified public link                                                                                                                                       |
| EHR Data Migration & Analytics    | Explicitly simulated project with SQL, CSV, and Excel artifacts. Python/Pandas and Power BI implementation were not present in the inspected repository.                                                     | [Simulated project source](https://github.com/sholmes8/ehr-data-migration-project)                                                                            |

Project images identify actual website/dashboard captures separately from conceptual art. No confidential employer data, fabricated metrics, or unavailable project links are presented as verified.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite 7 and Tailwind CSS 4
- Motion for interface animation
- Bun lockfile and scripts
- Cloudflare Workers adapter and Wrangler configuration

The dependency manifest and lockfile are in [`package.json`](./package.json) and [`bun.lock`](./bun.lock).

## Application architecture

```text
src/
  routes/
    __root.tsx                 Root document, providers, and global stylesheet
    index.tsx                  Homepage composition and metadata
  components/portfolio/        Section components and portfolio interactions
  assets/                      Editorial art, photography, and project imagery
  styles.css                   Tailwind theme and shared styles
  editorial.css                Portfolio-specific editorial layout and styling
public/
  ShannonHolmes-Resume.pdf     User-provided December 8, 2026 résumé
docs/
  DESIGN-BRIEF.md
  EDITORIAL-DESIGN-BRIEF.md
  IMPLEMENTATION-PLAN.md
  CHANGELOG.md
  Portfolio-Workflow.md
  portfolio-evolution/         Tag-by-tag history and authentic screenshots
```

`src/routes/index.tsx` composes the portfolio section components. `src/routes/__root.tsx` provides the application shell, while `src/styles.css` and `src/editorial.css` separate the shared Tailwind theme from the approved editorial design. Vite's TanStack/Cloudflare configuration is in [`vite.config.ts`](./vite.config.ts); the Worker configuration is [`wrangler.jsonc`](./wrangler.jsonc).

## Portfolio evolution

| Version                                                                                | Milestone                                                                 | Tagged commit                                                                                                     |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| [`v1.0.0`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v1.0.0)           | Original Portfolio — cinematic design and professional foundation         | [`adb65eb`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/adb65eb83d0ab410b8c91d00ac73bfb879534370) |
| [`v1.1.0`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v1.1.0)           | Recruiter Portfolio Refresh — professional content and visual refinements | [`d1c1a0c`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/d1c1a0c57f2c4e0bc78f3c473f7cf536ff4dc719) |
| [`v2.0.0-rc.1`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v2.0.0-rc.1) | The Professional Edition — luxury editorial release candidate             | [`ed8b524`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/ed8b52472b89eda4e26ebd07cb444f69d89f6731) |

GitHub Releases `v1.0.0` and `v1.1.0` are published. `v2.0.0-rc.1` remains an engineering checkpoint; publish `v2.0.0` only after successful production deployment.

See the [portfolio evolution record](./docs/portfolio-evolution/README.md) for objectives, design and engineering decisions, and desktop/mobile captures from each tagged version.

## Design and development methodology

- Treat each verified Git tag as a historical checkpoint; distinguish version history from production-release status.
- Use the approved [`Shannon_Holmes_Final_Portfolio_Seamless_Gold.html`](./docs/Shannon_Holmes_Final_Portfolio_Seamless_Gold.html) as the visual and content reference for the release candidate.
- Preserve the supplied artwork and photographs as assets rather than recreating or retouching them.
- Keep project claims and status qualifiers accurate, use semantic and keyboard-operable controls, and respect reduced-motion preferences.
- Keep contact behavior transparent: form submission opens an email draft and does not imply server-side delivery.

## Local development

Prerequisites: Node.js and [Bun](https://bun.sh/).

```sh
git clone https://github.com/sholmes8/shannon-holmes-portfolio.git
cd shannon-holmes-portfolio
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. Common checks:

```sh
bun run build
bunx tsc --noEmit
bunx eslint src/components/portfolio/About.tsx src/components/portfolio/BeyondCode.tsx src/components/portfolio/Contact.tsx src/components/portfolio/EditorialIntro.tsx src/components/portfolio/Experience.tsx src/components/portfolio/Footer.tsx src/components/portfolio/Hero.tsx src/components/portfolio/Projects.tsx src/components/portfolio/Vision.tsx src/routes/__root.tsx src/routes/index.tsx
```

The command targets the changed portfolio components and route files. Linting the whole portfolio directory also includes unchanged `Section.tsx`, which has pre-existing CRLF/Prettier diagnostics; see [`docs/CHANGELOG.md`](./docs/CHANGELOG.md).

## Testing and quality assurance

There is no `test` script in the current package manifest. Build, TypeScript, focused lint, whitespace, and browser QA results for the current implementation are recorded in [`docs/CHANGELOG.md`](./docs/CHANGELOG.md). Historical release-candidate checks are retained as a separate checkpoint; they are not represented as current test results.

For this documentation update, each tagged version was built in a detached worktree and previewed locally to capture screenshots. The `v1.0.0` and `v1.1.0` builds emitted a CSS `@import` ordering warning but completed; the `v2.0.0-rc.1` build completed without that warning.

## Deployment

The existing production Worker is `shannonholmes`. The primary domain is [https://shannonholmes.com](https://shannonholmes.com/); [https://www.shannonholmes.com](https://www.shannonholmes.com/) is the secondary address, and [the workers.dev URL](https://shannonholmes.shannonmholmes208.workers.dev/) remains enabled. Both custom domains and the Worker URL returned HTTP 200 over verified HTTPS during the final configuration check. The deployed endpoints still serve the previous portfolio; this release candidate has not been deployed.

The Cloudflare dashboard configuration reported by the owner is: repository `sholmes/shannon-holmes-portfolio`, production branch `main`, non-production branch builds disabled, root `/`, build command `bun run build`, deploy command `npx wrangler deploy`, and version command `npx wrangler versions upload`. `wrangler.jsonc` targets the existing Worker name, `shannonholmes`, explicitly keeps `workers_dev` enabled, and declares both connected custom domains. The production build generated all three settings.

`wrangler.jsonc` explicitly declares custom-domain bindings for both domains and keeps `workers_dev` enabled for the existing Worker URL. These entries describe the already-connected domains; no Cloudflare infrastructure was changed. The live endpoints still serve the previous portfolio, so this release candidate has not been deployed. No commit, push, merge, tag, release, or deployment was performed.

## Project documentation

- [Design brief](./docs/DESIGN-BRIEF.md)
- [Editorial design specification](./docs/EDITORIAL-DESIGN-BRIEF.md)
- [Implementation and local verification plan](./docs/IMPLEMENTATION-PLAN.md)
- [Changelog and release status](./docs/CHANGELOG.md)
- [Portfolio maintenance and deployment workflow](./docs/Portfolio-Workflow.md)
- [Version history and screenshots](./docs/portfolio-evolution/README.md)
