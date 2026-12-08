import { useEffect, useRef, useState } from "react";

type ProjectCategory = "software" | "design" | "data";

interface ProjectFeature {
  title: string;
  category: ProjectCategory;
  index: string;
  description: string;
  status: string;
}

const projects: ProjectFeature[] = [
  {
    title: "STYLZ Career AI",
    category: "software",
    index: "01",
    description: "Career-focused application exploring AI-assisted recommendations.",
    status: "Concept showcase · React / Node.js / Express",
  },
  {
    title: "STYLZ Pro",
    category: "software",
    index: "02",
    description: "Beauty and wellness marketplace and practice-management concept.",
    status: "In development",
  },
  {
    title: "STYLZ Studios",
    category: "design",
    index: "03",
    description: "Web design and development with a focus on thoughtful digital experiences.",
    status: "Studio initiative",
  },
  {
    title: "Business Filing Workflow Analysis",
    category: "data",
    index: "04",
    description: "Structured business workflow and process analysis.",
    status: "Workflow case study",
  },
  {
    title: "STEMSync",
    category: "software",
    index: "05",
    description: "STEM-oriented technology project.",
    status: "Portfolio concept — details to verify",
  },
  {
    title: "EHR Data Migration & Analytics",
    category: "data",
    index: "06",
    description: "Exploration of data migration and analytical workflows in a simulated setting.",
    status: "Simulated project",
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
            <div className="project-art" aria-hidden="true">
              <span>{project.title}</span>
              <b>EDITORIAL CONCEPT / {project.index}</b>
            </div>
            <div className="index">
              {project.index} / {project.category}
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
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
          <div id="modal-content">
            <div className="eyebrow">The Professional Edition / Preview</div>
            <h2 id="project-dialog-title">{selectedProject.title}</h2>
            <p>{selectedProject.description}</p>
            <p className="tiny">{selectedProject.status}</p>
            <p className="note">
              This is a design-preview feature. Approved screenshots, detailed case study content
              and project links will be inserted during implementation.
            </p>
          </div>
        )}
      </dialog>
    </section>
  );
}
