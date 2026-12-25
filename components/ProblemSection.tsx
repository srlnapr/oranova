import React from "react";
import { AlertCircle, ArrowRight } from "lucide-react";
import { SparkleIcon, DecorativeHills } from "./DecorativeHills";

export function ProblemSection() {
  const problems = [
    {
      step: "01",
      badge: "Regulasi Ritel",
      title: "Plastik Sekali Pakai Makin Dibatasi",
      body: "Ritel modern didorong beralih dari kantong kresek berbasis fosil. Namun, alternatif bioplastik berbasis tanaman pangan yang ada di pasaran saat ini mahal dan bersaing langsung dengan rantai pasok bahan pangan.",
      accentColor: "text-[#F2A65A]",
      tag: "Biaya Tinggi & Etika Pangan",
    },
    {
      step: "02",
      badge: "Limbah Terbuang",
      title: "Kulit Jeruk Membusuk di TPA Jadi Metana",
      body: "Penjual es jeruk peras dan kedai jus membuang puluhan kilogram kulit setiap hari. Di tempat pembuangan akhir (TPA) terbuka, limbah basah ini terdekomposisi anaerobik menghasilkan gas metana (GWP 27x lebih berbahaya dari CO2).",
      accentColor: "text-[#2F5D3A]",
      tag: "Emisi CH4 Terbengkalai",
    },
    {
      step: "03",
      badge: "Tuntutan Kepatuhan",
      title: "Mulai 1 Jan 2027: Emisi Scope 3 Wajib Diungkap",
      body: "Penerapan standar PSPK 1 & PSPK 2 menuntut korporasi ritel melaporkan emisi gas rumah kaca yang terukur dari seluruh rantai pasok (Scope 3). Kantong plastik konvensional tidak membawa data kepatuhan apa pun.",
      accentColor: "text-[#1F2A37]",
      tag: "Risiko Audit & Sanksi",
    },
  ];

  return (
    <section id="masalah" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (Centered, sentence case, Gino typography) */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow-pill mb-4">
            <AlertCircle className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Krisis Ekologis & Kepatuhan</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight leading-tight">
            Dua masalah limbah,{" "}
            <span className="font-semibold text-[#2F5D3A]">satu tantangan pelaporan</span> iklim.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5B6B7A]">
            Ritel menghadapi tekanan ganda: memangkas limbah plastik sekaligus menyusun
            pengungkapan emisi Scope 3 yang bebas greenwashing.
          </p>
        </div>

        {/* 3 Gino Glass Cards with Watermark Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {problems.map((p, idx) => (
            <div
              key={idx}
              className="glass-card p-8 relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Massive Typographic Watermark in Background */}
              <div className="absolute top-2 right-4 text-8xl sm:text-9xl font-sans font-bold text-[#8FB58A]/15 group-hover:text-[#8FB58A]/25 select-none pointer-events-none transition-colors">
                {p.step}
              </div>

              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-white/70 border border-white/80 text-[#1F2A37]">
                    Fase {p.step}
                  </span>
                  <span className="text-xs font-medium text-[#5B6B7A]">
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-2xl font-medium text-[#1F2A37] mb-4 leading-snug">
                  {p.title}
                </h3>

                <p className="text-sm text-[#5B6B7A] leading-relaxed relative z-10">
                  {p.body}
                </p>
              </div>

              <div className="pt-6 mt-8 border-t border-white/60 flex items-center justify-between">
                <span className="text-xs font-medium text-[#5B6B7A] bg-white/60 px-3 py-1 rounded-full border border-white/70">
                  {p.tag}
                </span>
                <span className={`text-sm font-semibold ${p.accentColor} flex items-center gap-1 group-hover:translate-x-1 transition-transform`}>
                  Solusi Oranova <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
