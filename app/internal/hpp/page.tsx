"use client";

import React, { useState } from "react";
import { hitungAbcBatch } from "@/lib/calc";
import { BIAYA_BMC_TAMBAHAN } from "@/lib/constants";
import { Calculator, Layers, Sliders, CheckCircle2, PackagePlus } from "lucide-react";

export default function InternalHppPage() {
  const [monthlyVolume, setMonthlyVolume] = useState<number>(45000);
  const abc = hitungAbcBatch(monthlyVolume);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Activity-Based Costing (ABC) Model
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Kalkulator HPP Berdasarkan Aktivitas
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Rincian 5 cost pool aktivitas produksi bioplastik Oranova untuk batch 500 kg kulit jeruk (12.780 kantong).
        </p>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
            Biaya Variabel per Kantong
          </span>
          <div className="text-3xl font-light text-[#1F2A37] tracking-tight">
            Rp {Math.round(abc.biayaVariabelPerKantong)}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Total biaya variabel per batch: Rp {abc.totalBiayaVariabelBatch.toLocaleString("id-ID")}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6B7A]">
            Alokasi Overhead Tetap
          </span>
          <div className="text-3xl font-light text-[#D98238] tracking-tight">
            Rp {abc.alokasiOverheadTetapPerKantong.toFixed(2)}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Beban overhead tetap bulanan: Rp {abc.biayaTetapBulanan.toLocaleString("id-ID")}
          </p>
        </div>

        <div className="bg-[#2F5D3A] text-white rounded-3xl p-6 shadow-md space-y-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-white/80">
            HPP Penuh (Full Absorption)
          </span>
          <div className="text-3xl font-light text-white tracking-tight">
            Rp {Math.round(abc.hppPenuhPerKantong)}
            <span className="text-xs font-normal text-white/70 ml-1">/ kantong</span>
          </div>
          <p className="text-xs text-white/80">
            Pada volume {monthlyVolume.toLocaleString("id-ID")} kantong/bulan
          </p>
        </div>
      </div>

      {/* Interactive Volume Simulator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#1F2A37] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#2F5D3A]" />
              Simulasi Sensitivitas Volume Terhadap HPP
            </h2>
            <p className="text-xs text-[#5B6B7A]">
              Geser volume produksi bulanan untuk mengamati efek penurunan HPP dari skala ekonomi.
            </p>
          </div>
          <span className="text-sm font-mono font-bold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3.5 py-1 rounded-full">
            {monthlyVolume.toLocaleString("id-ID")} kantong / bulan
          </span>
        </div>

        <input
          type="range"
          min="20000"
          max="150000"
          step="5000"
          value={monthlyVolume}
          onChange={(e) => setMonthlyVolume(Number(e.target.value))}
          className="w-full accent-[#2F5D3A] cursor-pointer h-2 bg-neutral-200 rounded-lg"
        />

        <div className="flex justify-between text-[11px] text-[#5B6B7A] font-mono">
          <span>20.000 pcs (Rp 1.096/pcs)</span>
          <span>45.000 pcs (Juni: Rp 534/pcs)</span>
          <span>55.302 pcs (BEP: Rp 450/pcs)</span>
          <span>100.000 pcs (Rp 286/pcs)</span>
          <span>150.000 pcs (Rp 219/pcs)</span>
        </div>
      </div>

      {/* Detailed 5 ABC Cost Pools Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm overflow-hidden space-y-4">
        <div className="flex items-center justify-between border-b border-[#FAF6EF] pb-4">
          <h3 className="text-sm font-semibold text-[#1F2A37] uppercase tracking-wider flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#2F5D3A]" />
            Matriks 5 Aktivitas Produksi (Cost Pools & Drivers)
          </h3>
          <span className="text-xs text-[#5B6B7A]">1 Batch Standar = 500 kg Kulit Basah → 12.780 Kantong</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#FAF6EF] text-[#5B6B7A] font-semibold">
                <th className="py-3 px-3">No</th>
                <th className="py-3 px-3">Aktivitas (Cost Pool)</th>
                <th className="py-3 px-3">Pemicu Biaya (Cost Driver)</th>
                <th className="py-3 px-3">Konsumsi Driver</th>
                <th className="py-3 px-3 text-right">Tarif Driver</th>
                <th className="py-3 px-3 text-right">Biaya Pool (Rp)</th>
                <th className="py-3 px-3 text-right font-semibold text-[#2F5D3A]">Biaya / Kantong</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#FAF6EF] text-[#1F2A37]">
              {abc.rincianAktivitas.map((act) => (
                <tr key={act.nama} className="hover:bg-[#FAF6EF]/50 transition-colors">
                  <td className="py-3 px-3 font-mono text-[#5B6B7A]">{act.no}</td>
                  <td className="py-3 px-3 font-semibold text-[#1F2A37]">{act.nama}</td>
                  <td className="py-3 px-3 text-[#5B6B7A]">{act.costDriver}</td>
                  <td className="py-3 px-3 font-mono">{act.konsumsiDriver}</td>
                  <td className="py-3 px-3 text-right font-mono text-[#5B6B7A]">{act.tarifDriver}</td>
                  <td className="py-3 px-3 text-right font-mono font-medium text-[#1F2A37]">
                    Rp {act.totalBiayaPool.toLocaleString("id-ID")}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-[#2F5D3A]">
                    Rp {act.biayaPerKantong.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#E2D7C3] bg-[#FAF6EF]/70 font-semibold text-[#1F2A37]">
                <td colSpan={5} className="py-3 px-3">TOTAL BIAYA VARIABEL PRODUKSI (Per Batch 12.780 pcs)</td>
                <td className="py-3 px-3 text-right font-mono font-bold">
                  Rp {abc.totalBiayaVariabelBatch.toLocaleString("id-ID")}
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-[#2F5D3A]">
                  Rp {abc.biayaVariabelPerKantong.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Komponen Biaya BMC yang Diselaraskan (Variabel Tambahan, Tetap Tambahan, CAPEX) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="border-b border-[#FAF6EF] pb-4">
          <h3 className="text-sm font-semibold text-[#1F2A37] uppercase tracking-wider flex items-center gap-2">
            <PackagePlus className="w-4 h-4 text-[#D98238]" />
            Komponen Biaya Tambahan BMC &amp; Investasi CAPEX (Ekstraksi Pektin-Selulosa)
          </h3>
          <p className="text-xs text-[#5B6B7A] mt-1">
            Daftar komponen biaya dari BMC Oranova yang diselaraskan dengan rute serbuk utuh (pektin-selulosa) untuk validasi tim keuangan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-5 rounded-2xl bg-[#FAF6EF]/70 border border-[#E2D7C3] space-y-2.5">
            <div className="font-bold text-[#1F2A37]">Biaya Variabel Tambahan (per Batch)</div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Bahan bakar &amp; logistik penjemputan</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.variabelPerBatch.bbmPenjemputan.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Pelarut asam sitrat (ekstraksi pektin-selulosa)</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.variabelPerBatch.asamSitrat.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Tinta kedelai cap QR / logo dasar</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.variabelPerBatch.tintaKedelai.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Kemasan pengiriman B2B</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.variabelPerBatch.kemasanPengiriman.toLocaleString("id-ID")}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF6EF]/70 border border-[#E2D7C3] space-y-2.5">
            <div className="font-bold text-[#1F2A37]">Biaya Tetap Tambahan (per Bulan)</div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Gaji pengembang sistem Ledger</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.tetapBulananTambahan.gajiDeveloper.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Pemeliharaan server cloud</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.tetapBulananTambahan.serverCloud.toLocaleString("id-ID")}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Pemasaran &amp; akuisisi B2B</span>
              <span className="font-mono font-semibold text-[#1F2A37]">Rp {BIAYA_BMC_TAMBAHAN.tetapBulananTambahan.pemasaranB2B.toLocaleString("id-ID")}</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF6EF]/40 border border-[#E2D7C3] space-y-3 text-xs">
          <div className="font-bold text-[#1F2A37]">Daftar Investasi Awal (CAPEX)</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {BIAYA_BMC_TAMBAHAN.capexInvestasi.map((c) => (
              <div key={c.item} className="bg-white p-3.5 rounded-xl border border-[#E2D7C3] space-y-1">
                <div className="font-semibold text-[#1F2A37]">{c.item}</div>
                <div className="font-mono font-bold text-[#2F5D3A]">Rp {c.estimasi.toLocaleString("id-ID")}</div>
                <div className="text-[10px] text-[#5B6B7A]">{c.keterangan}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
