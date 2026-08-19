"use client";

import { motion, type Variants } from "motion/react";

import { Button } from "@/components/ui/button";
import { RoomScene } from "@/components/site/room-scene";

const EASE = [0.22, 1, 0.36, 1] as const;

const lineVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.075, delayChildren: 0.15 } },
};

const wordVariants: Variants = {
  hidden: { y: "112%" },
  visible: { y: 0, transition: { duration: 0.95, ease: EASE } },
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/** A word that rises out of a clipping mask. */
function MaskWord({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    // The clip window has to clear the display face's 0.25em descender, or the
    // italic tails stay cut off once the rise settles.
    <span className="inline-block overflow-hidden pb-[0.22em] -mb-[0.22em] align-bottom">
      <motion.span className={`inline-block ${className ?? ""}`} variants={wordVariants}>
        {children}
      </motion.span>
    </span>
  );
}

const STATS = [
  { value: "0", label: "Network calls made" },
  { value: "0", label: "Infinite feeds to fall into" },
  { value: "100%", label: "Stays on your device" },
];

export function Hero() {
  return (
    <section
      id="top"
      className="grain relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pb-28"
    >
      {/* Room light bleeding in behind the type */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(80% 55% at 50% 0%, rgba(255,94,31,0.13) 0%, rgba(8,9,11,0) 60%)",
        }}
      />
      <div
        aria-hidden
        className="floor-grid absolute inset-x-0 top-0 -z-10 h-[420px] opacity-40"
        style={{
          maskImage: "linear-gradient(to bottom, #000, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
        }}
      />

      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div initial="hidden" animate="visible" variants={lineVariants}>
          <motion.div
            variants={fadeVariants}
            className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-phosphor/30 bg-phosphor/[0.07] px-3.5 py-1.5">
              <span className="size-1.5 rounded-full bg-phosphor" />
              <span className="hud text-[0.625rem] text-phosphor">
                Offline by design
              </span>
            </span>
            <span className="hud text-bone-dim">
              WDCC × SESA 2026 · Theme: Cognitive Incline
            </span>
          </motion.div>

          {/* H1 — the one on the page */}
          <h1 className="font-display text-hero max-w-[20ch]">
            <MaskWord>Your</MaskWord> <MaskWord>world</MaskWord>{" "}
            <MaskWord>becomes</MaskWord>
            <br />
            <MaskWord>your</MaskWord>{" "}
            <MaskWord className="italic text-signal">memory</MaskWord>{" "}
            <MaskWord className="italic text-signal">palace.</MaskWord>
          </h1>

          <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <motion.p
                variants={fadeVariants}
                className="max-w-xl text-lg leading-relaxed text-bone-dim sm:text-xl"
              >
                Memloc is an{" "}
                <strong className="font-medium text-bone">
                  offline augmented-reality note-taking system
                </strong>
                . Pin your PDFs, screenshots and notes onto the real surfaces
                around you — then walk to them instead of searching for them.
              </motion.p>

              <motion.div
                variants={fadeVariants}
                className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Button asChild size="lg">
                  <a href="#early-access">
                    Place your first anchor
                    <svg
                      viewBox="0 0 16 16"
                      className="size-4"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M2 8h11M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#how-it-works">See how placing works</a>
                </Button>
              </motion.div>

              {/* Proof: what the product is, not invented usage numbers */}
              <motion.dl
                variants={fadeVariants}
                className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-8"
              >
                {STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-4xl text-bone sm:text-5xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-2 text-[0.8125rem] leading-snug text-bone-dim">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <motion.div
              variants={fadeVariants}
              className="lg:col-span-7 lg:pl-6"
            >
              <RoomScene />
              <p className="mt-4 hud text-bone-dim">
                Live viewport · move your cursor to look around
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
