import Link from "next/link";

export function CoachingBanner() {
  return (
    <Link
      href="/coaching"
      className="block border-b border-line bg-olive-light transition-colors hover:bg-[#e4ead6]"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2.5 text-[13px] sm:px-8">
        <span className="text-ink">Looking for coaching? Personal or small-group sessions.</span>
        <span className="shrink-0 font-medium text-forest">Enquire</span>
      </div>
    </Link>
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
