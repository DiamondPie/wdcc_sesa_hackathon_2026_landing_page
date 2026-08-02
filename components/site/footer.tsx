import { Logo } from "@/components/site/logo";

// Placeholder until the team confirms a real inbox.
const CONTACT_EMAIL = "hello@memloc.app";

const COLUMNS = [
  {
    heading: "The product",
    links: [
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#why-it-works", label: "What you get" },
      { href: "/#faq", label: "Questions" },
      { href: "/#early-access", label: "Early access" },
    ],
  },
  {
    heading: "The argument",
    links: [
      { href: "/#the-trap", label: "The morning trap" },
      { href: "/#top", label: "Cognitive incline" },
      { href: "/#early-access", label: "Stop scrolling, start placing" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { href: `mailto:${CONTACT_EMAIL}`, label: CONTACT_EMAIL },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-ink-2">
      <div className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-bone-dim">
              Your world becomes your{" "}
              <span className="italic text-signal">memory palace.</span>
            </p>
            <span className="mt-7 inline-flex items-center gap-2 rounded-full border border-phosphor/30 bg-phosphor/[0.07] px-3.5 py-1.5">
              <span className="size-1.5 rounded-full bg-phosphor" />
              <span className="hud text-[0.625rem] text-phosphor">
                Offline by design
              </span>
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="grid gap-10 sm:grid-cols-3 lg:col-span-7"
          >
            {COLUMNS.map((column) => (
              <div key={column.heading}>
                <h2 className="hud text-bone-dim">{column.heading}</h2>
                <ul className="mt-5 flex flex-col gap-3.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="group inline-flex items-center gap-2 text-[0.9375rem] text-bone-dim transition-colors duration-200 hover:text-bone"
                      >
                        <span className="h-px w-0 bg-signal transition-all duration-300 ease-[var(--ease-out-quint)] group-hover:w-3" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div aria-hidden className="hairline mt-16 h-px" />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="hud text-bone-dim">
            © {new Date().getFullYear()} Memloc · Built for WDCC × SESA 2026
          </p>
          <p className="hud text-bone-dim">
            Theme: Cognitive Incline · Made offline, on purpose
          </p>
        </div>
      </div>
    </footer>
  );
}
