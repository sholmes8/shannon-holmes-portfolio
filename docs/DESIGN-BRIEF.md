# Personal Portfolio — Master Design Brief

**Project:** Shannon Holmes — Personal Portfolio  
**Version:** 1.1  
**Status:** Creative direction approved in principle; implementation and final review pending  
**Date:** December 2026

## 1. Purpose

Build a professional personal platform that communicates technical expertise, work experience, creative identity, leadership and entrepreneurship. The portfolio should be useful to recruiters, collaborators and professional contacts without presenting Shannon as actively seeking to leave her current position.

## 2. Audience and objectives

- Recruiters and technical hiring teams: find experience, skills, evidence of work and the downloadable resume quickly.
- Engineering peers and collaborators: understand the technical approach and project status.
- Professional network: discover interests, leadership and long-term vision.
- Personal brand: express a distinctive identity that can evolve over time.

## 3. Design evolution and branch boundaries

| Branch | Design purpose | Status |
| --- | --- | --- |
| `main` | Existing production source; preserve original experience | Protected by workflow (do not edit directly) |
| `recruiter-portfolio-refresh` | Updated professional information and monochrome color treatment; retain the original layout, fonts, motion and section order | Draft; not assumed published |
| `editorial-luxury-resume-reveal` | New editorial publication-inspired design with black and white, silver-gray rules and subtle dimensional gold | Proposed; confirm local branch before work |

The original color-only constraint remains applicable to the recruiter refresh. The editorial branch is a separate design experiment; it may introduce a new cover and editorial layout, but must reuse working functionality and retain accessible professional information. Do not modify the original branches to implement the editorial direction.

## 4. Content and information architecture

The editorial edition should contain the following content (see the editorial brief for treatment and order): cover, profile, selected works, professional experience, technical index, leadership and community, vision, correspondence and footer. Existing navigation anchors and résumé links should remain usable or receive equivalent navigation.

Current employer: VetsEZ, Full Stack Developer Intern, supporting U.S. Department of Veterans Affairs federal healthcare technology. Do not imply direct federal employment. Do not publish internal systems details, client data, government screenshots or private work artifacts.

Education: B.S. Computer Information Systems, Florida A&M University, May 2025. Verify all titles, dates, certifications, accomplishments and skills against the approved resume before launch. Preserve the resume PDF filename unless every corresponding link is deliberately updated.

Projects: STYLZ Career AI, STYLZ Pro, STYLZ Studios, Business Filing Workflow Analysis, STEMSync and EHR Data Migration & Analytics. Distinguish deployed work, product design, academic work and simulations. Use authentic project images and working links; do not fabricate metrics or implementation claims.

Leadership: Women in STEM, STEM education, collegiate cheerleading, coaching and community initiatives. Only publish confirmed roles and dates. No fabricated awards or endorsements.

## 5. Success criteria

- Distinct professional identity with a consistent, restrained luxury aesthetic.
- Clear experience, projects and technical skills without exaggerated claims.
- Resume access within the opening screen or navigation; working contact links.
- Mobile, tablet and desktop readability; keyboard accessibility and reduced-motion support.
- Existing hosting, public URL and repository remain intact until verified publication.
- No confidential information or unapproved personal assets published.
- Successful locked-dependency install, production build and manual review before merging.

## 6. Related documentation

- `EDITORIAL-DESIGN-BRIEF.md`: detailed creative specification and latest headline decision.
- `IMPLEMENTATION-PLAN.md`: development sequence, acceptance checks and release gates.
- `Portfolio-Workflow.md`: repeatable Git, Bun and Cloudflare maintenance steps.
- `CHANGELOG.md`: project history; update after each verified milestone.
