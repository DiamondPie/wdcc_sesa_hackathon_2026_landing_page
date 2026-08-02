"use client";

import { motion } from "motion/react";

import { SectionHeading } from "@/components/site/section-heading";
import { RevealGroup, RevealItem } from "@/components/site/reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Shared props for the self-drawing strokes in each diagram. */
const draw = {
  initial: { pathLength: 0, opacity: 0 },
  whileInView: { pathLength: 1, opacity: 1 },
  viewport: { once: true, amount: 0.6 },
} as const;

const STEPS = [
  {
    index: "01",
    title: "Scan the room",
    body: "Point your camera at the space you actually work in. Memloc builds a private map of the surfaces around you — the desk, the wall, the back of your monitor. Geometry, not footage.",
    diagram: <ScanDiagram />,
    offset: "lg:mt-0",
  },
  {
    index: "02",
    title: "Place what matters",
    body: "Drag a PDF, a screenshot or a note onto a real surface and let go. It stays there. The rubric lives on the wall above your desk; the reading list lives on the desk itself.",
    diagram: <PlaceDiagram />,
    offset: "lg:mt-12",
  },
  {
    index: "03",
    title: "Walk back to it",
    body: "You stop remembering filenames and start remembering places. Look up, and the assignment is hanging where you left it. The walk is not overhead — the walk is what makes it stick.",
    diagram: <RecallDiagram />,
    offset: "lg:mt-24",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-t border-white/10 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="02"
          label="The method"
          title={
            <>
              Scan. Place.{" "}
              <span className="italic text-signal">Walk back.</span>
            </>
          }
          lede="Three moves, and not one of them is a search box. This is the whole product."
        />

        <RevealGroup
          className="mt-16 grid gap-10 lg:grid-cols-3 lg:gap-8"
          stagger={0.12}
        >
          {STEPS.map((step) => (
            <RevealItem key={step.index} className={step.offset}>
              <article className="group h-full rounded-2xl border border-white/12 bg-ink-2 p-7 transition-colors duration-500 hover:border-signal/40">
                <div className="overflow-hidden rounded-lg border border-white/10 bg-ink">
                  {step.diagram}
                </div>
                <div className="mt-7 flex items-center gap-3">
                  <span className="hud text-signal">{step.index}</span>
                  <span className="h-px flex-1 bg-white/12" />
                </div>
                <h3 className="mt-4 font-display text-title">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-bone-dim">
                  {step.body}
                </p>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/** Two walls meeting in a corner, being meshed by a scanning pass. */
function ScanDiagram() {
  return (
    <svg viewBox="0 0 240 150" className="h-auto w-full" role="img"
      aria-label="A room corner being scanned into a surface mesh">
      <g stroke="currentColor" className="text-white/25" fill="none" strokeWidth="1">
        {/* Left wall */}
        <motion.path {...draw} d="M8 18 L120 48 L120 116 L8 140 Z"
          transition={{ duration: 1.1, ease: EASE }} />
        {/* Right wall */}
        <motion.path {...draw} d="M232 18 L120 48 L120 116 L232 140 Z"
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }} />
        {/* Mesh */}
        <motion.path {...draw}
          d="M8 18 L120 116 M8 140 L120 48 M232 18 L120 116 M232 140 L120 48 M64 33 L64 128 M176 33 L176 128"
          className="text-white/10"
          transition={{ duration: 1.4, ease: EASE, delay: 0.4 }} />
      </g>
      {/* Scan pass */}
      <motion.rect
        x="0" width="240" height="26" fill="url(#scanGrad)"
        initial={{ y: -26 }}
        whileInView={{ y: 150 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.5 }}
      />
      <defs>
        <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff5e1f" stopOpacity="0" />
          <stop offset="50%" stopColor="#ff5e1f" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#ff5e1f" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** A document arcing down onto a surface and pinning itself there. */
function PlaceDiagram() {
  return (
    <svg viewBox="0 0 240 150" className="h-auto w-full" role="img"
      aria-label="A document dropping onto a surface and anchoring">
      {/* Surface */}
      <motion.path {...draw} d="M24 118 L216 118" stroke="currentColor"
        className="text-white/25" strokeWidth="1"
        transition={{ duration: 0.7, ease: EASE }} />
      <motion.path {...draw} d="M40 130 L200 130" stroke="currentColor"
        className="text-white/12" strokeWidth="1"
        transition={{ duration: 0.7, ease: EASE, delay: 0.1 }} />

      {/* Trajectory */}
      <motion.path {...draw} d="M56 34 Q104 40 138 108" stroke="#ff5e1f"
        strokeWidth="1" strokeDasharray="3 4" fill="none"
        transition={{ duration: 1, ease: EASE, delay: 0.3 }} />

      {/* The document */}
      <motion.g
        initial={{ opacity: 0, y: -14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <rect x="26" y="16" width="60" height="40" rx="3"
          className="fill-white/[0.06] stroke-white/30" strokeWidth="1" />
        <path d="M34 28h30M34 36h44M34 44h24" stroke="currentColor"
          className="text-white/25" strokeWidth="1" strokeLinecap="round" />
      </motion.g>

      {/* Anchor point */}
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: EASE, delay: 1.15 }}
        style={{ transformOrigin: "138px 118px" }}
      >
        <circle cx="138" cy="118" r="11" fill="none" stroke="#ff5e1f"
          strokeWidth="1" opacity="0.5" />
        <circle cx="138" cy="118" r="4" fill="#ff5e1f" />
      </motion.g>
    </svg>
  );
}

/** A floor plan: you, and the path back to where you left something. */
function RecallDiagram() {
  return (
    <svg viewBox="0 0 240 150" className="h-auto w-full" role="img"
      aria-label="A floor plan with a path leading back to an anchored document">
      {/* Room outline */}
      <motion.path {...draw} d="M22 20 H218 V130 H22 Z" stroke="currentColor"
        className="text-white/22" strokeWidth="1" fill="none"
        transition={{ duration: 1.1, ease: EASE }} />
      {/* Desk */}
      <motion.path {...draw} d="M150 30 H206 V62 H150 Z" stroke="currentColor"
        className="text-white/15" strokeWidth="1" fill="none"
        transition={{ duration: 0.7, ease: EASE, delay: 0.3 }} />

      {/* Walking path */}
      <motion.path {...draw} d="M56 112 Q60 74 110 66 T178 50" stroke="#ff5e1f"
        strokeWidth="1.2" strokeDasharray="4 5" fill="none"
        transition={{ duration: 1.3, ease: EASE, delay: 0.45 }} />

      {/* You */}
      <motion.g initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4, ease: EASE, delay: 0.3 }}>
        <circle cx="56" cy="112" r="5" className="fill-bone" />
        <text x="56" y="132" textAnchor="middle"
          className="fill-white/40 font-mono" fontSize="9">YOU</text>
      </motion.g>

      {/* The anchor */}
      <motion.g initial={{ opacity: 0, scale: 0.4 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: EASE, delay: 1.4 }}
        style={{ transformOrigin: "178px 50px" }}>
        <circle cx="178" cy="50" r="12" fill="none" stroke="#ff5e1f"
          strokeWidth="1" opacity="0.45" />
        <circle cx="178" cy="50" r="4.5" fill="#ff5e1f" />
      </motion.g>
    </svg>
  );
}
