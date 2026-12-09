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
            Where technology meets imagination, and ideas evolve into enterprise, is where I find my
            purpose.
          </p>
          <p>
            With a multidisciplinary background in software engineering, information technology, and
            data analytics, I approach complex challenges with technical precision, strategic
            thinking, and creative ingenuity.
          </p>
          <p>
            My pursuits extend beyond the technical—into innovation, entrepreneurship, and the art
            of transforming vision into execution. I envision a future in which I am not merely
            adapting to the evolution of technology, but actively shaping its direction through the
            ideas I pursue, the systems I build, and the opportunities I create.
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
