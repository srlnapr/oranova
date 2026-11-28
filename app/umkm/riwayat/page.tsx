"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Search, Filter, ExternalLink, Calendar, Scale, Wallet, FileSpreadsheet } from "lucide-react";
import { setoranUmkm } from "@/lib/data/setoran";

export default function UmkmRiwayatPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const myDeposits = setoranUmkm.filter((s) => s.idUmkm === "UMKM-001");

  const totalKg = myDeposits.reduce((acc, s) => acc + s.beratKg, 0);
  const totalRupiah = myDeposits.reduce((acc, s) => acc + s.nilaiRupiah, 0);

  const filteredDeposits = myDeposits.filter((d) =>
    d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (d.batchId && d.batchId.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
            Buku Kas Limbah Pemasok
          </span>
          <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
            Riwayat Setoran Kulit Jeruk
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Daftar lengkap transaksi valorisasi limbah, penimbangan, dan pencairan insentif tabungan sirkular Bu Sari.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/umkm/setor"
            className="btn-primary text-xs font-semibold px-4 py-2.5 shadow-md"
          >
            + Catat Setoran Baru
          </Link>
        </div>
      </div>

      {/* Aggregate 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-card p-5 border-l-4 border-l-emerald-600 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Total Insentif Didapat
          </span>
          <div className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono">
            Rp {totalRupiah.toLocaleString("id-ID")}
          </div>
          <p className="text-xs text-slate-500">Seluruh setoran telah dibayarkan / masuk saldo</p>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-amber-500 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Total Bobot Timbang
          </span>
          <div className="text-2xl sm:text-3xl font-bold text-amber-900 font-mono">
            {totalKg} kg
          </div>
          <p className="text-xs text-slate-500">Rata-rata 18,7 kg per pengiriman</p>
        </div>

        <div className="glass-card p-5 border-l-4 border-l-sky-600 space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Batch Produksi Terkait
          </span>
          <div className="text-2xl sm:text-3xl font-bold text-sky-950 font-mono">
            3 Batch
          </div>
          <p className="text-xs text-slate-500">BCH-2027-011, BCH-2027-009, BCH-2027-007</p>
        </div>
      </div>

      {/* Table Section */}
      <div className="glass-card p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200/60 pb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ID Setoran atau Batch..."
              className="w-full pl-10 pr-4 py-2 bg-white/80 border border-slate-200/80 rounded-xl text-xs font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">
            Menampilkan {filteredDeposits.length} transaksi
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/50 text-slate-600 font-semibold">
                <th className="py-3 px-3">ID Setoran</th>
                <th className="py-3 px-3">Tanggal Timbang</th>
                <th className="py-3 px-3 text-right">Berat Basah</th>
                <th className="py-3 px-3 text-right">Tarif / kg</th>
                <th className="py-3 px-3 text-right font-bold text-emerald-800">Total Insentif</th>
                <th className="py-3 px-3">Batch Oranova</th>
                <th className="py-3 px-3">Status Verifikasi</th>
                <th className="py-3 px-3 text-center">Audit Silsilah</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredDeposits.map((dep) => (
                <tr key={dep.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-3 font-mono font-medium text-emerald-800">{dep.id}</td>
                  <td className="py-3 px-3 text-slate-500 whitespace-nowrap">{dep.tanggal}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">{dep.beratKg} kg</td>
                  <td className="py-3 px-3 text-right font-mono text-slate-500">Rp 500</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-emerald-800">
                    +Rp {dep.nilaiRupiah.toLocaleString("id-ID")}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-600">{dep.batchId}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200/60">
                      <CheckCircle2 className="w-3 h-3" />
                      {dep.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Link
                      href={`/lacak/${dep.batchId}`}
                      className="text-xs text-emerald-800 hover:text-emerald-950 font-medium inline-flex items-center gap-1"
                    >
                      Audit <ExternalLink className="w-3 h-3" />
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
