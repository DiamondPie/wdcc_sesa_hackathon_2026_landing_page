import { cn } from "@/lib/utils";

/**
 * The Memloc mark: a survey pin whose head is a diamond anchor point.
 * Drawn inline so it inherits currentColor and needs no image request.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 26"
      fill="none"
      aria-hidden
      className={cn("size-6", className)}
    >
      <path
        d="M12 1.5 19.5 9.5 12 17.5 4.5 9.5 12 1.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="9.5" r="2.6" fill="var(--color-signal)" />
      <path
        d="M12 17.5V24.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8 24.5h8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "group inline-flex items-center gap-2.5 text-bone",
        className,
      )}
    >
      <LogoMark className="size-[26px] transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:rotate-[8deg]" />
      <span className="font-display text-2xl tracking-[-0.01em]">Memloc</span>
    </span>
  );
}
