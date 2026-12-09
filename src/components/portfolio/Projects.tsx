import { useEffect, useRef, useState } from "react";
import careerAiImage from "@/assets/project-stylz-career-ai.webp";
import stylzProImage from "@/assets/project-stylz.jpg";
import stylzStudiosImage from "@/assets/project-stylz-studios.webp";
import filingAnalysisImage from "@/assets/project-filing-analysis.webp";
import stemsyncImage from "@/assets/project-stemsync.jpg";
import ehrDashboardImage from "@/assets/project-ehr-dashboard.webp";

type ProjectCategory = "software" | "design" | "data";

interface ProjectLink {
  label: string;
  href: string;
}

interface ProjectDetail {
  heading: string;
  text: string;
}

interface ProjectFeature {
  title: string;
  category: ProjectCategory;
  index: string;
  description: string;
  cardStatus: string;
  status: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  imageCaption: string;
  details: ProjectDetail[];
  links: ProjectLink[];
}

const projects: ProjectFeature[] = [
  {
    title: "STYLZ Career AI",
    category: "software",
    index: "01",
    description: "AI-powered résumé analysis and job-match scoring platform.",
    cardStatus: "Early-access web app · Live demo",
    status:
      "Early-access web application. The public interface is available; API results were not exercised during this review.",
    image: careerAiImage,
    imageAlt:
      "Live STYLZ Career AI early-access interface with empty résumé and job-description fields.",
    imageLabel: "LIVE EARLY-ACCESS INTERFACE",
    imageCaption:
      "Authentic capture of the live demo's empty input and results panels. No résumé or job-description data was submitted.",
    details: [
      {
        heading: "Objective",
        text: "Help job seekers compare a résumé with a target job description and receive structured alignment feedback.",
      },
      {
        heading: "Approach",
        text: "A React and Vite client sends the résumé and job description to an Express endpoint, which requests structured analysis from OpenAI.",
      },
      {
        heading: "Technology",
        text: "React, JavaScript, Vite, Node.js, Express, and the OpenAI API.",
      },
      {
        heading: "Key functionality",
        text: "Source implements résumé and job-description inputs, résumé and match scores, strengths, gaps, suggestions, optimized résumé output, copy, and text-file download.",
      },
      {
        heading: "Architecture",
        text: "Browser client → POST /optimize → Express API → OpenAI chat completion → structured JSON results returned to the client.",
      },
      {
        heading: "Evidence and limits",
        text: "The public demo responds and the source repository is available. The AI API flow, generated output, and performance claims were not independently tested.",
      },
    ],
    links: [
      { label: "Live early-access demo", href: "https://stylz-career-ai.vercel.app" },
      { label: "Source repository", href: "https://github.com/sholmes8/stylz-career-ai" },
    ],
  },
  {
    title: "STYLZ Pro",
    category: "design",
    index: "02",
    description:
      "SaaS product requirements, user roles, scheduling workflows, and relational data models for beauty and wellness professionals.",
    cardStatus: "Software product design · Concept",
    status:
      "Product-design concept. No public repository or working prototype was found during review.",
    image: stylzProImage,
    imageAlt:
      "Conceptual beauty and wellness product dashboard illustration, not a deployed product screenshot.",
    imageLabel: "CONCEPTUAL PRODUCT ART",
    imageCaption:
      "Conceptual product illustration; it is not a screenshot of a shipped application.",
    details: [
      {
        heading: "Objective",
        text: "Define a SaaS product foundation for beauty and wellness professionals.",
      },
      {
        heading: "Approach",
        text: "Document product requirements, user roles, scheduling workflows, and relational data models before implementation.",
      },
      {
        heading: "Technology",
        text: "No implementation stack is claimed; this work is described as software product design.",
      },
      {
        heading: "Key functionality",
        text: "The documented scope centers on user roles, appointment scheduling, and the data relationships needed to support the service.",
      },
      {
        heading: "Architecture",
        text: "Requirements and workflow modeling only. No running service, database, or technical architecture could be verified.",
      },
      {
        heading: "Evidence and limits",
        text: "The updated résumé identifies this as product design. No public repository, prototype, or live demo was located.",
      },
    ],
    links: [],
  },
  {
    title: "STYLZ Studios",
    category: "design",
    index: "03",
    description:
      "Studio website with a six-scene editorial coming-soon experience and email sign-up form.",
    cardStatus: "Live website · Source repository unavailable",
    status:
      "The public website is live. The supplied source repository URL returned 404 during review.",
    image: stylzStudiosImage,
    imageAlt:
      "Authentic opening scene of the live STYLZ Studios website, showing its animated gold hourglass.",
    imageLabel: "LIVE SITE · OPENING SCENE",
    imageCaption:
      "Authentic first-scene capture from stylzstudios.com. The visible sign-up form and its data persistence were not submitted or tested.",
    details: [
      {
        heading: "Objective",
        text: "Present the studio through an immersive editorial landing page and introduce a launch-notification sign-up.",
      },
      {
        heading: "Approach",
        text: "The public page presents six navigable scenes with replay and pause controls, an animated hourglass, and a sign-up form with consent and a honeypot field.",
      },
      {
        heading: "Technology",
        text: "The updated résumé lists Cloudflare hosting and D1-backed sign-up. The supplied repository URL returned 404, so the stack and D1 implementation could not be independently verified.",
      },
      {
        heading: "Key functionality",
        text: "The live page and its scene controls are accessible. Email submission and persistence were not tested.",
      },
      {
        heading: "Architecture",
        text: "Only the public front end was inspectable. The sign-up service, storage flow, and deployment configuration could not be confirmed without source access.",
      },
      {
        heading: "Evidence and limits",
        text: "The public URL returned successfully. The repository link is intentionally omitted because it was unavailable; no sign-up delivery or backend behavior is claimed.",
      },
    ],
    links: [{ label: "Visit STYLZ Studios", href: "https://stylzstudios.com" }],
  },
  {
    title: "Business Filing Workflow Analysis",
    category: "data",
    index: "04",
    description:
      "Analysis of filing data to examine operational bottlenecks, status trends, and turnaround times.",
    cardStatus: "SQL and Excel artifacts · Power BI unverified",
    status:
      "SQL, CSV, and Excel analysis artifacts are available. The related workflow-system repository is a separate project.",
    image: filingAnalysisImage,
    imageAlt:
      "Excel filing analysis dashboard with charts for filing types, status, and average processing time.",
    imageLabel: "EXCEL ANALYSIS · SCREENSHOT",
    imageCaption:
      "Authentic Excel dashboard image from the SQL analysis repository; it is not a Power BI report.",
    details: [
      {
        heading: "Objective",
        text: "Analyze structured filing data to identify processing patterns, delays, and potential workflow bottlenecks.",
      },
      {
        heading: "Approach",
        text: "SQL queries group filing counts, statuses, processing time, delays, rejection reasons, and workload by filing type, jurisdiction, and team; the repository also includes a CSV dataset and Excel dashboard image.",
      },
      {
        heading: "Technology",
        text: "SQL, CSV, and Excel are evidenced in sql-workflow-analysis. A usable Power BI project was not verified.",
      },
      {
        heading: "Key functionality",
        text: "The checked-in queries calculate filing volumes, status distributions, average processing days, delayed filings, rejection reasons, and team workloads.",
      },
      {
        heading: "Architecture",
        text: "CSV filing dataset → SQL analysis queries → Excel charts. The separate business-filing-processor repository documents requirements and a modeled workflow system; it is not the analytics dashboard.",
      },
      {
        heading: "Evidence and limits",
        text: "The SQL repository contains query, dataset, and Excel image artifacts; no measured operational impact is claimed. The related repository says its workflow details are generalized. Its dashboard and screenshot files are 1 byte and are not usable evidence.",
      },
    ],
    links: [
      {
        label: "SQL analysis repository",
        href: "https://github.com/sholmes8/sql-workflow-analysis",
      },
      {
        label: "Related workflow-system analysis",
        href: "https://github.com/sholmes8/business-filing-processor",
      },
    ],
  },
  {
    title: "STEMSync",
    category: "software",
    index: "05",
    description:
      "Android application connecting STEM students with mentorship and educational resources.",
    cardStatus: "Résumé-listed project · No public repo or demo",
    status:
      "The updated résumé lists an Android application. No public repository, live demo, or app-store listing was found.",
    image: stemsyncImage,
    imageAlt:
      "Conceptual STEM mentorship mobile-app illustration, not an implementation screenshot.",
    imageLabel: "CONCEPTUAL MOBILE ART",
    imageCaption:
      "Conceptual mobile illustration; it is not a screenshot of a published application.",
    details: [
      {
        heading: "Objective",
        text: "Connect STEM students with mentorship and educational resources.",
      },
      {
        heading: "Approach",
        text: "The updated résumé describes an Android application for STEM mentorship and learning resources.",
      },
      {
        heading: "Technology",
        text: "Kotlin, Firebase, and Android Studio, as listed in the updated résumé.",
      },
      {
        heading: "Key functionality",
        text: "Mentorship and educational resources are the résumé-supported scope; specific implemented flows could not be inspected.",
      },
      {
        heading: "Architecture",
        text: "No source repository or prototype was available to verify the Android, Firebase, or data architecture.",
      },
      {
        heading: "Evidence and limits",
        text: "The résumé lists the project and stack. No public demo, repository, store publication, measured outcome, or production status is claimed.",
      },
    ],
    links: [],
  },
  {
    title: "EHR Data Migration & Analytics",
    category: "data",
    index: "06",
    description:
      "Simulated healthcare data workflow exploring validation, reconciliation, and analytical reporting.",
    cardStatus: "Simulated project · SQL, CSV, and Excel artifacts",
    status:
      "A simulated project. The public repository contains SQL, CSV, and Excel reporting artifacts; no production EHR connection is claimed.",
    image: ehrDashboardImage,
    imageAlt:
      "Excel dashboard for simulated appointment-provider, appointment-status, and department summaries.",
    imageLabel: "SIMULATED EXCEL DASHBOARD",
    imageCaption:
      "Authentic dashboard image from the explicitly simulated EHR repository. It summarizes appointment data; it is not a live healthcare system.",
    details: [
      {
        heading: "Objective",
        text: "Model a healthcare data workflow and explore appointment reporting without connecting to a production EHR.",
      },
      {
        heading: "Approach",
        text: "The repository describes a simulated paper-to-EHR transition and includes an appointments CSV, SQL queries, and an Excel dashboard image.",
      },
      {
        heading: "Technology",
        text: "SQL, CSV, and Excel are evidenced in the repository. Python, Pandas, and Power BI were not found in the inspected source or assets.",
      },
      {
        heading: "Key functionality",
        text: "SQL queries summarize appointments by provider, status, department, date, and visit type, including no-show and cancellation categories.",
      },
      {
        heading: "Architecture",
        text: "Simulated appointment CSV → SQL queries → Excel charts. No executable migration pipeline or production healthcare integration was found.",
      },
      {
        heading: "Evidence and limits",
        text: "The README explicitly identifies the work as a simulation. The dashboard and query artifacts are available; no measured clinical or operational outcome is claimed.",
      },
    ],
    links: [
      {
        label: "Simulated project repository",
        href: "https://github.com/sholmes8/ehr-data-migration-project",
      },
    ],
  },
];

const filters = [
  { value: "all", label: "All work" },
  { value: "software", label: "Software" },
  { value: "design", label: "Design" },
  { value: "data", label: "Data & systems" },
] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectFeature | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>(".close")?.focus({ preventScroll: true });
    }
  }, [selectedProject]);

  return (
    <section className="section reveal" id="work" aria-labelledby="work-title">
      <div className="section-top">
        <div>
          <div className="index">02 / Portfolio</div>
          <h2 className="display" id="work-title">
            Selected Work.
          </h2>
        </div>
        <p>From concept to creation.</p>
      </div>

      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(({ value, label }) => (
          <button
            className="filter"
            type="button"
            key={value}
            data-filter={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article
            className="project"
            data-category={project.category}
            hidden={filter !== "all" && filter !== project.category}
            key={project.title}
          >
            <div className="project-art">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <span>{project.title}</span>
              <b>{project.imageLabel}</b>
            </div>
            <div className="index">
              {project.index} / {project.category}
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="project-status">{project.cardStatus}</p>
            <button
              className="text-link"
              type="button"
              aria-label={`Read ${project.title} feature`}
              onClick={() => setSelectedProject(project)}
            >
              Read feature <span aria-hidden="true">↗</span>
            </button>
          </article>
        ))}
      </div>

      <dialog
        className="project-dialog"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            dialogRef.current?.close();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <button
          className="close"
          type="button"
          aria-label="Close dialog"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>
        {selectedProject && (
          <div className="project-dialog-content" id="modal-content">
            <div className="eyebrow">The Professional Edition / Project feature</div>
            <h2 id="project-dialog-title">{selectedProject.title}</h2>
            <p className="project-dialog-summary">{selectedProject.description}</p>
            <p className="tiny muted">{selectedProject.status}</p>
            <figure className="project-dialog-art">
              <img src={selectedProject.image} alt={selectedProject.imageAlt} />
              <figcaption className="note">{selectedProject.imageCaption}</figcaption>
            </figure>
            <div className="project-details">
              {selectedProject.details.map((detail) => (
                <section key={detail.heading}>
                  <h3>{detail.heading}</h3>
                  <p>{detail.text}</p>
                </section>
              ))}
            </div>
            {selectedProject.links.length > 0 && (
              <div className="project-links" aria-label="Project links">
                {selectedProject.links.map((link) => (
                  <a
                    className="button"
                    href={link.href}
                    key={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}{" "}
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  );
}
