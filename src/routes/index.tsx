import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Vision } from "@/components/portfolio/Vision";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shannon Holmes — Software Engineer & Full-Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Shannon Holmes — Computer Information Systems graduate and Full Stack Developer Intern with experience in software testing, full-stack development, IT support, and data analytics.",
      },
      { property: "og:title", content: "Shannon Holmes — Software Engineer" },
      {
        property: "og:description",
        content:
          "Software development, software quality, IT, and data analytics portfolio.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-background text-foreground overflow-x-hidden">
      <Toaster theme="dark" position="bottom-right" />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Vision />
      <Contact />
      <Footer />
    </main>
  );
}
