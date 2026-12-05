import { motion } from "motion/react";
import { ArrowUpRight, Github, ExternalLink, Layers, Server, Database, Cloud } from "lucide-react";
import { Section } from "./Section";
import stylz from "@/assets/project-stylz.jpg";
import filing from "@/assets/project-filing.jpg";
import ehr from "@/assets/project-ehr.jpg";
import stemsync from "@/assets/project-stemsync.jpg";

type Project = {
  index: string;
  title: string;
  tag: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  frontend: string[];
  backend: string[];
  data: string[];
  deploy: string[];
  features: string[];
  architecture: { from: string; to: string; via: string }[];
  image?: string;
  links: { label: string; href: string; type: "demo" | "github" | "case" }[];
};

const projects: Project[] = [
  {
    "index": "01",
    "title": "STYLZ Career AI",
    "tag": "Full-Stack Software · Live",
    "summary": "A deployed React and Node.js platform for résumé analysis and job-match scoring using the OpenAI API.",
    "problem": "Job seekers need a practical way to compare a résumé with job requirements.",
    "solution": "Built a web interface and backend API that use AI to analyze résumé content and provide job-alignment feedback.",
    "impact": "Demonstrates full-stack application development and applied AI integration.",
    "frontend": [
      "React",
      "Vite"
    ],
    "backend": [
      "Node.js",
      "Express",
      "OpenAI API"
    ],
    "data": [
      "Résumé and job description inputs"
    ],
    "deploy": [
      "Vercel"
    ],
    "features": [
      "Résumé analysis",
      "Job-match scoring",
      "Client-server API integration"
    ],
    "architecture": [
      {
        "from": "React client",
        "to": "Node.js API",
        "via": "request"
      },
      {
        "from": "Node.js API",
        "to": "OpenAI API",
        "via": "analysis"
      }
    ],
    "image": stylz,
    "links": [
      {
        "label": "Live Demo",
        "href": "https://stylz-career-ai.vercel.app",
        "type": "demo"
      },
      {
        "label": "GitHub",
        "href": "https://github.com/sholmes8/stylz-career-ai",
        "type": "github"
      }
    ]
  },
  {
    "index": "02",
    "title": "STYLZ Pro",
    "tag": "Software Product Design · In Development",
    "summary": "SaaS product planning for beauty and wellness professionals.",
    "problem": "Independent professionals need tools to organize clients, appointments, and daily business operations.",
    "solution": "Defined user roles, scheduling workflows, product requirements, and relational data models.",
    "impact": "Establishes a foundation for future implementation; not a launched product.",
    "frontend": [
      "Interface design"
    ],
    "backend": [
      "Requirements & system design"
    ],
    "data": [
      "Relational data modeling"
    ],
    "deploy": [
      "In development"
    ],
    "features": [
      "Customer and professional user roles",
      "Scheduling workflows",
      "Product requirements and data models"
    ],
    "architecture": [
      {
        "from": "User roles",
        "to": "Scheduling workflows",
        "via": "requirements"
      },
      {
        "from": "Workflows",
        "to": "Data model",
        "via": "design"
      }
    ],
    "links": []
  },
  {
    "index": "03",
    "title": "STYLZ Studios",
    "tag": "Web Development · Live",
    "summary": "A deployed studio website with Cloudflare hosting and D1-backed email sign-up.",
    "problem": "A web design and development studio needs a public presence and a way to collect launch interest.",
    "solution": "Built and deployed the website with an email sign-up backed by Cloudflare D1.",
    "impact": "Demonstrates web deployment and database-backed functionality.",
    "frontend": [
      "Web interface"
    ],
    "backend": [
      "Cloudflare"
    ],
    "data": [
      "D1"
    ],
    "deploy": [
      "Cloudflare"
    ],
    "features": [
      "Public website",
      "Email signup",
      "Cloudflare hosting"
    ],
    "architecture": [
      {
        "from": "Website",
        "to": "Signup handler",
        "via": "form submission"
      },
      {
        "from": "Signup handler",
        "to": "D1",
        "via": "store email"
      }
    ],
    "links": [
      {
        "label": "Live Website",
        "href": "https://stylzstudios.com",
        "type": "demo"
      }
    ]
  },
  {
    "index": "04",
    "title": "Business Filing Workflow Analysis",
    "tag": "Data Analytics",
    "summary": "SQL, Excel, and Power BI analysis of filing workflows and operational turnaround metrics.",
    "problem": "Operational teams need visibility into bottlenecks and processing performance.",
    "solution": "Analyzed filing data and visualized turnaround metrics to identify workflow issues.",
    "impact": "Demonstrates data analysis, reporting, and business process improvement.",
    "frontend": [
      "Power BI",
      "Excel"
    ],
    "backend": [
      "SQL analysis"
    ],
    "data": [
      "Filing data"
    ],
    "deploy": [
      "Portfolio case study"
    ],
    "features": [
      "Turnaround metrics",
      "Workflow bottleneck analysis",
      "Operational reporting"
    ],
    "architecture": [
      {
        "from": "Filing data",
        "to": "SQL & Excel",
        "via": "analysis"
      },
      {
        "from": "Analysis",
        "to": "Power BI",
        "via": "visualization"
      }
    ],
    "image": filing,
    "links": []
  },
  {
    "index": "05",
    "title": "STEMSync",
    "tag": "Android Application",
    "summary": "A mobile application designed to support STEM mentorship and access to resources.",
    "problem": "Students need a way to discover mentorship and educational opportunities.",
    "solution": "Developed an Android application using Kotlin, Firebase, and Android Studio.",
    "impact": "Demonstrates mobile development and a user-centered approach to STEM engagement.",
    "frontend": [
      "Kotlin",
      "Android Studio"
    ],
    "backend": [
      "Firebase"
    ],
    "data": [
      "Firebase"
    ],
    "deploy": [
      "Academic application"
    ],
    "features": [
      "STEM mentorship",
      "Mobile interface",
      "Firebase integration"
    ],
    "architecture": [
      {
        "from": "Android client",
        "to": "Firebase",
        "via": "integration"
      }
    ],
    "image": stemsync,
    "links": []
  },
  {
    "index": "06",
    "title": "EHR Data Migration & Analytics",
    "tag": "Healthcare Data · Simulation",
    "summary": "A simulated healthcare data migration and reporting project.",
    "problem": "Inconsistent legacy data can complicate reporting and migration.",
    "solution": "Modeled data cleaning, validation, and reporting using Python, SQL, and Power BI.",
    "impact": "Demonstrates healthcare data workflows using a simulated project, not patient data.",
    "frontend": [
      "Power BI"
    ],
    "backend": [
      "Python"
    ],
    "data": [
      "SQL"
    ],
    "deploy": [
      "Portfolio case study"
    ],
    "features": [
      "Data cleaning",
      "Data validation",
      "Reporting"
    ],
    "architecture": [
      {
        "from": "Simulated data",
        "to": "Python & SQL",
        "via": "transformation"
      },
      {
        "from": "Validated data",
        "to": "Power BI",
        "via": "reporting"
      }
    ],
    "image": ehr,
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/sholmes8/ehr-data-migration-project",
        "type": "github"
      }
    ]
  }
];

function LinkIcon({ type }: { type: "demo" | "github" | "case" }) {
  if (type === "github") return <Github className="h-4 w-4" />;
  if (type === "demo") return <ExternalLink className="h-4 w-4" />;
  return <ArrowUpRight className="h-4 w-4" />;
}

const stackRows = [
  { label: "Frontend", icon: Layers, key: "frontend" as const },
  { label: "Backend", icon: Server, key: "backend" as const },
  { label: "Data", icon: Database, key: "data" as const },
  { label: "Deploy", icon: Cloud, key: "deploy" as const },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Technical Case Studies"
      title={
        <>
          <span className="block leading-[1.05]">Built systems, not</span>
          <span className="block text-gradient italic leading-[1.05]">just assignments.</span>
        </>
      }
      description="Selected work across full-stack development, software product design, web deployment, data analysis, and mobile applications. Project labels distinguish live work, development, and simulations."
    >
      <div className="space-y-28 md:space-y-36">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.65, delay: i * 0.06 }}
            className="grid lg:grid-cols-12 gap-8 lg:gap-12"
          >
            {/* LEFT — Visual + Architecture */}
            <div className={`lg:col-span-7 space-y-5 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
              <div className="group relative overflow-hidden rounded-2xl border border-border shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-amber">
                <div className="absolute top-0 inset-x-0 z-20 flex items-center gap-2 px-4 py-2.5 bg-background/70 backdrop-blur-md border-b border-border/60">
                  <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
                  <span className="ml-3 font-mono text-[10px] text-muted-foreground truncate">
                    ~/projects/{p.title.toLowerCase().replace(/[^a-z]+/g, "-")}
                  </span>
                  <span className="ml-auto font-mono text-[10px] text-primary/80">main</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-accent/10 opacity-60 mix-blend-overlay z-10" />
                {p.image ? (
                  <img src={p.image} alt={`${p.title} illustration`} loading="lazy" width={1280} height={832} className="w-full h-auto pt-8 transition-transform duration-700 group-hover:scale-[1.02]" />
                ) : (
                  <div className="min-h-64 flex flex-col justify-center px-8 pt-16 pb-12 bg-gradient-to-br from-card to-background"><span className="font-mono text-xs text-primary uppercase tracking-widest">Selected work</span><span className="font-display text-4xl mt-4">{p.title}</span><span className="text-muted-foreground mt-3">{p.summary}</span></div>
                )}
                <div className="absolute top-12 left-4 z-20 glass rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-foreground/80">
                  {p.tag}
                </div>
              </div>

              {/* Architecture flow */}
              <div className="rounded-2xl border border-border bg-card/30 p-5">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                    System Flow
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    request lifecycle
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-1 overflow-x-auto">
                  {p.architecture.map((a, idx) => (
                    <div key={idx} className="flex sm:flex-col gap-2 sm:items-stretch items-center shrink-0">
                      <div className="rounded-lg border border-border/60 bg-background/40 px-3 py-2 min-w-[120px]">
                        <div className="font-mono text-[10px] text-muted-foreground">node</div>
                        <div className="text-xs text-foreground">{a.from}</div>
                        <div className="font-mono text-[9px] text-primary/80 mt-1 truncate">
                          → {a.via}
                        </div>
                        <div className="text-xs text-foreground mt-0.5">{a.to}</div>
                      </div>
                      {idx < p.architecture.length - 1 && (
                        <span className="font-mono text-primary/60 text-xs self-center hidden sm:inline">
                          →
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT — Narrative + Stack breakdown */}
            <div className={`lg:col-span-5 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
              <div className="font-mono text-xs text-primary mb-3">CASE STUDY — {p.index} / {String(projects.length).padStart(2, "0")}</div>
              <h3 className="font-display text-4xl md:text-5xl leading-[1.05] mb-4">{p.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">{p.summary}</p>

              {/* Problem / Solution / Impact */}
              <div className="space-y-3 mb-6">
                {[
                  { k: "Problem", v: p.problem },
                  { k: "Solution", v: p.solution },
                  { k: "Impact", v: p.impact },
                ].map((b, idxB) => (
                  <motion.div
                    key={b.k}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.06 + idxB * 0.04 }}
                    className="rounded-xl border border-border/60 bg-card/30 p-4 transition-transform duration-300 group hover:-translate-y-0.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary mb-1.5">{b.k}</div>
                    <p className="text-xs text-foreground/85 leading-relaxed">{b.v}</p>
                  </motion.div>
                ))}
              </div>

              {/* Stack breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: i * 0.06 + 0.12 }}
                className="rounded-xl border border-border/60 bg-card/20 p-4 mb-6"
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Technical Stack
                </div>
                <div className="space-y-2.5">
                  {stackRows.map((row) => (
                    <div key={row.label} className="grid grid-cols-[80px_1fr] gap-3 items-start">
                      <div className="flex items-center gap-1.5 pt-0.5">
                        <row.icon className="h-3 w-3 text-primary" />
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {row.label}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {p[row.key].map((s) => (
                          <span
                            key={s}
                            className="font-mono text-[10px] rounded border border-border/60 bg-background/40 px-2 py-0.5 text-foreground/80"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Key features */}
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Key Engineering</div>
              <ul className="space-y-2 mb-6">
                {p.features.map((h, fi) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 + fi * 0.03 }}
                    className="flex gap-3 text-sm text-foreground/80"
                  >
                    <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                    {h}
                  </motion.li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={`group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      l.type === "demo"
                        ? "bg-primary text-primary-foreground hover:shadow-amber"
                        : "border border-border hover:border-primary/40 text-foreground/90 hover:text-primary"
                    }`}
                  >
                    <LinkIcon type={l.type} />
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
