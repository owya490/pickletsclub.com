"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { CloseIcon } from "./icons";

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

type Phase = { kind: "idle" } | { kind: "submitting" } | { kind: "success" } | { kind: "error"; message: string };

function formspreeEndpoint() {
  const id = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim() ?? "";
  return id ? `https://formspree.io/f/${id}` : "";
}

export function CoachingEnquiryForm() {
  const [phase, setPhase] = useState<Phase>({ kind: "idle" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [experience, setExperience] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inFlight = useRef(false);
  const endpoint = formspreeEndpoint();
  const locked = phase.kind === "submitting";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (phase.kind === "success" && !dialog.open) dialog.showModal();
    if (phase.kind !== "success" && dialog.open) dialog.close();
  }, [phase.kind]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;

    if (!endpoint) {
      setPhase({
        kind: "error",
        message: "Enquiry form isn't configured yet. Please try again later.",
      });
      return;
    }

    inFlight.current = true;
    setPhase({ kind: "submitting" });

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          experience: experience || undefined,
          preferredTime: preferredTime.trim() || undefined,
          _subject: "Picklets Club coaching enquiry",
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      setName("");
      setEmail("");
      setMessage("");
      setExperience("");
      setPreferredTime("");
      setPhase({ kind: "success" });
    } catch (err) {
      setPhase({
        kind: "error",
        message: err instanceof Error ? err.message : "Something went wrong. Please try again.",
      });
    } finally {
      inFlight.current = false;
    }
  }

  function closeSuccess() {
    setPhase({ kind: "idle" });
  }

  return (
    <>
      <form onSubmit={onSubmit} className="space-y-5">
        <Field label="Name" htmlFor="coaching-name" required>
          <input
            id="coaching-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={locked}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Email" htmlFor="coaching-email" required>
          <input
            id="coaching-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={locked}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </Field>

        <Field label="Experience level" htmlFor="coaching-experience" optional>
          <select
            id="coaching-experience"
            name="experience"
            disabled={locked}
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className={inputClass}
          >
            <option value="">Select if you'd like</option>
            {EXPERIENCE_LEVELS.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Preferred time / session" htmlFor="coaching-preferred-time" optional>
          <input
            id="coaching-preferred-time"
            name="preferredTime"
            type="text"
            disabled={locked}
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="e.g. Weekday evenings, Saturday mornings"
            className={inputClass}
          />
        </Field>

        <Field label="Message" htmlFor="coaching-message" required>
          <textarea
            id="coaching-message"
            name="message"
            required
            rows={5}
            disabled={locked}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What are you hoping to work on?"
            className={`${inputClass} min-h-[8rem] resize-y`}
          />
        </Field>

        {phase.kind === "error" && (
          <p className="rounded-lg bg-warn-bg p-4 text-sm text-warn" role="alert">
            {phase.message}
          </p>
        )}

        <button
          type="submit"
          disabled={locked}
          className="flex h-12 w-full items-center justify-center rounded-lg bg-forest px-6 text-[15px] font-medium text-paper transition-colors hover:bg-[#15281c] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-[11rem]"
        >
          {locked ? "Sending…" : "Send enquiry"}
        </button>
      </form>

      <dialog
        ref={dialogRef}
        onClose={closeSuccess}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(24rem,calc(100%-2rem))] overflow-hidden rounded-2xl border border-line bg-paper p-0 text-ink shadow-[0_24px_80px_-24px_rgba(26,28,25,0.45)]"
      >
        <div className="px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-medium tracking-tight text-ink">Enquiry sent</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Thanks — we&apos;ve received your coaching enquiry and will be in touch soon.
              </p>
            </div>
            <button
              type="button"
              onClick={closeSuccess}
              className="-mr-1.5 rounded-md p-1.5 text-muted transition-colors hover:bg-canvas hover:text-ink"
              aria-label="Close"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
          <button
            type="button"
            onClick={closeSuccess}
            className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-forest px-6 text-[15px] font-medium text-paper transition-colors hover:bg-[#15281c]"
          >
            Done
          </button>
        </div>
      </dialog>
    </>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-forest focus:ring-1 focus:ring-forest disabled:opacity-50";

function Field({
  label,
  htmlFor,
  required,
  optional,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline gap-2 text-[12px] font-medium tracking-[0.08em] text-muted uppercase">
        <span>{label}</span>
        {required && <span className="sr-only">required</span>}
        {optional && <span className="normal-case tracking-normal text-faint">Optional</span>}
      </label>
      {children}
    </div>
  );
}
