"use client";

import React from "react";
import { ECA_BATCH, PRODUKSI_BATCH } from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";
import { Leaf } from "lucide-react";

export default function InternalEcaPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Akuntansi Biaya Lingkungan (ECA) · Data simulasi
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Akuntansi Biaya Lingkungan per Batch
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Disajikan sebagai dua angka terpisah per batch ({PRODUKSI_BATCH.kulitBasahKg} kg kulit basah → {formatNumber(PRODUKSI_BATCH.outputTeoretis)} kantong output standar).
        </p>
      </div>

      {/* 2 Separate ECA Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Penghematan Bahan */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#5B6B7A]">
              1. Penghematan Bahan Baku per Batch
            </span>
            <span className="text-[11px] font-mono bg-[#FAF6EF] px-2.5 py-0.5 rounded-full text-[#1F2A37]">
              Efisiensi Material
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-light text-[#1F2A37] font-mono tabular-nums">
            {formatRupiah(ECA_BATCH.penghematanBahanRp)}
          </div>
          <p className="text-xs text-[#5B6B7A] leading-relaxed">
            Selisih biaya substitusi sebagian bahan matriks dengan serbuk kulit jeruk olahan pada 1 batch produksi (tanpa digabung dengan manfaat eksternal).
          </p>
        </div>

        {/* 2. Manfaat Lingkungan & Sosial */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#2F5D3A]/30 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#2F5D3A] flex items-center gap-1.5">
              <Leaf className="w-4 h-4" /> 2. Manfaat Lingkungan &amp; Sosial per Batch
            </span>
            <span className="text-[11px] font-mono bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full text-[#2F5D3A] font-semibold">
              Eksternalitas Positif
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-light text-[#2F5D3A] font-mono tabular-nums">
            {formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}
          </div>
          <div className="space-y-1.5 text-xs text-[#5B6B7A] bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3] font-mono">
            <div className="flex justify-between">
              <span>Biaya pembuangan TPA dihindari:</span>
              <span className="font-semibold text-[#1F2A37]">{formatRupiah(ECA_BATCH.biayaPembuanganDihindariRp)}</span>
            </div>
            <div className="flex justify-between">
              <span>Pendapatan pemasok kulit (500 kg × Rp500):</span>
              <span className="font-semibold text-[#1F2A37]">{formatRupiah(ECA_BATCH.pendapatanPemasokRp)}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-[#E2D7C3] pt-1.5 text-[#2F5D3A]">
              <span>Total Manfaat Lingkungan &amp; Sosial:</span>
              <span>{formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
