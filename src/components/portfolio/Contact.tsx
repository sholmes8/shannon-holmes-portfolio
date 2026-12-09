import { useState, type FormEvent } from "react";

interface ContactProps {
  onOpenResume: () => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  const [status, setStatus] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `Portfolio correspondence — ${value("name")}`;
    const company = value("company");
    const body = [
      `Name: ${value("name")}`,
      `Email: ${value("email")}`,
      ...(company ? [`Company / Role: ${company}`] : []),
      "",
      value("message"),
    ].join("\n");
    const url = `mailto:contact@shannonholmes.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus(
      "Your email draft is ready to open. Please send it from your email application; this website has not sent a message.",
    );
    window.location.href = url;
  };

  return (
    <section className="section reveal" id="contact" aria-labelledby="contact-title">
      <div className="section-top">
        <div>
          <div className="index">06 / Correspondence</div>
          <h2 className="display" id="contact-title">
            Let’s Connect.
          </h2>
          <p>Professional networking, technical collaboration, and meaningful conversations.</p>
        </div>
      </div>

      <div className="correspondence-grid">
        <form
          className="correspondence-form"
          id="correspondence-form"
          onSubmit={onSubmit}
          aria-labelledby="contact-form-title"
        >
          <h3 id="contact-form-title">Start a conversation.</h3>
          <div className="correspondence-fields">
            <div className="correspondence-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                maxLength={160}
                required
              />
            </div>
            <div className="correspondence-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Your email address"
                maxLength={254}
                required
              />
            </div>
            <div className="correspondence-field wide">
              <label htmlFor="contact-company">
                Company / Role <span>(optional)</span>
              </label>
              <input
                id="contact-company"
                name="company"
                type="text"
                autoComplete="organization"
                placeholder="Organization or area of interest"
                maxLength={200}
              />
            </div>
            <div className="correspondence-field wide">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me what you have in mind."
                maxLength={3000}
                required
              />
            </div>
          </div>
          <div className="correspondence-actions">
            <p id="contact-note">Opens your email application to send your message.</p>
            <button className="button send-message" type="submit" aria-describedby="contact-note">
              Send Message{" "}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
          <p className="note correspondence-status" id="correspondence-status" aria-live="polite">
            {status}
          </p>
        </form>

        <aside className="correspondence-info" aria-label="Contact information">
          <div className="contact-introduction">
            <h3>Direct contact.</h3>
            <p className="correspondence-availability">
              Available for thoughtful collaboration and aligned opportunities.
            </p>
          </div>
          <div className="correspondence-links">
            <a className="correspondence-link" href="mailto:contact@shannonholmes.com">
              <span>
                <span className="label">Email</span>
                <span className="contact-value">contact@shannonholmes.com</span>
              </span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className="correspondence-link"
              href="https://www.linkedin.com/in/Shannon-Holmes-"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <span className="label">LinkedIn</span>
                <span className="contact-value">Connect professionally</span>
              </span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a
              className="correspondence-link"
              href="https://github.com/sholmes8"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <span className="label">GitHub</span>
                <span className="contact-value">Explore my repositories</span>
              </span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <button className="correspondence-link" type="button" onClick={onOpenResume}>
              <span>
                <span className="label">Résumé</span>
                <span className="contact-value">View professional record</span>
              </span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </div>
          <div className="correspondence-zone">Rockville, Maryland / Eastern Time</div>
        </aside>
      </div>
    </section>
  );
}
