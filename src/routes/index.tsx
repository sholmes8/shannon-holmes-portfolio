import { useState } from "react";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shannon Holmes — The Professional Edition" },
      {
        name: "description",
        content:
          "An exploration of technology, creativity, innovation, and the woman behind the work.",
      },
      { property: "og:title", content: "Shannon Holmes — The Professional Edition" },
      {
        property: "og:description",
        content:
          "An exploration of technology, creativity, innovation, and the woman behind the work.",
      },
      { property: "og:type", content: "website" },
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
