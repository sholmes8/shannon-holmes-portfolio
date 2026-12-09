# Final Approved Implementation — Local Verification Plan

**Branch:** `editorial-luxury-resume-reveal`\
**Source of truth:** `docs/Shannon_Holmes_Final_Portfolio_Seamless_Gold.html`\
**Release state:** Local implementation only; do not commit, push, merge, or deploy without approval.

## Implementation scope

- Integrate the approved eight-section editorial layout into the existing TanStack Start homepage and keep its existing route.
- Extract the embedded liquid-gold wordmark, matching `SH` monogram, two personal photographs, and approved CSS into local assets/styles.
- Implement responsive navigation, the reduced-motion-aware opening screen and Skip Intro, reveal/read-progress effects, text-only snapshot, profile/story/education, six project filters and feature dialogs, seven-position horizontal experience timeline, technical index, Beyond the Code, and the two-column correspondence section.
- Preview and download the existing public résumé PDF without adding a résumé navigation tab.
- Preserve functional anchors and outbound links; retain a validated `mailto:` fallback with clear non-delivery status.
- Update the final design brief, this plan, and the changelog.

## Local quality checks

1. Confirm `git branch --show-current` is `editorial-luxury-resume-reveal`; review `git status` and leave the pre-existing generated `src/routeTree.gen.ts` modification untouched.
2. Run `bun run build` and `bun run lint`. Use focused lint checks on changed source files to separate existing repository issues from newly introduced findings.
3. Run the app locally with Bun and compare against the approved HTML at desktop, tablet, and mobile widths.
4. Verify original artwork and photographs, seamless gold blending, opening timing/skip, both cursor states, mobile menu, all anchors, timeline arrows/swipe/keyboard, project filtering/dialogs, actual résumé preview/download, and contact validation/draft fallback.
5. Check browser console, keyboard/focus behavior, reduced motion, native text caret, and horizontal overflow.
6. Inspect the final diff and worktree. Record any pre-existing lint/build issues separately.

## Acceptance checklist

- [ ] Visual proportions, copy, paper texture, colors, artwork, photos, and responsive rules match the approved reference.
- [ ] The portfolio has exactly the eight approved content areas; education remains separate from experience; no standalone résumé tab or job-seeking announcement is added.
- [ ] Eight approved professional entries and dates and all six approved project features are present.
- [ ] Original extracted assets are unmodified; no CSS imitation of the approved gold art.
- [ ] Both custom cursor styles work where supported; form text fields retain native text cursors.
- [ ] Reduced motion, keyboard navigation, validation, contact fallback, résumé download, and interactive controls work.
- [ ] Production build and relevant lint checks pass or existing repository issues are clearly identified.
- [ ] No commit, push, merge, or deployment is performed before user approval.

## Production requirements after local approval

Confirm the current résumé PDF is the approved release document and public-safe; verify current Cloudflare/Worker deployment configuration and preview behavior before any future publication. Direct contact-form delivery is not configured; keep the honest email-draft fallback until it is.
