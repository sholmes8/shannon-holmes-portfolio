# Portfolio Evolution

This record follows the repository's verified annotated tags and the source at each tag. The screenshots are authentic local browser captures generated from detached Git worktrees; they are not screenshots of production deployments. Each image shows the initial desktop or mobile viewport at **1440 × 1000** or **390 × 844**.

All three tagged versions built successfully for these captures. The `v1.0.0` and `v1.1.0` builds emitted a CSS `@import` ordering warning; `v2.0.0-rc.1` did not. The previews were served from their built Cloudflare Worker output in Wrangler's local runtime. All three historical previews were available.

## `v1.0.0` — Original Portfolio

- **Tagged commit:** [`adb65eb`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/adb65eb83d0ab410b8c91d00ac73bfb879534370)
- **Tag date:** 2026-05-27
- **Objective:** Establish a cinematic portfolio and professional foundation.
- **Significant changes:** A single TanStack Start homepage composed of portfolio components for navigation, hero, profile, projects, experience, capabilities/vision, contact, and footer. The tag includes the dark hero treatment, portfolio imagery, motion, and résumé access.
- **Design decisions:** Dark cinematic surface, warm gold accents, layered background effects, and floating glass panels; the visual direction foregrounds software, systems, and data work.
- **Technical improvements:** Modular React sections within the existing route, with responsive Tailwind styling and Motion-based entrance effects.

### Captures

| Desktop — 1440 × 1000 | Mobile — 390 × 844 |
| --- | --- |
| ![v1.0.0 desktop screenshot](./v1.0.0/desktop.png) | ![v1.0.0 mobile screenshot](./v1.0.0/mobile.png) |

## `v1.1.0` — Recruiter Portfolio Refresh

- **Tagged commit:** [`d1c1a0c`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/d1c1a0c57f2c4e0bc78f3c473f7cf536ff4dc719)
- **Tag date:** 2026-12-04
- **Objective:** Refine professional positioning and make the portfolio more recruiter-focused.
- **Significant changes:** Updated the hero and professional copy, work history, education, skills, projects, contact behavior, links, and metadata. The repository's changelog records leadership content and a shift from a warm palette to a monochrome treatment while restoring the existing layout and animations.
- **Design decisions:** Preserve the cinematic composition and motion while emphasizing professional content and using a restrained monochrome palette.
- **Technical improvements:** Refined section content and link/metadata accuracy, and documented a validated `mailto:` contact fallback. The `package.json` and `bun.lock` manifests are unchanged between the three tagged versions.

### Captures

| Desktop — 1440 × 1000 | Mobile — 390 × 844 |
| --- | --- |
| ![v1.1.0 desktop screenshot](./v1.1.0/desktop.png) | ![v1.1.0 mobile screenshot](./v1.1.0/mobile.png) |

## `v2.0.0-rc.1` — The Professional Edition

- **Tagged commit:** [`ed8b524`](https://github.com/sholmes8/shannon-holmes-portfolio/commit/ed8b52472b89eda4e26ebd07cb444f69d89f6731)
- **Tag date:** 2026-12-08
- **Objective:** Translate the approved luxury-editorial reference into the existing application as a release candidate.
- **Significant changes:** Reorganized the homepage into eight editorial areas; added the opening monogram sequence, responsive navigation, profile and education, six filterable project features and preview dialogs, an eight-entry horizontal experience chronology, technical index, leadership section, résumé preview/download, and correspondence form.
- **Design decisions:** Use the approved HTML reference as the source of truth; retain its ivory-paper, Georgia typography, fine rules, and restrained metallic gold. Extract the supplied wordmark, monogram, and original photographs as local assets rather than recreating or retouching them. Keep project status qualifiers and make the email-draft behavior explicit.
- **Technical improvements:** Added the editorial-specific stylesheet and focused interaction components, with keyboard/touch controls, dialog behavior, reduced-motion handling, and responsive layouts. The tagged dependency manifests remain unchanged.
- **Release status:** Release candidate only. These captures demonstrate the local tagged build and do not establish that the version is deployed.

### Captures

| Desktop — 1440 × 1000 | Mobile — 390 × 844 |
| --- | --- |
| ![v2.0.0-rc.1 desktop screenshot](./v2.0.0/desktop.png) | ![v2.0.0-rc.1 mobile screenshot](./v2.0.0/mobile.png) |

## Source documents

- [Current design brief](../DESIGN-BRIEF.md)
- [Editorial design specification](../EDITORIAL-DESIGN-BRIEF.md)
- [Implementation and local verification plan](../IMPLEMENTATION-PLAN.md)
- [Changelog and release status](../CHANGELOG.md)
- [Approved HTML reference](../Shannon_Holmes_Final_Portfolio_Seamless_Gold.html)
