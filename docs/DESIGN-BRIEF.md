# Shannon Holmes — The Professional Edition

**Status:** Final approved design; implementation is local and pending production QA.\
**Implementation branch:** `editorial-luxury-resume-reveal`\
**Approved reference:** `Shannon_Holmes_Final_Portfolio_Seamless_Gold.html`

## Source of truth

The approved HTML reference above is authoritative for layout, copy, colors, typography, artwork, photography, responsive behavior, animation, and interaction. It supersedes earlier concepts and conflicting design notes. Implement it within the existing React, TypeScript, TanStack Start, Tailwind CSS, and Motion application; do not embed it as an iframe or redesign it.

## Approved direction

- Contemporary luxury newspaper and editorial styling on textured ivory paper, with black Georgia typography, fine rules, and restrained antique gold.
- Use the exact embedded recessed liquid-gold `SHANNON HOLMES?` artwork and matching `SH` monogram from the reference. Keep artwork as image assets with the reference's neutralizing filter and blending; do not recreate it with CSS gradients or leave image edges/halos.
- Preserve the original, unretouched personal photographs in the Profile and Story.
- Keep the opening monogram animation near 2.1 seconds with Skip Intro. Respect reduced motion.
- Use exactly the reference's refined default pointer and signature `SH` hover cursor on fine-pointer devices. Preserve native text cursors in form fields.
- Current Role, Education, and Focus Areas are text-only; do not add icons.

## Eight-section structure

1. The Cover and Profile
2. The Story
3. Education & Credentials
4. Selected Work
5. The Experience
6. Technical Index
7. Beyond the Code
8. Let's Connect

Preserve the reference's copy and section order. Include the seven current professional positions and dates, six filterable project features, an integrated résumé preview/download (no résumé navigation tab), responsive desktop/mobile navigation, horizontal chronology, and two-column contact form/direct contact. Keep Builders Club Instructor in the leadership content, not the dated professional chronology. The form opens an email draft and must never claim a message was delivered. Retain the statement “Available for thoughtful collaboration and aligned opportunities.”

## Implementation boundaries

- Keep work on `editorial-luxury-resume-reveal`. Preserve production infrastructure and dashboard settings. Update only repository-side Wrangler configuration as explicitly approved; do not deploy without approval.
- Keep the existing route and native functional anchors/links. Do not edit generated `src/routeTree.gen.ts` by hand.
- Retain semantic HTML, visible keyboard focus, dialog keyboard behavior, form validation, and reduced-motion behavior.
- Do not fabricate accomplishments or disclose confidential government information.
- Do not commit, push, merge, or deploy before approval.

See [EDITORIAL-DESIGN-BRIEF.md](./EDITORIAL-DESIGN-BRIEF.md) for the detailed visual and interaction specification, [IMPLEMENTATION-PLAN.md](./IMPLEMENTATION-PLAN.md) for local verification, and [CHANGELOG.md](./CHANGELOG.md) for implementation status.
