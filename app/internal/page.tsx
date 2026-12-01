"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Calculator,
  GitFork,
  TrendingUp,
  PieChart,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Factory,
  ShieldCheck,
  Package,
  Layers
} from "lucide-react";
import { hitungAbcBatch, hitungBep } from "@/lib/calc";

function InternalOverviewContent() {
  const searchParams = useSearchParams();
  const akun = searchParams.get("akun") || "manajemen";
  const abc = hitungAbcBatch(45000);
  const bep = hitungBep(450, 84, 20240500, 9);

  return (
    <div className="space-y-8">
      {/* 4 KPI Top Cards — Berbeda sesuai akun Manajemen vs Auditor */}
      {akun === "auditor" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 border-2 border-[#2F5D3A]/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Batch Lolos QC &amp; Traceable</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
                6 <span className="text-lg font-normal text-[#5B6B7A]">Batch</span>
              </div>
              <div className="mt-1 text-xs text-[#2F5D3A] font-semibold">100% terikat ID setoran pemasok</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Uji ketebalan 40 μm &amp; kuat tarik SNI
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Pemasok Terverifikasi</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                  <GitFork className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
                18 <span className="text-lg font-normal text-[#5B6B7A]">Mitra</span>
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">15 UMKM, 2 Industri, 1 Bank Sampah</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              7.042 kg limbah kulit terdokumentasi
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Net ECA Value (+Ampas)</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <PieChart className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-light text-[#1F2A37] tracking-tight">
                Rp {(2967778).toLocaleString("id-ID")}
              </div>
              <div className="mt-1 text-xs text-[#2F5D3A] font-medium">Termasuk Rp 112rb ampas kompos</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Per batch standar (12.780 kantong)
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Kepatuhan PSPK 1 &amp; 2</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-light text-[#2F5D3A] tracking-tight font-semibold">
                WBCSD Compliant
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">Scope 3 &amp; Avoided Emissions terpisah</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Anti-greenwashing disclaimer aktif
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Biaya Variabel */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Biaya Variabel per Kantong</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <Calculator className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              Rp {Math.round(abc.biayaVariabelPerKantong)}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#2F5D3A] font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Efisiensi 5 cost pool aktivitas</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Bahan baku kulit, gliserol, pektin, energi pengering
          </div>
        </div>

        {/* Card 2: HPP Penuh */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">HPP Penuh (Bulan Juni)</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <Factory className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              Rp {Math.round(abc.hppPenuhPerKantong)}
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              Volume riil: 45.000 kantong / bulan
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Overhead tetap terserap Rp 450/kantong
          </div>
        </div>

        {/* Card 3: BEP Point */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Titik Impas (BEP)</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              {bep.bepUnitPerBulan.toLocaleString("id-ID")} <span className="text-lg font-normal text-[#5B6B7A]">pcs</span>
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              Margin kontribusi: Rp {bep.marginKontribusiPerUnit}/pcs
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Harga jual pasar ritel: Rp 450 / pcs
          </div>
        </div>

        {/* Card 4: ECA Benefit */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">ECA Benefit per Batch</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <PieChart className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-2xl sm:text-3xl font-light text-[#1F2A37] tracking-tight">
              Rp {(2430778).toLocaleString("id-ID")}
            </div>
            <div className="mt-1 text-xs text-[#2F5D3A] font-medium">
              Substitusi pati komersial mahal
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            1 Batch: 500 kg kulit → 12.780 kantong
          </div>
        </div>
      </div>
      )}

      {/* Main Grid: Alur Produksi ABC & Contrast Target BEP Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Alur 4 Tahap ABC (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FAF6EF] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B6B7A] font-semibold">
                MODEL PEMBIAYAAN ACTIVITY-BASED COSTING
              </span>
              <h2 className="text-xl font-semibold text-[#1F2A37] tracking-tight mt-0.5">
                Alur Tahapan Biaya Produksi per Batch
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-xs font-mono text-[#1F2A37]">
              <span>Batch Standar: 12.780 kantong (500 kg)</span>
            </div>
          </div>

          {/* Connected Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#D98238] shadow-sm">
                <Package className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">1. Sortasi Kulit</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A]">Rp 250.000</div>
              <div className="text-[10px] text-[#5B6B7A]">500 kg @ Rp 500</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#2F5D3A] shadow-sm">
                <Factory className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">2. Heat Pump</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A]">Rp 88.197</div>
              <div className="text-[10px] text-[#5B6B7A]">79,1 kWh listrik</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#D98238] shadow-sm">
                <Layers className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">3. Formulasi</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A]">Rp 658.746</div>
              <div className="text-[10px] text-[#5B6B7A]">Gliserol &amp; Gula/Pati</div>
            </div>

            <div className="p-4 rounded-2xl bg-white border-2 border-[#2F5D3A] text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white mx-auto flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">4. Ekstrusi Film</div>
              <div className="text-[11px] font-bold text-[#2F5D3A]">Rp 82.228</div>
              <div className="text-[10px] text-[#5B6B7A]">73,8 kWh extruder</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-[#5B6B7A]">
              Total biaya variabel batch: <strong className="text-[#1F2A37] font-mono">Rp {abc.totalBiayaVariabelBatch.toLocaleString("id-ID")}</strong> (Rp {abc.biayaVariabelPerKantong.toFixed(2)}/kantong).
            </p>
            <Link
              href="/internal/hpp"
              className="text-[#D98238] hover:text-[#9A4F14] font-semibold flex items-center gap-1 shrink-0"
            >
              Kalkulator ABC Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Contrast Dark Green BEP Target Card */}
        <div className="lg:col-span-4 bg-[#2F5D3A] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-white/80 font-medium">
              <span>Penyerapan Titik Impas (BEP)</span>
              <TrendingUp className="w-4 h-4 text-[#FF8F1F]" />
            </div>

            <div className="mt-4 text-center">
              <div className="text-5xl font-light tracking-tight text-white">
                81,4%
              </div>
              <div className="text-xs text-white/80 mt-1">
                Realisasi Juni: 45.000 dari BEP 55.302 unit
              </div>
            </div>

            {/* Progress Track */}
            <div className="mt-6 space-y-2">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#F2A65A] rounded-full" style={{ width: "81.4%" }} />
              </div>
              <div className="flex justify-between text-[10px] text-white/60 font-mono">
                <span>0 unit</span>
                <span>Jalur BEP: 100%</span>
                <span>55.302 unit</span>
              </div>
            </div>

            {/* Status note */}
            <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1.5 leading-relaxed">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F2A65A]" /> Status Skalabilitas:
              </div>
              <p className="text-white/80 text-[11px]">
                Kekurangan 10.302 unit/bulan diproyeksikan tertutup pada Q3 2027 melalui penambahan 2 gerai MartKita baru di Barlingmascakeb.
              </p>
            </div>
          </div>

          <Link
            href="/internal/bep"
            className="w-full text-center py-3 rounded-full bg-white hover:bg-neutral-100 text-[#2F5D3A] font-semibold text-xs transition-colors shadow-sm"
          >
            Buka Simulator Sensitivitas BEP →
          </Link>
        </div>
      </div>

      {/* 4 Feature Cards (White Rounded-3xl with clean borders) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/internal/hpp"
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Kalkulator Biaya Berdasarkan Aktivitas (ABC)
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Simulasi driver biaya 5 pool aktivitas produksi: sortasi kulit, pengeringan heat pump, pektin, formulasi pati, dan ekstrusi film bioplastik.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#2F5D3A]">
            <span>Uji Variasi Volume Bulanan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/internal/bep"
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#D98238] transition-colors">
              Simulasi Titik Impas & Skalabilitas (BEP)
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Sensitivitas volume dari 20.000 hingga 150.000 kantong/bulan. Analisis titik balik laba operasional pada margin kontribusi Rp 366/kantong.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#D98238]">
            <span>Uji Kurva CVP</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/internal/ledger"
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <GitFork className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Ledger Ketertelusuran Silsilah 3 Tingkat
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Verifikasi forensik dari Pesanan MartKita (Tingkat 1) → Batch Oranova (Tingkat 2) → Setoran Pedagang Jus Banyumas (Tingkat 3).
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#2F5D3A]">
            <span>Buka Audit Trail</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link
          href="/internal/eca"
          className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <PieChart className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Akuntansi Biaya Lingkungan (ECA)
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Monetisasi penghematan bahan baku Rp 2,43 juta/batch serta valuasi eksternalitas positif (tipping fee sampah & social cost of carbon).
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#2F5D3A]">
            <span>Buka Laporan ECA</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
}

export default function InternalOverviewPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#5B6B7A]">Memuat Panel Akuntansi...</div>}>
      <InternalOverviewContent />
    </Suspense>
  );
}
