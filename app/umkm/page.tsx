"use client";

import React from "react";
import Link from "next/link";
import {
  Wallet,
  Scale,
  Leaf,
  Truck,
  CheckCircle2,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
  ArrowRight,
  TrendingUp,
  CircleDollarSign,
  Package
} from "lucide-react";
import { setoranUmkm } from "@/lib/data/setoran";

export default function UmkmBerandaPage() {
  const myDeposits = setoranUmkm.filter((s) => s.idUmkm === "UMKM-001");
  const totalKg = myDeposits.reduce((acc, s) => acc + s.beratKg, 0);
  const totalRupiah = myDeposits.reduce((acc, s) => acc + s.nilaiRupiah, 0);
  const totalKantongBioplastik = Math.round(totalKg * 25.56);

  return (
    <div className="space-y-8">
      {/* 4 KPI Top Cards matching the Ritel Screenshot style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card 1: Saldo */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Saldo Kas Tabungan</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <CircleDollarSign className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              Rp {totalRupiah.toLocaleString("id-ID")}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-[#2F5D3A] font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+100% siap dicairkan tunai/QRIS</span>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Tarif resmi: Rp 500 / kg kulit segar
          </div>
        </div>

        {/* Card 2: Total Kulit */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Kulit Jeruk Disetor</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <Scale className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              {totalKg} <span className="text-lg font-normal text-[#5B6B7A]">kg</span>
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              {myDeposits.length} kali penjemputan terverifikasi
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Bebas dari timbulan gas metana TPA
          </div>
        </div>

        {/* Card 3: Bioplastik Dihasilkan */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Bioplastik Dihasilkan</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#2F5D3A]">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
              {totalKantongBioplastik.toLocaleString("id-ID")} <span className="text-lg font-normal text-[#5B6B7A]">pcs</span>
            </div>
            <div className="mt-1 text-xs text-[#5B6B7A]">
              Substitusi ~31,1 kg plastik HDPE fosil
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Didistribusikan ke gerai MartKita Banyumas
          </div>
        </div>

        {/* Card 4: Jadwal Kurir */}
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[#5B6B7A] text-xs">
              <span className="font-medium">Armada Jemput Berikutnya</span>
              <div className="w-7 h-7 rounded-full bg-[#FAF6EF] flex items-center justify-center text-[#D98238]">
                <Truck className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 text-2xl sm:text-3xl font-light text-[#1F2A37] tracking-tight">
              Rabu Pagi
            </div>
            <div className="mt-1 text-xs text-[#2F5D3A] font-medium">
              09:00 - 10:30 WIB · Driver Pak Bambang
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-[#FAF6EF] text-[11px] text-[#5B6B7A]">
            Viar Roda 3 Listrik (Bebas Emisi Knalpot)
          </div>
        </div>
      </div>

      {/* Main Grid: Perjalanan Setoran & Target Card (Matching the exact retail screenshot layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Interactive Deposit Journey (8 cols) */}
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FAF6EF] pb-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B6B7A] font-semibold">
                KETERTELUSURAN SETORAN UMKM
              </span>
              <h2 className="text-xl font-semibold text-[#1F2A37] tracking-tight mt-0.5">
                Alur Valorisasi Limbah Bu Sari
              </h2>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-xs font-mono text-[#1F2A37]">
              <span>Setoran Terakhir: STR-2027-0291 (25 kg)</span>
            </div>
          </div>

          {/* Connected Step Cards (like in the screenshot) */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#D98238] shadow-sm">
                🍊
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">1. Timbang Kios</div>
              <div className="text-[11px] text-[#5B6B7A]">25 kg di GOR Satria</div>
              <div className="text-[10px] text-[#5B6B7A]">12 Juni 2027</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#2F5D3A] shadow-sm">
                <Truck className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">2. Angkut Viar</div>
              <div className="text-[11px] text-[#5B6B7A]">Driver: Pak Bambang</div>
              <div className="text-[10px] text-[#2F5D3A] font-medium">Bebas Emisi</div>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF6EF]/60 border border-[#E2D7C3] text-center space-y-1">
              <div className="w-8 h-8 rounded-full bg-white mx-auto flex items-center justify-center text-[#2F5D3A] shadow-sm">
                🏭
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">3. Heat Pump</div>
              <div className="text-[11px] text-[#5B6B7A]">Batch BCH-2027-011</div>
              <Link href="/lacak/BCH-2027-011" className="text-[10px] text-[#D98238] hover:underline font-semibold block">
                Buka Batch ↗
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-white border-2 border-[#2F5D3A] text-center space-y-1 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white mx-auto flex items-center justify-center shadow-sm">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-xs font-bold text-[#1F2A37] pt-1">4. Saldo Masuk</div>
              <div className="text-[11px] font-bold text-[#2F5D3A]">+Rp 12.500</div>
              <div className="text-[10px] text-[#5B6B7A]">Lunas Terverifikasi</div>
            </div>
          </div>

          {/* Footer note in card */}
          <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <p className="text-[#5B6B7A]">
              Setoran <strong className="text-[#1F2A37] font-mono">STR-2027-0291</strong> telah diekstraksi menjadi pektin biopolimer untuk pesanan retail MartKita Sudirman.
            </p>
            <Link
              href="/umkm/riwayat"
              className="text-[#D98238] hover:text-[#9A4F14] font-semibold flex items-center gap-1 shrink-0"
            >
              Lihat Riwayat Lengkap <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Right: Contrast Dark Green Target Card (Exact match with Retail Target Card) */}
        <div className="lg:col-span-4 bg-[#2F5D3A] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-xs text-white/80 uppercase tracking-wider font-semibold">
              <span>TARGET VALORISASI KULIT 2027</span>
              <span>🍊</span>
            </div>

            <div className="mt-4 text-center">
              <div className="text-5xl font-light tracking-tight text-white">
                75,0%
              </div>
              <div className="text-xs text-white/80 mt-1">
                Tercapai: 150 kg dari target 200 kg semester I
              </div>
            </div>

            {/* Progress Track */}
            <div className="mt-6 space-y-2">
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-[#F2A65A] rounded-full" style={{ width: "75%" }} />
              </div>
              <div className="flex justify-between text-[10px] text-white/60 font-mono">
                <span>0 kg</span>
                <span>Jalur target: 70%</span>
                <span>200 kg</span>
              </div>
            </div>

            {/* Status note */}
            <div className="mt-6 p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1.5 leading-relaxed">
              <div className="font-semibold text-white flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#F2A65A]" /> Status Jalur Unggul:
              </div>
              <p className="text-white/80 text-[11px]">
                Kios Bu Sari berada 5% di atas rata-rata mitra UMKM Banyumas. Sisa 50 kg kulit lagi untuk meraih bonus insentif loyalitas akhir semester!
              </p>
            </div>
          </div>

          <Link
            href="/umkm/setor"
            className="w-full text-center py-3 rounded-full bg-white hover:bg-neutral-100 text-[#2F5D3A] font-semibold text-xs transition-colors shadow-sm"
          >
            Catat Setoran Kulit Sekarang →
          </Link>
        </div>
      </div>

      {/* Bottom Table: Recent Transactions (Matching exact table style in retail) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-[#FAF6EF] pb-4">
          <div>
            <h3 className="text-base font-semibold text-[#1F2A37]">
              Semua Setoran Terdaftar (Kios Bu Sari)
            </h3>
            <p className="text-xs text-[#5B6B7A]">
              Setoran limbah kulit jeruk resmi yang terhubung ke logistik armada Oranova.
            </p>
          </div>
          <Link
            href="/umkm/setor"
            className="text-xs font-semibold text-[#D98238] hover:underline"
          >
            + Tambah Baru
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#FAF6EF] text-[#5B6B7A] font-semibold">
                <th className="py-3 px-3">ID Setoran</th>
                <th className="py-3 px-3">Tanggal</th>
                <th className="py-3 px-3 text-right">Berat (kg)</th>
                <th className="py-3 px-3 text-right">Insentif</th>
                <th className="py-3 px-3">Batch Oranova</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-center">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF6EF] text-[#1F2A37]">
              {myDeposits.map((dep) => (
                <tr key={dep.id} className="hover:bg-[#FAF6EF]/50 transition-colors">
                  <td className="py-3 px-3 font-mono font-semibold text-[#2F5D3A]">{dep.id}</td>
                  <td className="py-3 px-3 text-[#5B6B7A]">{dep.tanggal}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold">{dep.beratKg} kg</td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-[#2F5D3A]">
                    +Rp {dep.nilaiRupiah.toLocaleString("id-ID")}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-[#5B6B7A]">{dep.batchId}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full font-semibold">
                      <CheckCircle2 className="w-3 h-3" />
                      {dep.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Link
                      href={`/lacak/${dep.batchId}`}
                      className="text-[#D98238] hover:text-[#9A4F14] font-semibold inline-flex items-center gap-0.5"
                    >
                      Buka <ExternalLink className="w-3 h-3" />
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
