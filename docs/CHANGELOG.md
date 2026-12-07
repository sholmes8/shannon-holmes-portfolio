# Changelog

Track completed and proposed portfolio changes separately. Dates are conversation/project milestones, not necessarily deployment dates. Only mark a release complete after production verification.

## Unreleased — Editorial Luxury Resume Reveal

**Branch:** `editorial-luxury-resume-reveal` (local branch confirmed)
**Status:** Phases 1 and 2 implemented locally; release and deployment remain unverified.

### Design decisions

- Adopt modern newspaper / luxury editorial / interactive resume direction.
- Use paper white, black typography, grayscale imagery and subtle silver-gray rules.
- Emphasize `WHO IS` with glossy dimensional gold letters; explicitly remove the earlier gold-circle concept.
- Keep the professional name in black editorial typography.
- Use an edition/date label, professional snapshot, numbered features and restrained editorial motion.
- Keep career inquiries discreet; avoid advertising job availability.
- Isolate the editorial work from both production and the existing recruiter refresh.

### Prepared documentation

- `Portfolio-Workflow.md`: Git, Bun, local testing and safe publication workflow.
- `DESIGN-BRIEF.md`: master objectives and branch boundaries.
- `EDITORIAL-DESIGN-BRIEF.md`: detailed revised aesthetic and content requirements.
- `IMPLEMENTATION-PLAN.md`: phased delivery and acceptance checks.
- `CHANGELOG.md`: milestone record.

### Phase 1–2 implementation — 2026-12-05

- Established paper, ink, graphite, silver and restrained gold design tokens; added editorial rules, a subtle paper surface, metallic headline styling with a forced-colors fallback, accessible focus treatment, reusable buttons/links and reduced-motion handling.
- Rebuilt the cover with the “WHO IS SHANNON HOLMES?” headline, Professional Edition masthead, volume/issue, a dynamically rendered US Eastern date, the approved introduction, verified role/education details, technical interests and working résumé/project/social links.
- Added a clearly labeled portrait placeholder; no personal photograph was fabricated.
- Refined desktop and mobile navigation while retaining existing section anchors.
- `bun run build` succeeds. The repository lint still reports 6,223 errors and 6 warnings, primarily existing formatting/line-ending diagnostics; targeted ESLint for the modified Hero and Nav components passes.
- Browser checks at 1440px, 768px and 375px found no horizontal overflow. The mobile menu and About anchor work; the résumé URL returns HTTP 200 with `application/pdf`.
- No commit, push or deployment was performed. Remaining portfolio sections have not been redesigned.

### Pending

- Obtain and approve a real portrait before replacing the placeholder.
- Await approval before redesigning the remaining portfolio sections.
- Complete final review, resolve or classify existing lint diagnostics, and verify Cloudflare settings before any release.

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
