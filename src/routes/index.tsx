import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import labPortrait from "@/assets/profile-computer-lab.webp";
import { About } from "@/components/portfolio/About";
import { BeyondCode } from "@/components/portfolio/BeyondCode";
import { Contact } from "@/components/portfolio/Contact";
import { EditorialArtFilters, EditorialEffects } from "@/components/portfolio/EditorialEffects";
import { EditorialIntro } from "@/components/portfolio/EditorialIntro";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Nav } from "@/components/portfolio/Nav";
import { Projects } from "@/components/portfolio/Projects";
import { Resume } from "@/components/portfolio/Resume";
import { Vision } from "@/components/portfolio/Vision";

const profileStructuredData = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://shannonholmes.com/#profile-page",
  "url": "https://shannonholmes.com/",
  "name": "Shannon Holmes | Software Engineering & Technology Portfolio",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://shannonholmes.com/#person",
    "name": "Shannon Holmes",
    "url": "https://shannonholmes.com/",
    "description": "Technology professional with a multidisciplinary background in software engineering, information technology, and data analytics, with an interest in innovation and entrepreneurship.",
    "image": new URL(labPortrait, "https://shannonholmes.com/").href,
    "email": "contact@shannonholmes.com",
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Florida A&M University"
    },
    "knowsAbout": [
      "Software engineering",
      "Full-stack development",
      "Information technology",
      "Data analytics",
      "Software quality assurance",
      "Technology entrepreneurship"
    ],
    "sameAs": [
      "https://github.com/sholmes8",
      "https://www.linkedin.com/in/Shannon-Holmes-",
      "https://dribbble.com/shannon-holmes"
    ]
  }
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ "script:ld+json": profileStructuredData }],
    links: [
      {
        rel: "canonical",
        href: "https://shannonholmes.com/",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [introActive, setIntroActive] = useState(false);
  const openResume = () => setResumeOpen(true);

  return (
    <>
      <main className="paper" id="home" inert={introActive} aria-hidden={introActive || undefined}>
        <EditorialEffects />
        <EditorialArtFilters />
        <div className="reading" id="reading" aria-hidden="true" />
        <Nav />
        <Hero onOpenResume={openResume} />
        <About />
        <Projects />
        <Experience onOpenResume={openResume} />
        <Vision />
        <BeyondCode />
        <Contact onOpenResume={openResume} />
        <Footer />
      </main>
      <Resume open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <EditorialIntro onActiveChange={setIntroActive} />
    </>
  );
}
