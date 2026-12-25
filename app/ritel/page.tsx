"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { 
  ShoppingBag, 
  Trash2, 
  ShieldAlert, 
  CloudSun, 
  ArrowRight, 
  FileSpreadsheet, 
  CheckCircle2, 
  TrendingUp, 
  Store, 
  Factory, 
  Truck, 
  FileText, 
  ChevronRight,
  ExternalLink,
  Target
} from "lucide-react";
import { PILOT_STATS, RECORD_BINTANG } from "@/lib/constants";
import { hitungDampakKantong } from "@/lib/calc";
import { PESANAN_LIST } from "@/lib/data/pesanan";
import { formatNumber, formatRupiah } from "@/lib/utils";

function RitelRingkasanContent() {
  const searchParams = useSearchParams();
  const peran = searchParams.get("peran") || "keberlanjutan";
  const [selectedOrder, setSelectedOrder] = useState("ORD-2027-0142");

  const totalPcs = PESANAN_LIST.reduce((acc, p) => acc + p.unit, 0);
  const totalImpact = hitungDampakKantong(totalPcs);
  const ord142 = PESANAN_LIST.find((p) => p.id === "ORD-2027-0142") || PESANAN_LIST[0];
  const ord142Impact = hitungDampakKantong(ord142.unit);

  const targetHdpeKg = 3000;
  const jalurSeharusnyaPct = 50;
  const pencapaianPct = (totalImpact.kresekKg / targetHdpeKg) * 100;
  const selisihJalurPoin = jalurSeharusnyaPct - pencapaianPct;
  const selisihKgKeJalur = Math.max(0, Math.round((targetHdpeKg * jalurSeharusnyaPct) / 100 - totalImpact.kresekKg));

  // Monthly emissions data (Jan–Jun 2027) aggregated from PESANAN_LIST
  const monthSpecs = [
    { prefix: "2027-01", bulan: "Jan", active: false },
    { prefix: "2027-02", bulan: "Feb", active: false },
    { prefix: "2027-03", bulan: "Mar", active: false },
    { prefix: "2027-04", bulan: "Apr", active: false },
    { prefix: "2027-05", bulan: "Mei", active: false },
    { prefix: "2027-06", bulan: "Jun", active: true },
  ];
  const monthlyData = monthSpecs.map((m) => {
    const kantong = PESANAN_LIST.filter((p) => p.tanggal.startsWith(m.prefix)).reduce((acc, p) => acc + p.unit, 0);
    return {
      bulan: m.bulan,
      kantong,
      active: m.active,
      co2e: Math.round(hitungDampakKantong(kantong).netCo2eDihindari),
    };
  });

  const maxCo2e = 480;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* 4 Kartu KPI Atas — Berbeda sesuai akun persona */}
      {peran === "pengadaan" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 border-2 border-[#D98238]/40 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Total Unit Dipesan</span>
              <div className="w-8 h-8 rounded-xl bg-[#D98238]/10 text-[#D98238] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#D98238] tabular-nums">
                180.000 <span className="text-sm font-normal text-[#5B6B7A]">pcs</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">15 Delivery Order selesai</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Stok terpenuhi 100% tepat waktu
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Tier Harga Kontrak Aktif</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#1F2A37] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1F2A37] tabular-nums">
                Rp450 <span className="text-sm font-normal text-[#5B6B7A]">/ pcs</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">Tier 2 Regional (50rb–200rb pcs/bln)</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Hemat 6,3% vs harga awal Rp480
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Co-Branding Logo Kedelai</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#1F2A37] flex items-center justify-center">
                <Store className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1F2A37] tabular-nums">
                3 <span className="text-sm font-normal text-[#5B6B7A]">Gerai</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">Sudirman, Karangwangkal, Sokaraja</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Jasa cetak tinta kedelai +Rp15/pcs
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Pengiriman Berikutnya</span>
              <div className="w-8 h-8 rounded-xl bg-[#F0C9A3]/30 text-[#9A4F14] flex items-center justify-center">
                <Truck className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D98238] tabular-nums">12 Juli 2027</p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">MartKita Sokaraja (9.000 pcs)</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Armada logistik Oranova terjadwal
            </p>
          </div>
        </div>
      ) : peran === "keuangan" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-3xl p-6 border-2 border-[#2F5D3A]/40 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Total Nilai Pengadaan H1</span>
              <div className="w-8 h-8 rounded-xl bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1F2A37] tabular-nums">
                Rp81,0 <span className="text-sm font-normal text-[#5B6B7A]">juta</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">180.000 pcs @ Tier 2 (Rp450)</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Termasuk paket langganan Analitik PSPK 2
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Efisiensi Kontrak Berjenjang</span>
              <div className="w-8 h-8 rounded-xl bg-[#D98238]/10 text-[#D98238] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#D98238] tabular-nums">
                Rp5,4 <span className="text-sm font-normal text-[#5B6B7A]">juta</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">Penghematan diskon volume 6,3%</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Proyeksi Tier 3 (&gt;200k): Rp420/pcs
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Status Kepatuhan PSPK 1 &amp; 2</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#2F5D3A] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-[#2F5D3A] tabular-nums">Dirancang untuk Audit</p>
              <p className="text-xs text-[#5B6B7A] mt-1">Scope 3 Kat. 1: {formatNumber(Math.round(totalImpact.jejakScope3Kategori1Kg))} kg CO2e</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Terpisah dari {formatNumber(Math.round(totalImpact.netCo2eDihindari))} kg emisi dihindari (Simulasi)
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Dokumen Audit Tersedia</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#1F2A37] flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-bold text-[#1F2A37] tabular-nums">15 <span className="text-sm font-normal text-[#5B6B7A]">DO</span></p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">CSV &amp; Sertifikat Dampak lengkap</p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Siap lampiran Laporan Tahunan 2027
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* KPI 1: CO2e Bersih Dihindari (Disorot) */}
          <div className="bg-white rounded-3xl p-6 border-2 border-[#D98238]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Emisi Dihindari (Info Tambahan)</span>
              <div className="w-8 h-8 rounded-xl bg-[#D98238]/10 text-[#D98238] flex items-center justify-center">
                <CloudSun className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-[#D98238] tabular-nums">
                {formatNumber(Math.round(totalImpact.netCo2eDihindari))} <span className="text-sm font-sans font-normal text-[#5B6B7A]">kg CO2e</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1 flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> Jejak Scope 3 Kat. 1: {formatNumber(Math.round(totalImpact.jejakScope3Kategori1Kg))} kg
              </p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Dilaporkan terpisah sesuai GHG Protocol · Data simulasi
            </p>
          </div>

          {/* KPI 2: Kantong Diterima */}
          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Kantong Diterima</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#1F2A37] flex items-center justify-center">
                <ShoppingBag className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-[#1F2A37] tabular-nums">
                180.000 <span className="text-sm font-sans font-normal text-[#5B6B7A]">pcs</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">
                5 cabang aktif terlayani
              </p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Total pesanan: 15 Delivery Order (DO)
            </p>
          </div>

          {/* KPI 3: Plastik Kresek Tergantikan */}
          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Kresek Fosil Tergantikan</span>
              <div className="w-8 h-8 rounded-xl bg-neutral-100 text-[#1F2A37] flex items-center justify-center">
                <ShieldAlert className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-[#1F2A37] tabular-nums">
                1.462 <span className="text-sm font-sans font-normal text-[#5B6B7A]">kg</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">
                HDPE 8,12g/lembar tereliminasi
              </p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              Menghindari polusi mikroplastik
            </p>
          </div>

          {/* KPI 4: Kulit Jeruk Dialihkan */}
          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-[#5B6B7A]">Kulit Jeruk dari TPA</span>
              <div className="w-8 h-8 rounded-xl bg-[#F0C9A3]/30 text-[#9A4F14] flex items-center justify-center">
                <Trash2 className="w-4 h-4" />
              </div>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-[#D98238] tabular-nums">
                7.042 <span className="text-sm font-sans font-normal text-[#5B6B7A]">kg</span>
              </p>
              <p className="text-xs text-[#2F5D3A] font-semibold mt-1">
                Dari 18 pemasok mitra Banyumas
              </p>
            </div>
            <p className="text-[11px] text-[#5B6B7A] pt-3 mt-3 border-t border-neutral-100">
              UMKM, Industri Buah &amp; Bank Sampah
            </p>
          </div>
        </div>
      )}

      {/* Grid Tengah: Alur Pesanan Terbaru (Kiri) & Target Reduksi (Kanan) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Kolom Kiri: Alur Perjalanan Pesanan Terbaru (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#FAF6EF]">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2F5D3A]">
                Ketertelusuran Real-Time
              </span>
              <h3 className="text-lg font-bold text-[#1F2A37]">
                Perjalanan Pesanan Terbaru
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <select
                value={selectedOrder}
                onChange={(e) => setSelectedOrder(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-[#E2D7C3] bg-[#FAF6EF] text-xs font-mono font-semibold text-[#1F2A37] focus:outline-none"
              >
                <option value="ORD-2027-0142">ORD-2027-0142 (Purwokerto Sudirman)</option>
                <option value="ORD-2027-0138">ORD-2027-0138 (Karangwangkal)</option>
              </select>
            </div>
          </div>

          {/* 4 Alur Titik Horisontal Terhubung */}
          <div className="relative pt-4 pb-2">
            <div className="hidden sm:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-[#D98238] via-[#8DA38E] to-[#2F5D3A] -translate-y-4 -z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 relative z-10">
              
              {/* Step 1 */}
              <div className="bg-[#FAF6EF] sm:bg-white p-4 rounded-2xl border border-[#E2D7C3] flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#D98238]/20 text-[#D98238] flex items-center justify-center mb-2 shadow-sm font-bold">
                  <Store className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#1F2A37]">1. Kulit Disetor</span>
                <p className="text-[10px] text-[#5B6B7A] mt-0.5">{formatNumber(Math.round(ord142Impact.kulitBasahKg))} kg dari 6 pemasok</p>
                <span className="text-[9px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full mt-2">
                  15–17 Mei 2027
                </span>
              </div>

              {/* Step 2 */}
              <div className="bg-[#FAF6EF] sm:bg-white p-4 rounded-2xl border border-[#E2D7C3] flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#8DA38E]/30 text-[#2F5D3A] flex items-center justify-center mb-2 shadow-sm font-bold">
                  <Factory className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#1F2A37]">2. Diproduksi</span>
                <p className="text-[10px] text-[#5B6B7A] mt-0.5">BCH-011 & BCH-012</p>
                <Link
                  href="/lacak/BCH-2027-011"
                  className="text-[9px] font-mono text-[#D98238] hover:underline mt-2 flex items-center gap-0.5"
                >
                  Buka Batch <ExternalLink className="w-2.5 h-2.5" />
                </Link>
              </div>

              {/* Step 3 */}
              <div className="bg-[#FAF6EF] sm:bg-white p-4 rounded-2xl border border-[#E2D7C3] flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-[#2F5D3A]/20 text-[#2F5D3A] flex items-center justify-center mb-2 shadow-sm font-bold">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#1F2A37]">3. Dikirim</span>
                <p className="text-[10px] text-[#5B6B7A] mt-0.5">25.000 kantong</p>
                <span className="text-[9px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full mt-2">
                  26 Mei 2027
                </span>
              </div>

              {/* Step 4 */}
              <div className="bg-[#FAF6EF] sm:bg-white p-4 rounded-2xl border-2 border-[#2F5D3A] flex flex-col items-center text-center shadow-sm">
                <div className="w-10 h-10 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center mb-2 shadow-sm font-bold">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[#2F5D3A]">4. Sertifikat Terbit</span>
                <p className="text-[10px] font-bold text-[#D98238] mt-0.5">{formatNumber(Math.round(ord142Impact.netCo2eDihindari))} kg CO2e dihindari</p>
                <Link
                  href="/ritel/sertifikat"
                  className="text-[9px] font-semibold text-[#2F5D3A] hover:underline mt-2"
                >
                  Unduh PDF
                </Link>
              </div>

            </div>
          </div>

          <div className="bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <p className="text-[#5B6B7A]">
              Pesanan <strong className="text-[#1F2A37]">ORD-2027-0142</strong> (data simulasi) memiliki jejak Scope 3 Kat. 1 sebesar <strong>{formatNumber(Math.round(ord142Impact.jejakScope3Kategori1Kg))} kg CO2e</strong> dan emisi dihindari <strong>{formatNumber(Math.round(ord142Impact.netCo2eDihindari))} kg CO2e</strong>.
            </p>
            <Link
              href="/ritel/pesanan/ORD-2027-0142"
              className="font-bold text-[#D98238] hover:text-[#9A4F14] shrink-0 flex items-center gap-1"
            >
              Rincian Lengkap <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Kolom Kanan: Kartu Target 2027 (4 cols) */}
        <div className="lg:col-span-4 bg-[#2F5D3A] text-white rounded-3xl p-6 sm:p-7 shadow-md flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
                Target Pengurangan Kresek 2027
              </span>
              <Target className="w-4 h-4 text-[#8DA38E]" />
            </div>

            {/* Target Percentage Display */}
            <div className="text-center py-4">
              <p className="text-5xl font-display font-bold text-white tabular-nums">
                {formatNumber(pencapaianPct, 1)}%
              </p>
              <p className="text-xs text-white/80 mt-1">
                Tercapai: {formatNumber(Math.round(totalImpact.kresekKg))} kg dari target {formatNumber(targetHdpeKg)} kg kresek
              </p>
            </div>

            {/* Custom Progress Bar */}
            <div className="space-y-1.5 pt-2">
              <div className="w-full bg-white/20 h-3 rounded-full overflow-hidden p-0.5">
                <div 
                  className="h-full bg-gradient-to-r from-[#F0C9A3] to-[#8DA38E] rounded-full"
                  style={{ width: `${Math.min(100, pencapaianPct)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-white/70 font-mono">
                <span>0 kg</span>
                <span>Jalur seharusnya: {jalurSeharusnyaPct}%</span>
                <span>{formatNumber(targetHdpeKg)} kg</span>
              </div>
            </div>

            <div className="mt-5 p-3 rounded-2xl bg-white/10 text-xs text-white/90 leading-relaxed border border-white/15">
              💡 <strong className="text-white">Status Jalur:</strong>{" "}
              {selisihJalurPoin > 0
                ? <>Anda berada {formatNumber(selisihJalurPoin, 1)} poin di bawah jalur target per akhir Juni. Butuh sekitar <strong>{formatNumber(selisihKgKeJalur)} kg</strong> kresek tergantikan lagi untuk kembali ke jalur.</>
                : <>Anda berada {formatNumber(Math.abs(selisihJalurPoin), 1)} poin di atas jalur target per akhir Juni.</>}
            </div>
          </div>

          <div className="pt-2 border-t border-white/20 flex items-center justify-between text-xs">
            <Link
              href="/ritel/target"
              className="text-[#F0C9A3] hover:underline font-semibold"
            >
              Atur & Simulasikan Target →
            </Link>
          </div>
        </div>

      </div>

      {/* Grid Bawah: Bar Chart Emisi Per Bulan & Jadwal Cabang */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Kolom Kiri: Bar Chart 6 Bulan Emisi Dihindari (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-[#FAF6EF]">
            <div>
              <h3 className="text-lg font-bold text-[#1F2A37]">
                Emisi Dihindari per Bulan
              </h3>
              <p className="text-xs text-[#5B6B7A]">
                Satuan: kg CO2e (Jan–Jun 2027) dibandingkan periode berjalan
              </p>
            </div>
            <Link
              href="/ritel/ekspor"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E2D7C3] hover:bg-[#FAF6EF] text-xs font-semibold text-[#1F2A37] transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#2F5D3A]" />
              <span>Ekspor Tabel PSPK 2</span>
            </Link>
          </div>

          {/* Bar Chart Bars */}
          <div className="h-48 flex items-end justify-between gap-3 sm:gap-6 pt-6 px-2">
            {monthlyData.map((m, idx) => {
              const heightPercent = Math.round((m.co2e / maxCo2e) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono font-bold bg-[#1F2A37] text-white px-1.5 py-0.5 rounded shadow">
                    {m.co2e} kg
                  </div>
                  <div className="w-full bg-[#FAF6EF] h-36 rounded-2xl flex items-end p-1">
                    <div
                      className={`w-full rounded-xl transition-all duration-300 ${
                        m.active
                          ? "bg-[#D98238] shadow-md shadow-[#D98238]/30"
                          : "bg-[#8DA38E]/50 group-hover:bg-[#8DA38E]"
                      }`}
                      style={{ height: `${heightPercent}%` }}
                    />
                  </div>
                  <span className={`text-xs font-mono ${m.active ? "font-bold text-[#D98238]" : "text-[#5B6B7A]"}`}>
                    {m.bulan}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-[#5B6B7A] border-t border-[#FAF6EF]">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-[#8DA38E]/50" /> Realisasi Kuartal I
              <span className="w-3 h-3 rounded bg-[#D98238]" /> Realisasi Kuartal II
            </span>
            <span className="font-mono">Total Akumulasi: {formatNumber(Math.round(totalImpact.netCo2eDihindari))} kg CO2e</span>
          </div>
        </div>

        {/* Kolom Kanan: Jadwal Pengiriman & Kontribusi Cabang (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 border border-[#E2D7C3] shadow-sm space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[#FAF6EF]">
            <h4 className="text-sm font-bold text-[#1F2A37]">
              Jadwal Distribusi Gerai
            </h4>
            <span className="text-[10px] font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full">
              Juli 2027
            </span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#2F5D3A] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                1
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-[#1F2A37]">MartKita Sokaraja</p>
                <p className="text-[#5B6B7A]">9.000 kantong · 1 Jul 2027 · 09.00</p>
                <span className="text-[10px] text-[#2F5D3A] font-semibold">Truk Oranova-01</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#2F5D3A] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                2
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-[#1F2A37]">MartKita Banyumas</p>
                <p className="text-[#5B6B7A]">9.000 kantong · 3 Jul 2027 · 09.00</p>
                <span className="text-[10px] text-[#2F5D3A] font-semibold">Truk Oranova-02</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/60 flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#D98238] text-white flex items-center justify-center shrink-0 text-xs font-bold">
                3
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-[#1F2A37]">MartKita Karangwangkal</p>
                <p className="text-[#5B6B7A]">9.000 kantong · 5 Jul 2027 · 13.00</p>
                <span className="text-[10px] text-[#D98238] font-semibold">Penjadwalan Ulang</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-[#FAF6EF]">
            <Link
              href="/ritel/cabang"
              className="text-xs font-semibold text-[#2F5D3A] hover:underline flex items-center justify-between"
            >
              <span>Lihat Performa 5 Gerai MartKita</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>

      {/* Tabel 5 Pesanan Terbaru */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#FAF6EF]">
          <div>
            <h3 className="text-base font-bold text-[#1F2A37]">
              Pesanan Terakhir Gerai
            </h3>
            <p className="text-xs text-[#5B6B7A]">
              Daftar transaksi pengadaan kantong ramah lingkungan semester berjalan
            </p>
          </div>
          <Link
            href="/ritel/pesanan"
            className="text-xs font-semibold text-[#D98238] hover:underline flex items-center gap-1"
          >
            Lihat Semua Pesanan <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2D7C3] text-[#5B6B7A]">
                <th className="py-3 px-4 font-semibold">ID Pesanan</th>
                <th className="py-3 px-4 font-semibold">Tanggal</th>
                <th className="py-3 px-4 font-semibold">Cabang</th>
                <th className="py-3 px-4 font-semibold">Unit Kantong</th>
                <th className="py-3 px-4 font-semibold">Total Nilai</th>
                <th className="py-3 px-4 font-semibold">CO2e Dihindari</th>
                <th className="py-3 px-4 font-semibold">ID Batch</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {PESANAN_LIST.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF6EF]/50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-[#1F2A37]">{p.id}</td>
                  <td className="py-3.5 px-4 text-[#5B6B7A]">{p.tanggal}</td>
                  <td className="py-3.5 px-4 font-medium text-[#1F2A37]">{p.cabangNama}</td>
                  <td className="py-3.5 px-4 font-mono tabular-nums">{formatNumber(p.unit)}</td>
                  <td className="py-3.5 px-4 font-mono">{formatRupiah(p.totalNilai)}</td>
                  <td className="py-3.5 px-4 font-mono text-[#2F5D3A] font-bold">{p.co2eDihindariKg} kg</td>
                  <td className="py-3.5 px-4 font-mono text-[#D98238]">
                    {p.batchIds.join(", ")}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#2F5D3A]/10 text-[#2F5D3A]">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      href={`/ritel/pesanan/${p.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-[#D98238] hover:underline"
                    >
                      Detail
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default function RitelRingkasanPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#5B6B7A]">Memuat Dashboard Ritel...</div>}>
      <RitelRingkasanContent />
    </Suspense>
  );
}
