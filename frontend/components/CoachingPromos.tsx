"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CloseIcon } from "./icons";

const DISMISS_KEY = "picklets-coaching-banner-dismissed";

export function CoachingBanner() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.localStorage.getItem(DISMISS_KEY) === "1") setVisible(false);
  }, []);

  function dismiss() {
    window.localStorage.setItem(DISMISS_KEY, "1");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="mb-10 flex items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-4 sm:gap-4 sm:px-6 sm:py-5">
      <Link href="/coaching" className="flex min-w-0 flex-1 items-center justify-between gap-4">
        <span className="min-w-0">
          <span className="block font-display text-2xl font-medium leading-tight tracking-tight text-ink">
            Looking for coaching?
          </span>
          <span className="mt-1 block text-sm leading-relaxed text-muted">
            Personal or small-group sessions. Tell us when you&apos;re free.
          </span>
        </span>
        <span className="shrink-0 text-sm font-medium text-forest">Enquire</span>
      </Link>
      <button
        type="button"
        onClick={dismiss}
        className="shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-canvas hover:text-ink"
        aria-label="Dismiss coaching banner"
      >
        <CloseIcon className="size-4" />
      </button>
    </div>
  );
}

export function CoachingSection() {
  return (
    <section className="mt-16 border-t border-line pt-12">
      <h2 className="font-display text-3xl font-medium leading-tight tracking-tight text-ink sm:text-4xl">
        Coaching
      </h2>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Personal or small-group pickleball coaching. Tell us a little about your game and when you&apos;re free.
      </p>
      <Link
        href="/coaching"
        className="mt-6 inline-flex h-12 items-center justify-center rounded-lg bg-forest px-6 text-[15px] font-medium text-paper transition-colors hover:bg-[#15281c]"
      >
        Enquire
      </Link>
    </section>
  );
}
