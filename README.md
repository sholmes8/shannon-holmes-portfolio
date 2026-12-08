# Shannon Holmes — The Professional Edition

A personal portfolio presenting Shannon Holmes's professional profile, experience, selected work, technical capabilities, leadership, and contact information. The repository records three tagged stages of the portfolio's development, ending with **The Professional Edition**, tagged as a release candidate.

> **Release status:** `v2.0.0-rc.1` is a release candidate, not a claim that this design has been released to production. The historical screenshots below are local previews of tagged source.

## Current portfolio

The Professional Edition follows an eight-part editorial structure: cover/profile, story, education, selected work, experience, technical index, leadership and community, and correspondence.

- Responsive editorial layout with ivory paper, dark typography, restrained gold, and original artwork and photography.
- Intro sequence with a skip control, responsive anchor navigation, reading progress, and reduced-motion support.
- Profile, education credentials, and approved professional story.
- Six project feature cards with category filters and preview dialogs. Project descriptions retain their concept/simulation qualifiers.
- Eight-entry horizontal experience timeline with touch and keyboard controls.
- Technical capabilities index and leadership/community content.
- Résumé preview and download integrated into the portfolio without a separate résumé navigation tab.
- Validated contact form that opens an email draft. The site does not send the message or claim delivery.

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
  ShannonHolmes-Resume.pdf     Downloadable résumé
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

| Version | Milestone | Tagged commit |
| --- | --- | --- |
| [`v1.0.0`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v1.0.0) | Original Portfolio — cinematic design and professional foundation | [`adb65eb`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/adb65eb83d0ab410b8c91d00ac73bfb879534370) |
| [`v1.1.0`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v1.1.0) | Recruiter Portfolio Refresh — professional content and visual refinements | [`d1c1a0c`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/d1c1a0c57f2c4e0bc78f3c473f7cf536ff4dc719) |
| [`v2.0.0-rc.1`](https://github.com/sholmes8/shannon-holmes-portfolio/tree/v2.0.0-rc.1) | The Professional Edition — luxury editorial release candidate | [`ed8b524`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/ed8b52472b89eda4e26ebd07cb444f69d89f6731) |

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
bun run lint
bunx tsc --noEmit
```

## Testing and quality assurance

There is no `test` script in the current package manifest. The documented release-candidate checks and their results are recorded in [`docs/CHANGELOG.md`](./docs/CHANGELOG.md). That record reports a successful production build, TypeScript check, focused lint, and browser checks for key interactions and responsive widths. It also records that repository-wide lint was unsuccessful at that checkpoint because of existing formatting/line-ending diagnostics; do not interpret that historical note as a fresh lint result.

For this documentation update, each tagged version was built in a detached worktree and previewed locally to capture screenshots. The `v1.0.0` and `v1.1.0` builds emitted a CSS `@import` ordering warning but completed; the `v2.0.0-rc.1` build completed without that warning.

## Deployment

The project is configured for Cloudflare Workers, but a local preview is not a production deployment. The current tagged design is a release candidate. Before any future publication, verify the intended Worker, Git integration, deployment branch, résumé document, and production URL. See [`docs/Portfolio-Workflow.md`](./docs/Portfolio-Workflow.md) for the repository's deployment and release safeguards. No deployment was performed for this documentation work.

## Project documentation

- [Design brief](./docs/DESIGN-BRIEF.md)
- [Editorial design specification](./docs/EDITORIAL-DESIGN-BRIEF.md)
- [Implementation and local verification plan](./docs/IMPLEMENTATION-PLAN.md)
- [Changelog and release status](./docs/CHANGELOG.md)
- [Portfolio maintenance and deployment workflow](./docs/Portfolio-Workflow.md)
- [Version history and screenshots](./docs/portfolio-evolution/README.md)
