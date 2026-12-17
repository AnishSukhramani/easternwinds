import { Hero } from "@/components/Hero";
import { ScrollStatement } from "@/components/ScrollStatement";
import { Pillars } from "@/components/Pillars";
import { Verdicts } from "@/components/Verdicts";
import { Signals } from "@/components/Signals";
import { Crowds } from "@/components/Crowds";
import { Compare } from "@/components/Compare";
import { UseCases } from "@/components/UseCases";
import { Pricing } from "@/components/Pricing";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Faq } from "@/components/Faq";

export default function Home() {
  return (
    <main>
      <Hero />
      <ScrollStatement />
      <Pillars />
      <Verdicts />
      <Signals />
      <Crowds />
      <Compare />
      <UseCases />
      <Pricing />
      <WaitlistSection />
      <Faq />
    </main>
  );
}
