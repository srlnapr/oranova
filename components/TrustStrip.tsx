import React from "react";
import { ShieldCheck, FileSpreadsheet, Scale, Building2, Trees } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function TrustStrip() {
  const standards = [
    {
      name: "PSPK 1 & PSPK 2",
      organization: "Ikatan Akuntan Indonesia (IAI)",
      tag: "Standar Pengungkapan Iklim",
      icon: Scale,
    },
    {
      name: "GHG Protocol",
      organization: "Scope 3 Kategori 1 & 5",
      tag: "Rantai Pasok Hulu",
      icon: Trees,
    },
    {
      name: "IPCC Guidelines 2006",
      organization: "AR6 Working Group I",
      tag: "Faktor Emisi CH4 TPA",
      icon: FileSpreadsheet,
    },
    {
      name: "SNI 7188-7:2022",
      organization: "Badan Standardisasi Nasional",
      tag: "Ekolabel Bioplastik Kompos",
      icon: ShieldCheck,
    },
    {
      name: "MartKita",
      organization: "Jaringan Ritel Modern 5 Cabang",
      tag: "Klien Pilot Percontohan",
      icon: Building2,
    },
  ];

  return (
    <section className="py-12 border-y border-white/50 bg-white/20 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-[#5B6B7A] mb-8 flex items-center justify-center gap-2">
          <SparkleIcon className="w-3 h-3 text-[#8FB58A]" />
          <span>Dirancang selaras standar akuntansi berkelanjutan & ekosistem ritel modern</span>
          <SparkleIcon className="w-3 h-3 text-[#8FB58A]" />
        </p>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 items-center">
          {standards.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card !rounded-2xl p-4 flex flex-col items-center justify-center text-center group"
              >
                <div className="w-9 h-9 rounded-xl bg-white/80 group-hover:bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center mb-2.5 transition-colors border border-white/90">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-semibold text-sm text-[#1F2A37]">
                  {item.name}
                </span>
                <span className="text-[11px] text-[#5B6B7A] font-normal mt-0.5">
                  {item.organization}
                </span>
                <span className="text-[10px] text-[#2F5D3A] bg-[#8FB58A]/20 px-2.5 py-0.5 rounded-full mt-2 font-mono">
                  {item.tag}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
