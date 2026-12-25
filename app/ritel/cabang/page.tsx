"use client";

import React from "react";
import { pesananMartKita } from "@/lib/data/pesanan";
import { hitungDampakKantong } from "@/lib/calc";
import { formatNumber } from "@/lib/utils";
import { Store, TrendingUp, Award, MapPin, ChevronRight, Leaf } from "lucide-react";
import Link from "next/link";

interface BranchStats {
  namaCabang: string;
  totalPcs: number;
  pesananCount: number;
  netEmisiKg: number;
  hdpeKg: number;
  kulitJerukKg: number;
}

export default function CabangPage() {
  // Aggregate per branch
  const branchMap: Record<string, { totalPcs: number; count: number }> = {};

  pesananMartKita.forEach((p) => {
    if (!branchMap[p.namaCabang]) {
      branchMap[p.namaCabang] = { totalPcs: 0, count: 0 };
    }
    branchMap[p.namaCabang].totalPcs += p.jumlahPcs;
    branchMap[p.namaCabang].count += 1;
  });

  const branches: BranchStats[] = Object.keys(branchMap)
    .map((name) => {
      const data = branchMap[name];
      const d = hitungDampakKantong(data.totalPcs);
      return {
        namaCabang: name,
        totalPcs: data.totalPcs,
        pesananCount: data.count,
        netEmisiKg: d.netEmisiTerhindarKg,
        hdpeKg: d.kantongHdpeDigantikanKg,
        kulitJerukKg: d.kulitJerukBasahKg
      };
    })
    .sort((a, b) => b.totalPcs - a.totalPcs);

  const maxPcs = Math.max(...branches.map((b) => b.totalPcs));

  return (
    <div className="space-y-8">
      {/* Header + SaaS Paket Analitik Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
              Perbandingan Gerai MartKita Group · Data Simulasi
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#2F5D3A] bg-[#F2A65A]/20 border border-[#F2A65A]/40 px-2.5 py-0.5 rounded-full">
              ★ Paket Analitik
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
            Kontribusi Dampak Lingkungan per Cabang
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Peringkat dan kontribusi 5 gerai MartKita (Minimarket &amp; MartKita Super) di Banyumas.
          </p>
        </div>

        <div className="bg-white px-4 py-2.5 rounded-2xl border border-[#E2D7C3] text-xs text-[#2F5D3A] font-medium shadow-sm">
          Termasuk paket langganan SaaS Analitik Antar-Cabang (Demo Terbuka)
        </div>
      </div>

      {/* Leaderboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Bar Rankings */}
        <div className="lg:col-span-8 glass-card p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
            <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Store className="w-4 h-4 text-emerald-700" />
              Peringkat Adopsi Bioplastik (Januari – Juni 2027)
            </h2>
            <span className="text-xs text-slate-400">5 Gerai Aktif</span>
          </div>

          <div className="space-y-5">
            {branches.map((b, idx) => {
              const percentage = (b.totalPcs / maxPcs) * 100;
              return (
                <div key={b.namaCabang} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 font-medium text-slate-800">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold ${
                        idx === 0 ? "bg-amber-100 text-amber-800" : idx === 1 ? "bg-slate-200 text-slate-700" : "bg-emerald-50 text-emerald-800"
                      }`}>
                        {idx + 1}
                      </span>
                      <span>{b.namaCabang}</span>
                    </div>
                    <div className="font-mono text-xs font-semibold text-slate-700">
                      {b.totalPcs.toLocaleString("id-ID")} pcs
                    </div>
                  </div>

                  {/* Bar */}
                  <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
                    <span>{b.pesananCount} pesanan selesai</span>
                    <span className="text-emerald-700 font-medium">{formatNumber(b.netEmisiKg, 1)} kg CO₂e dihindari</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Summary Cards */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-card p-6 border-l-4 border-l-amber-500 space-y-3">
            <div className="flex items-center gap-2 text-amber-800 font-semibold text-xs uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-600" />
              Cabang Terbaik
            </div>
            <div className="text-lg font-bold text-slate-900">{branches[0].namaCabang}</div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Memimpin eliminasi plastik fosil dengan {branches[0].totalPcs.toLocaleString("id-ID")} pcs kantong Oranova, menghindari {formatNumber(branches[0].netEmisiKg, 1)} kg CO₂e.
            </p>
          </div>

          <div className="glass-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-emerald-800 font-semibold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4 text-emerald-700" />
              Cakupan Wilayah Banyumas
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lima gerai MartKita di Purwokerto Sudirman, Karangwangkal, Sokaraja, Ajibarang, dan Banyumas Kota menggunakan kantong Oranova dalam simulasi pengadaan kantong ukuran sedang.
            </p>
            <div className="pt-2">
              <Link
                href="/ritel/pesanan"
                className="btn-ghost w-full flex items-center justify-center gap-1.5 text-xs font-medium py-2"
              >
                Lihat Detail Pesanan Semua Cabang
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
