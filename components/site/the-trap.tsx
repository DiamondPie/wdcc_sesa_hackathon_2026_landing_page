import { SectionHeading } from "@/components/site/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/site/reveal";

/**
 * The problem, told in the deck's own voice. Deliberately the coldest section
 * on the page: blue-grey feed cards against the warm amber everywhere else.
 */

const FEED_ITEMS = [
  "You won't believe what happened next",
  "47 things nobody tells you about",
  "Someone is wrong, and it matters",
  "POV: it's 2am and you have a deadline",
  "This one trick changed my life",
  "Reply guy has entered the chat",
  "Watch until the end",
  "Day 4 of romanticising my routine",
  "Hot take that will get me cancelled",
  "The algorithm knows you better",
];

const LIES = [
  {
    index: "01",
    title: "The memory void",
    body: "You are having fun — but can you name the last three videos you watched? Retention collapses when consumption gets this fast.",
  },
  {
    index: "02",
    title: "The blocker fallacy",
    body: "You have downloaded a dozen app blockers. None of them held. Blockers address the tool, not the mindset, so you disable them or find a new platform.",
  },
  {
    index: "03",
    title: "The AI panic button",
    body: "Two hours gone, twenty minutes left. At that point AI stops enhancing your thinking and starts replacing it, purely to make the deadline.",
  },
];

export function TheTrap() {
  return (
    <section
      id="the-trap"
      className="relative border-t border-white/10 bg-ink-2 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <SectionHeading
              index="01"
              label="The morning trap"
              title={
                <>
                  Thirty minutes you will never get back
                  <span className="text-bone-dim"> — and cannot recall.</span>
                </>
              }
              lede="You wake up. The bed is warm, the world is quiet, and your hand reaches for the phone to check one message. That is the intention."
            />

            <Reveal delay={0.15}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
                The reality: half an hour later you have watched forty-seven
                videos, argued with a stranger, and scrolled past two hundred
                posts. You are not checking messages any more. You are
                doomscrolling —{" "}
                <strong className="font-medium text-bone">
                  because scrolling feels easier than starting.
                </strong>
              </p>
            </Reveal>

            <RevealGroup className="mt-14 flex flex-col" stagger={0.1}>
              {LIES.map((lie) => (
                <RevealItem key={lie.index}>
                  <div className="group flex gap-6 border-t border-white/10 py-7 transition-colors duration-300 hover:border-white/25">
                    <span className="hud pt-1.5 text-bone-dim transition-colors duration-300 group-hover:text-signal">
                      {lie.index}
                    </span>
                    <div>
                      <h3 className="font-display text-title text-bone">
                        {lie.title}
                      </h3>
                      <p className="mt-3 max-w-xl leading-relaxed text-bone-dim">
                        {lie.body}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1} className="lg:sticky lg:top-28">
              <FeedMock />
              <p className="mt-4 hud text-bone-dim">
                Fig. 01 — the feed does not end. That is the product.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeedMock() {
  return (
    <div className="relative h-[520px] overflow-hidden rounded-2xl border border-white/12 bg-ink">
      {/* Cold light — the phone in a dark room */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90% 60% at 50% 0%, rgba(96,131,255,0.10) 0%, rgba(8,9,11,0) 65%)",
        }}
      />

      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between border-b border-white/10 bg-ink/80 px-5 py-3.5 backdrop-blur">
        <span className="hud text-bone-dim">For you</span>
        <span className="hud text-bone-dim">
          07:0<span className="animate-blink">2</span> am
        </span>
      </div>

      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-full"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 8%, #000 22%, #000 68%, transparent 96%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 8%, #000 22%, #000 68%, transparent 96%)",
        }}
      >
        <div className="animate-marquee-y flex flex-col gap-3 px-5 pt-16 will-change-transform">
          {[...FEED_ITEMS, ...FEED_ITEMS].map((item, index) => (
            <article
              key={`${item}-${index}`}
              className="shrink-0 rounded-lg border border-white/[0.07] bg-white/[0.03] p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="size-6 rounded-full bg-white/10" />
                <span className="h-2 w-20 rounded-full bg-white/10" />
              </div>
              <p className="mt-3 text-sm leading-snug text-bone-dim/85">
                {item}
              </p>
              <div className="mt-3 h-20 rounded bg-white/[0.045]" />
            </article>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-ink/85 px-5 py-4 backdrop-blur">
        <p className="text-sm text-bone-dim">
          <span className="font-display text-2xl text-bone">0</span> of these
          will still be in your head tomorrow.
        </p>
      </div>
    </div>
  );
}
