"use client";

import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import type { Subject } from "@/components/providers/request";
import { Magnetic } from "@/components/ui/magnetic";
import { holdScroll } from "@/lib/scroll";

type Phase =
  | { name: "writing"; problem?: string }
  | { name: "sending" }
  | { name: "sent"; email: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PROBLEM = {
  email: "Enter an email address, like name@example.com.",
  closed: "Requests are not open on this site yet, so nothing was sent.",
  failed: "The request did not go through. Check your connection and send it again.",
} as const;

type RequestDialogProps = {
  subject: Subject;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

/** One field on one sheet of glass. It says "sent" only when it was. */
export function RequestDialog({ subject, open, onOpenChange }: RequestDialogProps) {
  const popup = useRef<HTMLDivElement>(null);
  useEffect(() => (open ? holdScroll() : undefined), [open]);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className="veil-glass backdrop-blur-xl" />
        <Dialog.Viewport className="request-viewport" data-tone="dark">
          <Dialog.Popup
            ref={popup}
            className="request"
            /* Straight to the field, except by touch, where it would raise the keyboard. */
            initialFocus={(by) =>
              by === "touch" || (popup.current?.querySelector<HTMLElement>("input[type=email]") ?? true)
            }
          >
            <Dialog.Close className="icon-button request-close" aria-label="Close">
              <X size={20} strokeWidth={1.75} aria-hidden />
            </Dialog.Close>
            <Dialog.Title className="request-title">{subject.title}</Dialog.Title>
            <RequestForm key={subject.id} subject={subject} />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function RequestForm({ subject }: { subject: Subject }) {
  const [phase, setPhase] = useState<Phase>({ name: "writing" });
  const field = useRef<HTMLInputElement>(null);
  const id = useId();
  const problem = phase.name === "writing" ? phase.problem : undefined;

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase.name === "sending") return;
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "").trim();
    if (!EMAIL.test(email)) {
      setPhase({ name: "writing", problem: PROBLEM.email });
      field.current?.focus();
      return;
    }

    setPhase({ name: "sending" });
    try {
      const response = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, subject: subject.id, website: data.get("website") ?? "" }),
      });
      if (response.ok) return setPhase({ name: "sent", email });
      const reason = response.status === 503 ? "closed" : response.status === 422 ? "email" : "failed";
      setPhase({ name: "writing", problem: PROBLEM[reason] });
    } catch {
      setPhase({ name: "writing", problem: PROBLEM.failed });
    }
  }

  if (phase.name === "sent") {
    return (
      <Dialog.Description className="request-lead" role="status">
        Your request has reached the residence team. They will reply to {phase.email}.
      </Dialog.Description>
    );
  }

  return (
    <form className="request-form" onSubmit={send} noValidate>
      <Dialog.Description className="request-lead">{subject.lead}</Dialog.Description>
      <label htmlFor={id}>Email</label>
      <input
        ref={field}
        id={id}
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        enterKeyHint="send"
        maxLength={254}
        placeholder="name@example.com"
        aria-invalid={problem ? true : undefined}
        aria-describedby={problem ? `${id}-problem` : undefined}
        onChange={() => {
          if (problem) setPhase({ name: "writing" });
        }}
      />
      {/* Left empty by people, filled in by scripts. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="request-trap" aria-hidden="true" />
      <p id={`${id}-problem`} className="request-problem" role="alert">
        {problem}
      </p>
      <Magnetic pull={0.18} className="request-pull">
        <button
          type="submit"
          className="pill pill-solid request-send"
          aria-disabled={phase.name === "sending"}
        >
          {phase.name === "sending" ? "Sending…" : "Send request"}
        </button>
      </Magnetic>
    </form>
  );
}
