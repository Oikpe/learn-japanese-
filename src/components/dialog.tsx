"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Icon } from "./icon";

export function Dialog({ title, children, onClose, wide = false }: { title: string; children: ReactNode; onClose: () => void; wide?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog?.showModal();
    return () => { dialog?.close(); previouslyFocused?.focus(); window.dispatchEvent(new Event("learn-japanese-stop-audio")); if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, []);

  return <dialog ref={dialogRef} className={`dialog ${wide ? "dialog-wide" : ""}`} onCancel={event => { event.preventDefault(); onClose(); }} onClick={event => { if (event.target === event.currentTarget) onClose(); }} aria-labelledby={titleId}>
    <div className="dialog-header"><h2 id={titleId}>{title}</h2><button className="icon-button" onClick={onClose} aria-label="Tutup panel"><Icon name="close"/></button></div>
    {children}
  </dialog>;
}
