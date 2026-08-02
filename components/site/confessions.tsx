"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * This is the social-proof slot, and Memloc has no customers yet. Rather than
 * invent named five-star reviews, the section asks visitors to recognise
 * themselves — self-identification does the same conversion work honestly.
 * Swap in real quotes once the pilot cohort has used it.
 */

const CONFESSIONS = [
  "I have screenshots of the assignment brief in three different chats and I cannot find a single one of them.",
  "I opened my laptop to write the essay and closed it forty minutes later having written nothing.",
  "I have installed four focus apps this year. I know the disable code for all four.",
  "I can describe the video I watched last night in detail. I cannot tell you one thing it taught me.",
  "My reading list is fourteen folders deep. I have never opened the same file twice.",
  "I asked a model to write the introduction because there were twenty minutes left — not because it was better.",
];

const VERDICTS: { min: number; text: string }[] = [
  { min: 5, text: "You are exactly the person this was built for." },
  { min: 3, text: "That is a normal Tuesday. It is also fixable." },
  { min: 1, text: "That is the friction. It compounds daily." },
  { min: 0, text: "Tick the ones you recognise." },
];

export function Confessions() {
  const [ticked, setTicked] = useState<number[]>([]);

  function toggle(index: number) {
    setTicked((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index],
    );
  }

  const count = ticked.length;
  const verdict = VERDICTS.find((entry) => count >= entry.min)!.text;

  return (
    <section className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            index="06"
            label="The confession wall"
            title={
              <>
                Tick the ones you{" "}
                <span className="italic text-signal">recognise.</span>
              </>
            }
            lede="We would rather show you the problem than have a stranger tell you about it. Every line below came out of the same thirty minutes."
            className="lg:max-w-3xl"
          />

          <Reveal delay={0.15}>
            <div
              aria-live="polite"
              className="min-w-[15rem] rounded-2xl border border-white/12 bg-ink-2 p-6"
            >
              <p className="font-display text-5xl">
                <span className="text-signal">{count}</span>
                <span className="text-bone-dim"> / {CONFESSIONS.length}</span>
              </p>
              <p className="mt-3 text-sm leading-snug text-bone-dim">
                {verdict}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="mt-16 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {CONFESSIONS.map((confession, index) => {
              const isTicked = ticked.includes(index);
              return (
                <li key={confession} className="mb-4 break-inside-avoid">
                  <button
                    type="button"
                    aria-pressed={isTicked}
                    onClick={() => toggle(index)}
                    className={cn(
                      "group flex w-full gap-4 rounded-2xl border p-6 text-left transition-all duration-300 ease-[var(--ease-out-quint)]",
                      isTicked
                        ? "border-signal/60 bg-signal/[0.07]"
                        : "border-white/12 bg-white/[0.02] hover:-translate-y-0.5 hover:border-white/25",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-300",
                        isTicked
                          ? "border-signal bg-signal"
                          : "border-white/30 group-hover:border-white/50",
                      )}
                    >
                      <AnimatePresence>
                        {isTicked ? (
                          <motion.svg
                            key="check"
                            viewBox="0 0 16 16"
                            className="size-3.5 text-white"
                            initial={{ scale: 0.4, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.4, opacity: 0 }}
                            transition={{
                              type: "spring",
                              bounce: 0.35,
                              visualDuration: 0.25,
                            }}
                          >
                            <path
                              d="M3.5 8.5l3 3 6-7"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </motion.svg>
                        ) : null}
                      </AnimatePresence>
                    </span>
                    <span
                      className={cn(
                        "text-[1.0625rem] leading-relaxed transition-colors duration-300",
                        isTicked ? "text-bone" : "text-bone-dim",
                      )}
                    >
                      {confession}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-bone-dim">
            None of that is a discipline problem. It is a{" "}
            <strong className="font-medium text-bone">retrieval problem</strong>
            , and retrieval is a thing you can design for.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
