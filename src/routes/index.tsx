import { useState } from "react";
import profilePortrait from "@/assets/profile-computer-lab.webp";
import { createFileRoute } from "@tanstack/react-router";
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

const professionalProfile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://shannonholmes.com/#profile",
  "url": "https://shannonholmes.com/",
  "name": "Shannon Holmes | Software Engineering & Technology Portfolio",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://shannonholmes.com/#person",
    "name": "Shannon Holmes",
    "url": "https://shannonholmes.com/",
    "description": "Computer Information Systems professional with a multidisciplinary background in software engineering, information technology, data analytics, and technology entrepreneurship.",
    "jobTitle": "Full Stack Developer Intern",
    "worksFor": {
      "@type": "Organization",
      "name": "VetsEZ"
    },
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Florida A&M University"
    },
    "email": "contact@shannonholmes.com",
    "image": new URL(profilePortrait, "https://shannonholmes.com/").href,
    "knowsAbout": [
      "Software engineering",
      "Full-stack development",
      "Information technology",
      "Data analytics",
      "Technology entrepreneurship"
    ],
    "sameAs": [
      "https://github.com/sholmes8",
      "https://www.linkedin.com/in/Shannon-Holmes-"
    ]
  }
};

export const Route = createFileRoute("/")({
  head: () => ({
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalProfile).replace(/</g, "\\u003c") }} />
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
