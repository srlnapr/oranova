"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import FooterCta from "@/components/FooterCta";
import { BookOpen } from "lucide-react";
import {
  BIAYA_TETAP_BULANAN,
  BIAYA_VARIABEL_BATCH,
  ECA_BATCH,
  EF,
  INVESTASI_AWAL,
  KANTONG,
  KAPASITAS_MODUL_1,
  PRODUKSI_BATCH,
} from "@/lib/constants";
import { hitungAbcBatch, hitungBep, hitungDampakKantong } from "@/lib/calc";
import { formatNumber, formatRupiah } from "@/lib/utils";

export default function MetodologiPage() {
  const [activeSection, setActiveSection] = useState("batas");

  const per1000 = hitungDampakKantong(1000); // g per kantong = nilai per 1000 kantong (kg)
  const abc45 = hitungAbcBatch(45_000);
  const abc150 = hitungAbcBatch(150_000);
  const bep = hitungBep();

  const sections = [
    { id: "batas", title: "1. Batas Perhitungan (System Boundary)" },
    { id: "rumus", title: "2. Rumus Emisi per Kantong" },
    { id: "faktor", title: "3. Faktor Emisi & Sumber Asumsi" },
    { id: "pengeringan", title: "4. Metode Pengeringan Heat Pump" },
    { id: "hpp", title: "5. Metodologi Biaya ABC" },
    { id: "bep", title: "6. Titik Impas (BEP) & Investasi Awal" },
    { id: "eca", title: "7. Akuntansi Biaya Lingkungan (ECA)" },
    { id: "keterbatasan", title: "8. Keterbatasan & Kepatuhan PSPK 1 & 2" },
  ];

  return (
    <div className="min-h-screen text-slate-800">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-semibold text-emerald-800 bg-emerald-100/70 px-3.5 py-1 rounded-full">
            Dokumentasi Teknis &amp; Asumsi Model (Data Simulasi)
          </span>
          <h1 className="text-3xl sm:text-5xl font-normal text-slate-900 tracking-tight mt-3">
            Metodologi Sains &amp; Akuntansi Oranova
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Transparansi formula perhitungan emisi, faktor konversi, model biaya ABC, BEP, ECA, dan batasan asumsi di Oranova Sustainability Accounting Ledger.
          </p>
        </div>

        {/* Layout with Sticky TOC */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Sticky TOC */}
          <aside className="lg:col-span-4 sticky top-28 hidden lg:block">
            <div className="glass-card p-5 space-y-2">
              <div className="text-xs font-semibold text-slate-500 px-3 mb-2 flex items-center gap-2">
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
          <div className="lg:col-span-8 space-y-8">
            {/* 1. Batas Perhitungan */}
            <section id="batas" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">1</span>
                Batas Perhitungan (System Boundary)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kajian awal Oranova menggunakan pendekatan gerbang produksi ditambah emisi yang dihindari (dilaporkan terpisah). Parameter 1 batch produksi: {PRODUKSI_BATCH.kulitBasahKg} kg kulit jeruk basah (kadar air {PRODUKSI_BATCH.kadarAir * 100}%), menghasilkan {PRODUKSI_BATCH.serbukKeringKg} kg serbuk kering, ditambah {formatNumber(PRODUKSI_BATCH.gliserolKg, 1)} kg gliserol dan {formatNumber(PRODUKSI_BATCH.matriksKg, 1)} kg matriks menjadi {formatNumber(PRODUKSI_BATCH.komponKg, 1)} kg kompon. Dengan tingkat lolos QC {PRODUKSI_BATCH.rasioLolosQc * 100}%, output standar {formatNumber(PRODUKSI_BATCH.outputTeoretis)} kantong ({formatNumber(KANTONG.oranovaKg * 1000, 2)} g per kantong); realisasi simulasi {formatNumber(PRODUKSI_BATCH.outputAktualQc)} kantong per batch.
              </p>
              <div className="p-4 rounded-2xl bg-white/70 border border-white text-xs space-y-1.5 text-slate-600">
                <div className="font-semibold text-slate-800">Cakupan dalam perhitungan:</div>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Emisi listrik proses pengeringan ({PRODUKSI_BATCH.kwhPengeringan} kWh/batch) dan ekstrusi ({formatNumber(PRODUKSI_BATCH.kwhEkstrusi, 1)} kWh/batch) dengan grid {formatNumber(EF.gridPln, 3)} kg CO₂e/kWh.</li>
                  <li>Asumsi faktor bahan gliserol &amp; matriks pendukung ({formatNumber(PRODUKSI_BATCH.gliserolKg + PRODUKSI_BATCH.matriksKg, 1)} kg × {formatNumber(EF.gliserolDanMatriksAsumsi, 1)} kg CO₂e/kg).</li>
                  <li>Emisi produksi kantong plastik HDPE ({formatNumber(KANTONG.kresekKg * 1000, 2)} g/lembar × {formatNumber(EF.hdpeProduksi, 2)}) dan metana TPA yang dicegah dengan GWP biogenik {formatNumber(EF.gwpBiogenikCh4, 1)}.</li>
                </ul>
              </div>
            </section>

            {/* 2. Rumus Emisi per Kantong */}
            <section id="rumus" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">2</span>
                Rumus Emisi per Kantong (Jejak Produk vs Emisi Dihindari)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sesuai panduan GHG Protocol dan WBCSD, <strong>Jejak Produk Scope 3 Kategori 1</strong> dan <strong>Emisi Bersih Dihindari</strong> ditampilkan terpisah dan tidak saling dikurangkan dari inventaris Scope 1–3 klien.
              </p>
              <div className="p-5 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto shadow-inner space-y-2">
                <div>{`Jejak Produk = Listrik Proses + Bahan Pendukung`}</div>
                <div>{`Emisi Dihindari = HDPE Digantikan + Metana TPA Dicegah - Jejak Produk`}</div>
                <div className="mt-2 pt-2 border-t border-slate-700 text-slate-300 text-xs font-sans space-y-1">
                  <div>• HDPE digantikan: 8,12 g × 2,05 = <strong>{formatNumber(per1000.co2eHdpeDihindari, 1)} g CO₂e</strong></div>
                  <div>• Metana TPA dicegah: (500 / 12.780) kg × 0,4017 = <strong>{formatNumber(per1000.co2eMetanaTpaDihindari, 1)} g CO₂e</strong> (GWP biogenik 27,0)</div>
                  <div>• Listrik proses: (220 + 73,8) kWh × 0,761 / 12.780 = <strong>{formatNumber(per1000.co2eListrikProses, 1)} g CO₂e</strong></div>
                  <div>• Gliserol &amp; matriks (asumsi): 36,3 kg × 2,0 / 12.780 = <strong>{formatNumber(per1000.co2eBahanPendukung, 1)} g CO₂e</strong></div>
                  <div className="pt-1 text-amber-300">→ Jejak Scope 3 Kategori 1: <strong>{formatNumber(per1000.jejakScope3Kategori1Kg, 2)} g CO₂e / kantong</strong></div>
                  <div className="text-emerald-300">→ Emisi bersih dihindari (info tambahan): <strong>{formatNumber(per1000.netCo2eDihindari, 2)} g CO₂e / kantong</strong></div>
                </div>
              </div>
            </section>

            {/* 3. Faktor Emisi */}
            <section id="faktor" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">3</span>
                Faktor Emisi &amp; Sumber Asumsi
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-600 font-semibold">
                      <th className="py-2.5 px-3">Parameter</th>
                      <th className="py-2.5 px-3">Nilai</th>
                      <th className="py-2.5 px-3">Satuan</th>
                      <th className="py-2.5 px-3">Sumber / Catatan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Produksi Plastik HDPE</td>
                      <td className="py-2.5 px-3 font-mono">{formatNumber(EF.hdpeProduksi, 2)}</td>
                      <td className="py-2.5 px-3">kg CO₂e / kg HDPE</td>
                      <td className="py-2.5 px-3">Acuan EA UK (2011)</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Faktor Emisi Grid Listrik</td>
                      <td className="py-2.5 px-3 font-mono">{formatNumber(EF.gridPln, 3)}</td>
                      <td className="py-2.5 px-3">kg CO₂e / kWh</td>
                      <td className="py-2.5 px-3">Grid listrik regional</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Faktor Metana TPA Organik</td>
                      <td className="py-2.5 px-3 font-mono">{formatNumber(EF.metanaTpaBiogenik, 4)}</td>
                      <td className="py-2.5 px-3">kg CO₂e / kg kulit</td>
                      <td className="py-2.5 px-3">0,4434 × (27,0 / 29,8) dengan GWP biogenik 27,0</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Faktor Bahan Pendukung</td>
                      <td className="py-2.5 px-3 font-mono">{formatNumber(EF.gliserolDanMatriksAsumsi, 1)}</td>
                      <td className="py-2.5 px-3">kg CO₂e / kg bahan</td>
                      <td className="py-2.5 px-3">Asumsi sementara sampai tersedia LCA primer</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-medium">Kadar Air Kulit Jeruk Basah</td>
                      <td className="py-2.5 px-3 font-mono">88%</td>
                      <td className="py-2.5 px-3">persentase bobot</td>
                      <td className="py-2.5 px-3">Asumsi tim, rentang pustaka 80-90%</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 4. Metode Pengeringan Heat Pump */}
            <section id="pengeringan" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">4</span>
                Metode Pengeringan Heat Pump
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pengeringan menggunakan unit Heat Pump Dehydrator terkontrol dengan konsumsi listrik <strong>{PRODUKSI_BATCH.kwhPengeringan} kWh/batch</strong> ({PRODUKSI_BATCH.kulitBasahKg} kg kulit basah menjadi {PRODUKSI_BATCH.serbukKeringKg} kg serbuk kering). Metode ini menjaga kestabilan proses pengeringan di ruang tertutup dan higienis tanpa bergantung pada cuaca penjemuran terbuka.
              </p>
            </section>

            {/* 5. Metodologi ABC */}
            <section id="hpp" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">5</span>
                Metodologi Biaya Berdasarkan Aktivitas (ABC)
              </h2>
              <div className="p-4 rounded-2xl bg-white/70 border border-white space-y-2 text-xs text-slate-700">
                <div>• Total Biaya Variabel per Batch ({formatNumber(PRODUKSI_BATCH.outputTeoretis)} pcs) = <strong>{formatRupiah(BIAYA_VARIABEL_BATCH.totalBatch)}</strong> (termasuk cadangan 10% {formatRupiah(BIAYA_VARIABEL_BATCH.cadangan10Persen)}) → <strong>{formatRupiah(abc45.biayaVariabelPerKantong, 1)} / kantong</strong></div>
                <div>• Total Biaya Tetap Bulanan = <strong>{formatRupiah(BIAYA_TETAP_BULANAN)} / bulan</strong> (tunai Rp24.357.920 + penyusutan &amp; amortisasi Rp3.107.292)</div>
                <div>• HPP Penuh pada 45.000 kantong = <strong>{formatRupiah(Math.round(abc45.hppPerKantong))} / kantong</strong>; pada 150.000 kantong (kapasitas modul 1) = <strong>{formatRupiah(Math.round(abc150.hppPerKantong))} / kantong</strong></div>
              </div>
            </section>

            {/* 6. BEP & Investasi Awal */}
            <section id="bep" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">6</span>
                Titik Impas (BEP) &amp; Investasi Awal
              </h2>
              <div className="p-4 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs overflow-x-auto shadow-inner space-y-1">
                <div>{`BEP (unit) = Biaya Tetap / (Harga Jual - Biaya Variabel)`}</div>
                <div>{`BEP = ${formatRupiah(BIAYA_TETAP_BULANAN)} / (${formatRupiah(bep.hargaJual)} - ${formatRupiah(bep.biayaVariabel, 1)}) = ${formatNumber(bep.bepUnit)} kantong / bulan`}</div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Kapasitas maksimum modul 1 adalah {formatNumber(KAPASITAS_MODUL_1)} kantong/bulan. Investasi awal (CAPEX + modal kerja) sebesar <strong>{formatRupiah(INVESTASI_AWAL.total)}</strong> dengan proyeksi 5 tahun: NPV Rp{formatNumber(INVESTASI_AWAL.proyeksi5Tahun.npvJuta, 1)} juta (diskonto {INVESTASI_AWAL.proyeksi5Tahun.diskontoPersen}%), IRR {formatNumber(INVESTASI_AWAL.proyeksi5Tahun.irrPersen, 1)}%, Payback {formatNumber(INVESTASI_AWAL.proyeksi5Tahun.paybackTahun, 1)} tahun.
              </p>
            </section>

            {/* 7. ECA */}
            <section id="eca" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">7</span>
                Akuntansi Biaya Lingkungan (ECA) per Batch
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ECA menyajikan dua angka terpisah per batch: (1) <strong>Penghematan bahan</strong> sebesar <strong>{formatRupiah(ECA_BATCH.penghematanBahanRp)}</strong>, dan (2) <strong>Manfaat lingkungan &amp; sosial</strong> sebesar <strong>{formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}</strong> (biaya pembuangan dihindari {formatRupiah(ECA_BATCH.biayaPembuanganDihindariRp)} + pendapatan pemasok {formatRupiah(ECA_BATCH.pendapatanPemasokRp)}).
              </p>
            </section>

            {/* 8. Keterbatasan & Standar PSPK */}
            <section id="keterbatasan" className="glass-card p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-medium text-slate-900 tracking-tight flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center">8</span>
                Keterbatasan Model &amp; Kepatuhan PSPK 1 &amp; 2
              </h2>
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs text-slate-700 space-y-2">
                <div className="font-semibold text-amber-900">Catatan Keterbatasan &amp; Pengungkapan:</div>
                <p>
                  1. <strong>Batas Emisi Belum Dihitung:</strong> Emisi penjemputan (transportasi armada) dan fase akhir masa pakai kantong pascakonsumsi belum dihitung dalam model saat ini.
                </p>
                <p>
                  2. <strong>Asumsi Faktor Bahan:</strong> Faktor emisi bahan pendukung gliserol dan matriks ({formatNumber(EF.gliserolDanMatriksAsumsi, 1)} kg CO₂e/kg) masih merupakan asumsi sampai tersedia studi LCA primer.
                </p>
                <p>
                  3. <strong>Pemisahan Inventaris PSPK 2:</strong> Entitas yang bersiap menerapkan PSPK 1 dan PSPK 2 (efektif 1 Januari 2027; cakupan entitas ditentukan regulator) menerima angka Jejak Scope 3 Kategori 1 dan Emisi Dihindari secara terpisah; emisi dihindari tidak dikurangkan dari inventaris Scope 1–3.
                </p>
                <p>
                  4. <strong>Standar Uji Produk:</strong> Target uji laboratorium pilot mengacu pada SNI 7188-7:2022 dengan data simulasi.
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
