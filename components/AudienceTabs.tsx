"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Store, Scale, ArrowRight, CheckCircle2, Factory, Recycle, MapPin } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function AudienceTabs() {
  const [activeTab, setActiveTab] = useState<"ritel" | "pemasok" | "auditor">("ritel");

  return (
    <section className="py-12 lg:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Solusi untuk Semua Pemangku Kepentingan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight">
            Dibuat untuk siapa <span className="font-semibold text-[#2F5D3A]">Oranova</span>?
          </h2>
        </div>

        {/* Tab Pills with Gino Glass */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-md gap-1">
            <button
              onClick={() => setActiveTab("ritel")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "ritel"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Mitra Ritel Modern</span>
            </button>
            <button
              onClick={() => setActiveTab("pemasok")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "pemasok"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Pemasok Limbah</span>
            </button>
            <button
              onClick={() => setActiveTab("auditor")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "auditor"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Auditor & Juri IAI</span>
            </button>
          </div>
        </div>

        {/* Tab Content Card in Gino Glass */}
        {activeTab === "ritel" && (
          <div className="glass-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-medium text-[#1F2A37]">
                Untuk Minimarket, Supermarket, dan Hipermarket Nasional & Regional
              </h3>
              <p className="text-base text-[#5B6B7A]">
                Dirancang khusus bagi jaringan minimarket waralaba, supermarket, dan hipermarket yang wajib melapor PSPK 1 dan PSPK 2—melayani peran Pengadaan, Keberlanjutan, dan Keuangan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-3">
                {[
                  "Sertifikat Dampak Oranova berisi data Scope 3 Kategori 1 & emisi dihindari (terpisah).",
                  "Kontrak pasokan berkala dengan harga berjenjang dan opsi cetak logo tinta kedelai.",
                  "Langganan analitik antar-cabang, ekspor otomatis PSPK 2, & pendampingan B2B.",
                  "Pilot di Banyumas (MartKita Minimarket & Super), ekspansi ke 5 kota besar Jawa.",
                ].map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#1F2A37]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F5D3A] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>

              {/* Market Size Pill Bar */}
              <div className="pt-3 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#2F5D3A]">
                <span className="bg-white/80 px-3 py-1 rounded-full border border-white flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#F2A65A]" /> TAM: &gt;45.000 gerai modern
                </span>
                <span className="bg-white/80 px-3 py-1 rounded-full border border-white">
                  SAM: 60% zona pembatasan plastik Jawa–Bali
                </span>
                <span className="bg-white/80 px-3 py-1 rounded-full border border-white">
                  SOM: 250–500 gerai (±1–2% SAM)
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-2 text-right">
              <div className="bg-white/75 p-5 rounded-2xl border border-white shadow-sm w-full text-left space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#2F5D3A] font-semibold">
                  Peran Terhubung
                </div>
                <div className="text-sm font-semibold text-[#1F2A37]">
                  Pengadaan · Keberlanjutan · Keuangan
                </div>
                <p className="text-xs text-[#5B6B7A]">
                  Satu rantai data untuk seluruh divisi pengambil keputusan di gerai ritel modern.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "pemasok" && (
          <div className="glass-card p-8 sm:p-12 space-y-8">
            <div className="border-b border-white/60 pb-5">
              <h3 className="text-2xl sm:text-3xl font-medium text-[#1F2A37]">
                Ekosistem Pemasok Limbah Kulit Jeruk
              </h3>
              <p className="text-base text-[#5B6B7A] mt-1">
                Tiga tipe pemasok resmi yang terhubung ke pencatatan insentif waktu nyata di Oranova Ledger.
              </p>
            </div>

            {/* 3 Small Supplier Type Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/75 p-6 rounded-2xl border border-white shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#F2A65A]/20 text-[#D98238] flex items-center justify-center">
                  <Store className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold text-[#1F2A37]">UMKM Minuman Jeruk</h4>
                <p className="text-sm text-[#5B6B7A] leading-relaxed">
                  &ldquo;Kulit jeruk Anda bukan sampah. Setor, kami jemput, Anda dibayar.&rdquo;
                </p>
                <div className="text-[11px] font-mono text-[#2F5D3A] font-semibold pt-2 border-t border-slate-100">
                  Insentif Rp 500/kg · Jemput terjadwal
                </div>
              </div>

              <div className="bg-white/75 p-6 rounded-2xl border border-white shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#2F5D3A]/15 text-[#2F5D3A] flex items-center justify-center">
                  <Factory className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold text-[#1F2A37]">Industri Olahan Buah</h4>
                <p className="text-sm text-[#5B6B7A] leading-relaxed">
                  &ldquo;Alihkan limbah kulit dari biaya buang menjadi pemasukan tercatat.&rdquo;
                </p>
                <div className="text-[11px] font-mono text-[#2F5D3A] font-semibold pt-2 border-t border-slate-100">
                  Volume ratusan kg · Unggah surat jalan
                </div>
              </div>

              <div className="bg-white/75 p-6 rounded-2xl border border-white shadow-sm space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#8FB58A]/25 text-[#2F5D3A] flex items-center justify-center">
                  <Recycle className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-semibold text-[#1F2A37]">Bank Sampah Lokal</h4>
                <p className="text-sm text-[#5B6B7A] leading-relaxed">
                  &ldquo;Tambah jenis setoran bernilai untuk nasabah Anda.&rdquo;
                </p>
                <div className="text-[11px] font-mono text-[#2F5D3A] font-semibold pt-2 border-t border-slate-100">
                  Pembagian insentif per jumlah nasabah
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "auditor" && (
          <div className="glass-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <h3 className="text-2xl sm:text-3xl font-medium text-[#1F2A37]">
                Untuk Auditor Keuangan, Juri IAI, & Investor
              </h3>
              <p className="text-base text-[#5B6B7A]">
                Setiap angka punya rumus transparan, sumber literatur, dan jejak transaksi di Oranova Sustainability Accounting Ledger.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
                {[
                  "Metodologi LCA berbasis literatur bereputasi (Batóri 2019, IPCC 2006 AR6).",
                  "Penetapan HPP berbasis Activity-Based Costing (ABC) termasuk ekstraksi pektin-selulosa.",
                  "Simulasi Break-Even Point (BEP) & ECA termasuk pendapatan ampas kompos.",
                  "Bebas klaim palsu: label data simulasi konsisten di seluruh aplikasi.",
                ].map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-sm text-[#1F2A37]">
                    <CheckCircle2 className="w-4 h-4 text-[#2F5D3A] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center gap-2">
              <div className="bg-white/75 p-5 rounded-2xl border border-white shadow-sm w-full text-left space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#2F5D3A] font-semibold">
                  Standar Pelaporan
                </div>
                <div className="text-sm font-semibold text-[#1F2A37]">
                  IAI PSPK 1 &amp; 2 · IPCC AR6 · ABC Costing
                </div>
                <Link href="/metodologi" className="text-xs font-semibold text-[#D98238] hover:underline inline-flex items-center gap-1 pt-1">
                  Baca Dokumentasi Metodologi <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
