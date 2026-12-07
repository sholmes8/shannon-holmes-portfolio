import { useEffect, useState } from "react";
import { Menu, X, Github } from "lucide-react";

const links = [
  { href: "#top", label: "Home", id: "top" },
  { href: "#about", label: "About", id: "about" },
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#vision", label: "Vision", id: "vision" },
  { href: "#connect", label: "Connect", id: "connect" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-card" : ""
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[var(--editorial-gutter)]">
        <div className="flex min-h-[4.5rem] items-center justify-between gap-5">
          <a href="#top" className="group shrink-0">
            <span className="block font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              Shannon Holmes
            </span>
            <span className="editorial-meta mt-0.5 hidden text-[0.5rem] tracking-[0.16em] sm:block">
              The Professional Edition
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex"
          >
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.href}
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`editorial-link relative py-2 no-underline transition-colors ${
                    isActive ? "font-semibold text-foreground" : "hover:text-foreground"
                  }`}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px bg-foreground transition-all ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/sholmes8"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Shannon Holmes on GitHub"
              className="editorial-link hidden h-10 w-10 items-center justify-center border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground sm:inline-flex"
            >
              <Github aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#connect"
              className="editorial-link hidden items-center border-b border-silver py-2 text-xs font-semibold uppercase tracking-wide transition-colors hover:border-foreground sm:inline-flex"
            >
              Correspondence
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center border border-border text-foreground transition-colors hover:border-foreground lg:hidden"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-controls="mobile-navigation"
              aria-expanded={open}
            >
              {open ? (
                <X aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Menu aria-hidden="true" className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-navigation"
          hidden={!open}
          className="border-t border-border bg-background py-2 lg:hidden"
        >
          <nav aria-label="Mobile primary navigation" className="flex flex-col">
            {links.map((l, index) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={active === l.id ? "location" : undefined}
                className={`flex items-center justify-between border-b border-border/70 px-2 py-3 text-sm last:border-0 ${
                  active === l.id ? "font-semibold text-foreground" : "text-muted-foreground"
                }`}
              >
                {l.label}
                <span aria-hidden="true" className="font-mono text-[10px] text-muted-foreground">
                  0{index + 1}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
