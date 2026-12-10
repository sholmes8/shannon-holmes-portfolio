import { useEffect, useRef, useState, type FormEvent } from "react";

type Turnstile = {
  render(element: HTMLElement, options: {
    sitekey: string;
    action: string;
    appearance: "interaction-only";
    size: "flexible";
    callback: () => void;
    "expired-callback": () => void;
    "error-callback": () => void;
  }): string;
  getResponse(id: string): string | undefined;
  reset(id: string): void;
  remove(id: string): void;
};

function getTurnstile() {
  return (window as Window & { turnstile?: Turnstile }).turnstile;
}

interface ContactProps {
  onOpenResume: () => void;
}

export function Contact({ onOpenResume }: ContactProps) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [widgetError, setWidgetError] = useState(false);
  const widget = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const submitting = useRef(false);

  useEffect(() => {
    let active = true;
    const render = () => {
      const turnstile = getTurnstile();
      if (!active || !widget.current || !turnstile || widgetId.current !== null) return;
      try {
        widgetId.current = turnstile.render(widget.current, {
          sitekey: "0x4AAAAAAGoBewomHq9YN6ZO",
          action: "contact",
          appearance: "interaction-only",
          size: "flexible",
          callback: () => {
            if (active) {
              setVerified(true);
              setWidgetError(false);
            }
          },
          "expired-callback": () => {
            if (active) setVerified(false);
          },
          "error-callback": () => {
            if (active) {
              setVerified(false);
              setWidgetError(true);
            }
          },
        });
      } catch {
        if (active) setWidgetError(true);
      }
    };
    const failed = () => {
      if (active) setWidgetError(true);
    };
    let script = document.querySelector<HTMLScriptElement>("script[data-contact-turnstile]");
    if (getTurnstile()) {
      render();
    } else {
      if (!script) {
        script = document.createElement("script");
        script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.dataset.contactTurnstile = "true";
        script.addEventListener("load", render);
        script.addEventListener("error", failed);
        document.head.appendChild(script);
      } else {
        script.addEventListener("load", render);
        script.addEventListener("error", failed);
      }
    }
    return () => {
      active = false;
      script?.removeEventListener("load", render);
      script?.removeEventListener("error", failed);
      if (widgetId.current !== null) {
        getTurnstile()?.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (submitting.current || !form.reportValidity()) return;
    const turnstile = getTurnstile();
    const id = widgetId.current;
    const token = id !== null ? turnstile?.getResponse(id) : undefined;
    if (!token) {
      setStatus("Please complete the security verification or use the direct contact email.");
      return;
    }

    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    submitting.current = true;
    setSending(true);
    setStatus("Sending your message…");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          company: value("company"),
          message: value("message"),
          token,
        }),
      });
      const result = (await response.json()) as { message?: string };
      if (response.ok) {
        form.reset();
        setStatus(result.message ?? "Thank you for reaching out. Your message has been sent.");
      } else {
        setStatus(result.message ?? "Your message could not be sent. Please try again.");
      }
    } catch {
      setStatus("Delivery could not be confirmed. Please try again or use the direct contact email.");
    } finally {
      setVerified(false);
      if (widgetId.current !== null) getTurnstile()?.reset(widgetId.current);
      submitting.current = false;
      setSending(false);
    }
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
          method="post"
          action="/api/contact"
          aria-busy={sending}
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
          <div ref={widget} aria-label="Security verification" />
          {widgetError && (
            <p className="note" role="status">
              Security verification could not load. Refresh the page or use the direct contact email.
            </p>
          )}
          <div className="correspondence-actions">
            <p id="contact-note">
              Send your message directly, without opening an email application.
            </p>
            <button
              className="button send-message"
              type="submit"
              disabled={sending || !verified}
              aria-describedby="contact-note"
            >
              {sending ? "Sending…" : "Send Message"}{" "}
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
            <a
              className="correspondence-link"
              href="https://dribbble.com/shannon-holmes"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>
                <span className="label">Dribbble</span>
                <span className="contact-value">Explore my design work</span>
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
