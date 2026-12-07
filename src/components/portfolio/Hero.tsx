import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, UserRound } from "lucide-react";

type EditionDate = {
  label: string;
  dateTime: string;
};

export function Hero() {
  const [editionDate, setEditionDate] = useState<EditionDate | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const now = new Date();
    const dateParts = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(now);
    const part = (type: Intl.DateTimeFormatPartTypes) =>
      dateParts.find((datePart) => datePart.type === type)?.value ?? "";

    setEditionDate({
      label: new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(now),
      dateTime: `${part("year")}-${part("month")}-${part("day")}`,
    });
  }, []);

  const revealTransition = {
    duration: prefersReducedMotion ? 0 : 0.7,
    ease: "easeOut" as const,
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="paper-texture relative flex min-h-screen items-center overflow-hidden bg-background text-foreground"
    >
      <div className="mx-auto w-full max-w-[1440px] px-[var(--editorial-gutter)] pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24">
        <div className="editorial-rule editorial-rule--strong grid grid-cols-2 gap-x-6 gap-y-4 py-4 sm:grid-cols-4 sm:gap-6">
          <div className="min-w-0">
            <div className="editorial-meta">Masthead</div>
            <div className="mt-1 font-display text-lg font-semibold tracking-tight sm:text-xl">
              Shannon Holmes
            </div>
          </div>
          <div className="min-w-0">
            <div className="editorial-meta">Edition</div>
            <div className="mt-1 text-sm font-semibold">The Professional Edition</div>
          </div>
          <div className="min-w-0">
            <div className="editorial-meta">Volume</div>
            <div className="mt-1 text-sm font-semibold">Vol. 01 · Issue 01</div>
          </div>
          <div className="min-w-0">
            <div className="editorial-meta">Today’s Edition</div>
            <time className="mt-1 block text-sm font-semibold" dateTime={editionDate?.dateTime}>
              {editionDate?.label ?? "Current edition"}
            </time>
          </div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={revealTransition}
          className="mt-10 sm:mt-14"
        >
          <div className="editorial-meta mb-5">A professional profile · No. 01</div>
          <h1
            id="hero-title"
            className="max-w-full font-sans font-extrabold uppercase leading-[0.9] tracking-[-0.075em]"
          >
            <span className="editorial-gold mb-3 block font-display text-[clamp(3.75rem,10vw,8rem)] font-semibold leading-[0.82] tracking-[-0.045em]">
              WHO IS
            </span>
            <span className="block text-[clamp(2.15rem,7.5vw,7.15rem)]">SHANNON HOLMES?</span>
          </h1>
          <div className="editorial-rule mt-7" />
        </motion.div>

        <div className="mt-8 grid items-end gap-10 lg:mt-12 lg:grid-cols-[1.1fr_0.7fr] lg:gap-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : 0.12 }}
          >
            <p className="max-w-2xl font-display text-2xl leading-snug text-graphite sm:text-3xl">
              An exploration of technology, creativity, innovation, and the woman behind the work.
            </p>

            <dl className="editorial-rule mt-7 grid gap-5 py-5 sm:grid-cols-3 sm:gap-4">
              <div className="border-l-2 border-border pl-3">
                <dt className="editorial-meta">Current role</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">
                  Full Stack Developer Intern
                  <span className="block font-normal text-muted-foreground">VetsEZ</span>
                  <span className="mt-1 block text-xs font-normal text-muted-foreground">
                    Supporting federal healthcare technology for the U.S. Department of Veterans
                    Affairs.
                  </span>
                </dd>
              </div>
              <div className="border-l-2 border-border pl-3">
                <dt className="editorial-meta">Education</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">
                  B.S. Computer Information Systems
                  <span className="block font-normal text-muted-foreground">
                    Florida A&amp;M University · May 2025
                  </span>
                </dd>
              </div>
              <div className="border-l-2 border-border pl-3">
                <dt className="editorial-meta">Technical interests</dt>
                <dd className="mt-1 text-sm font-semibold leading-snug">
                  Software · Systems · Data Analytics
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
              <a href="#projects" className="editorial-button">
                Selected work
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="/ShannonHolmes-Resume.pdf"
                download
                className="editorial-button editorial-button--secondary"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                View résumé
              </a>
              <a
                href="https://github.com/sholmes8"
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-sm font-semibold"
              >
                <Github aria-hidden="true" className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/shannon-holmes-"
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex items-center gap-2 text-sm font-semibold"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...revealTransition, delay: prefersReducedMotion ? 0 : 0.2 }}
            className="w-full max-w-[25rem] justify-self-center lg:justify-self-end"
          >
            <div className="portrait-placeholder editorial-shadow flex aspect-[4/5] flex-col items-center justify-center border border-border px-6 text-center">
              <UserRound
                aria-hidden="true"
                className="h-12 w-12 text-editorial-gray"
                strokeWidth={1}
              />
              <span className="editorial-meta mt-8">Portrait placeholder</span>
              <span className="mt-2 text-sm text-muted-foreground">
                Approved portrait to be added
              </span>
            </div>
            <figcaption className="editorial-caption mt-3">
              01 / Personal portrait · placeholder only
            </figcaption>
          </motion.figure>
        </div>

        <div className="editorial-rule mt-12 flex items-center justify-between pt-3">
          <span className="editorial-meta">Technology, Creativity &amp; Innovation</span>
          <span className="editorial-meta hidden sm:inline">Explore the edition ↓</span>
        </div>
      </div>
    </section>
  );
}
