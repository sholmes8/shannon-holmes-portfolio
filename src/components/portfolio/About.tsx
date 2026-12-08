import famuPortrait from "@/assets/profile-famu.webp";

export function About() {
  return (
    <section className="section reveal" id="about" aria-labelledby="story-title">
      <div className="story-grid">
        <div>
          <div className="index">01 / The profile</div>
          <h2 className="display" id="story-title">
            THE STORY
          </h2>
        </div>
        <div className="copy">
          <p>
            I’m a technologist and creative problem-solver working at the intersection of software,
            systems, and data—turning complex challenges into thoughtful solutions.
          </p>
          <p>
            With experience in software development, quality assurance, and technical operations, I
            bring a multidisciplinary perspective to technology.
          </p>
          <p>
            My work blends technical rigor with creative thinking and a focus on building reliable,
            human-centered products.
          </p>
          <div className="gold-line" aria-hidden="true" />
        </div>
        <img
          src={famuPortrait}
          alt="Shannon Holmes beside the Benjamin Banneker Building A sign at Florida A&M University"
          loading="lazy"
        />
      </div>

      <section className="education-record" id="education" aria-labelledby="education-title">
        <div>
          <div className="index">Academic foundation</div>
          <h3 id="education-title">Education &amp; Credentials.</h3>
        </div>
        <div>
          <div className="label">May 2025</div>
          <h4>Florida A&amp;M University</h4>
          <p>B.S. Computer Information Systems</p>
          <p>
            Coursework in programming, databases, systems design, networking and computer security.
          </p>
        </div>
        <div>
          <div className="index">Professional learning</div>
          <h4>IBM Introduction to Data Analytics</h4>
          <p>Completed</p>
        </div>
      </section>
    </section>
  );
}
