import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { CitrusStorySection } from "@/components/CitrusStorySection";
import { HowItWorksContrast } from "@/components/HowItWorksContrast";
import { ImpactCalculator } from "@/components/ImpactCalculator";
import { TraceSection } from "@/components/TraceSection";
import { AudienceTabs } from "@/components/AudienceTabs";
import { FooterCta } from "@/components/FooterCta";
import { ScrollReveal } from "@/components/ScrollMotion";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col relative">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Trust Strip */}
      <TrustStrip />

      {/* 4. Visual Origin & Product Showcase (ScrollReveal + Parallax di dalamnya) */}
      <CitrusStorySection />

      {/* 5. Alur Kerja Ringkas + Simulator */}
      <ScrollReveal direction="up">
        <HowItWorksContrast />
      </ScrollReveal>

      {/* 6. Kalkulator Emisi Interaktif */}
      <ScrollReveal direction="up">
        <ImpactCalculator />
      </ScrollReveal>

      {/* 7. Demo Lacak QR Kantong */}
      <ScrollReveal direction="up">
        <TraceSection />
      </ScrollReveal>

      {/* 8. Untuk Siapa (3 Pemangku Kepentingan) */}
      <ScrollReveal direction="up">
        <AudienceTabs />
      </ScrollReveal>

      {/* 9. High-Conversion CTA & Footer */}
      <ScrollReveal direction="scale">
        <FooterCta />
      </ScrollReveal>
    </main>
  );
}
