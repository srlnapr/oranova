"use client";

import React, { useState } from "react";
import { pesananMartKita } from "@/lib/data/pesanan";
import { hitungDampakKantong } from "@/lib/calc";
import { KANTONG } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";
import { Target, TrendingUp, Sparkles, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";

export default function TargetPage() {
  const [simulatedAdditionalBags, setSimulatedAdditionalBags] = useState(60000);

  // Current actual
  const actualPcs = pesananMartKita.reduce((acc, p) => acc + p.jumlahPcs, 0);
  const actualDampak = hitungDampakKantong(actualPcs);

  // Annual Target
  const targetHdpeKg = 3000; // 3.000 kg HDPE reduction target for 2027
  const jalurSeharusnyaPct = 50; // Paruh pertama (Jan-Jun 2027)
  const currentHdpeReplacedKg = actualDampak.kantongHdpeDigantikanKg;
  const currentPercentage = Math.min(100, (currentHdpeReplacedKg / targetHdpeKg) * 100);
  const selisihJalurPoin = jalurSeharusnyaPct - currentPercentage;
  const sisaTargetKg = Math.max(0, targetHdpeKg - currentHdpeReplacedKg);
  const sisaKantong = Math.round(sisaTargetKg / KANTONG.kresekKg / 1000) * 1000;

  // Simulation
  const totalSimulatedPcs = actualPcs + simulatedAdditionalBags;
  const simulatedDampak = hitungDampakKantong(totalSimulatedPcs);
  const simulatedHdpeReplacedKg = simulatedDampak.kantongHdpeDigantikanKg;
  const simulatedPercentage = Math.min(100, (simulatedHdpeReplacedKg / targetHdpeKg) * 100);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
          KPI & Roadmap Keberlanjutan 2027 · Data Simulasi
        </span>
        <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
          Pelacak Target Pengurangan Plastik Fosil
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Monitoring progres target tahunan eliminasi 3.000 kg kantong HDPE fosil di 5 gerai MartKita Banyumas.
        </p>
      </div>

      {/* Target Hero Card */}
      <div className="glass-card p-6 sm:p-8 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <Target className="w-4 h-4 text-emerald-700" />
              Target Tahunan 2027: 3.000 kg Plastik HDPE Fosil Dieliminasi
            </div>
            <div className="text-4xl sm:text-5xl font-light text-slate-900 mt-2 tracking-tight">
              {formatNumber(currentPercentage, 1)}%
              <span className="text-base sm:text-lg font-normal text-slate-500 ml-2">
                tercapai per Juni 2027
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-2 max-w-xl">
              Dari target 3.000 kg kantong plastik fosil dalam Rencana Keberlanjutan MartKita 2027, substitusi dengan kantong Oranova telah mencapai {formatNumber(Math.round(currentHdpeReplacedKg))} kg ({formatNumber(actualPcs)} pcs) pada paruh pertama 2027.
            </p>
          </div>

          <div className="bg-white/80 p-5 rounded-2xl border border-white shadow-sm flex items-center gap-6 min-w-[280px]">
            <div>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Sisa Target</span>
              <span className="text-2xl font-semibold text-slate-800">
                {formatNumber(Math.round(sisaTargetKg))} kg
              </span>
              <span className="text-[11px] text-slate-500 block mt-0.5">sekitar {formatNumber(sisaKantong)} kantong lagi</span>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <span className="text-[11px] text-slate-400 uppercase tracking-wider block">Status Jalur</span>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full mt-1 ${selisihJalurPoin > 0 ? "text-amber-800 bg-amber-100" : "text-emerald-700 bg-emerald-100"}`}>
                {selisihJalurPoin > 0 ? <AlertCircle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                {selisihJalurPoin > 0
                  ? `${formatNumber(selisihJalurPoin, 1)} poin di bawah jalur`
                  : `${formatNumber(Math.abs(selisihJalurPoin), 1)} poin di atas jalur`}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 space-y-2">
          <div className="flex justify-between text-xs font-medium text-slate-600">
            <span>0 kg</span>
            <span className="text-emerald-800 font-semibold">{formatNumber(Math.round(currentHdpeReplacedKg))} kg (Realisasi)</span>
            <span>Target: 3.000 kg</span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/80">
            <div
              className="h-full bg-gradient-to-r from-emerald-600 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${currentPercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Simulator Section */}
      <div className="glass-card p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-slate-900 tracking-tight flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" />
              Simulator Pengadaan Tambahan (Semester 2 2027)
            </h2>
            <p className="text-xs text-slate-500">
              Geser untuk memproyeksikan pencapaian target tahunan dengan penambahan pesanan kantong Oranova.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
            +{simulatedAdditionalBags.toLocaleString("id-ID")} pcs
          </span>
        </div>

        {/* Slider */}
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="250000"
            step="10000"
            value={simulatedAdditionalBags}
            onChange={(e) => setSimulatedAdditionalBags(Number(e.target.value))}
            className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
          />
          <div className="flex justify-between text-[11px] text-slate-400 font-mono">
            <span>+0 pcs</span>
            <span>+100.000 pcs</span>
            <span>+200.000 pcs</span>
            <span>+250.000 pcs</span>
          </div>
        </div>

        {/* Projection Results */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/60">
          <div className="p-4 rounded-xl bg-white/70 border border-white">
            <span className="text-[11px] text-slate-400 uppercase tracking-wider block">
              Proyeksi Pencapaian Target
            </span>
            <div className="text-2xl font-bold text-slate-900 mt-1">
              {formatNumber(simulatedPercentage, 1)}%
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              {simulatedPercentage >= 100 ? "Target tahunan 2027 terpenuhi 100%!" : `Kurang ${formatNumber(100 - simulatedPercentage, 1)}% dari target.`}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/60">
            <span className="text-[10px] text-emerald-800 font-semibold uppercase tracking-wider block">
              Proyeksi Emisi Bersih Dihindari
            </span>
            <div className="text-2xl font-bold text-emerald-900 mt-1">
              {formatNumber(simulatedDampak.netEmisiTerhindarKg, 1)} kg CO₂e
            </div>
            <p className="text-[11px] text-emerald-700 mt-1">
              Tambahan +{formatNumber(simulatedDampak.netEmisiTerhindarKg - actualDampak.netEmisiTerhindarKg, 1)} kg CO₂e
            </p>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/60">
            <span className="text-[10px] text-amber-800 font-semibold uppercase tracking-wider block">
              Serapan Limbah Pemasok
            </span>
            <div className="text-2xl font-bold text-amber-900 mt-1">
              {formatNumber(simulatedDampak.kulitJerukBasahKg, 1)} kg
            </div>
            <p className="text-[11px] text-amber-700 mt-1">
              Memberdayakan ~12 pedagang jus jeruk Banyumas
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
