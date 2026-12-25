"use client";

import React, { useState } from "react";
import { hitungBep } from "@/lib/calc";
import {
  BIAYA_TETAP_BULANAN,
  BIAYA_VARIABEL_BATCH,
  HARGA,
  INVESTASI_AWAL,
  KAPASITAS_MODUL_1,
  PRODUKSI_BATCH,
} from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";
import { TrendingUp, CheckCircle2, AlertTriangle, Sliders } from "lucide-react";

export default function InternalBepPage() {
  const sellingPrice = HARGA.jualPerKantong;
  const variableCostFull = BIAYA_VARIABEL_BATCH.totalBatch / PRODUKSI_BATCH.outputTeoretis; // ~120,1617
  const fixedCost = BIAYA_TETAP_BULANAN;

  const [pendapatanSampingan, setPendapatanSampingan] = useState<number>(0); // Default Rp0
  const [currentVolume, setCurrentVolume] = useState<number>(45000);

  const bep = hitungBep(sellingPrice, variableCostFull, fixedCost, pendapatanSampingan);

  const totalRevenue = currentVolume * (sellingPrice + pendapatanSampingan);
  const totalVarCost = currentVolume * variableCostFull;
  const totalCost = fixedCost + totalVarCost;
  const netProfit = totalRevenue - totalCost;
  const isProfitable = netProfit >= 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Cost-Volume-Profit (CVP) · Data simulasi
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Simulasi Titik Impas (Break-Even Point)
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Kapasitas modul 1: {formatNumber(KAPASITAS_MODUL_1)} kantong/bulan. Nilai dihitung penuh dari konstanta dan dibulatkan saat ditampilkan.
        </p>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-[#5B6B7A]">
            Titik Impas (BEP Unit)
          </span>
          <div className="text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
            {formatNumber(bep.bepUnitPerBulan)}
            <span className="text-xs font-normal text-[#5B6B7A] ml-1">pcs / bulan</span>
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Volume minimum untuk menutup biaya tetap {formatRupiah(fixedCost)}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-[#5B6B7A]">
            Margin Kontribusi per Kantong
          </span>
          <div className="text-3xl font-light text-[#2F5D3A] tracking-tight tabular-nums">
            {formatRupiah(bep.marginKontribusiPerUnit, 1)}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Harga jual {formatRupiah(sellingPrice)} − variabel {formatRupiah(variableCostFull, 1)}
          </p>
        </div>

        <div className="bg-[#2F5D3A] text-white rounded-3xl p-6 shadow-md space-y-2">
          <span className="text-[11px] font-semibold text-white/80">
            BEP Nilai Omset
          </span>
          <div className="text-3xl font-light text-white tracking-tight tabular-nums">
            Rp{formatNumber(bep.bepRupiahPerBulan / 1_000_000, 1)} juta
          </div>
          <p className="text-xs text-white/80">
            Pendapatan minimum: {formatRupiah(bep.bepRupiahPerBulan)}/bln
          </p>
        </div>
      </div>

      {/* Proyeksi 5 Tahun & Kelayakan Investasi */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#FAF6EF] pb-3">
          <h2 className="text-base font-semibold text-[#1F2A37] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#2F5D3A]" />
            Kelayakan Investasi Awal ({formatRupiah(INVESTASI_AWAL.total)})
          </h2>
          <span className="text-xs font-mono font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full">
            Proyeksi 5 tahun
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]">
            <span className="text-[#5B6B7A] block">NPV (tingkat diskonto {INVESTASI_AWAL.proyeksi5Tahun.diskontoPersen}%)</span>
            <span className="text-2xl font-semibold text-[#2F5D3A] font-mono tabular-nums mt-1 block">
              Rp{formatNumber(INVESTASI_AWAL.proyeksi5Tahun.npvJuta, 1)} juta
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]">
            <span className="text-[#5B6B7A] block">Internal Rate of Return (IRR)</span>
            <span className="text-2xl font-semibold text-[#1F2A37] font-mono tabular-nums mt-1 block">
              {formatNumber(INVESTASI_AWAL.proyeksi5Tahun.irrPersen, 1)}%
            </span>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]">
            <span className="text-[#5B6B7A] block">Payback Period</span>
            <span className="text-2xl font-semibold text-[#D98238] font-mono tabular-nums mt-1 block">
              {formatNumber(INVESTASI_AWAL.proyeksi5Tahun.paybackTahun, 1)} tahun
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Volume Simulator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#1F2A37] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#2F5D3A]" />
              Simulasi Volume Penjualan Bulanan
            </h2>
            <p className="text-xs text-[#5B6B7A]">
              Uji laba/rugi operasional hingga kapasitas modul 1 ({formatNumber(KAPASITAS_MODUL_1)} kantong/bulan).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setCurrentVolume(45000)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 45000 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              45rb
            </button>
            <button
              onClick={() => setCurrentVolume(83269)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 83269 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              BEP (83,3rb)
            </button>
            <button
              onClick={() => setCurrentVolume(100000)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 100000 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              100rb
            </button>
            <button
              onClick={() => setCurrentVolume(150000)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 150000 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              150rb (Kapasitas)
            </button>
          </div>
        </div>

        <input
          type="range"
          min="20000"
          max="150000"
          step="5000"
          value={currentVolume}
          onChange={(e) => setCurrentVolume(Number(e.target.value))}
          className="w-full accent-[#2F5D3A] cursor-pointer h-2 bg-neutral-200 rounded-lg"
        />

        {/* Input Opsional: Pendapatan Sampingan Ampas Kompos */}
        <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#1F2A37]">
              Simulasi Opsional Pendapatan Ampas Kompos per Kantong:
            </span>
            <span className="font-mono font-bold text-[#2F5D3A]">
              +{formatRupiah(pendapatanSampingan)} / pcs (BEP menjadi {formatNumber(bep.bepUnitPerBulan)} pcs)
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={pendapatanSampingan}
            onChange={(e) => setPendapatanSampingan(Number(e.target.value))}
            className="w-full accent-[#D98238] cursor-pointer h-2 bg-white rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-[#5B6B7A] font-mono">
            <span>Rp0 (Default)</span>
            <span>Rp15/pcs</span>
            <span>Rp30/pcs</span>
          </div>
        </div>

        {/* Real-time P&L Statement */}
        <div className={`p-6 rounded-2xl border transition-all ${
          isProfitable ? "bg-[#2F5D3A]/5 border-[#2F5D3A]/30" : "bg-[#D98238]/5 border-[#D98238]/30"
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-[#FAF6EF]">
            <div>
              <div className="text-xs font-semibold text-[#5B6B7A]">
                Laba / Rugi Operasional pada {formatNumber(currentVolume)} pcs/bulan
              </div>
              <div className={`text-3xl font-bold mt-1 tabular-nums ${isProfitable ? "text-[#2F5D3A]" : "text-[#D98238]"}`}>
                {netProfit >= 0 ? "+" : "-"}Rp{formatNumber(Math.abs(netProfit) / 1_000_000, 1)} juta
                <span className="text-xs font-normal ml-2">/ bulan ({netProfit >= 0 ? "+" : "-"}{formatRupiah(Math.abs(Math.round(netProfit)))})</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isProfitable ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2F5D3A]/10 text-[#2F5D3A] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Di atas titik impas
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D98238]/10 text-[#D98238] text-xs font-semibold">
                  <AlertTriangle className="w-4 h-4" /> Kurang {formatNumber(bep.bepUnitPerBulan - currentVolume)} pcs menuju BEP
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs">
            <div>
              <span className="text-[#5B6B7A] block">Total Pendapatan:</span>
              <span className="font-semibold text-[#1F2A37] text-sm font-mono tabular-nums">{formatRupiah(Math.round(totalRevenue))}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Total Biaya Variabel:</span>
              <span className="font-semibold text-[#1F2A37] text-sm font-mono tabular-nums">{formatRupiah(Math.round(totalVarCost))}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Total Biaya Tetap:</span>
              <span className="font-semibold text-[#1F2A37] text-sm font-mono tabular-nums">{formatRupiah(fixedCost)}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Margin Operasi:</span>
              <span className="font-semibold text-[#1F2A37] text-sm font-mono tabular-nums">{formatNumber((netProfit / totalRevenue) * 100, 1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
