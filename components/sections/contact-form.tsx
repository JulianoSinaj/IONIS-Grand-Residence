"use client";

import { type FormEvent, useId, useRef, useState, useEffect } from "react";
import { Magnetic } from "@/components/ui/magnetic";
import { INTERESTS, PREFERENCES } from "@/lib/contact";

type Field = "name" | "email" | "phone";
type Phase =
  | { name: "writing"; problem?: string; field?: Field }
  | { name: "sending" }
  | { name: "sent"; to: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const PROBLEM = {
  name: "Tell us your name, so the team knows who to ask for.",
  email: "Enter an email address, like name@example.com.",
  phone: "Add a phone number, so the team can call or write to you there.",
  closed: "Enquiries are not open on this site yet, so nothing was sent.",
  failed: "The enquiry did not go through. Check your connection and send it again.",
} as const;

/** The full enquiry: who, how to reach them, and what they are after. Says "sent" only when it was. */
export function ContactForm() {
  const [phase, setPhase] = useState<Phase>({ name: "writing" });
  const [prefer, setPrefer] = useState<(typeof PREFERENCES)[number]>("Email");
  const form = useRef<HTMLFormElement>(null);
  const id = useId();
  const problem = phase.name === "writing" ? phase : undefined;

  /* Arriving from a residence's dossier, the message already names the home. */
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("residence");
    const message = form.current?.querySelector<HTMLTextAreaElement>("[name=message]");
    if (code && /^\d{2}[A-D]$/.test(code) && message && !message.value) {
      message.value = `I would like the dossier for Residence ${code}.`;
    }
  }, []);

  const stop = (field: Field) => {
    setPhase({ name: "writing", problem: PROBLEM[field], field });
    form.current?.querySelector<HTMLElement>(`[name=${field}]`)?.focus();
  };

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase.name === "sending") return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const entry = {
      name: value("name"),
      email: value("email"),
      phone: value("phone"),
      country: value("country"),
      interest: value("interest"),
      prefer: value("prefer"),
      message: value("message"),
      website: value("website"),
    };
    if (!entry.name) return stop("name");
    if (!EMAIL.test(entry.email)) return stop("email");
    if (entry.prefer !== "Email" && !entry.phone) return stop("phone");

    setPhase({ name: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (response.ok) {
        return setPhase({ name: "sent", to: entry.prefer === "Email" ? entry.email : entry.phone });
      }
      const { reason } = (await response.json().catch(() => ({}))) as { reason?: string };
      if (reason === "name" || reason === "email" || reason === "phone") return stop(reason);
      setPhase({ name: "writing", problem: response.status === 503 ? PROBLEM.closed : PROBLEM.failed });
    } catch {
      setPhase({ name: "writing", problem: PROBLEM.failed });
    }
  }

  if (phase.name === "sent") {
    return (
      <div className="enquiry-sent" role="status">
        <p className="enquiry-sent-title">Thank you.</p>
        <p className="contact-lead">
          Your enquiry has reached the residence team. They will reply to {phase.to}.
        </p>
      </div>
    );
  }

  const invalid = (field: Field) =>
    problem?.field === field ? { "aria-invalid": true, "aria-describedby": `${id}-problem` } : {};
  const clear = () => {
    if (problem?.problem) setPhase({ name: "writing" });
  };

  return (
    <form ref={form} className="enquiry" onSubmit={send} onChange={clear} noValidate>
      <div className="enquiry-row">
        <label className="enquiry-field">
          <span>Name</span>
          <input name="name" autoComplete="name" maxLength={120} placeholder="Full name" {...invalid("name")} />
        </label>
        <label className="enquiry-field">
          <span>Email</span>
          <input
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            placeholder="name@example.com"
            {...invalid("email")}
          />
        </label>
      </div>

      <div className="enquiry-row">
        <label className="enquiry-field">
          <span>
            Phone <em>{prefer === "Email" ? "optional" : "needed"}</em>
          </span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={40}
            placeholder="+355 69 000 0000"
            {...invalid("phone")}
          />
        </label>
        <label className="enquiry-field">
          <span>
            Country <em>optional</em>
          </span>
          <input name="country" autoComplete="country-name" maxLength={80} placeholder="Where you live" />
        </label>
      </div>

      <fieldset className="enquiry-choice">
        <legend>Interested in</legend>
        <div className="choice-set">
          {INTERESTS.map((interest, index) => (
            <label key={interest} className="choice">
              <input type="radio" name="interest" value={interest} defaultChecked={index === 0} />
              <span>{interest}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="enquiry-choice">
        <legend>Reply by</legend>
        <div className="choice-set">
          {PREFERENCES.map((option) => (
            <label key={option} className="choice">
              <input
                type="radio"
                name="prefer"
                value={option}
                checked={prefer === option}
                onChange={() => setPrefer(option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="enquiry-field">
        <span>
          Message <em>optional</em>
        </span>
        <textarea
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Floor, view, size, dates you could visit…"
        />
      </label>

      {/* Left empty by people, filled in by scripts. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="enquiry-trap" aria-hidden="true" />

      <p id={`${id}-problem`} className="enquiry-problem" role="alert">
        {problem?.problem}
      </p>

      <Magnetic pull={0.18} className="enquiry-pull">
        <button type="submit" className="pill pill-solid enquiry-send" aria-disabled={phase.name === "sending"}>
          {phase.name === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </Magnetic>
    </form>
  );
}
