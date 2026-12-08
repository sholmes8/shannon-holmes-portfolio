import { useEffect } from "react";

export function EditorialEffects() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    document.documentElement.classList.add("js");
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 },
    );

    document.querySelectorAll(".reveal").forEach((element) => reveal.observe(element));

    const update = () => {
      const progress = document.querySelector<HTMLElement>("#reading");
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", update);
      document.documentElement.classList.remove("js");
    };
  }, []);

  return null;
}

export function EditorialArtFilters() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: "absolute", pointerEvents: "none", overflow: "hidden" }}
    >
      <defs>
        <filter
          id="gold-paper-neutral"
          x="0"
          y="0"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feComponentTransfer>
            <feFuncR type="linear" slope="1.045" intercept="0" />
            <feFuncG type="linear" slope="1.13" intercept="0" />
            <feFuncB type="linear" slope="1.255" intercept="0" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
