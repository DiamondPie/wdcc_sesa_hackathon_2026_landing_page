import type { Metadata } from "next";

import { LegalPage, LegalSection } from "@/components/site/legal-page";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Memloc handles your room map, your documents and your email address — offline by design.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      index="P"
      label="Privacy"
      title="What we hold, and where it lives."
      updated="August 2026"
    >
      <LegalSection heading="Your room map stays on your device">
        <p>
          Memloc scans surfaces so it can recognise where you placed things.
          That map is surface geometry, not footage of your home, and it is
          written to the device you scanned with.
        </p>
        <p>
          The app is designed to work with no network connection. There is no
          account to create and no sync service behind it, so there is no copy
          of your room on our side to lose, sell or hand over.
        </p>
      </LegalSection>

      <LegalSection heading="Your documents are yours">
        <p>
          The PDFs, screenshots and notes you anchor are stored locally
          alongside the map. We do not read them, index them or send them
          anywhere. Deleting the app removes them with it, so keep your own
          copies of anything you cannot lose.
        </p>
      </LegalSection>

      <LegalSection heading="The one thing we do collect">
        <p>
          If you hand us an email address through the early access form, we
          keep it for one purpose: telling you when there is a build to try.
          We will not sell it or pass it on. Reply to any message asking to be
          removed and we will delete the record.
        </p>
      </LegalSection>

      <LegalSection heading="This website">
        <p>
          This page is a static marketing site. It sets no advertising or
          analytics cookies. If that changes we will say so here before it
          ships, not after.
        </p>
      </LegalSection>

      <LegalSection heading="Asking us about any of this">
        <p>
          Write to{" "}
          <a
            href="mailto:hello@memloc.app"
            className="text-signal underline-offset-4 hover:underline"
          >
            hello@memloc.app
          </a>{" "}
          and a human on the team will answer.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
