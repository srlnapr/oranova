"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, QrCode, ArrowRight, Factory, Store, ShoppingBag, ChevronRight } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";
import { BATCH_LIST } from "@/lib/data/batch";
import { SETORAN_LIST } from "@/lib/data/setoran";
import { PESANAN_LIST } from "@/lib/data/pesanan";
import { hitungAbcBatch, hitungDampakKantong } from "@/lib/calc";
import { formatNumber, formatRupiah } from "@/lib/utils";

export function TraceSection() {
  const [searchId, setSearchId] = useState("BCH-2027-011");
  const [hasSearched, setHasSearched] = useState(true);

  const batch = BATCH_LIST.find((b) => b.id === "BCH-2027-011") || BATCH_LIST[0];
  const pemasokSetoran = SETORAN_LIST.filter((s) => s.batchId === batch.id);
  const pesanan = PESANAN_LIST.find((p) => p.batchIds.includes(batch.id)) || PESANAN_LIST[0];
  const dampakOrder = hitungDampakKantong(pesanan.unit);
  const abcJuni = hitungAbcBatch(45_000);

  const traceData = {
    batchId: batch.id,
    tanggal: "18 Mei 2027",
    beratKulit: `${batch.kulitInputKg} kg`,
    outputKantong: `${formatNumber(batch.outputLulusQc)} realisasi simulasi (${formatNumber(batch.outputTeoretis)} output standar)`,
    hppPerKantong: formatRupiah(Math.round(abcJuni.hppPerKantong)),
    mitraPemasok: pemasokSetoran,
    pesananTerkait: {
      orderId: pesanan.id,
      klien: `${pesanan.klienNama} (${pesanan.cabangNama})`,
      volume: `${formatNumber(pesanan.unit)} kantong`,
      co2eDihindari: `${formatNumber(Math.round(dampakOrder.netCo2eDihindari))} kg CO₂e dihindari`,
      jejakScope3: `${formatNumber(Math.round(dampakOrder.jejakScope3Kategori1Kg))} kg CO₂e jejak Scope 3`,
    },
  };

  return (
    <section id="lacak" className="scroll-mt-20 py-12 lg:py-16 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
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
                <span className="text-xs font-semibold text-[#2F5D3A]">
                  Rantai Ketertelusuran (Data Simulasi)
                </span>
              </div>
              <span className="text-xs font-mono text-[#5B6B7A]">
                Catatan Simulasi Ledger
              </span>
            </div>

            {/* 3 Steps Chain: Pemasok -> Batch -> Ritel */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">

              {/* Node 1: Pemasok */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#F2A65A]/20 text-[#F2A65A] flex items-center justify-center mb-3">
                    <Store className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-[#F2A65A] bg-[#F2A65A]/15 px-2.5 py-0.5 rounded-full">
                    Sumber Bahan Baku
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    {traceData.mitraPemasok.length} Pemasok Banyumas
                  </h4>
                  <div className="mt-3 space-y-1.5 text-xs">
                    {traceData.mitraPemasok.map((u, i) => (
                      <div key={i} className="flex justify-between items-center text-[#5B6B7A] bg-white/60 px-2.5 py-1.5 rounded-xl border border-white/70">
                        <span className="font-medium text-[#1F2A37] truncate pr-2">{u.umkmNama}</span>
                        <span className="font-mono shrink-0">{formatNumber(u.beratKg, 1)} kg</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-[#2F5D3A] font-semibold mt-4 pt-3 border-t border-white/60">
                  ✓ 500 kg kulit tersortir (Rp500/kg)
                </p>
              </div>

              {/* Node 2: Batch Ekstrusi */}
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border-2 border-[#8FB58A] shadow-md flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/15 text-[#2F5D3A] flex items-center justify-center mb-3">
                    <Factory className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full">
                    Batch Produksi
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    ID: {traceData.batchId}
                  </h4>
                  <div className="mt-3 space-y-1.5 text-xs text-[#5B6B7A]">
                    <p>Produksi: <strong className="text-[#1F2A37] font-semibold">{traceData.tanggal}</strong></p>
                    <p>Metode: <strong className="text-[#1F2A37] font-semibold">Heat Pump (220 kWh) + Blown Film</strong></p>
                    <p>Output: <strong className="text-[#1F2A37] font-semibold">{traceData.outputKantong}</strong></p>
                    <p>Status QC: <strong className="text-[#2F5D3A] font-semibold">Simulasi: target uji (SNI 7188-7:2022)</strong></p>
                  </div>
                </div>
                <p className="text-[11px] text-[#2F5D3A] font-semibold mt-4 pt-3 border-t border-white/60">
                  ✓ HPP ABC (45rb pcs): {traceData.hppPerKantong} / kantong
                </p>
              </div>

              {/* Node 3: Pesanan Klien Ritel */}
              <div className="bg-white/70 backdrop-blur-md rounded-2xl p-5 border border-white/80 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/15 text-[#2F5D3A] flex items-center justify-center mb-3">
                    <ShoppingBag className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full">
                    Penerima Akhir
                  </span>
                  <h4 className="font-semibold text-base text-[#1F2A37] mt-2">
                    {traceData.pesananTerkait.klien}
                  </h4>
                  <div className="mt-3 space-y-1.5 text-xs text-[#5B6B7A]">
                    <p>ID Pesanan: <span className="font-mono font-bold text-[#1F2A37]">{traceData.pesananTerkait.orderId}</span></p>
                    <p>Volume: <strong className="text-[#1F2A37] font-semibold">{traceData.pesananTerkait.volume}</strong></p>
                    <p>Jejak Produk: <strong className="text-[#1F2A37] font-semibold">{traceData.pesananTerkait.jejakScope3}</strong></p>
                    <p>Emisi Dihindari: <strong className="text-[#2F5D3A] font-semibold">{traceData.pesananTerkait.co2eDihindari}</strong></p>
                  </div>
                </div>
                <Link
                  href="/lacak/BCH-2027-011"
                  className="inline-flex items-center justify-between text-xs font-semibold text-[#2F5D3A] hover:text-[#1F2A37] mt-4 pt-3 border-t border-white/60 transition-colors"
                >
                  <span>Buka Detail QR Batch</span>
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
