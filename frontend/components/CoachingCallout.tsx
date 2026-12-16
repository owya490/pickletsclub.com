import Link from "next/link";

export function CoachingCallout() {
  return (
    <section className="mb-12 flex flex-col gap-5 rounded-2xl border border-line bg-paper px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-8">
      <div className="min-w-0">
        <p className="text-[13px] font-semibold uppercase tracking-wider text-muted">Coaching</p>
        <h2 className="mt-2 font-display text-[1.75rem] font-medium leading-tight tracking-tight text-ink">
          Looking for coaching?
        </h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          Personal or small-group sessions. Tell us a little about your game and when you&apos;re free.
        </p>
      </div>
      <Link
        href="/coaching"
        className="inline-flex h-12 shrink-0 items-center justify-center rounded-lg bg-forest px-6 text-[15px] font-medium text-paper transition-colors hover:bg-[#15281c]"
      >
        Enquire
      </Link>
    </section>
  );
}
