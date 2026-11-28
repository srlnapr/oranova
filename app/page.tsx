import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ImpactCounter } from "@/components/ImpactCounter";
import { ProblemSection } from "@/components/ProblemSection";
import { HowItWorksContrast } from "@/components/HowItWorksContrast";
import { ValueProposition } from "@/components/ValueProposition";
import { ComparisonTable } from "@/components/ComparisonTable";
import { TraceSection } from "@/components/TraceSection";
import { AudienceTabs } from "@/components/AudienceTabs";
import { MethodologyTeaser } from "@/components/MethodologyTeaser";
import { FaqSection } from "@/components/FaqSection";
import { FooterCta } from "@/components/FooterCta";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col relative">
      {/* 1. Navbar (Sticky Glass) */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 2b. Trust Strip Standards & Ecosystem */}
      <TrustStrip />

      {/* 3. Impact Counter (Skenario Pilot 5 Gerai) */}
      <ImpactCounter />

      {/* 4. Masalah (3 Gino Glass Cards dengan Watermark Tipografi) */}
      <ProblemSection />

      {/* 5. Cara Kerja (High-Contrast Green Section dengan Interactive Calculator) */}
      <HowItWorksContrast />

      {/* 6. Value Proposition (Grid 2x2) */}
      <ValueProposition />

      {/* 7. Perbandingan (Bioplastik Singkong vs Oranova) */}
      <ComparisonTable />

      {/* 8. Lacak Kantong (Section Interaktif dengan Trace Chain) */}
      <TraceSection />

      {/* 9. Untuk Siapa (Audience Tabs) */}
      <AudienceTabs />

      {/* 10. Metodologi Teaser (Rumus Net Avoided CO2e) */}
      <MethodologyTeaser />

      {/* 11. FAQ (Accordion) */}
      <FaqSection />

      {/* 12. CTA Penutup + Footer */}
      <FooterCta />
    </main>
  );
}
