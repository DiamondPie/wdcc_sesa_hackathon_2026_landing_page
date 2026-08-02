import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

/**
 * Buttons read as physical instrument controls: squared-off pills, a hard
 * offset shadow instead of a soft glow, and a press that actually travels.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[transform,background-color,color,box-shadow,border-color] duration-200 ease-[var(--ease-out-quint)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 select-none",
  {
    variants: {
      variant: {
        signal:
          "bg-signal text-white shadow-[0_0_0_0_var(--color-signal-dim)] hover:bg-signal-soft hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_var(--color-signal-dim)] active:translate-y-0 active:shadow-[0_0_0_0_var(--color-signal-dim)]",
        bone: "bg-bone text-ink hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_6px_0_0_var(--color-graphite)] active:translate-y-0 active:shadow-none",
        outline:
          "border border-white/20 text-bone hover:border-signal hover:text-signal hover:bg-signal/5",
        ghost: "text-bone-dim hover:text-bone hover:bg-white/5",
        link: "text-signal underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-9 px-4 text-sm rounded-full",
        default: "h-11 px-6 text-[0.95rem] rounded-full",
        lg: "h-14 px-8 text-base rounded-full",
        xl: "h-16 px-10 text-lg rounded-full",
        icon: "size-11 rounded-full",
      },
    },
    defaultVariants: {
      variant: "signal",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
