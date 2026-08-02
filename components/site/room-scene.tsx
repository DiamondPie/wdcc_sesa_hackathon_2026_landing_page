"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

import { cn } from "@/lib/utils";

/**
 * The product shot, drawn rather than photographed: a room seen through the
 * Memloc viewport, with documents anchored at real depths. The stage tilts
 * with the pointer so the scene reads as a camera looking into space.
 */

type Anchor = {
  id: string;
  /** Percentage position within the stage. */
  x: number;
  y: number;
  /** Depth in px — more negative sits further into the room. */
  z: number;
  rotateY: number;
  surface: string;
  kind: string;
  title: string;
  accent?: boolean;
};

const ANCHORS: Anchor[] = [
  {
    id: "rubric",
    x: 12,
    y: 20,
    z: -170,
    rotateY: 16,
    surface: "Wall · left",
    kind: "PDF",
    title: "Assignment 3 — rubric",
    accent: true,
  },
  {
    id: "lecture",
    x: 63,
    y: 13,
    z: -260,
    rotateY: -14,
    surface: "Wall · right",
    kind: "PNG",
    title: "Lecture 07 — slide 12",
  },
  {
    id: "reading",
    x: 46,
    y: 55,
    z: -40,
    rotateY: -4,
    surface: "Desk · centre",
    kind: "NOTE",
    title: "Reading list, week 6",
  },
];

export function RoomScene({ className }: { className?: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [11, -11]), {
    stiffness: 110,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [-7, 7]), {
    stiffness: 110,
    damping: 20,
  });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType === "touch") return;
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  }

  function handlePointerLeave() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "grain relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/12 bg-ink-2 sm:aspect-[16/11]",
        className,
      )}
    >
      {/* Depth glow: the far corner of the room */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, rgba(255,94,31,0.10) 0%, rgba(8,9,11,0) 55%), radial-gradient(90% 70% at 50% 100%, rgba(111,224,168,0.06) 0%, rgba(8,9,11,0) 60%)",
        }}
      />

      {/* 3D stage */}
      <div
        className="absolute inset-0"
        style={{ perspective: "1100px", perspectiveOrigin: "50% 42%" }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            transformStyle: "preserve-3d",
            rotateX: reduceMotion ? 0 : rotateX,
            rotateY: reduceMotion ? 0 : rotateY,
          }}
        >
          {/* Back wall */}
          <div
            aria-hidden
            className="floor-grid absolute left-1/2 top-1/2 h-[130%] w-[150%]"
            style={{
              transform: "translate3d(-50%, -50%, -420px)",
              maskImage:
                "radial-gradient(70% 60% at 50% 45%, #000 0%, transparent 78%)",
              WebkitMaskImage:
                "radial-gradient(70% 60% at 50% 45%, #000 0%, transparent 78%)",
              opacity: 0.55,
            }}
          />

          {/* Floor, tipped away from the camera */}
          <div
            aria-hidden
            className="floor-grid absolute bottom-0 left-1/2 h-[560px] w-[220%]"
            style={{
              transform: "translateX(-50%) rotateX(79deg)",
              transformOrigin: "50% 100%",
              maskImage:
                "linear-gradient(to top, #000 0%, rgba(0,0,0,0.5) 45%, transparent 85%)",
              WebkitMaskImage:
                "linear-gradient(to top, #000 0%, rgba(0,0,0,0.5) 45%, transparent 85%)",
            }}
          />

          {/* Desk slab */}
          <div
            aria-hidden
            className="absolute bottom-[14%] left-1/2 h-[240px] w-[74%] rounded-[3px] border border-white/12"
            style={{
              transform: "translateX(-50%) rotateX(76deg) translateZ(-60px)",
              transformOrigin: "50% 100%",
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.07), rgba(255,255,255,0.015))",
            }}
          />

          {/* Monitor standing on the desk */}
          <div
            aria-hidden
            className="absolute bottom-[32%] left-1/2 h-[120px] w-[210px] rounded-sm border border-white/15 bg-ink-3"
            style={{ transform: "translate3d(-50%, 0, -150px)" }}
          >
            <div className="absolute inset-[7px] rounded-[2px] bg-gradient-to-br from-white/[0.07] to-transparent" />
            <div className="absolute -bottom-4 left-1/2 h-4 w-10 -translate-x-1/2 bg-white/10" />
          </div>

          {ANCHORS.map((anchor) => (
            <AnchorCard key={anchor.id} anchor={anchor} />
          ))}
        </motion.div>
      </div>

      {/* Scan sweep */}
      <div
        aria-hidden
        className="animate-scan absolute inset-x-0 top-0 h-14"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(255,94,31,0.16), transparent)",
        }}
      />

      <ViewportHud />
    </div>
  );
}

function AnchorCard({ anchor }: { anchor: Anchor }) {
  return (
    <div
      className="group/anchor absolute w-[46%] max-w-[220px] sm:w-[38%]"
      style={{
        left: `${anchor.x}%`,
        top: `${anchor.y}%`,
        transform: `translateZ(${anchor.z}px) rotateY(${anchor.rotateY}deg)`,
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className={cn(
          "rounded-md border bg-ink/70 p-3 backdrop-blur-sm transition-all duration-500 ease-[var(--ease-out-quint)]",
          "group-hover/anchor:-translate-y-1 group-hover/anchor:border-signal",
          anchor.accent
            ? "border-signal/70 shadow-[0_0_28px_rgba(255,94,31,0.18)]"
            : "border-white/20",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="hud text-[0.5625rem] text-bone-dim">
            {anchor.surface}
          </span>
          <span
            className={cn(
              "hud rounded-sm px-1.5 py-0.5 text-[0.5rem]",
              anchor.accent
                ? "bg-signal text-white"
                : "bg-white/10 text-bone-dim",
            )}
          >
            {anchor.kind}
          </span>
        </div>
        <p className="mt-2 text-[0.8125rem] leading-snug text-bone">
          {anchor.title}
        </p>
      </div>

      {/* Leader line down to the anchor point on the surface */}
      <div className="relative mx-auto h-10 w-px bg-gradient-to-b from-signal/70 to-signal/0" />
      <div className="relative mx-auto size-2">
        <span className="animate-pulse-ring absolute inset-0 rounded-full border border-signal" />
        <span className="absolute inset-[3px] rounded-full bg-signal" />
      </div>
    </div>
  );
}

function ViewportHud() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
      {/* Corner brackets */}
      <span className="absolute left-4 top-4 size-5 border-l border-t border-white/30" />
      <span className="absolute right-4 top-4 size-5 border-r border-t border-white/30" />
      <span className="absolute bottom-4 left-4 size-5 border-b border-l border-white/30" />
      <span className="absolute bottom-4 right-4 size-5 border-b border-r border-white/30" />

      <div className="absolute left-8 top-5 flex items-center gap-2">
        <span className="animate-blink size-1.5 rounded-full bg-signal" />
        <span className="hud text-[0.5625rem] text-bone-dim">
          Tracking · room 01
        </span>
      </div>

      <div className="absolute bottom-5 left-8 hud text-[0.5625rem] text-bone-dim">
        3 anchors placed
      </div>

      <div className="absolute bottom-5 right-8 flex items-center gap-2">
        <span className="size-1.5 rounded-full bg-phosphor" />
        <span className="hud text-[0.5625rem] text-phosphor">Network off</span>
      </div>
    </div>
  );
}
