"use client";

import React, { useState } from "react";
import Link from "next/link";
import { pesananMartKita } from "@/lib/data/pesanan";
import { hitungDampakKantong } from "@/lib/calc";
import { formatNumber } from "@/lib/utils";
import { Award, Download, Printer, QrCode, ExternalLink, Calendar, CheckCircle2, Leaf, ShieldCheck, Sparkles } from "lucide-react";

export default function SertifikatPage() {
  const [selectedOrder, setSelectedOrder] = useState(pesananMartKita[0]);
  const dampak = hitungDampakKantong(selectedOrder.jumlahPcs);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
            Verifikasi & Klaim ESG
          </span>
          <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
            Sertifikat Dampak Oranova
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Sertifikat dampak berisi data jejak Scope 3 Kategori 1 dan emisi yang dihindari (dilaporkan terpisah), dirancang untuk mendukung audit PSPK 1 &amp; PSPK 2. (Data simulasi)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="btn-ghost flex items-center gap-2 text-xs font-medium px-4 py-2"
          >
            <Printer className="w-3.5 h-3.5 text-slate-600" />
            Cetak Sertifikat
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Selector */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
            Pilih Pesanan (Data Simulasi)
          </h2>
          <div className="space-y-2.5">
            {pesananMartKita.map((ord) => {
              const d = hitungDampakKantong(ord.jumlahPcs);
              const isSelected = ord.id === selectedOrder.id;
              return (
                <button
                  key={ord.id}
                  onClick={() => setSelectedOrder(ord)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border ${
                    isSelected
                      ? "bg-white shadow-lg border-emerald-500/40 ring-2 ring-emerald-500/20"
                      : "bg-white/60 hover:bg-white border-white/60 hover:border-white shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                      {ord.id}
                    </span>
                    <span className="text-[11px] text-slate-500">{ord.tanggal}</span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-slate-800">
                    {ord.namaCabang}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
                    <span>{ord.jumlahPcs.toLocaleString("id-ID")} pcs</span>
                    <span className="font-medium text-emerald-700">
                      {formatNumber(d.netEmisiTerhindarKg, 1)} kg CO₂e
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Certificate Canvas */}
        <div className="lg:col-span-8">
          <div className="glass-card p-6 sm:p-10 border-2 border-emerald-700/20 relative overflow-hidden bg-gradient-to-br from-white via-white/95 to-emerald-50/40 shadow-2xl">
            {/* Watermark bg pattern */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-emerald-100/40 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-amber-100/30 rounded-tr-full pointer-events-none" />

            {/* Certificate Header */}
            <div className="relative border-b border-emerald-900/10 pb-6 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-800 flex items-center justify-center text-white">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-base font-bold text-slate-900 tracking-tight">ORANOVA IMPACT REGISTRY</div>
                    <div className="text-[10px] text-slate-500 tracking-wider uppercase">Dokumen Dampak Internal (Simulasi)</div>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-[10px] uppercase tracking-widest text-emerald-800 font-semibold bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                    Sertifikat Dampak Oranova · CERT-{selectedOrder.id}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-slate-900 mt-1">
                    Sertifikat Dampak Oranova (Scope 3 &amp; Emisi Dihindari)
                  </h3>
                  <p className="text-xs text-slate-500">
                    Memisahkan Jejak Scope 3 Kategori 1 dari Informasi Tambahan Emisi Dihindari sesuai panduan WBCSD &amp; GHG Protocol.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-200/80 text-center">
                <QrCode className="w-16 h-16 text-slate-800 mx-auto" />
                <span className="text-[9px] font-mono text-slate-500 mt-1 block">
                  Scan to Verify
                </span>
              </div>
            </div>

            {/* Recipient Details */}
            <div className="relative py-6 border-b border-emerald-900/10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Diberikan Kepada:</div>
                <div className="text-lg font-semibold text-slate-900 mt-0.5">PT MartKita Retail Indonesia</div>
                <div className="text-xs text-slate-600">Cabang: {selectedOrder.namaCabang}</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Identitas Pesanan & Batch:</div>
                <div className="text-sm font-medium text-slate-800 mt-0.5">
                  ID Pesanan: <span className="font-mono">{selectedOrder.id}</span>
                </div>
                <div className="text-xs text-slate-600">
                  Batch Oranova: <span className="font-mono font-medium text-emerald-800">{selectedOrder.batchList.join(", ")}</span>
                </div>
                <div className="text-xs text-slate-600">
                  Tanggal Pengiriman: {selectedOrder.tanggal}
                </div>
              </div>
            </div>

            {/* Impact Highlights: Memisahkan Scope 3 Kategori 1 & Emisi Dihindari */}
            <div className="relative py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-200/60">
                <div className="text-[10px] uppercase tracking-wider text-sky-800 font-semibold">
                  1. Jejak Scope 3 Kategori 1
                </div>
                <div className="text-2xl font-bold text-sky-900 mt-1">
                  {formatNumber(dampak.co2eProduksiSendiri, 1)}
                  <span className="text-xs font-normal text-sky-700 ml-1">kg CO₂e</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Emisi inventaris kantong dibeli (vs HDPE: {formatNumber(dampak.emisiProduksiHdpeKg, 1)} kg CO₂e)
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/60">
                <div className="text-[10px] uppercase tracking-wider text-emerald-800 font-semibold">
                  2. Emisi Dihindari (Info Tambahan)
                </div>
                <div className="text-2xl font-bold text-emerald-900 mt-1">
                  {formatNumber(dampak.netEmisiTerhindarKg, 1)}
                  <span className="text-xs font-normal text-emerald-700 ml-1">kg CO₂e</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Metana TPA + plastik fosil dihindari (tidak dikurangkan dari Scope 3)
                </p>
              </div>

              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/60">
                <div className="text-[10px] uppercase tracking-wider text-amber-800 font-semibold">
                  Limbah Jeruk Tervalorisasi
                </div>
                <div className="text-2xl font-bold text-amber-900 mt-1">
                  {formatNumber(dampak.kulitJerukBasahKg, 1)}
                  <span className="text-xs font-normal text-amber-700 ml-1">kg</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">
                  Dari pemasok UMKM, industri buah, &amp; bank sampah
                </p>
              </div>
            </div>

            {/* Methodology Note */}
            <div className="relative p-4 rounded-xl bg-slate-50 border border-slate-200/70 text-xs text-slate-600 space-y-1">
              <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                Catatan Metodologi & Kepatuhan IAI PSPK 2 (Simulasi):
              </div>
              <p>
                Perhitungan menggunakan koefisien IPCC 2006 (GWP biogenik CH₄ = 27,0; faktor TPA 0,4017), listrik pengeringan 220 kWh/batch + ekstrusi 73,8 kWh/batch, serta asumsi faktor bahan pendukung 2,0 kg CO₂e/kg sampai tersedia LCA penuh. Jejak Scope 3 Kategori 1 (23,18 g/kantong) dan emisi dihindari (9,19 g/kantong) dilaporkan terpisah; emisi penjemputan &amp; akhir masa pakai belum dihitung.
              </p>
            </div>

            {/* Signatures & Footer */}
            <div className="relative pt-8 mt-6 border-t border-emerald-900/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4 text-xs text-slate-500">
                <div className="text-center sm:text-left">
                  <div className="font-semibold text-slate-800 text-xs">Disusun oleh Tim Akuntansi Oranova</div>
                  <div className="text-[10px] text-slate-500">Belum diverifikasi pihak ketiga</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={`/lacak/${selectedOrder.batchList[0]}`}
                  className="btn-ghost flex items-center gap-2 text-xs font-medium px-4 py-2"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                  Lihat Audit Trail
                </Link>
                <button
                  onClick={handlePrint}
                  className="btn-primary flex items-center gap-2 text-xs font-medium px-4 py-2"
                >
                  <Download className="w-3.5 h-3.5 text-white" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
