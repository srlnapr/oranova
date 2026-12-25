"use client";

import React, { useState } from "react";
import Link from "next/link";
import { TraceTree } from "@/components/ledger/TraceTree";
import { SparkleIcon } from "@/components/DecorativeHills";
import { Search, QrCode, ArrowLeft, ArrowRight } from "lucide-react";

export default function LacakPage() {
  const [searchId, setSearchId] = useState("BCH-2027-011");
  const [activeId, setActiveId] = useState("BCH-2027-011");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchId.trim()) {
      setActiveId(searchId.trim().toUpperCase());
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-white/60">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6B7A] hover:text-[#1F2A37] bg-white/70 px-4 py-2 rounded-full border border-white/80 shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda Oranova</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-mono text-[#5B6B7A] bg-white/60 px-3 py-1 rounded-full border border-white">
            <span>Mode Demo Prototipe · Data Simulasi</span>
            <span className="w-2 h-2 rounded-full bg-[#2F5D3A]" />
          </div>
        </div>

        {/* Search Header Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-3 pt-4">
          <div className="eyebrow-pill">
            <QrCode className="w-3.5 h-3.5 text-[#2F5D3A]" />
            <span>Ketertelusuran Rantai Pasok Oranova</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-light text-[#1F2A37] tracking-tight">
            Pegang Kantongnya, <span className="font-semibold text-[#2F5D3A]">Lacak Asalnya</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5B6B7A]">
            Masukkan kode batch atau ID pesanan ritel yang tertera pada cap prototipe kantong belanja Anda.
          </p>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="max-w-xl mx-auto pt-4 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8292A1]" />
              <input
                type="text"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Contoh: BCH-2027-011..."
                className="w-full pl-11 pr-4 py-3 rounded-full bg-white/70 border border-white/85 font-mono text-sm text-[#1F2A37] focus:outline-none focus:ring-2 focus:ring-[#2F5D3A] shadow-sm backdrop-blur-md"
              />
            </div>
            <button
              type="submit"
              className="btn-primary !py-3 !px-6 !text-sm"
            >
              <span>Lacak</span>
              <span className="btn-icon-circle !w-5 !h-5">
                <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </form>

          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-[#5B6B7A]">
            <span>Contoh:</span>
            <button
              onClick={() => {
                setSearchId("BCH-2027-011");
                setActiveId("BCH-2027-011");
              }}
              className="px-3 py-1 rounded-full bg-white/60 hover:bg-white font-mono text-[#2F5D3A] border border-white/80 transition-colors shadow-sm"
            >
              BCH-2027-011 (Batch Sampel Fisik)
            </button>
            <button
              onClick={() => {
                setSearchId("ORD-2027-0142");
                setActiveId("ORD-2027-0142");
              }}
              className="px-3 py-1 rounded-full bg-white/60 hover:bg-white font-mono text-[#2F5D3A] border border-white/80 transition-colors shadow-sm"
            >
              ORD-2027-0142 (Pesanan MartKita)
            </button>
          </div>
        </div>

        {/* Tree Render */}
        <div className="pt-4">
          <TraceTree initialId={activeId} />
        </div>

      </div>
    </div>
  );
}
