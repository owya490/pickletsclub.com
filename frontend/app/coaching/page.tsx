import type { Metadata } from "next";
import { CoachingEnquiryForm } from "@/components/CoachingEnquiryForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Coaching · Picklets Club",
  description: "Enquire about pickleball coaching with Picklets Club.",
};

export default function CoachingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-5 py-10 sm:px-8 sm:py-14">
        <div className="w-full max-w-md">
          <div className="text-center">
            <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink sm:text-[2.75rem]">
              Coaching
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Looking for personal or small-group pickleball coaching? Tell us a little about your game and
              preferred times — we&apos;ll get back to you with options.
            </p>
          </div>

          <div className="mt-10">
            <CoachingEnquiryForm />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
