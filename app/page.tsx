import { MotionProvider } from "@/components/site/motion-provider";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TheTrap } from "@/components/site/the-trap";
import { HowItWorks } from "@/components/site/how-it-works";

export default function Home() {
  return (
    <MotionProvider>
      <Header />
      <main className="flex-1">
        <Hero />
        <TheTrap />
        <HowItWorks />
      </main>
    </MotionProvider>
  );
}
