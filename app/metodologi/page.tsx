"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { FooterCta } from "@/components/FooterCta";
import { BookOpen, ShieldCheck, ArrowRight, CheckCircle2, ChevronRight, FileText, Layers, Scale } from "lucide-react";

export default function MetodologiPage() {
  const [activeSection, setActiveSection] = useState("batas");

  const sections = [
    { id: "batas", title: "1. Batas Perhitungan (System Boundary)" },
    { id: "rumus", title: "2. Rumus Emisi Net CO₂e" },
    { id: "faktor", title: "3. Faktor Emisi & Sumber Data" },
    { id: "pengeringan", title: "4. Perbandingan 3 Metode Pengeringan" },
    { id: "hpp", title: "5. Metodologi Biaya ABC" },
    { id: "bep", title: "6. Titik Impas (BEP) & CVP" },
    { id: "eca", title: "7. Akuntansi Biaya Lingkungan (ECA)" },
    { id: "keterbatasan", title: "8. Keterbatasan & Standar PSPK 2" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#BFD9EE] via-[#DDEBF2] to-[#C9DDC4] text-slate-800">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full">
            Dokumentasi Teknis & Metodologi Audit
          </span>
          <h1 className="text-3xl sm:text-5xl font-light text-slate-900 tracking-tight mt-3">
            Metodologi Sains & Akuntansi Oranova
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Transparansi penuh atas seluruh formula matematika, faktor emisi IPCC AR6, model ABC, dan batasan perhitungan yang digunakan dalam pilot kompetisi NYBPC 2027.
          </p>
        </div>

        {/* Layout with Sticky TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Sticky TOC */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block">
            <div className="glass-card p-5 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 px-3 mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-800" />
                Daftar Isi Metodologi
              </div>
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setActiveSection(s.id)}
                  className={`block text-xs py-2 px-3 rounded-xl transition-all ${
                    activeSection === s.id
                      ? "bg-emerald-800 text-white font-semibold shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  {s.title}
                </a>
              ))}
            </div>
          </aside>

          {/* Right: Content Sections */}
          <div className="lg:col-span-8 space-y-10">
            {/* 1. Batas Perhitungan */}
            <section id="batas" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">1</span>
                Batas Perhitungan (System Boundary)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kajian Life Cycle Assessment (LCA) Oranova menggunakan pendekatan <em>Cradle-to-Gate</em> ditambah <em>End-of-Life Avoided Burden</em>. Batasan sistem mencakup pengumpulan limbah kulit jeruk dari pedagang jus Banyumas, pengeringan dengan heat pump dehydrator, pencampuran polimer bioplastik, ekstrusi kantong, hingga titik distribusi di gerai retail MartKita.
              </p>
              <div className="p-4 rounded-2xl bg-white/70 border border-white text-xs space-y-1.5 text-slate-600">
                <div className="font-semibold text-slate-800">Termasuk dalam batas (Included):</div>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Emisi listrik proses pengeringan heat pump (grid PLN Jamali 0,761 kg CO₂e/kWh).</li>
                  <li>Emisi produksi kantong plastik virgin HDPE yang dihindari (2,05 kg CO₂e/kg HDPE).</li>
                  <li>Emisi metana (CH₄) terhindar dari dekomposisi anaerobik kulit jeruk di TPA (0,0568 kg CO₂e/kg basah).</li>
                </ul>
              </div>
            </section>

            {/* 2. Rumus Emisi Net */}
            <section id="rumus" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">2</span>
                Rumus Perhitungan Emisi Net (Net Avoided CO₂e)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Formula emisi bersih terhindar dihitung secara konservatif dengan mengurangkan beban energi pengeringan dari total emisi fosil dan metana yang dicegah:
              </p>
              <div className="p-5 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto shadow-inner">
                {`E_net = E_avoided_HDPE + E_avoided_TPA_CH4 - E_dryer_electricity`}
                <div className="mt-2 text-slate-400 text-xs font-sans">
                  Di mana per 1 kantong Oranova (16,49 gram, menggantikan 8,12 g HDPE):
                  <br />• E_avoided_HDPE = 0,00812 kg × 2,05 kg CO₂e/kg = +0,01665 kg CO₂e
                  <br />• E_avoided_TPA_CH4 = 0,0391 kg × 0,4434 kg CO₂e/kg = +0,01734 kg CO₂e
                  <br />• E_dryer_electricity = 0,00469 kg kering × 0,150 kWh/kg × 0,761 = -0,00054 kg CO₂e
                  <br />• <strong>Net Avoided = +0,03345 kg CO₂e per kantong</strong>
                </div>
              </div>
            </section>

            {/* 3. Faktor Emisi */}
            <section id="faktor" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">3</span>
                Faktor Emisi & Sumber Data Resmi
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-600 font-semibold">
                      <th className="py-2.5 px-3">Parameter</th>
                      <th className="py-2.5 px-3">Nilai Koefisien</th>
                      <th className="py-2.5 px-3">Satuan</th>
                      <th className="py-2.5 px-3">Sumber Rujukan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Emisi Produksi HDPE</td>
                      <td className="py-2.5 px-3 font-mono">2,050</td>
                      <td className="py-2.5 px-3">kg CO₂e / kg HDPE</td>
                      <td className="py-2.5 px-3">EA UK (2011) Life Cycle Assessment</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Faktor Emisi Grid Listrik</td>
                      <td className="py-2.5 px-3 font-mono">0,761</td>
                      <td className="py-2.5 px-3">kg CO₂e / kWh</td>
                      <td className="py-2.5 px-3">Kementerian ESDM (Jamali Grid 2023)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">GWP-100 Metana (CH₄)</td>
                      <td className="py-2.5 px-3 font-mono">29,8</td>
                      <td className="py-2.5 px-3">faktor pengali CO₂</td>
                      <td className="py-2.5 px-3">IPCC Sixth Assessment Report (AR6)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Kadar Air Kulit Jeruk Segar</td>
                      <td className="py-2.5 px-3 font-mono">88,0%</td>
                      <td className="py-2.5 px-3">persentase bobot</td>
                      <td className="py-2.5 px-3">Uji Laboratorium Mutu Kimia UNSOED</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 4. Perbandingan Pengeringan */}
            <section id="pengeringan" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">4</span>
                Perbandingan 3 Skenario Pengeringan
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pengeringan merupakan tahapan paling krusial dalam valorisasi limbah kulit jeruk. Oranova mengadopsi <strong>Skenario B (Heat Pump Dehydrator)</strong> sebagai standar operasional karena memberikan kestabilan pektin dengan konsumsi listrik 82% lebih hemat daripada pemanas elektrik konvensional.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-white/60 border border-slate-200">
                  <div className="font-semibold text-slate-800">Skenario A: Penjemuran Surya</div>
                  <div className="text-[11px] text-slate-500 mt-1">Energi: 0 kWh (Emisi: 0 kg)</div>
                  <div className="text-[11px] text-amber-700 mt-1">Kelemahan: Rawan jamur saat hujan, degradasi pektin UV.</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="font-bold text-emerald-900">Skenario B: Heat Pump (Standar)</div>
                  <div className="text-[11px] text-emerald-700 mt-1">Energi: 0,150 kWh/kg kering</div>
                  <div className="text-[11px] text-emerald-800 font-medium mt-1">Suhu stabil 50°C, efisiensi COP 3.5, higienis.</div>
                </div>
                <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200">
                  <div className="font-semibold text-rose-900">Skenario C: Electric Heating</div>
                  <div className="text-[11px] text-slate-500 mt-1">Energi: 0,850 kWh/kg kering</div>
                  <div className="text-[11px] text-rose-700 mt-1">Beban emisi tinggi (0,647 kg CO₂e/kg kering).</div>
                </div>
              </div>
            </section>

            {/* 5. Metodologi ABC */}
            <section id="hpp" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">5</span>
                Metodologi Biaya Berdasarkan Aktivitas (ABC)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Penetapan Harga Pokok Produksi (HPP) tidak menggunakan alokasi volume tradisional yang arbitrer, melainkan 5 cost pool aktivitas. Setiap rupiah yang dikeluarkan dapat ditelusuri ke pemicu biayanya:
              </p>
              <div className="p-4 rounded-2xl bg-white/70 border border-white space-y-2 text-xs text-slate-700">
                <div>• Biaya Variabel Batch (12.780 pcs) = Rp 1.079.080 → <strong>Rp 84 / kantong</strong></div>
                <div>• Beban Overhead Tetap Pabrik = Rp 20.240.500 / bulan</div>
                <div>• HPP Penuh pada 45.000 kantong (Juni) = Rp 84 + (Rp 20.240.500 / 45.000) = <strong>Rp 534 / kantong</strong></div>
              </div>
            </section>

            {/* 6. BEP */}
            <section id="bep" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">6</span>
                Titik Impas (BEP) & Analisis Sensitivitas
              </h2>
              <div className="p-4 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-xs overflow-x-auto shadow-inner">
                {`BEP (unit) = Biaya Tetap / (Harga Jual - Biaya Variabel)`}
                <br />
                {`BEP = Rp 20.240.500 / (Rp 450 - Rp 84) = 55.302 kantong / bulan`}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kapasitas maksimum peralatan modul pertama adalah 150.000 kantong/bulan. Pada kapasitas penuh, alokasi biaya tetap turun menjadi Rp 135/kantong, menghasilkan HPP Rp 219/kantong dan margin laba bersih 51,3%.
              </p>
            </section>

            {/* 7. ECA */}
            <section id="eca" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">7</span>
                Akuntansi Biaya Lingkungan (ECA)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ECA menggabungkan prinsip akuntansi manajerial dengan evaluasi modal alamiah (Natural Capital). Oranova membukukan penghematan riil sebesar Rp 2.430.778 per batch dari substitusi pati komersial, ditambah valuasi sosial reduksi emisi dan pengalihan sampah dari TPA sebesar Rp 425.000 per batch.
              </p>
            </section>

            {/* 8. Keterbatasan & Standar PSPK 2 */}
            <section id="keterbatasan" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">8</span>
                Keterbatasan Model & Kepatuhan PSPK 2
              </h2>
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 space-y-2">
                <div className="font-semibold text-amber-900">Catatan Pengungkapan (Disclosures):</div>
                <p>
                  1. <strong>Asumsi Rasio Substitusi 1:1:</strong> Diasumsikan 1 kantong bioplastik Oranova menggantikan fungsi 1 kantong plastik HDPE dengan kekuatan angkut setara (hingga 5 kg).
                </p>
                <p>
                  2. <strong>Fase Pasca-Konsumen:</strong> Model saat ini tidak memperhitungkan variasi durasi biodegradasi di pekarangan rumah tangga yang berbeda kelembapan dan mikroorganisme tanahnya (standar uji lab: 90 hari terurai sempurna).
                </p>
                <p>
                  3. <strong>Kesesuaian IAI PSPK 2:</strong> Data emisi terhindar dilaporkan sebagai informasi tambahan (supplementary memo) dan tidak digunakan untuk menutupi emisi Scope 1 atau 2 tanpa verifikasi pihak ketiga independen.
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <FooterCta />
    </div>
  );
}
