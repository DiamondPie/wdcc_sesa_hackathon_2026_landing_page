import { MotionProvider } from "@/components/site/motion-provider";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TheTrap } from "@/components/site/the-trap";
import { HowItWorks } from "@/components/site/how-it-works";
import { Benefits } from "@/components/site/benefits";
import { Comparison } from "@/components/site/comparison";
import { Thesis } from "@/components/site/thesis";
import { Confessions } from "@/components/site/confessions";
import { FAQ } from "@/components/site/faq";
import { EarlyAccess } from "@/components/site/early-access";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <TheTrap />
        <HowItWorks />
        <Benefits />
        <Comparison />
        <Thesis />
        <Confessions />
        <FAQ />
        <EarlyAccess />
      </main>
      <Footer />
    </MotionProvider>
  );
}
