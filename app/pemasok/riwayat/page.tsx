"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Search, ExternalLink } from "lucide-react";
import { setoranUmkm } from "@/lib/data/setoran";
import { JenisPemasok } from "@/lib/data/umkm";
import { formatNumber } from "@/lib/utils";

function RiwayatContent() {
  const searchParams = useSearchParams();
  const jenisUrl = (searchParams.get("jenis") as JenisPemasok | null) || "semua";

  const [searchQuery, setSearchQuery] = useState("");
  const [filterJenis, setFilterJenis] = useState<string>(jenisUrl);

  useEffect(() => {
    if (jenisUrl) {
      setFilterJenis(jenisUrl);
    }
  }, [jenisUrl]);

  const filteredDeposits = setoranUmkm.filter((d) => {
    const matchSearch =
      d.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.umkmNama.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (d.batchId && d.batchId.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchJenis =
      filterJenis === "semua" || (d.jenisPemasok || "umkm") === filterJenis;
    return matchSearch && matchJenis;
  });

  const totalKg = filteredDeposits.reduce((acc, s) => acc + s.beratKg, 0);
  const totalRupiah = filteredDeposits.reduce((acc, s) => acc + s.nilaiRupiah, 0);

  return (
    <div className="space-y-8 max-w-6xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
            Buku Kas Limbah Pemasok
          </span>
          <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
            Riwayat Setoran Kulit Jeruk
          </h1>
          <p className="text-sm text-[#5B6B7A] mt-0.5">
            Daftar transaksi penimbangan khusus untuk kategori pemasok terpilih.
          </p>
        </div>

        <Link
          href={`/pemasok/setor${filterJenis !== "semua" ? `?jenis=${filterJenis}` : ""}`}
          className="px-5 py-2.5 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold shadow-sm hover:bg-[#264A2F] transition-colors"
        >
          + Catat Setoran Baru
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-[#E2D7C3] shadow-sm">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">Total Insentif Terbayar</span>
          <div className="text-2xl font-light text-[#1F2A37] font-mono mt-1">Rp{totalRupiah.toLocaleString("id-ID")}</div>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-[#E2D7C3] shadow-sm">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">Total Bobot Timbang</span>
          <div className="text-2xl font-light text-[#1F2A37] font-mono mt-1">{formatNumber(totalKg, 1)} kg</div>
        </div>
        <div className="bg-white rounded-3xl p-5 border border-[#E2D7C3] shadow-sm">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">Jumlah Transaksi</span>
          <div className="text-2xl font-light text-[#2F5D3A] font-mono mt-1">{filteredDeposits.length} Setoran</div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#FAF6EF] pb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-[#5B6B7A] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ID Setoran, Nama Pemasok, atau Batch..."
              className="w-full pl-10 pr-4 py-2 bg-[#FAF6EF] border border-[#E2D7C3] rounded-full text-xs font-mono placeholder:font-sans focus:outline-none"
            />
          </div>
          <select
            value={filterJenis}
            onChange={(e) => setFilterJenis(e.target.value)}
            className="px-3.5 py-2 rounded-xl border border-[#E2D7C3] bg-[#FAF6EF] text-xs font-semibold text-[#1F2A37]"
          >
            <option value="semua">Semua Jenis Pemasok</option>
            <option value="umkm">UMKM Minuman Jeruk</option>
            <option value="industri">Industri Olahan Buah</option>
            <option value="bank_sampah">Bank Sampah Lokal</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#FAF6EF] text-[#5B6B7A] font-semibold">
                <th className="py-3 px-3">ID Setoran</th>
                <th className="py-3 px-3">Nama Pemasok</th>
                <th className="py-3 px-3">Jenis</th>
                <th className="py-3 px-3">Tanggal</th>
                <th className="py-3 px-3 text-right">Berat</th>
                <th className="py-3 px-3 text-right">Insentif</th>
                <th className="py-3 px-3">Batch</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-center">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF6EF] text-[#1F2A37]">
              {filteredDeposits.map((dep) => (
                <tr key={dep.id} className="hover:bg-[#FAF6EF]/50">
                  <td className="py-3 px-3 font-mono font-semibold text-[#2F5D3A]">{dep.id}</td>
                  <td className="py-3 px-3 font-medium">{dep.umkmNama}</td>
                  <td className="py-3 px-3 text-[10px] font-mono uppercase text-[#5B6B7A]">
                    {(dep.jenisPemasok || "umkm").replace("_", " ")}
                  </td>
                  <td className="py-3 px-3 text-[#5B6B7A]">{dep.tanggal}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold">
                    {Number.isInteger(dep.beratKg) ? formatNumber(dep.beratKg, 0) : formatNumber(dep.beratKg, 1)} kg
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-[#2F5D3A]">
                    +Rp{dep.nilaiRupiah.toLocaleString("id-ID")}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-[#5B6B7A]">{dep.batchId}</td>
                  <td className="py-3 px-3">
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full font-semibold">
                      <CheckCircle2 className="w-3 h-3" /> {dep.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Link href={`/lacak/${dep.batchId}`} className="text-[#D98238] hover:underline font-semibold inline-flex items-center gap-0.5">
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

export default function PemasokRiwayatPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#5B6B7A]">Memuat riwayat setoran...</div>}>
      <RiwayatContent />
    </Suspense>
  );
}
