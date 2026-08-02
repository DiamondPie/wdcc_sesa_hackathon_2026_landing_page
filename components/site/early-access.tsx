"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/site/reveal";

/**
 * There is no waitlist backend yet, and a form that shows "you're on the
 * list!" without storing anything is a lie. If an endpoint is configured we
 * POST to it and report what actually happened; otherwise the submit hands
 * off to the team's inbox and says so.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT;
const CONTACT_EMAIL = "hello@memloc.app";

type Status = "idle" | "sending" | "sent" | "handoff" | "error";

const MICRO_BENEFITS = [
  "No account required",
  "Works with the connection off",
  "Your room map stays on your device",
];

export function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email) return;

    if (!ENDPOINT) {
      // No collection point wired up — hand the address to a real inbox.
      setStatus("handoff");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        "Memloc early access",
      )}&body=${encodeURIComponent(`Please add ${email} to the early access list.`)}`;
      return;
    }

    try {
      setStatus("sending");
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(response.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="early-access"
      className="grain relative overflow-hidden border-t border-white/10 py-28 sm:py-36"
    >
      {/* The room, lit from the floor up */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(90% 70% at 50% 100%, rgba(255,94,31,0.20) 0%, rgba(8,9,11,0) 62%)",
        }}
      />
      <div
        aria-hidden
        className="floor-grid absolute inset-x-0 bottom-0 -z-10 h-[340px] opacity-50"
        style={{
          maskImage: "linear-gradient(to top, #000, transparent)",
          WebkitMaskImage: "linear-gradient(to top, #000, transparent)",
        }}
      />

      <div className="mx-auto w-full max-w-4xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="hud text-signal">Last thing</p>
        </Reveal>

        <Reveal delay={0.06}>
          <h2 className="mt-7 font-display text-hero text-balance">
            Let&rsquo;s stop scrolling.
            <br />
            Let&rsquo;s{" "}
            <span className="italic text-signal">start placing.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
            We have a million apps built to help us spend time. Memloc is one
            built to help us keep it. Leave an address and we will tell you the
            moment there is something you can put in your room.
          </p>
        </Reveal>

        <Reveal delay={0.18}>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 flex w-full max-w-xl flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="early-access-email" className="sr-only">
              Email address
            </label>
            <Input
              id="early-access-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@university.ac.nz"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="sm:flex-1"
            />
            <Button type="submit" size="lg" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Get early access"}
            </Button>
          </form>
        </Reveal>

        <p aria-live="polite" className="mt-5 min-h-6 text-sm text-bone-dim">
          {status === "sent"
            ? "You're on the list. We'll be in touch."
            : null}
          {status === "handoff"
            ? `Opening your mail app — send the draft and we'll add you by hand.`
            : null}
          {status === "error"
            ? `That didn't go through. Email ${CONTACT_EMAIL} and we'll add you.`
            : null}
        </p>

        <Reveal delay={0.24}>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {MICRO_BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-2 text-sm text-bone-dim"
              >
                <span className="size-1.5 rounded-full bg-phosphor" />
                {benefit}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
