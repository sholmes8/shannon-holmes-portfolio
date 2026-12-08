import { useEffect, useRef } from "react";

interface ResumeProps {
  open: boolean;
  onClose: () => void;
}

export function Resume({ open, onClose }: ResumeProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLButtonElement>(".close")?.focus({ preventScroll: true });
    }
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog
      className="resume-dialog"
      ref={dialogRef}
      aria-labelledby="resume-dialog-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        dialogRef.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close();
      }}
    >
      <button
        className="close"
        type="button"
        aria-label="Close résumé preview"
        onClick={() => dialogRef.current?.close()}
      >
        ×
      </button>
      <div className="eyebrow">The Professional Edition / Résumé</div>
      <h2 id="resume-dialog-title">Shannon Holmes — Résumé</h2>
      <object
        data="/ShannonHolmes-Resume.pdf"
        type="application/pdf"
        aria-label="Shannon Holmes résumé PDF preview"
      >
        <p>
          Your browser cannot display the résumé preview.{" "}
          <a href="/ShannonHolmes-Resume.pdf" download>
            Download the PDF
          </a>
          .
        </p>
      </object>
      <div className="dialog-actions">
        <a className="button featured" href="/ShannonHolmes-Resume.pdf" download>
          Download résumé{" "}
          <span className="arrow" aria-hidden="true">
            ↓
          </span>
        </a>
      </div>
    </dialog>
  );
}
