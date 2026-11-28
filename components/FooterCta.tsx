import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SparkleIcon, DecorativeHills } from "./DecorativeHills";

export function FooterCta() {
  return (
    <div>
      {/* Pre-Footer Action Banner with Gino Glass Card */}
      <section id="minta-sampel" className="py-24 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 sm:p-14 text-center sm:text-left flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 relative overflow-hidden">
            
            {/* Atmospheric soft light inside card */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#8FB58A]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-2xl relative z-10">
              <div className="eyebrow-pill mb-4">
                <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
                <span>Pengadaan Berkelanjutan Ritel 2027</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight leading-tight">
                Siap mengganti kantong plastik{" "}
                <span className="font-semibold text-[#2F5D3A]">di cabang Anda</span>?
              </h2>
              <p className="mt-3 text-base text-[#5B6B7A] leading-relaxed">
                Minta sampel fisik kantong Oranova dan contoh sertifikat dampak Scope 3
                untuk disimulasikan bersama komite keberlanjutan dan tim keuangan Anda.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0 relative z-10">
              <Link
                href="/ritel"
                className="btn-primary"
              >
                <span>Lihat Demo Dashboard</span>
                <span className="btn-icon-circle">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
              <Link
                href="/masuk"
                className="btn-ghost text-center"
              >
                <span>Pilih Peran Portal</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* Decorative Hills rolling into Footer */}
      <DecorativeHills color="#2F5D3A" opacity={0.85} className="w-full -mb-1" />

      {/* Main Footer (Deep Green #2F5D3A) */}
      <footer className="bg-[#2F5D3A] text-white/80 pt-16 pb-12 border-t border-[#437D50]/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            
            {/* Brand Col */}
            <div className="md:col-span-1 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#F2A65A] to-[#D98238] flex items-center justify-center text-white font-bold text-lg shadow-md shadow-[#F2A65A]/20">
                  O
                </div>
                <span className="font-sans text-2xl font-bold text-white tracking-tight">
                  oranova<span className="text-[#F2A65A]">.</span>
                </span>
              </div>
              <p className="text-xs text-white/70 leading-relaxed">
                Bioplastik dari limbah kulit jeruk UMKM untuk ritel modern. Dilengkapi data kepatuhan emisi Scope 3 siap audit PSPK 2.
              </p>
              <p className="text-[11px] font-mono text-[#8FB58A] pt-1 flex items-center gap-1.5">
                <SparkleIcon className="w-2.5 h-2.5 text-[#F2A65A]" />
                <span>From Peel to Possibility</span>
              </p>
            </div>

            {/* Portal Navigation */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Portal Aplikasi
              </p>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/ritel" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Dashboard Ritel (ESG MartKita)
                  </Link>
                </li>
                <li>
                  <Link href="/umkm" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Portal Pemasok UMKM
                  </Link>
                </li>
                <li>
                  <Link href="/internal/ledger" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Panel Internal & Ledger Ketertelusuran
                  </Link>
                </li>
                <li>
                  <Link href="/internal/hpp" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Kalkulator HPP ABC
                  </Link>
                </li>
                <li>
                  <Link href="/internal/bep" className="hover:text-white transition-colors flex items-center gap-1.5">
                    Simulasi BEP & Sensitivitas
                  </Link>
                </li>
              </ul>
            </div>

            {/* Documentation & Transparansi */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Transparansi & Riset
              </p>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link href="/metodologi" className="hover:text-white transition-colors">
                    Metodologi Perhitungan CO2e
                  </Link>
                </li>
                <li>
                  <Link href="#lacak" className="hover:text-white transition-colors">
                    Lacak Batch Prototipe (BCH-2027-011)
                  </Link>
                </li>
                <li>
                  <span className="text-white/60">Standar Pelaporan PSPK 1 & PSPK 2</span>
                </li>
                <li>
                  <span className="text-white/60">Faktor Emisi IPCC AR6 & Kepmen ESDM</span>
                </li>
              </ul>
            </div>

            {/* Kepatuhan & Kompetisi */}
            <div>
              <p className="text-xs font-mono font-bold uppercase tracking-wider text-white mb-4">
                Inisiatif Inovasi
              </p>
              <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border border-white/15 space-y-2 text-xs">
                <p className="font-semibold text-white">
                  NYBPC Accountant 2027
                </p>
                <p className="text-[11px] text-white/70 leading-relaxed">
                  Kategori Inovasi Akuntansi Berkelanjutan & Ekonomi Sirkular Berbasis Teknologi.
                </p>
                <span className="inline-block text-[10px] font-mono text-[#F2A65A] bg-white/15 px-2.5 py-0.5 rounded-full border border-white/15">
                  Purwokerto, Banyumas
                </span>
              </div>
            </div>

          </div>

          {/* Bottom Bar & Anti-Greenwashing Disclaimer */}
          <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p>
              © 2027 Oranova. Seluruh hak cipta dilindungi undang-undang.
            </p>
            <div className="bg-white/10 px-4 py-1.5 rounded-full border border-white/15 text-[11px] text-white/80 font-mono">
              Catatan: Seluruh data di situs ini adalah data simulasi untuk keperluan MVP & kompetisi.
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default FooterCta;
