import labPortrait from "@/assets/profile-computer-lab.webp";
import nameArtwork from "@/assets/editorial-wordmark.webp";

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  return (
    <section className="hero reveal" aria-labelledby="home-title">
      <h1 className="sr" id="home-title">
        Who is Shannon Holmes?
      </h1>
      <div className="who" aria-hidden="true">
        WHO IS
      </div>
      <img className="name-art" src={nameArtwork} alt="" aria-hidden="true" fetchPriority="high" />
      <div className="section-rule">
        <h2>THE PROFILE</h2>
      </div>

      <div className="profile-grid">
        <figure className="portrait">
          <img
            src={labPortrait}
            alt="Shannon Holmes seated in a computer lab"
            fetchPriority="high"
          />
          <figcaption>Shannon Holmes · Technology / Creativity / Innovation</figcaption>
        </figure>
        <div className="sidebar">
          <p className="intro">
            An exploration of technology, creativity, innovation, and the woman behind the work.
          </p>
          <div className="gold-line" aria-hidden="true" />
          <button className="button featured" type="button" onClick={onOpenResume}>
            View résumé{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </button>
          <a className="button" href="#work">
            Selected work{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </a>
          <a
            className="button"
            href="https://github.com/sholmes8"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub{" "}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
          <a
            className="button"
            href="https://www.linkedin.com/in/shannon-holmes-/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn{" "}
            <span className="arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      <div className="facts" aria-label="Professional snapshot">
        <div className="fact">
          <div>
            <div className="label">Current role</div>
            <p>
              Full Stack Developer Intern
              <br />
              at VetsEZ
            </p>
          </div>
        </div>
        <div className="fact">
          <div>
            <div className="label">Education</div>
            <p>
              Florida A&amp;M
              <br />
              University
            </p>
          </div>
        </div>
        <div className="fact">
          <div>
            <div className="label">Focus areas</div>
            <p>Software / Systems / Data Analytics</p>
          </div>
        </div>
      </div>
    </section>
  );
}
