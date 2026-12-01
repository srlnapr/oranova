"use client";

import React, { useState } from "react";
import { hitungBep } from "@/lib/calc";
import { TrendingUp, CheckCircle2, AlertTriangle, Sliders } from "lucide-react";

export default function InternalBepPage() {
  const [sellingPrice, setSellingPrice] = useState<number>(450);
  const [variableCost, setVariableCost] = useState<number>(84);
  const [fixedCost, setFixedCost] = useState<number>(20240500);
  const [pendapatanSampingan, setPendapatanSampingan] = useState<number>(9);
  const [currentVolume, setCurrentVolume] = useState<number>(45000);

  const bep = hitungBep(sellingPrice, variableCost, fixedCost, pendapatanSampingan);

  // Profit calculation termasuk pendapatan sampingan ampas kompos
  const totalRevenue = currentVolume * (sellingPrice + pendapatanSampingan);
  const totalVarCost = currentVolume * variableCost;
  const totalCost = fixedCost + totalVarCost;
  const netProfit = totalRevenue - totalCost;
  const isProfitable = netProfit >= 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Cost-Volume-Profit (CVP) Analysis
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Simulasi Titik Impas (Break-Even Point)
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Eksplorasi hubungan antara volume produksi, margin kontribusi, dan profitabilitas operasional Oranova.
        </p>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
            Titik Impas (BEP Unit)
          </span>
          <div className="text-3xl font-light text-[#1F2A37] tracking-tight">
            {bep.bepUnitPerBulan.toLocaleString("id-ID")}
            <span className="text-xs font-normal text-[#5B6B7A] ml-1">pcs / bulan</span>
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Volume minimum bulanan untuk menutup beban tetap
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
            Margin Kontribusi per Kantong
          </span>
          <div className="text-3xl font-light text-[#2F5D3A] tracking-tight">
            Rp {bep.marginKontribusiPerUnit}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Rasio Margin: {((bep.marginKontribusiPerUnit / sellingPrice) * 100).toFixed(1)}% dari harga jual Rp {sellingPrice}
          </p>
        </div>

        <div className="bg-[#2F5D3A] text-white rounded-3xl p-6 shadow-md space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
            BEP Nilai Omset
          </span>
          <div className="text-3xl font-light text-white tracking-tight">
            Rp {(bep.bepRupiahPerBulan / 1000000).toFixed(2)} jt
          </div>
          <p className="text-xs text-white/80">
            Pendapatan minimum: Rp {bep.bepRupiahPerBulan.toLocaleString("id-ID")}
          </p>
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
              Uji laba/rugi operasional pada berbagai level kapasitas pabrik.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentVolume(45000)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 45000 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              Juni (45k)
            </button>
            <button
              onClick={() => setCurrentVolume(55302)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 55302 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              BEP (55,3k)
            </button>
            <button
              onClick={() => setCurrentVolume(100000)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                currentVolume === 100000 ? "bg-[#2F5D3A] text-white border-[#2F5D3A]" : "bg-white text-[#5B6B7A] border-[#E2D7C3]"
              }`}
            >
              Target (100k)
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
              Pendapatan Sampingan per Kantong (Penjualan Ampas Kompos):
            </span>
            <span className="font-mono font-bold text-[#2F5D3A]">
              +Rp {pendapatanSampingan} / pcs (Menurunkan BEP ke {bep.bepUnitPerBulan.toLocaleString("id-ID")} pcs)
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
            <span>Rp 0 (Tanpa Ampas: BEP 55.302 pcs)</span>
            <span>Rp 9/pcs (140 kg × Rp 800/kg per batch)</span>
            <span>Rp 30/pcs</span>
          </div>
        </div>

        {/* Real-time P&L Statement */}
        <div className={`p-6 rounded-2xl border transition-all ${
          isProfitable ? "bg-[#2F5D3A]/5 border-[#2F5D3A]/30" : "bg-[#D98238]/5 border-[#D98238]/30"
        }`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-[#FAF6EF]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#5B6B7A]">
                Laba / Rugi Bersih Operasional pada {currentVolume.toLocaleString("id-ID")} pcs
              </div>
              <div className={`text-3xl font-bold mt-1 ${isProfitable ? "text-[#2F5D3A]" : "text-[#D98238]"}`}>
                {netProfit >= 0 ? "+" : "-"}Rp {Math.abs(Math.round(netProfit)).toLocaleString("id-ID")}
                <span className="text-xs font-normal ml-2">/ bulan</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isProfitable ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2F5D3A]/10 text-[#2F5D3A] text-xs font-semibold">
                  <CheckCircle2 className="w-4 h-4" /> Operasi Menguntungkan
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#D98238]/10 text-[#D98238] text-xs font-semibold">
                  <AlertTriangle className="w-4 h-4" /> Di Bawah Titik Impas (Kurang {(bep.bepUnitPerBulan - currentVolume).toLocaleString("id-ID")} pcs)
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 text-xs">
            <div>
              <span className="text-[#5B6B7A] block">Total Pendapatan:</span>
              <span className="font-semibold text-[#1F2A37] text-sm">Rp {totalRevenue.toLocaleString("id-ID")}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Total Biaya Variabel:</span>
              <span className="font-semibold text-[#1F2A37] text-sm">Rp {totalVarCost.toLocaleString("id-ID")}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Total Biaya Tetap:</span>
              <span className="font-semibold text-[#1F2A37] text-sm">Rp {fixedCost.toLocaleString("id-ID")}</span>
            </div>
            <div>
              <span className="text-[#5B6B7A] block">Margin Operasi:</span>
              <span className="font-semibold text-[#1F2A37] text-sm">{((netProfit / totalRevenue) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
