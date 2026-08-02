import type { ReactNode } from "react";

import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SectionLabel } from "@/components/site/section-heading";

/**
 * Shared shell for /privacy and /terms. The copy in both is a plain-language
 * draft written from the product's offline-by-design stance — it has not been
 * through legal review, and the notice below says so rather than implying
 * otherwise.
 */
export function LegalPage({
  index,
  label,
  title,
  updated,
  children,
}: {
  index: string;
  label: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="flex-1 pt-36 pb-24 sm:pt-44">
        <div className="mx-auto w-full max-w-3xl px-6 lg:px-10">
          <SectionLabel index={index}>{label}</SectionLabel>
          <h1 className="mt-6 font-display text-display">{title}</h1>
          <p className="mt-4 hud text-bone-dim">Last updated {updated}</p>

          <div className="mt-10 rounded-2xl border border-signal/40 bg-signal/[0.06] p-6">
            <p className="text-[0.9375rem] leading-relaxed text-bone-dim">
              <strong className="font-medium text-bone">Draft notice.</strong>{" "}
              Memloc is a student hackathon project. This page describes what
              we intend to do in plain language, and has not been reviewed by a
              lawyer. Treat it as a statement of intent, not a contract.
            </p>
          </div>

          <div className="mt-12 flex flex-col gap-10">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h2 className="font-display text-title">{heading}</h2>
      <div className="mt-4 flex flex-col gap-4 leading-relaxed text-bone-dim">
        {children}
      </div>
    </section>
  );
}
