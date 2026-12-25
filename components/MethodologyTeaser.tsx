import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function MethodologyTeaser() {
  return (
    <section id="metodologi" className="py-24 lg:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-card p-8 sm:p-14">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="eyebrow-pill mb-4">
              <BookOpen className="w-3.5 h-3.5 text-[#2F5D3A]" />
              <span>Transparansi Metodologi & Faktor Emisi</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight">
              Angka kami bisa diaudit, <span className="font-semibold text-[#2F5D3A]">bukan sekadar klaim</span>.
            </h2>
            <p className="mt-3 text-base text-[#5B6B7A]">
              Seluruh perhitungan dampak emisi karbon bersih dihitung menggunakan rumus baku
              yang mengombinasikan faktor emisi resin HDPE, dekomposisi metana anaerobik TPA,
              dan konsumsi energi produksi.
            </p>
          </div>

          {/* Large Formula Visual Card */}
          <div className="bg-white/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/80 mb-8 font-mono shadow-sm">
            <div className="text-xs uppercase tracking-wider text-[#5B6B7A] mb-3 font-sans font-semibold flex items-center justify-between">
              <span>Formula Utama Emisi Dihindari &amp; Scope 3 (Terpisah)</span>
              <span className="text-[#2F5D3A] bg-[#8FB58A]/20 px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold">
                9,19 g dihindari · 23,18 g Scope 3
              </span>
            </div>

            <div className="text-base sm:text-lg lg:text-xl font-medium text-[#1F2A37] leading-relaxed break-words bg-white/90 p-5 rounded-2xl border border-white shadow-sm">
              <span className="text-[#1F2A37]">CO2e dihindari</span> = (
              <span className="text-[#F2A65A] font-semibold">M_plastik × EF_hdpe</span>) + (
              <span className="text-[#2F5D3A] font-semibold">M_jeruk × EF_metana_TPA</span>) − (
              <span className="text-[#8FB58A] font-semibold">M_bioplastik × EF_produksi</span>)
            </div>

            {/* Formula Components Breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-5 border-t border-white/80 text-xs font-sans">
              <div className="flex items-start gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F2A65A] mt-1 shrink-0" />
                <div>
                  <strong className="text-[#1F2A37]">Plastik HDPE Tergantikan</strong>
                  <p className="text-[#5B6B7A]">8,12 g × 2,05 kg CO2e/kg = 16,6 g</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2F5D3A] mt-1 shrink-0" />
                <div>
                  <strong className="text-[#1F2A37]">Metana TPA Dihindari</strong>
                  <p className="text-[#5B6B7A]">39,1 g kulit basah × 0,4017 (GWP biogenik 27,0)</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#8FB58A] mt-1 shrink-0" />
                <div>
                  <strong className="text-[#1F2A37]">Jejak Scope 3 Kat. 1</strong>
                  <p className="text-[#5B6B7A]">220 + 73,8 kWh &amp; bahan pendukung (23,18 g)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Link */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <p className="text-xs text-[#5B6B7A] text-center sm:text-left">
              Mengacu pada IPCC 2006 (GWP biogenik 27,0) &amp; target uji SNI 7188-7:2022.
            </p>
            <Link
              href="/metodologi"
              className="btn-primary"
            >
              <span>Lihat Dokumentasi Metodologi Lengkap</span>
              <span className="btn-icon-circle">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}
