import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * Deliberately not a clean sweep. Memloc loses the first row on purpose —
 * "we don't remove the option, we change the physics" is the whole argument,
 * and a table where one column wins everything reads as marketing.
 */

type Mark = "yes" | "no" | "part";

const COLUMNS = ["App blockers", "Focus modes", "Just ask AI", "Memloc"];

const ROWS: { label: string; marks: [Mark, Mark, Mark, Mark] }[] = [
  {
    label: "Removes the option to scroll",
    marks: ["yes", "yes", "no", "no"],
  },
  {
    label: "Removes the reason to scroll",
    marks: ["no", "no", "no", "yes"],
  },
  {
    label: "Survives you switching it off",
    marks: ["no", "no", "part", "yes"],
  },
  {
    label: "Works with no connection",
    marks: ["no", "yes", "no", "yes"],
  },
  {
    label: "Leaves you with recall you keep",
    marks: ["no", "no", "no", "yes"],
  },
  {
    label: "Keeps you the author of the work",
    marks: ["yes", "yes", "no", "yes"],
  },
];

function MarkCell({ mark }: { mark: Mark }) {
  if (mark === "yes") {
    return (
      <svg viewBox="0 0 20 20" className="mx-auto size-5 text-signal" aria-hidden>
        <path
          d="M4 10.5l4 4 8-9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (mark === "part") {
    return (
      <svg viewBox="0 0 20 20" className="mx-auto size-5 text-bone-dim" aria-hidden>
        <circle cx="10" cy="10" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 5a5 5 0 0 1 0 10z" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" className="mx-auto size-5 text-bone-dim/40" aria-hidden>
      <path d="M5 10h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

const MARK_LABEL: Record<Mark, string> = {
  yes: "Yes",
  no: "No",
  part: "Partly",
};

export function Comparison() {
  return (
    <section className="relative border-t border-white/10 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <SectionHeading
          index="04"
          label="The difference"
          title={
            <>
              Blockers remove the option.{" "}
              <span className="italic text-signal">
                We remove the reason.
              </span>
            </>
          }
          lede="Blockers fail because the desire to procrastinate outlives the restriction. So we left the option alone and changed what it costs you."
        />

        <Reveal delay={0.1}>
          <figure className="mt-16">
            {/* `relative` matters: the sr-only cells are absolutely
                positioned, and without a containing block here they resolve
                against the section and push the page width out. */}
            <div className="relative overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <caption className="sr-only">
                  How Memloc compares with app blockers, focus modes and
                  reaching for AI
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="w-[38%] pb-5" />
                    {COLUMNS.map((column) => {
                      const isUs = column === "Memloc";
                      return (
                        <th
                          key={column}
                          scope="col"
                          className={cn(
                            "px-4 pb-5 text-center align-bottom",
                            isUs && "relative",
                          )}
                        >
                          <span
                            className={cn(
                              "hud",
                              isUs ? "text-signal" : "text-bone-dim",
                            )}
                          >
                            {column}
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row) => (
                    <tr key={row.label} className="group">
                      <th
                        scope="row"
                        className="border-t border-white/10 py-5 pr-6 text-[1.0625rem] font-normal text-bone"
                      >
                        {row.label}
                      </th>
                      {row.marks.map((mark, index) => {
                        const isUs = index === COLUMNS.length - 1;
                        return (
                          <td
                            key={COLUMNS[index]}
                            className={cn(
                              "border-t border-white/10 px-4 py-5 text-center",
                              isUs && "bg-signal/[0.06]",
                            )}
                          >
                            <MarkCell mark={mark} />
                            <span className="sr-only">
                              {COLUMNS[index]}: {MARK_LABEL[mark]}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figcaption className="mt-6 hud text-bone-dim">
              Fig. 02 — yes, we lose the first row. That one is the point.
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={0.15}>
          <blockquote className="mt-16 max-w-4xl border-l-2 border-signal pl-8">
            <p className="font-display text-title text-balance">
              To doomscroll, you have to leave the app. The moment you leave,
              you leave your work anchored to your real desk — so scrolling
              becomes a{" "}
              <span className="italic text-signal">
                physical exile from your own room.
              </span>
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
