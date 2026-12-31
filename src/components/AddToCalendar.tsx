"use client";

import { useEffect, useId, useRef, useState } from "react";
import { googleCalendarUrl } from "@/lib/invite";

export function AddToCalendar() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="calendar" ref={root}>
      <button
        ref={trigger}
        type="button"
        className="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
      >
        Add to calendar
      </button>
      <div className="calendar-menu" id={id} hidden={!open}>
        <a href={googleCalendarUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          Google Calendar
        </a>
        <a href="/walima.ics" onClick={() => setOpen(false)}>
          Apple or Outlook
        </a>
      </div>
    </div>
  );
}
