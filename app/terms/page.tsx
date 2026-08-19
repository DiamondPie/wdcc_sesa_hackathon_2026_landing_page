import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms Memloc is offered under while it is a student hackathon project in active development.",
};

export default function TermsPage() {
  return (
    <LegalPage
      index="T"
      label="Terms"
      title="What you can expect from us."
      updated="August 2026"
    >
      <LegalSection heading="Memloc is early">
        <p>
          Memloc was built for the WDCC × SESA 2026 hackathon and is still in
          active development. Features will change, and some of them will
          break. Anything you anchor should also exist somewhere you control.
        </p>
      </LegalSection>

      <LegalSection heading="No warranty">
        <p>
          The software is provided as-is, without warranty of any kind. We
          cannot promise it will be available, accurate or free of defects, and
          we are not liable for work lost through using it.
        </p>
      </LegalSection>

      <LegalSection heading="Using it sensibly">
        <p>
          Do not use Memloc to store material you have no right to hold, and do
          not scan spaces you have no right to scan. Because the app runs
          locally, what you put in it is entirely your call — and entirely your
          responsibility.
        </p>
      </LegalSection>

      <LegalSection heading="Early access messages">
        <p>
          Joining the early access list means we may email you about builds and
          milestones. It does not entitle you to access, and you can ask to be
          removed at any time.
        </p>
      </LegalSection>

      <LegalSection heading="Changes to these terms">
        <p>
          We will update this page as the project grows up. Continuing to use
          Memloc after a change means you accept the current version. Questions
          go to{" "}
          <a
            href="mailto:hello@memloc.app"
            className="text-signal underline-offset-4 hover:underline"
          >
            hello@memloc.app
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
