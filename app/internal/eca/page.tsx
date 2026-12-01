"use client";

import React, { useState } from "react";
import { Leaf, Sprout } from "lucide-react";

export default function InternalEcaPage() {
  const [ampasKgPerBatch, setAmpasKgPerBatch] = useState<number>(140);
  const [hargaKomposPerKg, setHargaKomposPerKg] = useState<number>(800);

  const tapiocaCostBatch = 2895658;
  const oranovaCostBatch = 464880;
  const rawMaterialSavings = tapiocaCostBatch - oranovaCostBatch; // Rp 2.430.778

  const landfillTippingFeeSavings = 500 * 150;
  const socialCostOfCarbonValue = 350000;
  const pendapatanAmpasKompos = ampasKgPerBatch * hargaKomposPerKg; // Pendapatan sekunder ampas
  const totalMonetizedEcoBenefit = landfillTippingFeeSavings + socialCostOfCarbonValue + pendapatanAmpasKompos;

  const netEnvironmentalValueAdd = rawMaterialSavings + totalMonetizedEcoBenefit;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Akuntansi Biaya Lingkungan (ECA)
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Kuantifikasi Nilai Moneter Sirkular &amp; Pendapatan Ampas
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Integrasi eksternalitas lingkungan positif dan pendapatan sekunder ampas sisa ekstraksi pektin-selulosa per batch produksi.
        </p>
      </div>

      {/* Hero Monetization Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2F5D3A]">
              Total Penciptaan Nilai Sirkular (Net ECA Value Add)
            </span>
            <div className="text-3xl sm:text-4xl font-light text-[#1F2A37] mt-1 tracking-tight">
              Rp {netEnvironmentalValueAdd.toLocaleString("id-ID")}
              <span className="text-sm font-normal text-[#5B6B7A] ml-2">/ batch (12.780 pcs)</span>
            </div>
            <p className="text-xs text-[#5B6B7A] mt-1">
              Setara nilai tambah lingkungan sebesar <strong>Rp {(netEnvironmentalValueAdd / 12780).toFixed(0)} per kantong</strong> di luar fungsi komersialnya.
            </p>
          </div>

          <div className="bg-[#2F5D3A] text-white p-4 rounded-2xl flex items-center gap-3 shrink-0 shadow-sm">
            <Leaf className="w-7 h-7 text-[#F2A65A]" />
            <div>
              <div className="text-[10px] text-white/80 uppercase tracking-wider font-semibold">Status ECA</div>
              <div className="text-sm font-bold">Net Positive Externality</div>
            </div>
          </div>
        </div>

        {/* 2 Big Component Breakdowns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#FAF6EF]">
          <div className="p-6 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5B6B7A]">
                1. Penghematan Bahan Baku (Eco-Efficiency)
              </span>
              <span className="font-mono text-sm font-bold text-[#1F2A37]">
                Rp {rawMaterialSavings.toLocaleString("id-ID")}
              </span>
            </div>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Substitusi polimer resin komersial mahal dengan selulosa &amp; pektin kulit jeruk:
            </p>
            <div className="space-y-1.5 text-xs text-[#5B6B7A] bg-white p-3 rounded-xl border border-[#E2D7C3] font-mono">
              <div className="flex justify-between">
                <span>Resin Tapioka Murni:</span>
                <span>Rp {tapiocaCostBatch.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-[#2F5D3A]">
                <span>Formulasi Kompon Oranova:</span>
                <span>-Rp {oranovaCostBatch.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-[#FAF6EF] pt-1 text-[#1F2A37]">
                <span>Selisih Penghematan:</span>
                <span>Rp {rawMaterialSavings.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
                2. Manfaat Lingkungan &amp; Pendapatan Ampas
              </span>
              <span className="font-mono text-sm font-bold text-[#2F5D3A]">
                Rp {totalMonetizedEcoBenefit.toLocaleString("id-ID")}
              </span>
            </div>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Monetisasi dampak ekologis dan penjualan ampas sisa ekstraksi untuk kompos:
            </p>
            <div className="space-y-1.5 text-xs text-[#5B6B7A] bg-white p-3 rounded-xl border border-[#E2D7C3] font-mono">
              <div className="flex justify-between">
                <span>Penghematan Tipping Fee TPA:</span>
                <span>Rp {landfillTippingFeeSavings.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between">
                <span>Social Cost of Carbon:</span>
                <span>Rp {socialCostOfCarbonValue.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-[#D98238] font-semibold">
                <span>Pendapatan Ampas Kompos ({ampasKgPerBatch} kg):</span>
                <span>+Rp {pendapatanAmpasKompos.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between font-bold border-t border-[#FAF6EF] pt-1 text-[#2F5D3A]">
                <span>Total Valuasi Eksternal &amp; Ampas:</span>
                <span>Rp {totalMonetizedEcoBenefit.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Simulasi Pendapatan Ampas Kompos */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2A37]">
          <Sprout className="w-4 h-4 text-[#2F5D3A]" />
          Simulasi Pendapatan Sekunder: Penjualan Ampas Sisa Ekstraksi untuk Kompos
        </div>
        <p className="text-xs text-[#5B6B7A]">
          Sesuaikan asumsi kg ampas per batch dan harga jual kompos per kg (nilai asumsi awal untuk diskusi tim):
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1F2A37] flex justify-between">
              <span>Ampas Sisa Ekstraksi per Batch (kg)</span>
              <span className="font-mono text-[#2F5D3A]">{ampasKgPerBatch} kg</span>
            </label>
            <input
              type="range"
              min="50"
              max="250"
              step="10"
              value={ampasKgPerBatch}
              onChange={(e) => setAmpasKgPerBatch(Number(e.target.value))}
              className="w-full accent-[#2F5D3A] h-2 bg-neutral-200 rounded-lg cursor-pointer"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#1F2A37] flex justify-between">
              <span>Harga Jual Kompos per kg (Rp)</span>
              <span className="font-mono text-[#D98238]">Rp {hargaKomposPerKg.toLocaleString("id-ID")} / kg</span>
            </label>
            <input
              type="range"
              min="0"
              max="2000"
              step="100"
              value={hargaKomposPerKg}
              onChange={(e) => setHargaKomposPerKg(Number(e.target.value))}
              className="w-full accent-[#D98238] h-2 bg-neutral-200 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
