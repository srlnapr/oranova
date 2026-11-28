"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, ShoppingBag, ArrowRight, ExternalLink, Download, FileText } from "lucide-react";
import { PESANAN_LIST, Pesanan } from "@/lib/data/pesanan";
import { formatNumber, formatRupiah } from "@/lib/utils";

export function PesananListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCabang, setSelectedCabang] = useState("Semua");

  const filteredOrders = PESANAN_LIST.filter((p) => {
    const matchSearch = p.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        p.cabangNama.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        p.batchIds.some((b) => b.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchCabang = selectedCabang === "Semua" || p.cabangNama.includes(selectedCabang);
    return matchSearch && matchCabang;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1F2A37]">Riwayat Pesanan Ritel</h1>
          <p className="text-xs text-[#5B6B7A] mt-0.5">
            Daftar delivery order kantong bioplastik MartKita beserta alokasi ID batch dan sertifikat emisi
          </p>
        </div>
        <Link
          href="/ritel/sertifikat"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold hover:bg-[#264A2F] transition-colors shadow-sm"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Lihat Semua Sertifikat</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#E2D7C3] shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8292A1]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari ID pesanan, cabang, atau batch..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-xs text-[#1F2A37] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#5B6B7A]" />
          <span className="text-xs text-[#5B6B7A]">Cabang:</span>
          <select
            value={selectedCabang}
            onChange={(e) => setSelectedCabang(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E2D7C3] bg-[#FAF6EF] text-xs font-semibold text-[#1F2A37] focus:outline-none"
          >
            <option value="Semua">Semua Gerai (5 Cabang)</option>
            <option value="Sudirman">Purwokerto Sudirman</option>
            <option value="Karangwangkal">Karangwangkal</option>
            <option value="Sokaraja">Sokaraja</option>
            <option value="Ajibarang">Ajibarang</option>
            <option value="Banyumas">Banyumas</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-[#E2D7C3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2D7C3] bg-[#FAF6EF]/60 text-[#5B6B7A]">
                <th className="py-3.5 px-4 font-semibold">ID Pesanan</th>
                <th className="py-3.5 px-4 font-semibold">Tanggal</th>
                <th className="py-3.5 px-4 font-semibold">Cabang MartKita</th>
                <th className="py-3.5 px-4 font-semibold">Unit Kantong</th>
                <th className="py-3.5 px-4 font-semibold">Total Nilai</th>
                <th className="py-3.5 px-4 font-semibold">HDPE Tergantikan</th>
                <th className="py-3.5 px-4 font-semibold">Net CO2e Dihindari</th>
                <th className="py-3.5 px-4 font-semibold">ID Batch Asal</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredOrders.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF6EF]/40 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-[#1F2A37]">{p.id}</td>
                  <td className="py-4 px-4 text-[#5B6B7A]">{p.tanggal}</td>
                  <td className="py-4 px-4 font-medium text-[#1F2A37]">{p.cabangNama}</td>
                  <td className="py-4 px-4 font-mono tabular-nums font-semibold">{formatNumber(p.unit)}</td>
                  <td className="py-4 px-4 font-mono">{formatRupiah(p.totalNilai)}</td>
                  <td className="py-4 px-4 font-mono">{p.hdpeTergantikanKg} kg</td>
                  <td className="py-4 px-4 font-mono text-[#2F5D3A] font-bold">{p.co2eDihindariKg} kg</td>
                  <td className="py-4 px-4 font-mono text-[#D98238]">
                    {p.batchIds.map((b) => (
                      <Link key={b} href={`/lacak/${b}`} className="hover:underline mr-1 block">
                        {b}
                      </Link>
                    ))}
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#2F5D3A]/10 text-[#2F5D3A]">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <Link
                      href={`/ritel/pesanan/${p.id}`}
                      className="font-semibold text-[#D98238] hover:underline"
                    >
                      Rincian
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

export default PesananListPage;
