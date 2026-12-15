"use client";

import dynamic from "next/dynamic";
import { createContext, type ReactNode, use, useCallback, useEffect, useState } from "react";

/** What the visitor is asking about. `id` is a residence code or "access". */
export type Subject = { id: string; title: string; lead: string };

const RequestContext = createContext<(subject: Subject) => void>(() => {});

/** Opens the one-field request overlay from anywhere on the page. */
export const useRequest = () => use(RequestContext);

const load = () => import("@/components/ui/request-dialog").then((mod) => mod.RequestDialog);
const RequestDialog = dynamic(load, { ssr: false });

export function RequestProvider({ children }: { children: ReactNode }) {
  const [subject, setSubject] = useState<Subject | null>(null);
  const [open, setOpen] = useState(false);

  /* Fetched with the first sign of a visitor, so opening it never waits. */
  useEffect(() => {
    const signs = ["scroll", "pointerdown", "keydown"] as const;
    const fetchOnce = () => {
      for (const sign of signs) window.removeEventListener(sign, fetchOnce);
      void load().catch(() => {});
    };
    for (const sign of signs) window.addEventListener(sign, fetchOnce, { passive: true });
    return () => {
      for (const sign of signs) window.removeEventListener(sign, fetchOnce);
    };
  }, []);

  /* While a request is open, or still on its way to the screen, Escape is its
     own: what lies beneath must not close along with it. */
  useEffect(() => {
    if (!open) return;
    const callOff = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.isComposing) return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
    };
    window.addEventListener("keydown", callOff, { capture: true });
    return () => window.removeEventListener("keydown", callOff, { capture: true });
  }, [open]);

  const request = useCallback((next: Subject) => {
    setSubject(next);
    setOpen(true);
  }, []);

  return (
    <RequestContext value={request}>
      {children}
      {subject ? <RequestDialog subject={subject} open={open} onOpenChange={setOpen} /> : null}
    </RequestContext>
  );
}
