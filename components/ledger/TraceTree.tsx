"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Store, Factory, ShoppingBag, CheckCircle2, ChevronRight, Copy, Check, ArrowRight, ShieldCheck, Sparkles, Scale } from "lucide-react";
import { SETORAN_LIST, Setoran } from "@/lib/data/setoran";
import { BATCH_LIST, Batch } from "@/lib/data/batch";
import { PESANAN_LIST, Pesanan } from "@/lib/data/pesanan";
import { hitungAbcBatch } from "@/lib/calc";
import { formatNumber, formatRupiah } from "@/lib/utils";

interface TraceTreeProps {
  initialId?: string;
  targetId?: string;
}

export function TraceTree({ initialId, targetId = "BCH-2027-011" }: TraceTreeProps) {
  const effectiveId = initialId || targetId;
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedSetoran, setSelectedSetoran] = useState<Setoran | null>(SETORAN_LIST[0]);

  // Find batch and related order
  const activeBatch = BATCH_LIST.find((b) => b.id === effectiveId) || BATCH_LIST[0];
  const relatedOrder = PESANAN_LIST.find((p) => p.batchIds.includes(activeBatch.id)) || PESANAN_LIST[0];
  const batchSetorans = SETORAN_LIST.filter((s) => s.batchId === activeBatch.id);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Overview Banner */}
      <div className="glass-card p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F5D3A]/10 text-[#2F5D3A] text-xs font-semibold mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Simulasi Rantai Pasok · Data Simulasi</span>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl sm:text-3xl font-normal text-[#1F2A37] tracking-tight">
              Batch: <span className="font-mono font-bold text-[#2F5D3A]">{activeBatch.id}</span>
            </h2>
            <button
              onClick={() => handleCopy(activeBatch.id)}
              className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-[#5B6B7A] hover:text-[#1F2A37] border border-white transition-colors"
              title="Salin ID Batch"
            >
              {copiedId === activeBatch.id ? <Check className="w-4 h-4 text-[#2F5D3A]" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs sm:text-sm text-[#5B6B7A] mt-1">
            Produksi: {activeBatch.tanggalProduksi} · Bahan Baku: {activeBatch.kulitInputKg} kg kulit jeruk basah dari {batchSetorans.length} pemasok
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href={`/ritel/pesanan/${relatedOrder.id}`}
            className="btn-primary !py-2.5 !px-5 !text-xs"
          >
            <span>Lihat Pesanan Ritel</span>
            <span className="btn-icon-circle !w-5 !h-5">
              <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        </div>
      </div>

      {/* 3-Level Interactive Trace Tree */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column: Visual Tree Structure (8 cols) */}
        <div className="lg:col-span-8 space-y-6">

          {/* Level 1: Pesanan Klien Ritel */}
          <div className="glass-card p-6 border-l-4 border-l-[#2F5D3A] relative">
            <div className="flex items-center justify-between pb-3 border-b border-white/60 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#2F5D3A] font-semibold">
                    Tingkat 1 · Klien Ritel Pemesan
                  </span>
                  <h3 className="text-base font-semibold text-[#1F2A37]">
                    {relatedOrder.klienNama} ({relatedOrder.cabangNama})
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono bg-white/80 px-2.5 py-1 rounded-full border border-white text-[#1F2A37] font-semibold">
                {relatedOrder.id}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">Jumlah Kantong</span>
                <span className="font-semibold text-sm text-[#1F2A37] tabular-nums">
                  {formatNumber(relatedOrder.unit)} pcs
                </span>
              </div>
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">HDPE Tergantikan</span>
                <span className="font-semibold text-sm text-[#1F2A37] tabular-nums">
                  {formatNumber(relatedOrder.hdpeTergantikanKg, 1)} kg
                </span>
              </div>
              <div className="bg-[#2F5D3A]/10 p-3 rounded-2xl border border-[#2F5D3A]/15">
                <span className="text-[#2F5D3A] block text-[11px] font-medium">Dihindari / Scope 3</span>
                <span className="font-semibold text-sm text-[#2F5D3A] tabular-nums font-mono">
                  {relatedOrder.co2eDihindariKg} / {relatedOrder.jejakScope3Kg} kg
                </span>
              </div>
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">Status Delivery</span>
                <span className="font-semibold text-sm text-[#2F5D3A] flex items-center gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5D3A]" /> {relatedOrder.status}
                </span>
              </div>
            </div>
          </div>

          {/* Connector Line 1 */}
          <div className="flex justify-center -my-3 relative z-10">
            <div className="w-0.5 h-8 bg-gradient-to-b from-[#2F5D3A] to-[#8FB58A]" />
          </div>

          {/* Level 2: Batch Ekstrusi Produksi */}
          <div className="glass-card p-6 border-l-4 border-l-[#8FB58A] relative">
            <div className="flex items-center justify-between pb-3 border-b border-white/60 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#8FB58A]/20 text-[#2F5D3A] flex items-center justify-center">
                  <Factory className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#2F5D3A] font-semibold">
                    Tingkat 2 · Batch Manufaktur Bioplastik
                  </span>
                  <h3 className="text-base font-semibold text-[#1F2A37]">
                    Batch ID: {activeBatch.id}
                  </h3>
                </div>
              </div>
              <span className="text-xs font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-1 rounded-full">
                QC Status: {activeBatch.statusQc}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">Kulit Basah</span>
                <span className="font-semibold text-sm text-[#1F2A37] tabular-nums">
                  {activeBatch.kulitInputKg} kg
                </span>
              </div>
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">Output Standar</span>
                <span className="font-semibold text-sm text-[#1F2A37] tabular-nums">
                  {formatNumber(activeBatch.outputTeoretis)} pcs
                </span>
              </div>
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">Energi Heat Pump</span>
                <span className="font-semibold text-sm text-[#1F2A37] tabular-nums">
                  {activeBatch.kwhPengering} kWh
                </span>
              </div>
              <div className="bg-white/60 p-3 rounded-2xl border border-white/70">
                <span className="text-[#5B6B7A] block text-[11px]">HPP Penuh (45k/bln)</span>
                <span className="font-semibold text-sm text-[#2F5D3A] font-mono">
                  {formatRupiah(Math.round(hitungAbcBatch(45_000).hppPenuhPerKantong))}/kantong
                </span>
              </div>
            </div>
          </div>

          {/* Connector Line 2 */}
          <div className="flex justify-center -my-3 relative z-10">
            <div className="w-0.5 h-8 bg-gradient-to-b from-[#8FB58A] to-[#F2A65A]" />
          </div>

          {/* Level 3: Setoran UMKM Pemasok */}
          <div className="glass-card p-6 border-l-4 border-l-[#F2A65A] relative">
            <div className="flex items-center justify-between pb-3 border-b border-white/60 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#F2A65A]/20 text-[#F2A65A] flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F2A65A] font-semibold">
                    Tingkat 3 · Sumber Limbah Kulit ({batchSetorans.length} Setoran Pemasok)
                  </span>
                  <h3 className="text-base font-semibold text-[#1F2A37]">
                    Kemitraan Pemasok Limbah Kulit Jeruk Banyumas
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono bg-white/70 px-2.5 py-1 rounded-full border border-white text-[#5B6B7A]">
                Tarif Beli: Rp500/kg
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {batchSetorans.map((s) => {
                const isSelected = selectedSetoran?.id === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSetoran(s)}
                    className={`text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${isSelected
                        ? "bg-white border-[#2F5D3A] shadow-md ring-1 ring-[#2F5D3A]"
                        : "bg-white/60 hover:bg-white/90 border-white/80"
                      }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-xs text-[#1F2A37]">{s.umkmNama}</span>
                        <span className="text-[10px] font-mono text-[#5B6B7A] bg-neutral-100 px-1.5 py-0.5 rounded">
                          {s.id}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#5B6B7A] mt-0.5">
                        Setor: {s.tanggal} · Status: <span className="text-[#2F5D3A] font-medium">{s.status}</span>
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono font-bold text-[#1F2A37] block">
                        {Number.isInteger(s.beratKg) ? formatNumber(s.beratKg, 0) : formatNumber(s.beratKg, 1)} kg
                      </span>
                      <span className="text-[10px] text-[#2F5D3A] font-semibold">{formatRupiah(s.insentifRp)}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Node Details & Certificate Stamp (4 cols) */}
        <div className="lg:col-span-4 space-y-6">

          {/* Selected Setoran Details Card */}
          {selectedSetoran && (
            <div className="glass-card p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/60">
                <span className="text-xs font-semibold text-[#1F2A37]">Rincian Setoran Pemasok</span>
                <span className="text-[10px] font-mono bg-[#2F5D3A]/10 text-[#2F5D3A] px-2 py-0.5 rounded-full font-semibold">
                  {selectedSetoran.status}
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="text-[#5B6B7A] block text-[11px]">Nama Pemasok Mitra</span>
                  <span className="font-semibold text-sm text-[#1F2A37]">{selectedSetoran.umkmNama}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white/60 p-2.5 rounded-xl border border-white/70">
                    <span className="text-[#5B6B7A] block text-[10px]">Berat Ditimbang</span>
                    <span className="font-bold text-[#1F2A37] font-mono">
                      {Number.isInteger(selectedSetoran.beratKg) ? formatNumber(selectedSetoran.beratKg, 0) : formatNumber(selectedSetoran.beratKg, 1)} kg
                    </span>
                  </div>
                  <div className="bg-white/60 p-2.5 rounded-xl border border-white/70">
                    <span className="text-[#5B6B7A] block text-[10px]">Insentif Diterima</span>
                    <span className="font-bold text-[#2F5D3A] font-mono">{formatRupiah(selectedSetoran.insentifRp)}</span>
                  </div>
                </div>
                <div>
                  <span className="text-[#5B6B7A] block text-[11px]">Dampak Lingkungan Setoran Ini</span>
                  <p className="text-[#2F5D3A] font-medium pt-0.5">
                    Mencegah ~{formatNumber(selectedSetoran.beratKg * 0.4017, 1)} kg CO₂e gas metana TPA (GWP biogenik 27,0).
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/60">
                <Link
                  href="/pemasok"
                  className="btn-ghost w-full text-center !py-2.5 !text-xs"
                >
                  Lihat Portal Pemasok
                </Link>
              </div>
            </div>
          )}

          {/* Audit Integrity Badge Card */}
          <div className="glass-card p-6 bg-gradient-to-br from-white/70 via-white/50 to-[#C9DDC4]/30 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#2F5D3A] text-white flex items-center justify-center shadow-md">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#1F2A37]">Kepatuhan PSPK 2 (Simulasi)</h4>
                <p className="text-[11px] text-[#5B6B7A]">Dirancang untuk mendukung audit</p>
              </div>
            </div>

            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Setiap lembar kantong dengan QR code ini terhubung ke ID Batch yang mencatat konsumsi bahan baku, pemakaian listrik, dan riwayat setoran 6 pemasok (UMKM, industri olahan buah, &amp; bank sampah) dari data terpusat.
            </p>

            <div className="pt-2 text-[11px] font-mono text-[#5B6B7A] bg-white/60 p-2.5 rounded-xl border border-white/80">
              Status Ledger: Data Simulasi MVP
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default TraceTree;
