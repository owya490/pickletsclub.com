"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/coaching", label: "Coaching" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Image
            src="/picklets-logo.jpg"
            alt="Picklets Club logo"
            width={44}
            height={44}
            className="size-11 rounded-full border border-line"
            priority
          />
          <div className="leading-tight">
            <p className="text-[15px] font-semibold tracking-tight text-ink">Picklets Club</p>
            <p className="mt-0.5 text-[13px] text-muted">Pickleball · Sydney</p>
          </div>
        </Link>

        <nav aria-label="Primary" className="ml-auto flex items-center gap-1 sm:gap-2">
          {NAV.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-2.5 py-1.5 text-[13px] font-medium transition-colors sm:px-3 ${
                  active ? "bg-olive-light text-forest" : "text-muted hover:bg-canvas hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
