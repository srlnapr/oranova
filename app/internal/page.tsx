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
import {
  BIAYA_VARIABEL_BATCH,
  ECA_BATCH,
  KAPASITAS_MODUL_1,
  PILOT_STATS,
  PRODUKSI_BATCH,
} from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";

function InternalOverviewContent() {
  const searchParams = useSearchParams();
  const akun = searchParams.get("akun") || "manajemen";
  const volumeJuni = 45_000;
  const abc = hitungAbcBatch(volumeJuni);
  const bep = hitungBep();
  const pctBep = Math.min(100, (volumeJuni / bep.bepUnit) * 100);
  const kurangUnit = Math.max(0, bep.bepUnit - volumeJuni);

  return (
    <div className="space-y-8">
      {/* Badge Data Simulasi */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono font-semibold text-[#9A4F14] bg-[#FF7A00]/10 px-3 py-1 rounded-full border border-[#FF7A00]/20">
          Data simulasi · Parameter proposal bisnis Oranova
        </span>
      </div>

      {/* 4 KPI Top Cards */}
      {akun === "auditor" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 border-2 border-[#2F5D3A]/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Batch Simulasi &amp; Traceable</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                6 <span className="text-lg font-normal text-[#5B6B7A]">Batch</span>
              </div>
              <div className="mt-1 text-xs text-[#2F5D3A] font-semibold">Terhubung ke ID setoran pemasok</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Simulasi: target uji SNI 7188-7:2022
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Pemasok Terdaftar</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                  <GitFork className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {PILOT_STATS.pemasokCount} <span className="text-lg font-normal text-[#5B6B7A]">Mitra</span>
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">
                {PILOT_STATS.pemasokBreakdown.umkm} UMKM, {PILOT_STATS.pemasokBreakdown.industri} Industri, {PILOT_STATS.pemasokBreakdown.bankSampah} Bank Sampah
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              {formatNumber(PILOT_STATS.kulitKg)} kg limbah kulit (data simulasi)
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">ECA Manfaat Lingk. &amp; Sosial</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <PieChart className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}
              </div>
              <div className="mt-1 text-xs text-[#2F5D3A] font-medium">
                Pembuangan {formatRupiah(ECA_BATCH.biayaPembuanganDihindariRp)} + Pemasok {formatRupiah(ECA_BATCH.pendapatanPemasokRp)}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Penghematan bahan terpisah: {formatRupiah(ECA_BATCH.penghematanBahanRp)}/batch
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
              <div className="mt-3 text-2xl font-semibold text-[#2F5D3A] tracking-tight">
                Mendukung Audit
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">Scope 3 &amp; Emisi Dihindari terpisah</div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Efektif 1 Jan 2027 (cakupan regulator)
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Biaya Variabel per Kantong</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                  <Calculator className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {formatRupiah(abc.biayaVariabelPerKantong, 1)}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-[#2F5D3A] font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Termasuk cadangan 10% ABC</span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Total variabel batch: {formatRupiah(BIAYA_VARIABEL_BATCH.totalBatch)}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">HPP Penuh (45.000 pcs/bln)</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <Factory className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {formatRupiah(Math.round(abc.hppPenuhPerKantong))}
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">
                Pada 150rb pcs: {formatRupiah(Math.round(hitungAbcBatch(150_000).hppPenuhPerKantong))}/pcs
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Biaya tetap: {formatRupiah(abc.biayaTetapBulanan)}/bln
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">Titik Impas (BEP)</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {formatNumber(bep.bepUnitPerBulan)} <span className="text-lg font-normal text-[#5B6B7A]">pcs</span>
              </div>
              <div className="mt-1 text-xs text-[#5B6B7A]">
                Margin kontribusi: {formatRupiah(bep.marginKontribusiPerUnit, 1)}/pcs
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              Harga jual: {formatRupiah(bep.hargaJual)}/pcs · BEP Rp37,5 jt
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
                <span className="font-medium">ECA Penghematan Bahan</span>
                <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                  <PieChart className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3 text-2xl sm:text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                {formatRupiah(ECA_BATCH.penghematanBahanRp)}
              </div>
              <div className="mt-1 text-xs text-[#2F5D3A] font-medium">
                Manfaat lingk. &amp; sosial: {formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
              1 Batch: {PRODUKSI_BATCH.kulitBasahKg} kg → {formatNumber(PRODUKSI_BATCH.outputAktualQc)} realisasi simulasi
            </div>
          </div>
        </div>
      )}

      {/* Main Grid: Alur Produksi ABC & Contrast Target BEP Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Alur 4 Tahap ABC */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FAF6EF] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B6B7A] font-semibold">
                Model Pembiayaan Activity-Based Costing
              </span>
              <h2 className="text-xl font-semibold text-[#1F2A37] tracking-tight mt-0.5">
                Alur Biaya Produksi per Batch
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-xs font-mono text-[#1F2A37]">
              <span>Output standar: {formatNumber(PRODUKSI_BATCH.outputTeoretis)} · Realisasi simulasi: {formatNumber(PRODUKSI_BATCH.outputAktualQc)} pcs</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#D98238] shadow-sm">
                <Package className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">1. Kumpul &amp; Jemput</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A] tabular-nums">{formatRupiah(BIAYA_VARIABEL_BATCH.pengumpulanDanPenjemputan.total)}</div>
              <div className="text-[10px] text-[#5B6B7A]">500 kg @ Rp500 + jemput</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#2F5D3A] shadow-sm">
                <Factory className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">2. Pengeringan</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A] tabular-nums">{formatRupiah(BIAYA_VARIABEL_BATCH.pengeringan.total)}</div>
              <div className="text-[10px] text-[#5B6B7A]">{PRODUKSI_BATCH.kwhPengeringan} kWh listrik</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#D98238] shadow-sm">
                <Layers className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">3. Ekstraksi &amp; Com.</div>
              <div className="text-[11px] font-semibold text-[#2F5D3A] tabular-nums">
                {formatRupiah(BIAYA_VARIABEL_BATCH.ekstraksiDanPemlastis.total + BIAYA_VARIABEL_BATCH.compoundingMatriksAditif)}
              </div>
              <div className="text-[10px] text-[#5B6B7A]">Sitrat, gliserol &amp; matriks</div>
            </div>

            <div className="p-4 rounded-2xl bg-white border-2 border-[#2F5D3A] text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white mx-auto flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">4. Cetak &amp; Buffer 10%</div>
              <div className="text-[11px] font-bold text-[#2F5D3A] tabular-nums">
                {formatRupiah(BIAYA_VARIABEL_BATCH.pencetakanDanPengemasan.total + BIAYA_VARIABEL_BATCH.cadangan10Persen)}
              </div>
              <div className="text-[10px] text-[#5B6B7A]">73,8 kWh, tinta &amp; cadangan</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-[#5B6B7A]">
              Total biaya variabel batch: <strong className="text-[#1F2A37] font-mono">{formatRupiah(abc.totalBiayaVariabelBatch)}</strong> ({formatRupiah(abc.biayaVariabelPerKantong, 1)}/kantong).
            </p>
            <Link
              href="/internal/hpp"
              className="text-[#D98238] hover:text-[#9A4F14] font-semibold flex items-center gap-1 shrink-0"
            >
              Kalkulator ABC Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Contrast Dark Green BEP Card */}
        <div className="lg:col-span-4 bg-[#2F5D3A] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-white/80 font-medium">
              <span>Penyerapan Titik Impas (BEP)</span>
              <TrendingUp className="w-4 h-4 text-[#FF8F1F]" />
            </div>

            <div className="mt-4 text-center">
              <div className="text-5xl font-light tracking-tight text-white tabular-nums">
                {formatNumber(pctBep, 1)}%
              </div>
              <div className="text-xs text-white/80 mt-1">
                Volume simulasi: {formatNumber(volumeJuni)} dari BEP {formatNumber(bep.bepUnit)} unit
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#F2A65A] rounded-full" style={{ width: `${pctBep.toFixed(1)}%` }} />
              </div>
              <div className="flex justify-between text-[10px] text-white/60 font-mono">
                <span>0 unit</span>
                <span>Kapasitas: {formatNumber(KAPASITAS_MODUL_1)}</span>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1.5 leading-relaxed">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F2A65A]" /> Keterangan Kapasitas:
              </div>
              <p className="text-white/80 text-[11px]">
                Pada volume {formatNumber(volumeJuni)} unit/bulan, terdapat kekurangan {formatNumber(kurangUnit)} unit/bulan menuju BEP ({formatNumber(bep.bepUnit)} unit). Kapasitas modul 1: {formatNumber(KAPASITAS_MODUL_1)} kantong/bulan.
              </p>
            </div>
          </div>

          <Link
            href="/internal/bep"
            className="w-full text-center py-3 rounded-full bg-white hover:bg-neutral-100 text-[#2F5D3A] font-semibold text-xs transition-colors shadow-sm"
          >
            Buka Simulator BEP &amp; Proyeksi →
          </Link>
        </div>
      </div>

      {/* 4 Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link href="/internal/hpp" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <Calculator className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Kalkulator Biaya Berdasarkan Aktivitas (ABC)
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Rincian biaya variabel batch ({formatRupiah(BIAYA_VARIABEL_BATCH.totalBatch)}), biaya tetap bulanan ({formatRupiah(abc.biayaTetapBulanan)}), dan investasi awal Rp377,5 juta.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#2F5D3A]">
            <span>Uji Variasi Volume Bulanan</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link href="/internal/bep" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#D98238] transition-colors">
              Simulasi Titik Impas (BEP) &amp; Proyeksi 5 Tahun
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Sensitivitas volume 20.000–150.000 kantong/bulan, BEP {formatNumber(bep.bepUnit)} pcs/bln, opsional ampas kompos, serta metrik NPV, IRR, dan Payback.
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#D98238]">
            <span>Uji Kurva CVP</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link href="/internal/ledger" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <GitFork className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Ledger Ketertelusuran Silsilah 3 Tingkat
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Penelusuran simulasi dari Pesanan MartKita (Tingkat 1) → Batch Oranova (Tingkat 2) → Setoran 6 Pemasok Banyumas (Tingkat 3).
            </p>
          </div>
          <div className="mt-6 pt-4 border-t border-[#FAF6EF] flex items-center justify-between text-xs font-semibold text-[#2F5D3A]">
            <span>Buka Audit Trail</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        <Link href="/internal/eca" className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
              <PieChart className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
              Akuntansi Biaya Lingkungan (ECA)
            </h3>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Menampilkan penghematan bahan ({formatRupiah(ECA_BATCH.penghematanBahanRp)}/batch) terpisah dari manfaat lingkungan &amp; sosial ({formatRupiah(ECA_BATCH.manfaatLingkunganSosialRp)}/batch).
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
