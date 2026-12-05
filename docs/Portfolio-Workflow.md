# Personal Portfolio — Maintenance Guide

## Project information

- GitHub: https://github.com/sholmes8/shannon-holmes-portfolio
- Repository URL: https://github.com/sholmes8/shannon-holmes-portfolio.git
- Current public website: https://shannonholmes.shannonmholmes208.workers.dev
- Local project: `$HOME\Downloads\shannon-holmes-portfolio`
- Hosting: Cloudflare Workers
- Stack: React, TypeScript, TanStack Start, Vite, Tailwind CSS
- Production source branch: `main`
- Content-refresh branch: `recruiter-portfolio-refresh`
- Proposed editorial branch: `editorial-luxury-resume-reveal` (verify it exists locally before assuming it has been created)
- Draft pull request: https://github.com/sholmes8/shannon-holmes-portfolio/pull/3

Design rule: preserve the original design on `main` and the monochrome/content refresh on `recruiter-portfolio-refresh`. The separate editorial branch is for the newly proposed newspaper-inspired design. See `DESIGN-BRIEF.md` and `EDITORIAL-DESIGN-BRIEF.md`. Keep career inquiries discreet in Contact. Describe VetsEZ as the employer supporting federal healthcare technology for the U.S. Department of Veterans Affairs.

## 1. Clone the project (one-time setup)

Run in the VS Code PowerShell terminal. If the project folder already exists, skip cloning and use section 2.

```powershell
cd "$HOME\Downloads"
git clone https://github.com/sholmes8/shannon-holmes-portfolio.git
cd shannon-holmes-portfolio
code .
```

Cloning only downloads a local copy. It does not publish or change the live website.

## 2. Reopen the project anytime

```powershell
cd "$HOME\Downloads\shannon-holmes-portfolio"
code .
```

In VS Code, open Terminal > New Terminal (Ctrl + backtick).

## 3. Check repository and branch

```powershell
git remote -v
git status
git --no-pager branch -a
```

Confirm the remote points to your portfolio repository. If there are uncommitted changes, review or save them before switching branches or pulling updates. Never discard them blindly. If a Git output screen shows `:` or `(END)`, press Q to exit the pager.

## 4. Retrieve the current draft safely

From a clean working directory:

```powershell
git fetch origin
git switch recruiter-portfolio-refresh
git pull --ff-only origin recruiter-portfolio-refresh
git status
```

If Git cannot switch to the branch because it has no local copy, use `git switch --track origin/recruiter-portfolio-refresh` instead. If pulling fails, stop and investigate rather than forcing it.

This changes the checked-out local files only. Do not merge the pull request or deploy yet.

For a future independent update, start from a clean, current main branch and create a new uniquely named branch:

```powershell
git switch main
git pull --ff-only origin main
git switch -c portfolio-next-update
```

## 5. Install dependencies and preview locally

This repository uses Bun (`bun.lock`). A previous `npm install` failed because a newer TanStack React Start version required Vite 8 while the project selected Vite 7. Do not use `--force`, delete the lockfile, or upgrade dependencies simply to work around the conflict.

```powershell
node --version
bun --version
```

If Bun is not installed, run `npm install -g bun` and reopen the terminal. Then install the locked dependencies and start the local preview:

```powershell
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed in the terminal. Press Ctrl+C to stop the server. If installation or the dev server fails, record the error and stop before modifying dependencies. Do not assume installation succeeded until you see the output.

### Create the editorial branch without losing existing work

First save files in VS Code and review your current branch and changes:

```powershell
git branch --show-current
git status --short
git diff --stat
git diff
```

If you have intended changes on `recruiter-portfolio-refresh`, review and stage only those files, then commit them there. Check for staged changes with `git diff --cached`. Do not blindly stage all files or discard anything. If the current branch is unexpected or a pull reports divergence, stop and resolve it before continuing.

Once the refresh branch is clean, create the editorial branch from its current commit:

```powershell
git switch recruiter-portfolio-refresh
git switch -c editorial-luxury-resume-reveal
```

If the editorial branch already exists, use `git switch editorial-luxury-resume-reveal` instead. Confirm the branch before editing. Keep `main` untouched. A remote push may trigger CI or preview deployment; verify Cloudflare's branch settings before pushing.

## 6. Know which files to edit

| File | Purpose |
| --- | --- |
| `src/styles.css` | Global colors, gradients and visual effects |
| `src/components/portfolio/Hero.tsx` | Homepage introduction |
| `src/components/portfolio/About.tsx` | Education, certifications, technical skills |
| `src/components/portfolio/Experience.tsx` | Employment history |
| `src/components/portfolio/Projects.tsx` | Project case studies |
| `src/components/portfolio/Contact.tsx` | Professional inquiries and contact details |
| `src/components/portfolio/Nav.tsx` | Navigation links |
| `src/components/portfolio/Footer.tsx` | Social and footer links |
| `src/components/portfolio/Vision.tsx` | Professional vision |
| `src/routes/index.tsx` | Homepage composition and metadata |
| `public/ShannonHolmes-Resume.pdf` | Downloadable resume (preserve filename) |
| `wrangler.jsonc` | Cloudflare Worker configuration — do not change casually |
| `vite.config.ts` | Build configuration — do not change casually |

## 7. Test before committing

- [ ] Changes match the approved design brief for the current branch. Original design remains available in its own branch.
- [ ] Palette and text contrast are readable on desktop and mobile. Editorial branch uses restrained glossy gold on a black-and-white paper foundation.
- [ ] Current role, employment dates, education, certifications and skills are correct.
- [ ] Project descriptions accurately reflect implemented versus planned functionality.
- [ ] Latest resume PDF opens and downloads from every resume button.
- [ ] Contact and social links work.
- [ ] No broken links, unexpected layout changes, or private work information.
- [ ] Production build succeeds.

```powershell
bun run build
git status
git diff
```

Run `bun run lint` as an additional check. Resolve errors before publishing; review warnings rather than assuming all are new.

## 8. Save approved changes to GitHub

Make sure `git status` shows the intended draft branch. Stage only reviewed files using VS Code Source Control or `git add <specific-file-path>`. Then:

```powershell
git diff --cached
git commit -m "Update portfolio content and color palette"
git push origin recruiter-portfolio-refresh
```

If working on a different branch, substitute that branch name. For a new branch's first push, use `git push -u origin <branch-name>`. Do not commit secrets, environment files or node_modules. If nothing changed, no commit is necessary.

## 9. Review and publish

1. Review the pull request's Files changed tab and checks: https://github.com/sholmes8/shannon-holmes-portfolio/pull/3
2. Verify the actual production Worker name, Git integration, deployment branch and deployment command in Cloudflare first. The repository's configured Worker name (`shannon-holmes-portfolio`) differs from the currently shared public URL's Worker name (`shannonholmes`); do not assume they are interchangeable.
3. Confirm whether merging `main` triggers automatic deployment. If it does, merge only when ready for production. If not, follow the verified existing Worker's deployment process.
4. Record the currently working deployment in Cloudflare so you have a rollback option.
5. After publishing, visit the original public URL and verify the website, PDF and contact links again.

Do not run a guessed `wrangler deploy` command, delete an existing Worker, force-push, or merge before reviewing. If the deployment fails, inspect logs and use the verified Cloudflare rollback option if necessary.

## 10. Custom domain (optional)

Use Cloudflare Registrar to check availability and price. Attach the purchased domain to the existing production Worker through its custom domain settings. Verify HTTPS and the new URL before updating the resume, LinkedIn or GitHub. Keep the existing workers.dev URL working for previously submitted applications. Domain availability, cost and production configuration must be checked separately.

## Current checkpoint — December 2026

The repository was cloned into Downloads and the content-refresh branch exists remotely. The original draft includes professional content and monochrome styling updates; subsequent local edits, if any, have not been inspected. A previous npm dependency installation failed, so Bun is the preferred package manager. The editorial design direction has been proposed, including glossy gold “WHO IS” lettering, and is to be developed on a separate branch. Confirm the local branch and worktree before continuing. No editorial implementation, successful production build, final resume replacement, custom-domain configuration, or production deployment is assumed complete.
