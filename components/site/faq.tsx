import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionLabel } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";

const FAQS = [
  {
    q: "Is this just another app blocker?",
    a: "No. Blockers remove the option, and you have usually disabled them by Friday, because they never touched the reason you wanted to scroll. Memloc leaves the option alone and moves your work into the room instead — so opening a feed now means turning away from the thing you were doing.",
  },
  {
    q: "Does it really work with no internet?",
    a: "Yes. Scanning, placing and recall all run on the device. There is no account to create, nothing to sync and no feed to refill, which is also why there is nothing here to pull you sideways while you work.",
  },
  {
    q: "What hardware do I need?",
    a: "A phone camera is enough to place anchors and walk back to them. If you already have AR glasses, the same room map carries over — the glasses make it hands-free rather than making it possible.",
  },
  {
    q: "Is Memloc recording my room?",
    a: "It keeps the surface geometry it needs to recognise where things are, not footage of your space. Because the system is offline by design, that map has nowhere to go: it stays on the device.",
  },
  {
    q: "What happens when I rearrange my desk?",
    a: "Re-scan the surfaces that moved and drag the affected anchors to their new home. Anchors are editable, not baked into the first scan — a room you never rearrange is not a room anyone actually works in.",
  },
  {
    q: "How is this different from Notion, Drive or a folder?",
    a: "Those ask you to remember what a thing was called, months after you named it at 1am. Memloc asks you to remember where you put it, which is the thing human memory is genuinely good at — and it collapses search time to the length of a glance.",
  },
  {
    q: "Does it replace AI tools?",
    a: "No, it changes what you bring to them. When your sources are already in front of you, the request stops being “write this essay” and becomes “summarise point three of the document on my desk”. You stay the author, and the model stays a tool.",
  },
  {
    q: "Who is this actually for?",
    a: "Students, knowledge workers and creators who are not lazy but are overwhelmed — the people with screenshots of the brief in three chats, PDFs across fourteen folders, and no path from having the resource to using it.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="relative border-t border-white/10 bg-ink-2 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionLabel index="07">Questions</SectionLabel>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-6 font-display text-display text-balance">
                  The obvious{" "}
                  <span className="italic text-signal">objections.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-6 max-w-sm leading-relaxed text-bone-dim">
                  Asked in roughly the order people ask them. If yours is not
                  here, it is probably the one we most want to hear.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <Accordion type="single" collapsible defaultValue="faq-0">
                {FAQS.map((faq, index) => (
                  <AccordionItem key={faq.q} value={`faq-${index}`}>
                    <AccordionTrigger>{faq.q}</AccordionTrigger>
                    <AccordionContent>{faq.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
