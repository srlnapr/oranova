"use client";

import React from "react";
import { PieChart, Leaf } from "lucide-react";

export default function InternalEcaPage() {
  const tapiocaCostBatch = 2895658;
  const oranovaCostBatch = 464880;
  const rawMaterialSavings = tapiocaCostBatch - oranovaCostBatch; // Rp 2.430.778

  const landfillTippingFeeSavings = 500 * 150;
  const socialCostOfCarbonValue = 350000;
  const totalMonetizedEcoBenefit = landfillTippingFeeSavings + socialCostOfCarbonValue; // Rp 425.000

  const netEnvironmentalValueAdd = rawMaterialSavings + totalMonetizedEcoBenefit; // Rp 2.855.778 per batch

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Akuntansi Biaya Lingkungan (ECA)
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Kuantifikasi Nilai Moneter Sirkular
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Integrasi eksternalitas lingkungan positif ke dalam laporan keuangan manajerial Oranova per batch produksi.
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
              Substitusi polimer resin komersial mahal dengan selulosa & pektin kulit jeruk:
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
                2. Manfaat Lingkungan Terkuantifikasi
              </span>
              <span className="font-mono text-sm font-bold text-[#2F5D3A]">
                Rp {totalMonetizedEcoBenefit.toLocaleString("id-ID")}
              </span>
            </div>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Monetisasi dampak ekologis eksternal dalam kerangka Natural Capital Accounting:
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
              <div className="flex justify-between font-bold border-t border-[#FAF6EF] pt-1 text-[#2F5D3A]">
                <span>Total Valuasi Eksternal:</span>
                <span>Rp {totalMonetizedEcoBenefit.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
