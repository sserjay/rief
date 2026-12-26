import Hero from "@/features/landing/components/hero/hero";
import Features from "@/features/landing/components/features";
import Process from "@/features/landing/components/process";
import Services from "@/features/landing/components/services";
import Pricing from "@/features/landing/components/pricing";
import FAQ from "@/features/landing/components/faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Process />
      <Services />
      <Pricing />
      <FAQ />
    </>
  );
}
