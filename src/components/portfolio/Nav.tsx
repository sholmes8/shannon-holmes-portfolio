import { useEffect, useState } from "react";
import monogram from "@/assets/editorial-monogram.webp";

const links = [
  { href: "#home", label: "Home", id: "home" },
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [editionDate, setEditionDate] = useState("");

  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      links.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.38) {
          current = id;
        }
      });
      setActive(current);
    };

    setEditionDate(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        month: "short",
        day: "2-digit",
        year: "numeric",
      })
        .format(new Date())
        .toUpperCase(),
    );
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header>
      <div className="mast">
        <strong>The Professional Edition</strong>
        <a className="monogram mast-monogram" href="#home" aria-label="Home — SH">
          <img src={monogram} alt="" width="648" height="357" />
        </a>
        <div className="tagline">Technology / Creativity / Innovation</div>
      </div>
      <div className="navrow">
        <button
          className="menu"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "×" : "☰"}
        </button>
        <nav className={`nav${open ? " open" : ""}`} id="nav" aria-label="Main navigation">
          {links.map(({ href, label, id }) => (
            <a
              key={href}
              href={href}
              className={active === id ? "active" : undefined}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="issue">
          Vol. 01&nbsp; | &nbsp;{editionDate || "The Professional Edition"}
        </div>
      </div>
    </header>
  );
}
