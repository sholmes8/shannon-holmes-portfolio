# Changelog

Track implementation and release separately. A local implementation is not a production release.

## Unreleased — Final approved editorial portfolio

**Date:** 2026-12-07\
**Branch:** `editorial-luxury-resume-reveal`\
**Status:** Implemented and locally verified; awaiting user approval. No commit, push, merge, or deployment.

### Approved implementation

- Implemented the eight-section portfolio in the existing React/TanStack Start application, using `Shannon_Holmes_Final_Portfolio_Seamless_Gold.html` as the authoritative source for copy, visual design, artwork, photography, and interactions.
- Extracted the exact wordmark, matching monogram, two original photographs, and approved CSS into local assets/styles. Kept the gold lettering as supplied artwork rather than recreating it with CSS.
- Added the reduced-motion-aware opening screen and Skip Intro, responsive navigation, text-only snapshot, profile/story/education, six interactive project filters and feature dialogs, eight-entry horizontal experience timeline, technical index, Beyond the Code, and two-column contact section.
- Integrated résumé preview/download using the existing PDF, without adding a résumé navigation tab. The contact form validates and opens an email draft; the UI explicitly states that the website has not sent a message.
- Updated the design brief and implementation plan to match the final approved reference.

### Local verification — 2026-12-07

- `bun run build` passed; `bunx tsc --noEmit` passed.
- Focused ESLint for the updated portfolio components and routes passes.
- Browser checks confirmed the intro/skip and focus restoration, both project and résumé dialog Escape behavior, project filter counts (3 software, 1 design, 2 data, 6 total), résumé PDF preview/download URL, contact validation, native text caret, and horizontal timeline keyboard navigation.
- Checked responsive layouts at 320, 390, 768, and 1440 CSS pixels; no horizontal overflow. The browser reported no console errors during the intro check. The résumé URL returns HTTP 200 with `application/pdf`.
- Repository-wide `bun run lint` remains unsuccessful: 4,658 errors and 6 warnings, overwhelmingly Prettier/line-ending diagnostics. The focused changed-source lint check passes; see this as a repository issue, not a local release sign-off.

### Before production

- User review and approval of the local implementation.
- Confirm the existing résumé PDF is the approved, public-safe release document.
- Direct contact delivery is not configured; retain the honest email-draft fallback until it is.
- Review current Cloudflare/Worker deployment configuration only after approval. No deployment configuration was changed.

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
