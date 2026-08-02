"use client";

import { motion } from "motion/react";

import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * The one bone-coloured section on the page. Flipping the tonal value here
 * marks this as the argument rather than the pitch, and gives the eye a rest
 * between two long dark stretches.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

type BarSpec = { label: string; note: string; fraction: number; tone: string };

const NOW: BarSpec[] = [
  {
    label: "Effort to start the work",
    note: "Steep",
    fraction: 0.9,
    tone: "bg-ink",
  },
  {
    label: "Effort to open the feed",
    note: "One thumb",
    fraction: 0.12,
    tone: "bg-signal",
  },
];

const WITH_MEMLOC: BarSpec[] = [
  {
    label: "Effort to start the work",
    note: "Look up",
    fraction: 0.28,
    tone: "bg-ink",
  },
  {
    label: "Effort to open the feed",
    note: "Leave the room",
    fraction: 0.78,
    tone: "bg-signal",
  },
];

const MOVES = [
  {
    title: "Kill the infinite scroll",
    body: "Offline AR has no feed to refill. Once your documents are placed, there is nothing left to look at.",
  },
  {
    title: "Force active recall",
    body: "You physically move to your data instead of consuming it in a stream. That movement is what solidifies the memory.",
  },
  {
    title: "Remove the AI panic",
    body: "With your sources in view you ask a model to sharpen point three, not to invent the whole essay at 2am.",
  },
];

function Bar({ spec, delay }: { spec: BarSpec; delay: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[0.9375rem] text-ink/70">{spec.label}</span>
        <span className="hud text-ink/45">{spec.note}</span>
      </div>
      <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
        <motion.div
          className={cn("h-full origin-left rounded-full", spec.tone)}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: spec.fraction }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.95, ease: EASE, delay }}
        />
      </div>
    </div>
  );
}

function Panel({
  caption,
  bars,
  highlight,
}: {
  caption: string;
  bars: BarSpec[];
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-7 sm:p-8",
        highlight
          ? "border-signal/50 bg-signal/[0.05]"
          : "border-ink/15 bg-ink/[0.02]",
      )}
    >
      <p
        className={cn(
          "hud",
          highlight ? "text-signal" : "text-ink/45",
        )}
      >
        {caption}
      </p>
      <div className="mt-7 flex flex-col gap-6">
        {bars.map((bar, index) => (
          <Bar key={bar.label} spec={bar} delay={0.15 + index * 0.12} />
        ))}
      </div>
    </div>
  );
}

export function Thesis() {
  return (
    <section className="relative bg-bone py-24 text-ink sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-center gap-4">
            <span className="hud text-signal">05</span>
            <span className="h-px w-10 bg-ink/25" aria-hidden />
            <span className="hud text-ink/50">The thesis</span>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <Reveal delay={0.06}>
              <h2 className="font-display text-display text-balance">
                We are not lazy.
                <br />
                We are{" "}
                <span className="italic text-signal">flatlining.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pt-3">
            <Reveal delay={0.12}>
              <p className="max-w-xl text-lg leading-relaxed text-ink/65">
                The theme is cognitive incline — fighting the decline. Here is
                the whole thesis in one sentence:{" "}
                <strong className="font-medium text-ink">
                  you scroll because starting costs more than scrolling.
                </strong>{" "}
                Every decision in Memloc moves one of those two bars.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <figure className="mt-14">
            <div className="grid gap-4 sm:grid-cols-2">
              <Panel caption="Right now" bars={NOW} />
              <Panel caption="With Memloc" bars={WITH_MEMLOC} highlight />
            </div>
            <figcaption className="mt-5 hud text-ink/45">
              Fig. 03 — a model of the trade, not measured data
            </figcaption>
          </figure>
        </Reveal>

        <RevealGroup
          className="mt-16 grid gap-8 border-t border-ink/15 pt-12 sm:grid-cols-3"
          stagger={0.1}
        >
          {MOVES.map((move) => (
            <RevealItem key={move.title}>
              <h3 className="font-display text-2xl">{move.title}</h3>
              <p className="mt-3 leading-relaxed text-ink/60">{move.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
