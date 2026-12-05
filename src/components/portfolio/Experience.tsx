import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "./Section";

const timeline = [
  {
    "period": "Jun 2026 – Present",
    "role": "Full Stack Developer Intern",
    "org": "VetsEZ · Remote",
    "body": "Software testing and engineering collaboration in a federal healthcare environment.",
    "bullets": [
      "Execute automated software testing, analyze application behavior, and evaluate system functionality to improve software reliability, performance, and quality.",
      "Collaborate with cross-functional engineering teams to troubleshoot technical issues, review code and technical documentation, and manage development activities using Jira, GitHub, and Agile/Scrum methodologies."
    ],
    "tags": [
      "Software QA",
      "Test Execution",
      "Debugging",
      "Jira",
      "GitHub",
      "Agile/Scrum"
    ]
  },
  {
    "period": "Oct 2025 – Jun 2026",
    "role": "Fulfillment Specialist",
    "org": "Cogency Global Inc.",
    "body": "Enterprise compliance operations and business process improvement.",
    "bullets": [
      "Processed and validated 1,000+ corporate filings and compliance records across enterprise systems.",
      "Analyzed data discrepancies and recommended workflow improvements to support regulatory compliance."
    ],
    "tags": [
      "Data Validation",
      "Compliance",
      "Workflow Analysis"
    ]
  },
  {
    "period": "Apr 2025 – Dec 2025",
    "role": "Front Desk Associate",
    "org": "Reston Radiology Consultants",
    "body": "Healthcare operations and secure electronic records.",
    "bullets": [
      "Managed patient scheduling, electronic medical records, and healthcare data entry.",
      "Verified insurance information and maintained secure, accurate patient documentation."
    ],
    "tags": [
      "Healthcare Systems",
      "EMR",
      "Data Entry"
    ]
  },
  {
    "period": "Jun 2024 – Dec 2024",
    "role": "Information Technology Assistant",
    "org": "Florida State University",
    "body": "Technical support for university systems and users.",
    "bullets": [
      "Resolved 100+ hardware, software, and network support requests in a university IT environment.",
      "Configured workstations, operating systems, and applications; documented technical resolutions."
    ],
    "tags": [
      "IT Support",
      "Troubleshooting",
      "Networking"
    ]
  },
  {
    "period": "May 2024 – Nov 2024",
    "role": "Customer Service & Compliance Analyst",
    "org": "Delvepoint / IRB Search",
    "body": "Data integrity and compliance reporting.",
    "bullets": [
      "Validated structured compliance data for 1,000+ client records and resolved data inconsistencies.",
      "Automated FTP/SFTP integrity checks and generated operational reports to support data accuracy."
    ],
    "tags": [
      "Data Validation",
      "FTP/SFTP",
      "Reporting"
    ]
  },
  {
    "period": "Jun 2020 – May 2024",
    "role": "Healthcare & Data Operations Specialist",
    "org": "Heritage Family Practice",
    "body": "Healthcare information systems and records management.",
    "bullets": [
      "Managed and validated 2,000+ patient records in NextGen EMR while supporting HIPAA compliance.",
      "Supported electronic record migration, scheduling, and insurance verification workflows."
    ],
    "tags": [
      "EMR",
      "Healthcare Data",
      "HIPAA"
    ]
  },
  {
    "period": "Jan 2021 – May 2022",
    "role": "Mobile Expert",
    "org": "Boost Mobile",
    "body": "Consumer technology and end-user support.",
    "bullets": [
      "Diagnosed and resolved mobile device hardware, software, and connectivity issues.",
      "Configured smartphones, applications, and account settings; provided end-user technical support."
    ],
    "tags": [
      "IT Support",
      "Mobile Devices",
      "Troubleshooting"
    ]
  }
];

export function Experience() {
  const [current, setCurrent] = useState(0);
  const item = timeline[current];

  const next = () => {
    setCurrent((prev) => (prev + 1) % timeline.length);
  };

  const prev = () => {
    setCurrent((prev) => (prev - 1 + timeline.length) % timeline.length);
  };

  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          A path through{" "}
          <span className="text-gradient italic">systems and software.</span>
        </>
      }
      description="Professional experience across software quality, engineering collaboration, IT support, healthcare systems, and business operations."
    >
      <div className="relative max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-6">
          <button
            aria-label="Previous experience" onClick={prev}
            className="h-11 w-11 rounded-full border border-border bg-background/60 text-primary hover:bg-primary hover:text-background transition-all duration-300"
          >
            ←
          </button>

          <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            {current + 1} / {timeline.length}
          </div>

          <button
            aria-label="Next experience" onClick={next}
            className="h-11 w-11 rounded-full border border-border bg-background/60 text-primary hover:bg-primary hover:text-background transition-all duration-300"
          >
            →
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: 80, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -80, scale: 0.96 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="rounded-[2rem] border border-border bg-card/60 backdrop-blur-sm p-6 md:p-10 shadow-amber"
          >
            <div className="grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-primary mb-3">
                  {item.period}
                </div>

                <h3 className="font-display text-3xl md:text-5xl leading-tight mb-3">
                  {item.role}
                </h3>

                <p className="text-muted-foreground text-sm md:text-base">
                  {item.org}
                </p>
              </div>

              <div>
                <p className="text-foreground/80 leading-relaxed mb-5">
                  {item.body}
                </p>

                <ul className="space-y-3 mb-6">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm md:text-base text-foreground/75"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-wider rounded-full border border-border px-3 py-1.5 text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2 mt-6">
          {timeline.map((t, index) => (
            <button
              key={t.role}
              aria-label={`View ${t.role} at ${t.org}`} onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-primary/60"
              }`}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}