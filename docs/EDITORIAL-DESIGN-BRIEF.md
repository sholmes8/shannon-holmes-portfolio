# Final Editorial Design — The Professional Edition

**Approval:** Final\
**Reference:** `Shannon_Holmes_Final_Portfolio_Seamless_Gold.html`\
**Branch:** `editorial-luxury-resume-reveal`

## Visual system

Reproduce the approved HTML, not earlier proposals. The aesthetic is a contemporary luxury newspaper: softly textured ivory paper, elegant black Georgia typography, thin editorial dividers, and restrained metallic gold.

| Reference token | Value     | Use                |
| --------------- | --------- | ------------------ |
| Paper           | `#f7f0e4` | Editorial surface  |
| Ink             | `#171512` | Primary text       |
| Muted           | `#645d52` | Secondary text     |
| Rule            | `#aaa295` | Dividers           |
| Gold            | `#9c6c24` | Restrained accents |
| Outer paper     | `#e6ded0` | Page surround      |

Use the approved CSS and responsive rules from the reference. Retain its Georgia/Arial typography, paper texture, content proportions, spacing, rules, and section transitions.

## Approved artwork and photography

- `src/assets/editorial-wordmark.webp` is the exact recessed liquid-gold `SHANNON HOLMES?` artwork. Use the original image with the reference's `gold-paper-neutral` filter, masking, and multiply blending for seamless paper integration.
- `src/assets/editorial-monogram.webp` is the exact `SH` artwork shared by the masthead and opening screen.
- `src/assets/profile-computer-lab.webp` and `src/assets/profile-famu.webp` are the original embedded Profile and Story photographs. Preserve their pixels, natural color, faces, film grain, and details; do not retouch or replace them.
- Do not imitate the artwork with CSS text/gradients or add halos, borders, or visible image boundaries.

## Content and order

1. **The Cover and Profile:** masthead, edition/date, “Who is” heading, original gold wordmark, Profile image, approved introduction and links, then three text-only facts for Current Role, Education, and Focus Areas.
2. **The Story:** the three approved paragraphs and original Florida A&M photograph.
3. **Education & Credentials:** Florida A&M University, B.S. Computer Information Systems, May 2025; IBM Introduction to Data Analytics, completed. Keep education separate from work history.
4. **Selected Work:** six approved feature cards and All work / Software / Design / Data & systems filters. Keep project status qualifiers and illustrative artwork disclosures; do not invent results or external links.
5. **The Experience:** all eight approved employers, roles, descriptions, and dates in a horizontally scrollable, keyboard- and touch-operable timeline.
6. **Technical Index:** the six approved capability categories.
7. **Beyond the Code:** approved leadership, community, entrepreneurship, and editorial statement.
8. **Let's Connect:** two-column form and direct-contact layout, with “Available for thoughtful collaboration and aligned opportunities.”

No separate résumé navigation item. Open the existing public résumé in an integrated preview and provide a direct download. Contact submission must validate fields, open an email draft, and explicitly avoid implying delivery.

## Motion, navigation, and accessibility

- Opening `SH` sequence: approximately 1.75 seconds of progress plus the 0.32-second exit fade (about 2.1 seconds total); provide Skip Intro.
- Honor `prefers-reduced-motion` by omitting the opening sequence and reducing motion/scroll behavior.
- Keep the source's reveal and reading-progress behavior, responsive mobile menu, active anchors, and horizontal timeline controls.
- Use exactly two custom cursor designs from the reference: refined default pointer and signature `SH` hover. Do not replace native text-entry cursors.
- Preserve semantic headings, visible focus, native form validation, accessible names/status announcements, and keyboard-operable dialogs and controls.

## Engineering constraints

Keep the current React, TypeScript, TanStack Start, Tailwind, Motion, and Bun setup. Reuse the current route and components; no iframe, dependency upgrade, generated route-tree hand-edit, Cloudflare change, or production action. Keep local work on `editorial-luxury-resume-reveal` until the user approves release.
