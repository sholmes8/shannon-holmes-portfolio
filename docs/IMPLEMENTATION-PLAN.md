# Editorial Portfolio — Implementation Plan

**Target branch:** `editorial-luxury-resume-reveal`  
**Base:** saved `recruiter-portfolio-refresh` commit  
**Production:** leave `main` and the existing Worker unchanged until release approval.

## Phase 0 — Protect the current work and set up documentation

- [ ] Save open files in VS Code; stop local dev server if necessary.
- [ ] Run `git branch --show-current`, `git status --short`, `git diff --stat` and review relevant diffs.
- [ ] Commit intended local changes to the recruiter-refresh branch before creating the new branch. Stage specific reviewed files only. Do not discard or force-reset.
- [ ] Verify clean working tree; create `editorial-luxury-resume-reveal` from the saved refresh branch (or switch to it if it already exists).
- [ ] Add the five Markdown files under `docs/`; preserve any earlier local documentation in a backup outside the repository.
- [ ] Review docs for private data, stage the five named files and commit separately.
- [ ] Verify Cloudflare's Git deployment/preview settings before any remote push; don't merge or deploy.

## Phase 1 — Local baseline and design tokens

**Files:** `src/styles.css` (primary); inspect other styles before altering them.

- [ ] Confirm Bun is available and run `bun install --frozen-lockfile`.
- [ ] Run `bun run dev` and record the baseline preview at the terminal's local URL.
- [ ] Confirm current components and exact resume asset path; note pre-existing bugs.
- [ ] Introduce paper white, ink black, graphite, silver rules and restrained gold tokens; keep compatibility aliases for existing theme variables where needed.
- [ ] Define the glossy headline gradient, dimensional shadow and high-contrast fallback; do not alter unrelated component positioning yet.
- [ ] Review typography, contrast, dark/light sections and mobile baseline.

**Gate:** palette is readable; no unrelated layout or dependency changes.

## Phase 2 — Build the editorial cover

**Files:** `src/components/portfolio/Hero.tsx`, `Nav.tsx`, `src/styles.css`.

- [ ] Replace job-availability copy with publication-style identity and masthead.
- [ ] Implement `WHO IS` as glossy 3D gold text, no circle; render name in editorial black type.
- [ ] Add the edition/date label, introduction, fact strip and obvious resume/work links.
- [ ] Use an approved portrait or a clearly labeled local placeholder pending supplied photography.
- [ ] Verify responsive typography, navigation, keyboard focus and reduced motion.

**Gate:** owner approves cover on desktop and mobile before other sections are redesigned.

## Phase 3 — Editorial sections and professional content

| Component | Work |
| --- | --- |
| `About.tsx` | Profile, education, certification, skill index and leadership content; use editorial structure |
| `Projects.tsx` | Feature stories, accurate status labels, actual imagery, verified links |
| `Experience.tsx` | VetsEZ first, career chronology, verified dates, retain useful timeline interaction |
| `Vision.tsx` | Concise editorial vision and pull quote |
| `Contact.tsx` | Networking-focused contact, working email method, no job-seeking banner |
| `Footer.tsx` | Closing edition and actual social/resume links |
| `src/routes/index.tsx` | Section composition and descriptive metadata as needed |

If splitting components is useful, keep existing routes/anchors working and document the change. Reuse working functionality instead of rewriting the app.

- [ ] Add photography only after approval; optimize file sizes and alt text.
- [ ] Validate details against the final approved resume and public project evidence.
- [ ] Replace `public/ShannonHolmes-Resume.pdf` with the current approved public-safe PDF; verify all download/preview links use it. Do not publish a file containing unwanted personal information.
- [ ] Review each section and commit approved changes in small, descriptive commits.

## Phase 4 — Quality assurance

```powershell
bun run build
bun run lint
git status
git diff --stat
```

- [ ] Confirm build success; review and fix relevant lint errors without blindly reformatting the entire repository.
- [ ] Check 320–390px phone widths, tablet, desktop and wide desktop; no horizontal overflow.
- [ ] Check navigation anchors, mobile menu, timeline, resume PDF, mailto/contact, GitHub, LinkedIn and demos.
- [ ] Verify focus visibility, semantic heading hierarchy, keyboard navigation, contrast and reduced motion.
- [ ] Confirm no console errors, fake success messages, placeholders or confidential assets on a release candidate.
- [ ] Verify public portfolio claims and personal details.

**Gate:** owner approves release candidate; all blockers recorded and resolved.

## Phase 5 — Review and publish (only after approval)

- [ ] Verify remote branch, compare changes, and confirm Cloudflare production branch, current Worker name, build/deploy commands and rollback option.
- [ ] Push the approved draft branch and open a pull request only after checking preview/deployment configuration.
- [ ] Review diff and CI results; do not assume the older refresh PR can be merged alongside the editorial PR without conflicts or duplication.
- [ ] Merge only the chosen final design into `main` when authorized and deployment settings are confirmed.
- [ ] Verify the existing workers.dev URL, production build, resume and contacts.
- [ ] If a custom domain is purchased, connect it to the verified existing Worker; verify HTTPS and keep the old URL working.
- [ ] Update resume, LinkedIn and GitHub links only after the custom domain works.
- [ ] Update changelog with verified release date and deployment details.

## Suggested commit messages

- `docs: document editorial portfolio design and workflow`
- `style: establish editorial paper and gold design tokens`
- `feat: introduce editorial profile cover`
- `feat: refine professional profile and project features`
- `fix: verify resume and correspondence links`
- `docs: record verified release and maintenance steps`

## Next action

Confirm the local branch and current working tree, protect any existing edits, and commit the documentation to the new branch. Then begin Phase 1 with `src/styles.css` and a local baseline preview. No production deployment is part of this phase.
