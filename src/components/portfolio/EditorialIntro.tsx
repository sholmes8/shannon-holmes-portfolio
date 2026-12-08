import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import monogram from "@/assets/editorial-monogram.webp";

interface EditorialIntroProps {
  onActiveChange: (active: boolean) => void;
}

export function EditorialIntro({ onActiveChange }: EditorialIntroProps) {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const screenRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const finishing = useRef(false);

  const finish = useCallback(() => {
    if (finishing.current) return;
    finishing.current = true;
    const restoreFocus = Boolean(screenRef.current?.contains(document.activeElement));
    setExiting(true);
    window.setTimeout(() => {
      setVisible(false);
      setExiting(false);
      onActiveChange(false);
      if (restoreFocus) {
        window.requestAnimationFrame(() => {
          document.querySelector<HTMLElement>("#home a")?.focus({ preventScroll: true });
        });
      }
    }, 320);
  }, [onActiveChange]);

  useEffect(() => {
    if (window.location.hash || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    finishing.current = false;
    setVisible(true);
    onActiveChange(true);
    const timer = window.setTimeout(finish, 1750);
    return () => window.clearTimeout(timer);
  }, [finish, onActiveChange]);

  useLayoutEffect(() => {
    if (!visible) return;
    document.documentElement.classList.add("intro-active");
    skipRef.current?.focus({ preventScroll: true });
    return () => document.documentElement.classList.remove("intro-active");
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={screenRef}
      className={`intro-screen${exiting ? " is-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Opening introduction"
    >
      <div className="intro-mast">
        <strong>The Professional Edition</strong>
        <span className="intro-mast-rule" aria-hidden="true" />
        <em>Technology / Creativity / Innovation</em>
      </div>
      <div className="intro-center">
        <img className="intro-name" src={monogram} alt="SH" />
        <div className="intro-status" role="status">
          Loading the profile
        </div>
        <div className="intro-track" aria-hidden="true">
          <span />
        </div>
      </div>
      <button
        ref={skipRef}
        className="intro-skip"
        type="button"
        autoFocus
        onClick={finish}
        disabled={exiting}
      >
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
