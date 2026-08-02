import type { ReactNode } from "react";

import { SectionHeading } from "@/components/site/section-heading";
import { RevealGroup, RevealItem } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * The three pillars from the deck plus the two positions that follow from
 * them. Laid out as a 4/2 — 2/4 bento so no two rows read the same way.
 */

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Quiet: brackets around nothing. */
function IconQuiet() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M9 5H5v4M23 5h4v4M9 27H5v-4M23 27h4v-4" {...STROKE} />
      <path d="M12 16h8" {...STROKE} opacity="0.5" />
    </svg>
  );
}

/** Map: a plan with pins dropped on it. */
function IconMap() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M4 7l8-3 8 3 8-3v21l-8 3-8-3-8 3V7z" {...STROKE} />
      <path d="M12 4v21M20 7v21" {...STROKE} opacity="0.4" />
      <circle cx="16" cy="13" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Anchor: the Memloc diamond with recall rings. */
function IconAnchor() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M16 5l7 7-7 7-7-7 7-7z" {...STROKE} />
      <circle cx="16" cy="12" r="2.4" fill="currentColor" />
      <path d="M16 19v8M11 27h10" {...STROKE} opacity="0.55" />
    </svg>
  );
}

/** Offline: signal arcs, cut. */
function IconOffline() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M6 14a14 14 0 0 1 20 0" {...STROKE} opacity="0.35" />
      <path d="M10 19a8.5 8.5 0 0 1 12 0" {...STROKE} opacity="0.6" />
      <circle cx="16" cy="24" r="1.8" fill="currentColor" />
      <path d="M5 27L27 5" {...STROKE} />
    </svg>
  );
}

/** Authorship: a nib over a document. */
function IconAuthor() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
      <path d="M7 4h13l5 5v12" {...STROKE} />
      <path d="M7 4v24h9" {...STROKE} />
      <path d="M12 11h7M12 16h5" {...STROKE} opacity="0.5" />
      <path d="M27 17l-9 9-4 1 1-4 9-9 3 3z" {...STROKE} />
    </svg>
  );
}

type Benefit = {
  icon: ReactNode;
  title: string;
  body: string;
  span: string;
  featured?: boolean;
};

const BENEFITS: Benefit[] = [
  {
    icon: <IconQuiet />,
    title: "A distraction-free learning space",
    body: "Memloc works offline to create a focused environment free of digital interruption. There is no feed in here, because there is no connection to feed it. Nothing arrives while you work.",
    span: "lg:col-span-4",
    featured: true,
  },
  {
    icon: <IconMap />,
    title: "A physical knowledge map",
    body: "Bring notes, documents and ideas into the places where you actually learn. Your room becomes the index.",
    span: "lg:col-span-2",
  },
  {
    icon: <IconOffline />,
    title: "No algorithm. No internet.",
    body: "Nothing to sync, recommend or sign into. Just you, your camera and your data.",
    span: "lg:col-span-2",
  },
  {
    icon: <IconAnchor />,
    title: "Spatial memory anchors",
    body: "Locations become retrieval cues. People are far better at remembering where something is than what it was called — Memloc builds on that instead of fighting it. Walking to the corner of your room is a query.",
    span: "lg:col-span-4",
    featured: true,
  },
  {
    icon: <IconAuthor />,
    title: "AI you aim, not AI that answers for you",
    body: "When your sources are visible you stop asking a model to write the thing from scratch. You ask it about the document on your desk instead — and you stay the author of the work.",
    span: "lg:col-span-6",
  },
];

export function Benefits() {
  return (
    <section
      id="why-it-works"
      className="relative border-t border-white/10 bg-ink-2 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="03"
          label="What you get"
          title={
            <>
              Not a blocker. Not a timer.{" "}
              <span className="italic text-signal">A place.</span>
            </>
          }
          lede="Five things that follow from putting your documents in the room instead of in a folder."
        />

        <RevealGroup
          className="mt-16 grid gap-4 lg:grid-cols-6"
          stagger={0.08}
        >
          {BENEFITS.map((benefit) => (
            <RevealItem key={benefit.title} className={benefit.span}>
              <article
                className={cn(
                  "group relative h-full overflow-hidden rounded-2xl border border-white/12 p-8 transition-colors duration-500 hover:border-signal/45",
                  benefit.featured
                    ? "bg-gradient-to-br from-white/[0.055] to-transparent"
                    : "bg-white/[0.02]",
                )}
              >
                {/* Amber wash that warms on hover */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-16 -top-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "rgba(255,94,31,0.18)" }}
                />
                <div className="relative text-signal">{benefit.icon}</div>
                <h3
                  className={cn(
                    "relative mt-6 font-display",
                    benefit.featured ? "text-title" : "text-2xl",
                  )}
                >
                  {benefit.title}
                </h3>
                <p className="relative mt-3 max-w-2xl leading-relaxed text-bone-dim">
                  {benefit.body}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
