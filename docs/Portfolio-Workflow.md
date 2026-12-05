# Personal Portfolio — Maintenance Guide

## Project information

- GitHub: https://github.com/sholmes8/shannon-holmes-portfolio
- Repository URL: https://github.com/sholmes8/shannon-holmes-portfolio.git
- Current public website: https://shannonholmes.shannonmholmes208.workers.dev
- Local project: `$HOME\Downloads\shannon-holmes-portfolio`
- Hosting: Cloudflare Workers
- Stack: React, TypeScript, TanStack Start, Vite, Tailwind CSS
- Production source branch: `main`
- Current draft branch: `recruiter-portfolio-refresh`
- Draft pull request: https://github.com/sholmes8/shannon-holmes-portfolio/pull/3

Design rule: retain the existing layout, fonts, animations, images and navigation. Change only the visual color palette to black, white and silver; update professional content separately. Keep career inquiries discreet in Contact. Describe VetsEZ as the employer supporting federal healthcare technology.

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

Check that Node.js and npm are installed:

```powershell
node -v
npm -v
```

Use the repository's lockfile/package manager. For an npm project with a package-lock.json file, use `npm ci`. If there is no lockfile and npm is the intended package manager, use `npm install`. Do not intentionally upgrade dependencies during a content or color update.

```powershell
npm run dev
```

Open the local URL printed in the terminal. This is a private local preview; the live Cloudflare site is unchanged. Press Ctrl+C to stop the development server.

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

- [ ] Original design is preserved; only requested colors changed.
- [ ] Black, white and silver palette is readable on desktop and mobile.
- [ ] Current role, employment dates, education, certifications and skills are correct.
- [ ] Project descriptions accurately reflect implemented versus planned functionality.
- [ ] Latest resume PDF opens and downloads from every resume button.
- [ ] Contact and social links work.
- [ ] No broken links, unexpected layout changes, or private work information.
- [ ] Production build succeeds.

```powershell
npm run build
git status
git diff
```

Run `npm run lint` as an additional check. Resolve errors before publishing; review warnings rather than assuming all are new.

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

## Current checkpoint — December 4, 2026

The repository has been cloned into Downloads. `git status` reported main up to date with origin/main and a clean working tree. The remote draft branch is present. The next action is section 4, then local preview. The draft has not been merged, build-tested or deployed, and the final resume PDF still needs replacement.
