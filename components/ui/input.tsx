import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-14 w-full min-w-0 rounded-full border border-white/15 bg-white/5 px-6 text-base text-bone",
        "placeholder:text-bone-dim/70 transition-colors duration-200",
        "hover:border-white/25 focus:border-signal focus:bg-white/[0.07] focus:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
