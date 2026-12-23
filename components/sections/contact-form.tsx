"use client";

import { type ChangeEvent, type FormEvent, useId, useRef, useState, useEffect, useSyncExternalStore } from "react";
import { useCopy, useLang } from "@/components/copy/copy-provider";
import { LocalLink } from "@/components/ui/local-link";
import { Magnetic } from "@/components/ui/magnetic";
import { ChoicePicker, type CountryNames, CountryPicker } from "@/components/ui/pickers";
import { RefundLink } from "@/components/ui/refund-link";
import { EMAIL, type Interest, INTERESTS, PHONE } from "@/lib/contact";
import { fill, say } from "@/lib/copy/words";

/** Everything that is checked, in the order the form asks. Prefix and phone only count once a number is typed. */
const FIELDS = ["name", "email", "prefix", "phone", "interest", "consent"] as const;
type Field = (typeof FIELDS)[number];
type Phase =
  | { name: "writing"; problem?: string; field?: Field }
  | { name: "sending" }
  | { name: "sent"; to: string };

const isField = (value: unknown): value is Field => (FIELDS as readonly unknown[]).includes(value);

/** False in the page as the server sent it, true once this form can answer for itself. */
const never = () => () => {};
const useReady = () => useSyncExternalStore(never, () => true, () => false);

/** The send button leaves with the form, so focus moves to the answer. */
const focusOnArrival = (node: HTMLElement | null) => node?.focus();

/** A name, an email and an interest are needed; the rest is the visitor's choice. Says "sent" only when it was. */
export function ContactForm({ countries }: { countries: CountryNames }) {
  const lang = useLang();
  const copy = useCopy("form");
  const { problems } = copy;
  const [phase, setPhase] = useState<Phase>({ name: "writing" });
  const [prefix, setPrefix] = useState("");
  const [country, setCountry] = useState("");
  const [interest, setInterest] = useState<Interest | "">("");
  const form = useRef<HTMLFormElement>(null);
  const ready = useReady();
  const id = useId();
  const problem = phase.name === "writing" ? phase : undefined;

  /* Arriving from a residence's dossier, the home is already chosen and named. */
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("residence");
    const message = form.current?.querySelector<HTMLTextAreaElement>("[name=message]");
    if (!code || !/^\d{2}[A-D]$/.test(code)) return;
    if (message && !message.value) message.value = say(copy.dossier, { code });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only known in the browser
    setInterest((current) => current || "Residence");
  }, [copy.dossier]);

  const stop = (field: Field) => {
    setPhase({ name: "writing", problem: problems[field], field });
    form.current?.querySelector<HTMLElement>(`[data-field=${field}]`)?.focus();
  };

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (phase.name === "sending") return;
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const phone = value("phone");
    const entry = {
      name: value("name"),
      surname: value("surname"),
      email: value("email"),
      prefix: phone ? prefix : "",
      phone,
      country,
      interest,
      message: value("message"),
      consent: data.has("consent"),
      website: value("website"),
      language: lang,
    };
    const valid: Record<Field, boolean> = {
      name: !!entry.name,
      email: EMAIL.test(entry.email),
      prefix: !phone || !!prefix,
      phone: !phone || PHONE.test(phone),
      interest: !!interest,
      consent: entry.consent,
    };
    const missing = FIELDS.find((field) => !valid[field]);
    if (missing) return stop(missing);

    setPhase({ name: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (response.ok) {
        return setPhase({ name: "sent", to: entry.email });
      }
      const { reason } = (await response.json().catch(() => ({}))) as { reason?: string };
      if (isField(reason)) return stop(reason);
      setPhase({ name: "writing", problem: response.status === 503 ? problems.closed : problems.failed });
    } catch {
      setPhase({ name: "writing", problem: problems.failed });
    }
  }

  if (phase.name === "sent") {
    return (
      <div ref={focusOnArrival} className="enquiry-sent" role="status" tabIndex={-1}>
        <p className="enquiry-sent-title">{copy.thanks}</p>
        <p className="contact-lead">{fill(copy.sent, { email: phase.to })}</p>
      </div>
    );
  }

  /** A problem stays until its own field is edited. The phone and its prefix answer for each other. */
  const clear = (edited: string) => {
    if (!problem?.problem) return;
    const { field } = problem;
    const paired = [field, edited].every((name) => name === "prefix" || name === "phone");
    if (!field || field === edited || paired) setPhase({ name: "writing" });
  };
  const flagged = (field: Field) => ({
    invalid: problem?.field === field,
    describedBy: problem?.field === field ? `${id}-problem` : undefined,
  });
  const input = (field: Field) => ({
    id: `${id}-${field}`,
    name: field,
    "data-field": field,
    "aria-invalid": problem?.field === field || undefined,
    "aria-describedby": flagged(field).describedBy,
  });
  /** Under the field it is about, where `aria-describedby` points. */
  const note = (...fields: Field[]) =>
    problem?.field && fields.includes(problem.field) ? (
      <p id={`${id}-problem`} className="enquiry-note" role="alert">
        {problem.problem}
      </p>
    ) : null;
  const choose = (field: string, set: (value: string) => void) => (value: string) => {
    set(value);
    clear(field);
  };

  const edit = (event: ChangeEvent<HTMLFormElement>) => {
    const field: EventTarget = event.target;
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) clear(field.name);
  };

  return (
    <form ref={form} className="enquiry" onSubmit={send} onChange={edit} noValidate>
      <div className="enquiry-row">
        <div className="enquiry-field">
          <label htmlFor={`${id}-name`}>{copy.name}</label>
          <input {...input("name")} required autoComplete="given-name" maxLength={60} />
          {note("name")}
        </div>
        <div className="enquiry-field">
          <label htmlFor={`${id}-surname`}>
            {copy.surname} <em>{copy.optional}</em>
          </label>
          <input id={`${id}-surname`} name="surname" autoComplete="family-name" maxLength={60} />
        </div>
      </div>

      <div className="enquiry-row">
        <div className="enquiry-field">
          <label htmlFor={`${id}-email`}>{copy.email}</label>
          <input
            {...input("email")}
            required
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
          />
          {note("email")}
        </div>
        <div className="enquiry-field">
          <label htmlFor={`${id}-phone`}>
            {copy.phone} <em>{copy.optional}</em>
          </label>
          <div className="enquiry-phone">
            <CountryPicker
              name="prefix"
              label={copy.prefix}
              names={countries}
              dial
              optional
              value={prefix}
              onChange={choose("prefix", setPrefix)}
              {...flagged("prefix")}
            />
            <input
              {...input("phone")}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              maxLength={20}
            />
          </div>
          {note("prefix", "phone")}
        </div>
      </div>

      <div className="enquiry-row">
        <div className="enquiry-field">
          <label htmlFor={`${id}-country`}>
            {copy.country} <em>{copy.optional}</em>
          </label>
          <CountryPicker
            id={`${id}-country`}
            name="country"
            label={copy.country}
            names={countries}
            optional
            value={country}
            onChange={choose("country", setCountry)}
          />
        </div>
        <div className="enquiry-field">
          <label id={`${id}-interest-label`} htmlFor={`${id}-interest`}>
            {copy.interest}
          </label>
          <ChoicePicker
            id={`${id}-interest`}
            name="interest"
            labelledBy={`${id}-interest-label`}
            options={INTERESTS.map((value) => ({ value, label: copy.interests[value] }))}
            value={interest}
            onChange={choose("interest", (value) => setInterest(value as Interest))}
            {...flagged("interest")}
          />
          {note("interest")}
        </div>
      </div>

      <div className="enquiry-field">
        <label htmlFor={`${id}-message`}>
          {copy.message} <em>{copy.optional}</em>
        </label>
        <textarea id={`${id}-message`} name="message" rows={4} maxLength={2000} />
      </div>

      {/* The documents open in a new tab: leaving this page would empty the form. */}
      <div className="enquiry-agree">
        <label className="enquiry-consent" htmlFor={`${id}-consent`}>
          <input {...input("consent")} required type="checkbox" />
          <span>
            {fill(copy.consent, {
              privacy: (
                <LocalLink href="/privacy-policy" target="_blank" prefetch={false}>
                  {copy.privacy}
                </LocalLink>
              ),
              terms: (
                <LocalLink href="/terms-and-conditions" target="_blank" prefetch={false}>
                  {copy.terms}
                </LocalLink>
              ),
            })}
          </span>
        </label>
        {note("consent")}
      </div>

      {/* Left empty by people, filled in by scripts. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="enquiry-trap" aria-hidden="true" />

      {/* What is wrong with the sending itself; a field's own problem stands under the field. */}
      <p className="enquiry-problem" role="alert">
        {problem?.field ? null : problem?.problem}
      </p>

      <Magnetic pull={0.18} className="enquiry-pull">
        {/* Off until the page is ready: the browser would send the form itself, putting
            what was typed in the address. It also stops Enter in a field. */}
        <button
          type="submit"
          className="pill pill-solid enquiry-send"
          disabled={!ready}
          aria-disabled={phase.name === "sending"}
        >
          {phase.name === "sending" ? copy.sending : copy.send}
        </button>
      </Magnetic>
      <RefundLink newTab className="enquiry-refund" />
    </form>
  );
}
