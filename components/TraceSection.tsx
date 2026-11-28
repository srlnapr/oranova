"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, QrCode, ArrowRight, Factory, Store, ShoppingBag, ChevronRight } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function TraceSection() {
  const [searchId, setSearchId] = useState("BCH-2027-011");
  const [hasSearched, setHasSearched] = useState(true);

  // Mock trace chain for BCH-2027-011
  const traceData = {
    batchId: "BCH-2027-011",
    tanggal: "18 Mei 2027",
    beratKulit: "500 kg",
    outputKantong: "12.780 kantong",
    mitraUmkm: [
      { nama: "Es Jeruk Bu Sari", setoranId: "STR-2027-0291", kg: "12,5 kg", status: "Dibayar" },
      { nama: "Jus Segar Berkah", setoranId: "STR-2027-0292", kg: "18,0 kg", status: "Dibayar" },
      { nama: "Warung Es Barokah", setoranId: "STR-2027-0293", kg: "14,5 kg", status: "Dibayar" },
    ],
    pesananTerkait: {
      orderId: "ORD-2027-0142",
      klien: "MartKita (Cabang Purwokerto Sudirman)",
      volume: "25.000 kantong",
      co2eDihindari: "826 kg CO2e",
    },
  };

  return (
    <section id="lacak" className="py-24 lg:py-32 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow-pill mb-4">
            <QrCode className="w-3.5 h-3.5 text-[#2F5D3A]" />
            <span>Ketertelusuran End-to-End</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Pegang kantongnya. <span className="font-semibold text-[#2F5D3A]">Lacak asalnya</span>.
          </h2>
          <p className="mt-4 text-base text-[#5B6B7A]">
            Setiap kantong Oranova membawa kode batch unik. Masukkan kodenya di bawah
            atau scan QR code di prototipe fisik kantong Anda.
          </p>
        </div>

        {/* Search Box in Gino Glass Card */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8292A1]" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Masukkan ID Batch (contoh: BCH-2027-011) atau ID Pesanan..."
                className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white/70 border border-white/80 font-mono text-sm text-[#1F2A37] placeholder-[#8292A1] focus:outline-none focus:ring-2 focus:ring-[#2F5D3A] backdrop-blur-md shadow-sm"
              />
            </div>
            <button
              onClick={() => setHasSearched(true)}
              className="btn-primary"
            >
              <span>Lacak Sekarang</span>
              <span className="btn-icon-circle">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Quick preset chips */}
          <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-white/60 text-xs text-[#5B6B7A]">
            <span>Coba kode contoh:</span>
            <button
              onClick={() => {
                setSearchId("BCH-2027-011");
                setHasSearched(true);
              }}
              className="px-3 py-1 rounded-full bg-white/60 hover:bg-white/90 font-mono font-medium text-[#2F5D3A] border border-white/80 transition-colors shadow-sm"
            >
              BCH-2027-011 (Batch Fisik)
            </button>
            <button
              onClick={() => {
                setSearchId("ORD-2027-0142");
                setHasSearched(true);
              }}
              className="px-3 py-1 rounded-full bg-white/60 hover:bg-white/90 font-mono font-medium text-[#2F5D3A] border border-white/80 transition-colors shadow-sm"
            >
              ORD-2027-0142 (Pesanan Ritel)
            </button>
          </div>
        </div>

        {/* Trace Chain Visual Result */}
        {hasSearched && (
          <div className="glass-card-static p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 border-b border-white/60 mb-6">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2F5D3A]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
                  Rantai Ketertelusuran Terverifikasi
                </span>
              </div>
              <span className="text-xs font-mono text-[#5B6B7A]">
                Audit Hash: SHA-256 Valid
              </span>
            </div>

            {/* 3 Steps Chain: UMKM -> Batch -> Ritel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              
              {/* Node 1: UMKM Pemasok */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#F2A65A]/20 text-[#F2A65A] flex items-center justify-center mb-3">
                    <Store className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase text-[#F2A65A] bg-[#F2A65A]/15 px-2.5 py-0.5 rounded-full">
                    Sumber Bahan Baku
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    6 UMKM Mitra Banyumas
                  </h4>
                  <div className="mt-3 space-y-2 text-xs">
                    {traceData.mitraUmkm.map((u, i) => (
                      <div key={i} className="flex justify-between items-center text-[#5B6B7A] bg-white/60 p-2 rounded-xl border border-white/70">
                        <span className="font-medium text-[#1F2A37]">{u.nama}</span>
                        <span className="font-mono">{u.kg}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#2F5D3A] font-semibold mt-4 pt-3 border-t border-white/60">
                  ✓ 500 kg kulit tersortir
                </p>
              </div>

              {/* Node 2: Batch Ekstrusi */}
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border-2 border-[#8FB58A] shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/15 text-[#2F5D3A] flex items-center justify-center mb-3">
                    <Factory className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full">
                    Batch Produksi
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    ID: {traceData.batchId}
                  </h4>
                  <div className="mt-3 space-y-1.5 text-xs text-[#5B6B7A]">
                    <p>Produksi: <strong className="text-[#1F2A37] font-semibold">{traceData.tanggal}</strong></p>
                    <p>Metode: <strong className="text-[#1F2A37] font-semibold">Heat Pump + Blown Film</strong></p>
                    <p>Output: <strong className="text-[#1F2A37] font-semibold">{traceData.outputKantong}</strong></p>
                    <p>Status QC: <strong className="text-[#2F5D3A] font-semibold">Lolos Uji Tarik</strong></p>
                  </div>
                </div>
                <p className="text-[11px] text-[#2F5D3A] font-semibold mt-4 pt-3 border-t border-white/60">
                  ✓ HPP ABC: Rp 534 / kantong
                </p>
              </div>

              {/* Node 3: Pesanan Klien Ritel */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/15 text-[#2F5D3A] flex items-center justify-center mb-3">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold uppercase text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full">
                    Penerima Akhir
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    {traceData.pesananTerkait.klien}
                  </h4>
                  <div className="mt-3 space-y-1.5 text-xs text-[#5B6B7A]">
                    <p>ID Pesanan: <span className="font-mono font-bold text-[#1F2A37]">{traceData.pesananTerkait.orderId}</span></p>
                    <p>Volume: <strong className="text-[#1F2A37] font-semibold">{traceData.pesananTerkait.volume}</strong></p>
                    <p>Dampak Iklim: <strong className="text-[#2F5D3A] font-semibold">{traceData.pesananTerkait.co2eDihindari}</strong></p>
                  </div>
                </div>
                <Link
                  href="/ritel"
                  className="inline-flex items-center justify-between text-xs font-semibold text-[#2F5D3A] hover:text-[#1F2A37] mt-4 pt-3 border-t border-white/60 transition-colors"
                >
                  <span>Lihat di Dashboard Ritel</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
