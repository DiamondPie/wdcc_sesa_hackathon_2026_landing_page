import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

/** HUD-style section marker: an index, a rule, and a label. */
export function SectionLabel({
  index,
  children,
  className,
}: {
  index: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-4 text-bone-dim", className)}>
      <span className="hud text-signal">{index}</span>
      <span className="h-px w-10 bg-white/20" aria-hidden />
      <span className="hud">{children}</span>
    </div>
  );
}

export function SectionHeading({
  index,
  label,
  title,
  lede,
  align = "left",
  className,
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      <Reveal>
        <SectionLabel index={index}>{label}</SectionLabel>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="font-display text-display max-w-4xl text-balance">
          {title}
        </h2>
      </Reveal>
      {lede ? (
        <Reveal delay={0.12}>
          <p
            className={cn(
              "max-w-2xl text-lg leading-relaxed text-bone-dim",
              align === "center" && "mx-auto",
            )}
          >
            {lede}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
