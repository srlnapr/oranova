"use client";

import React, { useState } from "react";
import Link from "next/link";
import { hitungDampakKantong } from "@/lib/calc";
import { formatNumber } from "@/lib/utils";
import { Calculator, Store, ShoppingBag, Leaf, CloudSun, ArrowRight } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function ImpactCalculator() {
  const [jumlahGerai, setJumlahGerai] = useState(10);
  const [kantongPerHari, setKantongPerHari] = useState(300);

  // 30 hari per bulan
  const kantongPerBulan = jumlahGerai * kantongPerHari * 30;
  const dampak = hitungDampakKantong(kantongPerBulan);

  return (
    <section id="kalkulator-emisi" className="scroll-mt-20 py-12 lg:py-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Demo Interaktif Kalkulator Emisi</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Hitung dampak <span className="font-semibold text-[#2F5D3A]">gerai Anda</span>.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5B6B7A]">
            Simulasikan pengadaan bulanan ritel Anda menggunakan rumus yang sama dengan Oranova Sustainability Accounting Ledger.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Sliders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
              <Calculator className="w-4 h-4 text-[#F2A65A]" />
              <span>Parameter Operasional Ritel</span>
            </div>

            {/* Slider 1: Jumlah Gerai */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#5B6B7A] flex items-center gap-1.5">
                  <Store className="w-3.5 h-3.5 text-[#2F5D3A]" /> Jumlah Gerai Aktif
                </span>
                <span className="font-mono text-base font-bold text-[#1F2A37] bg-white/80 px-3 py-0.5 rounded-full border border-white">
                  {jumlahGerai} gerai
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="500"
                step="1"
                value={jumlahGerai}
                onChange={(e) => setJumlahGerai(Number(e.target.value))}
                className="w-full h-2 bg-[#DDEBF2] rounded-lg appearance-none cursor-pointer accent-[#2F5D3A]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#5B6B7A]">
                <span>1 gerai</span>
                <span>250 gerai</span>
                <span>500 gerai</span>
              </div>
            </div>

            {/* Slider 2: Kantong per Gerai per Hari */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#5B6B7A] flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5 text-[#F2A65A]" /> Kantong / Gerai / Hari
                </span>
                <span className="font-mono text-base font-bold text-[#1F2A37] bg-white/80 px-3 py-0.5 rounded-full border border-white">
                  {formatNumber(kantongPerHari)} pcs
                </span>
              </div>
              <input
                type="range"
                min="100"
                max="1500"
                step="50"
                value={kantongPerHari}
                onChange={(e) => setKantongPerHari(Number(e.target.value))}
                className="w-full h-2 bg-[#DDEBF2] rounded-lg appearance-none cursor-pointer accent-[#F2A65A]"
              />
              <div className="flex justify-between text-[10px] font-mono text-[#5B6B7A]">
                <span>100/hari</span>
                <span>300/hari (Standar)</span>
                <span>1.500/hari</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#minta-sampel"
                className="btn-primary w-full justify-center text-xs sm:text-sm py-3"
              >
                <span>Ajukan Sampel &amp; Penawaran B2B</span>
                <span className="btn-primary-arrow">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            </div>
          </div>

          {/* Right: Live Computed Outputs */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/75 p-5 rounded-2xl border border-white shadow-sm space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
                Kebutuhan Kantong / Bulan
              </div>
              <div className="text-3xl font-light text-[#1F2A37] font-mono tabular-nums">
                {formatNumber(kantongPerBulan)}
                <span className="text-xs font-sans text-[#5B6B7A] ml-1">pcs</span>
              </div>
              <p className="text-[11px] text-[#5B6B7A]">
                {jumlahGerai} gerai × {formatNumber(kantongPerHari)} kantong/hari × 30 hari
              </p>
            </div>

            <div className="bg-white/75 p-5 rounded-2xl border border-white shadow-sm space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
                Kresek HDPE Tergantikan
              </div>
              <div className="text-3xl font-light text-[#1F2A37] font-mono tabular-nums">
                {formatNumber(Math.round(dampak.kresekKg))}
                <span className="text-xs font-sans text-[#5B6B7A] ml-1">kg</span>
              </div>
              <p className="text-[11px] text-[#5B6B7A]">
                Plastik fosil sekali pakai (8,12 g/lembar) tereliminasi
              </p>
            </div>

            <div className="bg-white/75 p-5 rounded-2xl border border-white shadow-sm space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F2A65A] flex items-center gap-1">
                <Leaf className="w-3.5 h-3.5" /> Kulit Jeruk Diselamatkan dari TPA
              </div>
              <div className="text-3xl font-light text-[#1F2A37] font-mono tabular-nums">
                {formatNumber(Math.round(dampak.kulitBasahKg))}
                <span className="text-xs font-sans text-[#5B6B7A] ml-1">kg</span>
              </div>
              <p className="text-[11px] text-[#5B6B7A]">
                Dipasok dari UMKM, industri olahan buah & bank sampah
              </p>
            </div>

            <div className="bg-[#2F5D3A] text-white p-5 rounded-2xl shadow-md space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-white/80 flex items-center gap-1">
                <CloudSun className="w-3.5 h-3.5 text-[#F2A65A]" /> Emisi Bersih Dihindari
              </div>
              <div className="text-3xl font-light text-[#F2A65A] font-mono tabular-nums">
                {formatNumber(Math.round(dampak.netCo2eDihindari))}
                <span className="text-xs font-sans text-white/80 ml-1">kg CO₂e</span>
              </div>
              <p className="text-[11px] text-white/75">
                Metana TPA + plastik fosil dikurangi beban pengeringan
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
