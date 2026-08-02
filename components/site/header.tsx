"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#the-trap", label: "The trap" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#why-it-works", label: "Why it works" },
  { href: "#faq", label: "FAQ" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // Freeze the page behind the mobile overlay while it is open.
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || menuOpen
          ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <a
          href="#top"
          className="rounded-sm"
          aria-label="Memloc — back to top"
          onClick={() => setMenuOpen(false)}
        >
          <Logo />
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-9 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hud text-bone-dim transition-colors duration-200 hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            asChild
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a href="#early-access">Get early access</a>
          </Button>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="relative size-10 md:hidden"
          >
            <span
              className={cn(
                "absolute left-1/2 block h-px w-6 -translate-x-1/2 bg-bone transition-transform duration-300 ease-[var(--ease-out-quint)]",
                menuOpen ? "top-1/2 rotate-45" : "top-[38%]",
              )}
            />
            <span
              className={cn(
                "absolute left-1/2 block h-px w-6 -translate-x-1/2 bg-bone transition-transform duration-300 ease-[var(--ease-out-quint)]",
                menuOpen ? "top-1/2 -rotate-45" : "top-[58%]",
              )}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="overflow-hidden border-t border-white/10 bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile"
              className="flex flex-col gap-1 px-6 py-8"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: EASE,
                    delay: 0.05 + index * 0.05,
                  }}
                  className="font-display text-3xl text-bone transition-colors duration-200 hover:text-signal"
                >
                  {link.label}
                </motion.a>
              ))}
              <Button asChild size="lg" className="mt-6 w-full">
                <a href="#early-access" onClick={() => setMenuOpen(false)}>
                  Get early access
                </a>
              </Button>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
