"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";
import { ChevronIcon, CloseIcon } from "./icons";

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
const EXPERIENCE_OPTIONS = ["", ...EXPERIENCE_LEVELS] as const;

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
  const successTitleId = useId();
  const inFlight = useRef(false);
  const endpoint = formspreeEndpoint();
  const locked = phase.kind === "submitting";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (phase.kind === "success" && !dialog.open) dialog.showModal();
    if (phase.kind !== "success" && dialog.open) dialog.close();
  }, [phase.kind]);

  function clearError() {
    if (phase.kind === "error") setPhase({ kind: "idle" });
  }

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

      const data = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (!response.ok || data?.ok === false) {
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
      <form onSubmit={onSubmit} className="space-y-4">
        <Field label="Name" htmlFor="coaching-name" required>
          <input
            id="coaching-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            disabled={locked}
            value={name}
            onChange={(e) => {
              clearError();
              setName(e.target.value);
            }}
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
            onChange={(e) => {
              clearError();
              setEmail(e.target.value);
            }}
            className={inputClass}
          />
        </Field>

        <Field label="Experience level" htmlFor="coaching-experience" optional>
          <ExperienceSelect
            id="coaching-experience"
            value={experience}
            disabled={locked}
            onChange={(next) => {
              clearError();
              setExperience(next);
            }}
          />
        </Field>

        <Field label="Preferred time / session" htmlFor="coaching-preferred-time" optional>
          <input
            id="coaching-preferred-time"
            name="preferredTime"
            type="text"
            disabled={locked}
            value={preferredTime}
            onChange={(e) => {
              clearError();
              setPreferredTime(e.target.value);
            }}
            placeholder="e.g. Weekday evenings, Saturday mornings"
            className={inputClass}
          />
        </Field>

        <Field label="Message" htmlFor="coaching-message" required>
          <textarea
            id="coaching-message"
            name="message"
            required
            rows={4}
            disabled={locked}
            value={message}
            onChange={(e) => {
              clearError();
              setMessage(e.target.value);
            }}
            placeholder="What are you hoping to work on?"
            className={`${inputClass} min-h-[7rem] resize-y`}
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
          className="flex h-12 w-full items-center justify-center rounded-lg bg-forest px-6 text-[15px] font-medium text-paper transition-colors hover:bg-[#15281c] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {locked ? "Sending…" : "Send enquiry"}
        </button>
      </form>

      <dialog
        ref={dialogRef}
        aria-labelledby={successTitleId}
        onClose={closeSuccess}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="m-auto w-[min(24rem,calc(100%-2rem))] overflow-hidden rounded-2xl border border-line bg-paper p-0 text-ink shadow-[0_24px_80px_-24px_rgba(26,28,25,0.45)]"
      >
        <div className="px-6 py-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id={successTitleId} className="font-display text-2xl font-medium tracking-tight text-ink">
                Enquiry sent
              </h2>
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
      <label
        htmlFor={htmlFor}
        className="mb-2 flex items-baseline gap-2 text-[12px] font-medium tracking-[0.08em] text-muted uppercase"
      >
        <span>{label}</span>
        {required && <span className="sr-only">required</span>}
        {optional && <span className="normal-case tracking-normal text-faint">Optional</span>}
      </label>
      {children}
    </div>
  );
}

function optionLabel(value: string) {
  return value || "No preference";
}

function ExperienceSelect({
  id,
  value,
  disabled,
  onChange,
}: {
  id: string;
  value: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.max(
      0,
      EXPERIENCE_OPTIONS.findIndex((option) => option === value),
    ),
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  useEffect(() => {
    if (!open) return;

    listRef.current?.focus();

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open]);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  function openList(index = Math.max(0, EXPERIENCE_OPTIONS.findIndex((option) => option === value))) {
    setActiveIndex(index);
    setOpen(true);
  }

  function choose(next: string) {
    onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  }

  function onButtonKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowUp":
      case "Enter":
      case " ":
        event.preventDefault();
        openList(
          event.key === "ArrowUp"
            ? EXPERIENCE_OPTIONS.length - 1
            : Math.max(0, EXPERIENCE_OPTIONS.findIndex((option) => option === value)),
        );
        break;
      case "Home":
        event.preventDefault();
        openList(0);
        break;
      case "End":
        event.preventDefault();
        openList(EXPERIENCE_OPTIONS.length - 1);
        break;
      default:
        break;
    }
  }

  function onListKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setActiveIndex((i) => Math.min(EXPERIENCE_OPTIONS.length - 1, i + 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(EXPERIENCE_OPTIONS.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        choose(EXPERIENCE_OPTIONS[activeIndex] ?? "");
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onButtonKeyDown}
        className={`${inputClass} flex items-center justify-between gap-3 text-left ${
          open ? "border-forest ring-1 ring-forest" : ""
        }`}
      >
        <span className={value ? "text-ink" : "text-faint"}>{value || "Select if you'd like"}</span>
        <ChevronIcon
          direction={open ? "up" : "down"}
          className={`size-4 shrink-0 transition-colors ${open ? "text-forest" : "text-muted"}`}
        />
      </button>

      {open && (
        <ul
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={id}
          aria-activedescendant={optionId(activeIndex)}
          ref={listRef}
          onKeyDown={onListKeyDown}
          className="absolute z-10 mt-2 w-full overflow-hidden rounded-lg border border-line bg-paper py-1 shadow-[0_16px_40px_-24px_rgba(26,28,25,0.45)] outline-none"
        >
          {EXPERIENCE_OPTIONS.map((option, index) => {
            const selected = option === value;
            const active = index === activeIndex;
            return (
              <li
                key={option || "none"}
                id={optionId(index)}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
                className={`flex cursor-pointer items-center gap-3 px-3.5 py-2.5 text-sm transition-colors ${
                  active || selected ? "bg-olive-light font-medium text-forest" : "text-ink hover:bg-canvas"
                }`}
              >
                <span
                  className={`size-2 shrink-0 rounded-full ${selected ? "bg-forest" : "bg-transparent ring-1 ring-line"}`}
                  aria-hidden
                />
                <span className={option ? undefined : "text-muted"}>{optionLabel(option)}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
