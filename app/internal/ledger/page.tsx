"use client";

import React, { useState } from "react";
import TraceTree from "@/components/ledger/TraceTree";
import { batchOranova } from "@/lib/data/batch";
import { Search, GitFork, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function InternalLedgerPage() {
  const [searchQuery, setSearchQuery] = useState("BCH-2027-011");
  const [activeQuery, setActiveQuery] = useState("BCH-2027-011");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveQuery(searchQuery.trim().toUpperCase());
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Audit Forensik Rantai Pasok
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Ledger Ketertelusuran 3 Tingkat
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Verifikasi rantai pasok sirkular dari pesanan retail MartKita hingga setoran limbah kulit jeruk UMKM mitra.
        </p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#5B6B7A] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Masukkan ID Pesanan (ORD-2027-0142), Batch (BCH-2027-011), atau Setoran (STR-2027-0291)..."
              className="w-full pl-11 pr-4 py-3 bg-[#FAF6EF]/60 border border-[#E2D7C3] rounded-2xl text-xs sm:text-sm font-mono placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#2F5D3A]/30"
            />
          </div>
          <button type="submit" className="px-6 py-3 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold shrink-0 shadow-sm hover:bg-[#264A2F] transition-all">
            Cari di Ledger
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B6B7A]">
          <span className="font-medium text-[#1F2A37]">Contoh ID cepat:</span>
          <button
            onClick={() => { setSearchQuery("BCH-2027-011"); setActiveQuery("BCH-2027-011"); }}
            className="font-mono text-[#2F5D3A] hover:underline bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full"
          >
            BCH-2027-011 (Batch Unggulan)
          </button>
          <button
            onClick={() => { setSearchQuery("ORD-2027-0142"); setActiveQuery("ORD-2027-0142"); }}
            className="font-mono text-[#2F5D3A] hover:underline bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full"
          >
            ORD-2027-0142 (Pesanan MartKita)
          </button>
          <button
            onClick={() => { setSearchQuery("STR-2027-0291"); setActiveQuery("STR-2027-0291"); }}
            className="font-mono text-[#2F5D3A] hover:underline bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full"
          >
            STR-2027-0291 (Setoran Bu Sari)
          </button>
        </div>
      </div>

      {/* Active Tree Explorer */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#FAF6EF] pb-4">
          <div className="flex items-center gap-2">
            <GitFork className="w-5 h-5 text-[#2F5D3A]" />
            <h2 className="text-base font-semibold text-[#1F2A37]">
              Pohon Ketertelusuran Silsilah: <span className="font-mono text-[#2F5D3A]">{activeQuery}</span>
            </h2>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" />
            Simulasi Ledger
          </span>
        </div>

        <TraceTree targetId={activeQuery} />
      </div>

      {/* Raw Batch Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm overflow-hidden space-y-4">
        <h3 className="text-sm font-semibold text-[#1F2A37]">
          Daftar Batch Produksi (Data Simulasi)
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#FAF6EF] text-[#5B6B7A] font-semibold">
                <th className="py-2.5 px-3">Batch ID</th>
                <th className="py-2.5 px-3">Tanggal Produksi</th>
                <th className="py-2.5 px-3 text-right">Aktual QC (Teoretis)</th>
                <th className="py-2.5 px-3 text-right">Bahan Basah</th>
                <th className="py-2.5 px-3">Pengeringan</th>
                <th className="py-2.5 px-3">Ketebalan</th>
                <th className="py-2.5 px-3">Status Uji</th>
                <th className="py-2.5 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF6EF]">
              {batchOranova.map((b) => (
                <tr key={b.id} className="hover:bg-[#FAF6EF]/50">
                  <td className="py-2.5 px-3 font-mono font-medium text-[#2F5D3A]">{b.id}</td>
                  <td className="py-2.5 px-3 text-[#5B6B7A]">{b.tanggalProduksi}</td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold">
                    {b.outputLulusQc.toLocaleString("id-ID")} ({b.outputTeoretis.toLocaleString("id-ID")})
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono">{b.beratKulitBasahKg} kg</td>
                  <td className="py-2.5 px-3 text-[#5B6B7A]">{b.metodePengeringan} ({b.kwhPengering} kWh)</td>
                  <td className="py-2.5 px-3 text-[#5B6B7A]">{b.ketebalanMikron} μm</td>
                  <td className="py-2.5 px-3">
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      {b.statusQc}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <button
                      onClick={() => { setSearchQuery(b.id); setActiveQuery(b.id); }}
                      className="text-xs text-[#2F5D3A] font-semibold hover:underline"
                    >
                      Audit
                    </button>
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
