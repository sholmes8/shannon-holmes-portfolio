import { useCallback, useEffect, useRef, useState } from "react";

interface ExperienceRecord {
  period: string;
  organization: string;
  role: string;
  description: string;
}

const experience: ExperienceRecord[] = [
  {
    period: "Jun 2026 – Present",
    organization: "VetsEZ",
    role: "Full Stack Developer Intern",
    description:
      "Software testing, debugging, and enterprise technology support for federal healthcare systems, with a focus on software reliability and collaborative development.",
  },
  {
    period: "Aug 2026 – Oct 2026",
    organization: "Solvers Problems",
    role: "Builders Club Instructor",
    description:
      "Facilitated hands-on STEM learning activities for elementary school students. Guided collaborative problem-solving and explained technical concepts in accessible terms.",
  },
  {
    period: "Oct 2025 – Jun 2026",
    organization: "Cogency Global",
    role: "Fulfillment Specialist",
    description:
      "Managed business workflows and conflict-of-interest disclosures, developing standardized review protocols and structured tracking.",
  },
  {
    period: "Apr 2025 – Dec 2025",
    organization: "Reston Radiology Consultants",
    role: "Front Desk Associate",
    description:
      "Managed patient scheduling, electronic medical records, and healthcare data entry. Verified insurance information and maintained secure, accurate patient documentation.",
  },
  {
    period: "Jun 2024 – Dec 2024",
    organization: "Florida State University",
    role: "Information Technology Assistant",
    description:
      "Resolved hardware, software, and network support requests in a university IT environment. Configured workstations, operating systems, and applications; documented technical resolutions.",
  },
  {
    period: "May 2024 – Nov 2024",
    organization: "Delvepoint / IRB Search",
    role: "Customer Service & Compliance Analyst",
    description:
      "Validated structured compliance data and resolved inconsistencies. Automated FTP/SFTP integrity checks and generated operational reports to support data accuracy.",
  },
  {
    period: "Jun 2020 – May 2024",
    organization: "Heritage Family Practice",
    role: "Healthcare & Data Operations Specialist",
    description:
      "Managed and validated patient records in NextGen EMR while supporting HIPAA compliance. Assisted with electronic record migration, scheduling, and insurance verification.",
  },
  {
    period: "Jan 2021 – May 2022",
    organization: "Boost Mobile",
    role: "Mobile Expert",
    description:
      "Diagnosed and resolved mobile device hardware, software, and connectivity issues. Configured smartphones, applications, and account settings.",
  },
];

interface ExperienceProps {
  onOpenResume: () => void;
}

export function Experience({ onOpenResume }: ExperienceProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<number | null>(null);
  const [count, setCount] = useState("01 / 08");
  const [progress, setProgress] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const sync = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".job"));
    const bounds = track.getBoundingClientRect();
    const visible = cards
      .map((card, index) => ({ index, rect: card.getBoundingClientRect() }))
      .filter(
        ({ rect }) =>
          Math.min(rect.right, bounds.right) - Math.max(rect.left, bounds.left) >=
          rect.width * 0.55,
      )
      .map(({ index }) => index + 1);
    const pad = (value: number) => String(value).padStart(2, "0");
    const first = visible[0] ?? 1;
    const last = visible[visible.length - 1] ?? first;
    setCount(`${pad(first)}${last > first ? `–${pad(last)}` : ""} / ${pad(cards.length)}`);

    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    setAtStart(track.scrollLeft < 2);
    setAtEnd(track.scrollLeft >= max - 2);
    setProgress(
      track.scrollWidth > 0
        ? Math.min(1, (track.clientWidth + track.scrollLeft) / track.scrollWidth)
        : 1,
    );
  }, []);

  const move = useCallback((direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".job"));
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const base = cards[0]?.offsetLeft ?? 0;
    const stops = [
      ...new Set(cards.map((card) => Math.min(max, Math.max(0, card.offsetLeft - base)))),
    ];
    const current = targetRef.current ?? track.scrollLeft;
    const destination =
      direction > 0
        ? stops.find((stop) => stop > current + 3)
        : stops
            .slice()
            .reverse()
            .find((stop) => stop < current - 3);
    const target = destination ?? (direction > 0 ? max : 0);
    targetRef.current = target;
    track.scrollTo({
      left: target,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let timer = 0;
    const scheduleSync = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(sync);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        targetRef.current = null;
        sync();
      }, 180);
    };
    const resetTarget = () => {
      targetRef.current = null;
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target !== track) return;
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        targetRef.current = null;
        track.scrollTo({
          left: event.key === "Home" ? 0 : track.scrollWidth,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
        });
      }
    };
    const resizeObserver = new ResizeObserver(scheduleSync);

    track.addEventListener("scroll", scheduleSync, { passive: true });
    track.addEventListener("pointerdown", resetTarget, { passive: true });
    track.addEventListener("keydown", onKeyDown);
    resizeObserver.observe(track);
    sync();

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      track.removeEventListener("scroll", scheduleSync);
      track.removeEventListener("pointerdown", resetTarget);
      track.removeEventListener("keydown", onKeyDown);
      resizeObserver.disconnect();
    };
  }, [move, sync]);

  return (
    <section className="section reveal" id="experience" aria-labelledby="experience-title">
      <div className="section-top">
        <div>
          <div className="index">03 / Professional chronology</div>
          <h2 className="display" id="experience-title">
            The Experience.
          </h2>
        </div>
      </div>

      <div className="timeline-wrap">
        <div className="timeline-tools">
          <div className="timeline-hint" id="timeline-hint">
            Explore the chronology · Swipe or use arrows
          </div>
          <div className="timeline-controls">
            <button
              className="timeline-arrow"
              type="button"
              aria-label="Previous experience"
              aria-controls="experience-track"
              disabled={atStart}
              onClick={() => move(-1)}
            >
              ←
            </button>
            <span className="timeline-count" aria-live="polite" aria-atomic="true">
              {count}
            </span>
            <button
              className="timeline-arrow"
              type="button"
              aria-label="Next experience"
              aria-controls="experience-track"
              disabled={atEnd}
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
        </div>

        <div
          className="timeline"
          id="experience-track"
          ref={trackRef}
          role="region"
          aria-label="Horizontal professional chronology"
          aria-describedby="timeline-hint"
          tabIndex={0}
        >
          {experience.map((job) => (
            <article className="job" key={`${job.organization}-${job.role}`}>
              <div className="label">{job.period}</div>
              <div>
                <h3>{job.organization}</h3>
                <div className="tiny muted">{job.role}</div>
              </div>
              <p>{job.description}</p>
            </article>
          ))}
        </div>

        <div className="timeline-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </div>

      <div className="resume-band">
        <div>
          <div className="eyebrow">The professional record</div>
          <h3>The résumé, in one place.</h3>
          <p>Experience, education and technical capabilities.</p>
        </div>
        <button className="button" type="button" onClick={onOpenResume}>
          Open résumé preview{" "}
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </button>
      </div>
    </section>
  );
}
