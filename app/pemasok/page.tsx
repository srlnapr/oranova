"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Scale,
  Truck,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CircleDollarSign,
  Package,
  Store,
  Factory,
  Recycle,
  PlusCircle
} from "lucide-react";
import { setoranUmkm } from "@/lib/data/setoran";
import { JenisPemasok } from "@/lib/data/umkm";
import { EF, HARGA, PRODUKSI_BATCH } from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";

function PemasokDashboardContent() {
  const searchParams = useSearchParams();
  const initialJenis = (searchParams.get("jenis") as JenisPemasok) || "umkm";
  const [jenisPemasok, setJenisPemasok] = useState<JenisPemasok>(initialJenis);

  const profiles: Record<JenisPemasok, {
    id: string;
    nama: string;
    label: string;
    beratTotal: number;
    saldo: number;
    tarif: number;
    jadwal: string;
    infoTambahan: string;
    targetKg: number;
  }> = {
    umkm: {
      id: "UMKM-001",
      nama: "Es Jeruk Bu Sari",
      label: "UMKM Minuman Jeruk",
      beratTotal: 150,
      saldo: 75000,
      tarif: 500,
      jadwal: "Rabu Pagi (09:00–10:30 WIB)",
      infoTambahan: "Setoran harian kedai minuman jeruk peras",
      targetKg: 200,
    },
    industri: {
      id: "IND-001",
      nama: "PT Sari Buah Nusantara",
      label: "Industri Olahan Buah",
      beratTotal: 1420,
      saldo: 710000,
      tarif: HARGA.kulitPerKg,
      jadwal: "Rutin Mingguan (Setiap Senin 08:00)",
      infoTambahan: "Volume besar (ratusan kg) · Dilengkapi surat jalan pabrik",
      targetKg: 2000,
    },
    bank_sampah: {
      id: "BS-001",
      nama: "Bank Sampah Berseri Purwokerto",
      label: "Bank Sampah Lokal",
      beratTotal: 325,
      saldo: 162500,
      tarif: 500,
      jadwal: "Selasa & Jumat (14:00 WIB)",
      infoTambahan: "Insentif dibagikan ke 64 nasabah penyetor aktif",
      targetKg: 500,
    },
  };

  const activeProfile = profiles[jenisPemasok];
  const filteredDeposits = setoranUmkm.filter(
    (s) => (s.jenisPemasok || "umkm") === jenisPemasok
  );
  const displayDeposits = filteredDeposits.length > 0 ? filteredDeposits : setoranUmkm.slice(0, 4);
  const totalKantong = Math.round(activeProfile.beratTotal * (PRODUKSI_BATCH.outputTeoretis / PRODUKSI_BATCH.kulitBasahKg));
  const metanaDihindariKg = activeProfile.beratTotal * EF.metanaTpaBiogenik;
  const pct = Math.min(100, Math.round((activeProfile.beratTotal / activeProfile.targetKg) * 100));

  return (
    <div className="space-y-8">
      {/* Switcher Jenis Pemasok */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-[#E2D7C3] shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#2F5D3A] font-semibold">
            Data Simulasi · Jenis Pemasok ({activeProfile.id})
          </span>
          <h1 className="text-lg font-semibold text-[#1F2A37]">
            {activeProfile.nama} — <span className="text-[#D98238]">{activeProfile.label}</span>
          </h1>
          <p className="text-xs text-[#5B6B7A]">{activeProfile.infoTambahan}</p>
        </div>

        <div className="inline-flex flex-wrap p-1 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] gap-1 text-xs">
          <button
            onClick={() => setJenisPemasok("umkm")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-all ${jenisPemasok === "umkm" ? "bg-[#2F5D3A] text-white shadow-sm" : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
          >
            <Store className="w-3.5 h-3.5" /> UMKM
          </button>
          <button
            onClick={() => setJenisPemasok("industri")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-all ${jenisPemasok === "industri" ? "bg-[#2F5D3A] text-white shadow-sm" : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
          >
            <Factory className="w-3.5 h-3.5" /> Industri Buah
          </button>
          <button
            onClick={() => setJenisPemasok("bank_sampah")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-semibold transition-all ${jenisPemasok === "bank_sampah" ? "bg-[#2F5D3A] text-white shadow-sm" : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
          >
            <Recycle className="w-3.5 h-3.5" /> Bank Sampah
          </button>
        </div>
      </div>

      {/* 4 KPI Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Saldo Insentif Waktu Nyata</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <CircleDollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-light text-[#1F2A37] tracking-tight">
              {formatRupiah(activeProfile.saldo)}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#2F5D3A] font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Real-time tercatat di Ledger</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Tarif seragam: {formatRupiah(activeProfile.tarif)}/kg kulit segar
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Kulit Jeruk Disetor</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <Scale className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-light text-[#1F2A37] tracking-tight">
              {activeProfile.beratTotal.toLocaleString("id-ID")} <span className="text-lg font-normal text-[#5B6B7A]">kg</span>
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              Diselamatkan dari pembusukan di TPA
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Mencegah ~{formatNumber(metanaDihindariKg, 1)} kg CO2e metana (GWP 27,0)
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Bioplastik Dihasilkan</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl font-light text-[#1F2A37] tracking-tight">
              {totalKantong.toLocaleString("id-ID")} <span className="text-lg font-normal text-[#5B6B7A]">pcs</span>
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              Untuk mitra ritel modern MartKita
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Ekstraksi pektin-selulosa kulit jeruk
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Jadwal Jemput Berikutnya</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <Truck className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-xl font-medium text-[#1F2A37] tracking-tight leading-snug">
              {activeProfile.jadwal}
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#2F5D3A] font-semibold">
            <Link href="/pemasok/jemput" className="hover:underline">
              Atur jadwal jemput armada →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Table */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#FAF6EF] pb-4">
            <div>
              <h3 className="text-base font-semibold text-[#1F2A37]">
                Riwayat Setoran Terhubung ke Ledger
              </h3>
              <p className="text-xs text-[#5B6B7A]">
                Setiap setoran masuk langsung ke rantai produksi bioplastik Oranova.
              </p>
            </div>
            <Link
              href={`/pemasok/setor?jenis=${jenisPemasok}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#D98238] text-white text-xs font-semibold hover:bg-[#9A4F14] transition-colors"
            >
              <PlusCircle className="w-3.5 h-3.5" /> Catat Setoran
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#FAF6EF] text-[#5B6B7A] font-semibold">
                  <th className="py-3 px-3">ID Setoran</th>
                  <th className="py-3 px-3">Pemasok</th>
                  <th className="py-3 px-3">Tanggal</th>
                  <th className="py-3 px-3 text-right">Berat (kg)</th>
                  <th className="py-3 px-3 text-right">Insentif</th>
                  <th className="py-3 px-3">Batch</th>
                  <th className="py-3 px-3 text-center">Audit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#FAF6EF] text-[#1F2A37]">
                {displayDeposits.map((dep) => (
                  <tr key={dep.id} className="hover:bg-[#FAF6EF]/50 transition-colors">
                    <td className="py-3 px-3 font-mono font-semibold text-[#2F5D3A]">{dep.id}</td>
                    <td className="py-3 px-3 font-medium">{dep.umkmNama}</td>
                    <td className="py-3 px-3 text-[#5B6B7A]">{dep.tanggal}</td>
                    <td className="py-3 px-3 text-right font-mono font-bold">
                      {Number.isInteger(dep.beratKg) ? formatNumber(dep.beratKg, 0) : formatNumber(dep.beratKg, 1)} kg
                    </td>
                    <td className="py-3 px-3 text-right font-mono font-semibold text-[#2F5D3A]">
                      +Rp{dep.nilaiRupiah.toLocaleString("id-ID")}
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-[#5B6B7A]">{dep.batchId}</td>
                    <td className="py-3 px-3 text-center">
                      <Link
                        href={`/lacak/${dep.batchId}`}
                        className="text-[#D98238] hover:text-[#9A4F14] font-semibold inline-flex items-center gap-0.5"
                      >
                        Lacak <ExternalLink className="w-3 h-3" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: Contrast Dark Green Target Card */}
        <div className="lg:col-span-4 bg-[#2F5D3A] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-white/80 font-medium">
              <span>Target Valorisasi 2027</span>
              <Scale className="w-4 h-4 text-[#FF8F1F]" />
            </div>

            <div className="mt-4 text-center">
              <div className="text-5xl font-light tracking-tight text-white">
                {pct}%
              </div>
              <div className="text-xs text-white/80 mt-1">
                Tercapai: {activeProfile.beratTotal} kg dari target {activeProfile.targetKg} kg
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#F2A65A] rounded-full" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1.5 leading-relaxed">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F2A65A]" /> Dampak Pemasok:
              </div>
              <p className="text-white/80 text-[11px]">
                Kulit jeruk dari {activeProfile.nama} membantu menekan emisi gas metana TPA sekaligus memasok bahan baku ritel MartKita.
              </p>
            </div>
          </div>

          <Link
            href={`/pemasok/setor?jenis=${jenisPemasok}`}
            className="w-full text-center py-3 rounded-full bg-white hover:bg-neutral-100 text-[#2F5D3A] font-semibold text-xs transition-colors shadow-sm"
          >
            Catat Setoran Kulit Sekarang →
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PemasokPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#5B6B7A]">Memuat Portal Pemasok...</div>}>
      <PemasokDashboardContent />
    </Suspense>
  );
}
