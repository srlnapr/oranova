"use client";

import React, { useState } from "react";
import { hitungAbcBatch } from "@/lib/calc";
import { BIAYA_TETAP_RINCIAN, INVESTASI_AWAL, PRODUKSI_BATCH } from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";
import { Calculator, Layers, Sliders, PackagePlus } from "lucide-react";

export default function InternalHppPage() {
  const [monthlyVolume, setMonthlyVolume] = useState<number>(45000);
  const abc = hitungAbcBatch(monthlyVolume);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <span className="text-xs font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
            Activity-Based Costing (ABC) · Data simulasi
          </span>
          <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
            Kalkulator HPP Berdasarkan Aktivitas
          </h1>
          <p className="text-sm text-[#5B6B7A] mt-0.5">
            1 batch: {PRODUKSI_BATCH.kulitBasahKg} kg kulit basah (kadar air 88%) → {PRODUKSI_BATCH.serbukKeringKg} kg serbuk kering → {formatNumber(PRODUKSI_BATCH.outputTeoretis)} output standar ({formatNumber(PRODUKSI_BATCH.outputAktualQc)} realisasi simulasi).
          </p>
        </div>
      </div>

      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-[#5B6B7A]">
            Biaya Variabel per Kantong
          </span>
          <div className="text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
            {formatRupiah(abc.biayaVariabelPerKantong, 1)}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Total biaya variabel batch: {formatRupiah(abc.totalBiayaVariabelBatch)} (termasuk cadangan 10%)
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-[#5B6B7A]">
            Alokasi Biaya Tetap per Kantong
          </span>
          <div className="text-3xl font-light text-[#D98238] tracking-tight tabular-nums">
            {formatRupiah(abc.alokasiOverheadTetapPerKantong, 1)}
          </div>
          <p className="text-xs text-[#5B6B7A]">
            Total biaya tetap bulanan: {formatRupiah(abc.biayaTetapBulanan)}
          </p>
        </div>

        <div className="bg-[#2F5D3A] text-white rounded-3xl p-6 shadow-md space-y-2">
          <span className="text-[11px] font-semibold text-white/80">
            HPP Penuh (Full Absorption)
          </span>
          <div className="text-3xl font-light text-white tracking-tight tabular-nums">
            {formatRupiah(Math.round(abc.hppPenuhPerKantong))}
            <span className="text-xs font-normal text-white/70 ml-1">/ kantong</span>
          </div>
          <p className="text-xs text-white/80">
            Pada volume {formatNumber(monthlyVolume)} kantong/bulan
          </p>
        </div>
      </div>

      {/* Interactive Volume Simulator */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#1F2A37] flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#2F5D3A]" />
              Simulasi Sensitivitas Volume Terhadap HPP
            </h2>
            <p className="text-xs text-[#5B6B7A]">
              Geser volume produksi bulanan (maksimum kapasitas modul 1: 150.000 kantong/bulan).
            </p>
          </div>
          <span className="text-sm font-mono font-bold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3.5 py-1 rounded-full tabular-nums">
            {formatNumber(monthlyVolume)} kantong / bulan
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

        <div className="flex flex-wrap justify-between gap-2 text-[11px] text-[#5B6B7A] font-mono">
          <button type="button" onClick={() => setMonthlyVolume(45000)} className="hover:text-[#2F5D3A]">
            45.000 pcs ({formatRupiah(Math.round(hitungAbcBatch(45000).hppPerKantong))})
          </button>
          <button type="button" onClick={() => setMonthlyVolume(75000)} className="hover:text-[#2F5D3A]">
            75.000 pcs ({formatRupiah(Math.round(hitungAbcBatch(75000).hppPerKantong))})
          </button>
          <button type="button" onClick={() => setMonthlyVolume(100000)} className="hover:text-[#2F5D3A]">
            100.000 pcs ({formatRupiah(Math.round(hitungAbcBatch(100000).hppPerKantong))})
          </button>
          <button type="button" onClick={() => setMonthlyVolume(150000)} className="hover:text-[#2F5D3A]">
            150.000 pcs ({formatRupiah(Math.round(hitungAbcBatch(150000).hppPerKantong))})
          </button>
        </div>
      </div>

      {/* Detailed ABC Cost Pools Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm overflow-hidden space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#FAF6EF] pb-4">
          <h3 className="text-sm font-semibold text-[#1F2A37] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#2F5D3A]" />
            Matriks Biaya Variabel per Batch (ABC)
          </h3>
          <span className="text-xs text-[#5B6B7A]">Basis pembagi output standar: {formatNumber(PRODUKSI_BATCH.outputTeoretis)} kantong</span>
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
                <th className="py-3 px-3 text-right">Biaya Pool</th>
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
                  <td className="py-3 px-3 text-right font-mono font-medium text-[#1F2A37] tabular-nums">
                    {formatRupiah(act.totalBiayaPool)}
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-semibold text-[#2F5D3A] tabular-nums">
                    {formatRupiah(act.biayaPerKantong, 1)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-[#E2D7C3] bg-[#FAF6EF]/70 font-semibold text-[#1F2A37]">
                <td colSpan={5} className="py-3 px-3">TOTAL BIAYA VARIABEL PRODUKSI (Per Batch {formatNumber(PRODUKSI_BATCH.outputTeoretis)} pcs)</td>
                <td className="py-3 px-3 text-right font-mono font-bold tabular-nums">
                  {formatRupiah(abc.totalBiayaVariabelBatch)}
                </td>
                <td className="py-3 px-3 text-right font-mono font-bold text-[#2F5D3A] tabular-nums">
                  {formatRupiah(abc.biayaVariabelPerKantong, 1)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* Rincian Biaya Tetap Bulanan & Investasi Awal */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="border-b border-[#FAF6EF] pb-4">
          <h3 className="text-sm font-semibold text-[#1F2A37] flex items-center gap-2">
            <PackagePlus className="w-4 h-4 text-[#D98238]" />
            Rincian Biaya Tetap Bulanan ({formatRupiah(BIAYA_TETAP_RINCIAN.totalBulanan)}) &amp; Investasi Awal ({formatRupiah(INVESTASI_AWAL.total)})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div className="p-5 rounded-2xl bg-[#FAF6EF]/70 border border-[#E2D7C3] space-y-2.5">
            <div className="font-bold text-[#1F2A37]">Biaya Tetap Tunai ({formatRupiah(BIAYA_TETAP_RINCIAN.tunai.subtotalTunai)}/bln)</div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Upah 4 pekerja</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.upah4Pekerja)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• THR &amp; BPJS</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.thrDanBpjs)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Sewa ruang produksi</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.sewa)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Perawatan &amp; uji mutu</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.perawatanDanUjiMutu)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Tunjangan 3 pendiri</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.tunjangan3Pendiri)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Pemasaran B2B</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.pemasaran)}</span>
            </div>
            <div className="flex justify-between text-[#5B6B7A]">
              <span>• Server, administrasi &amp; listrik kantor</span>
              <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.serverAdminListrikKantor)}</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF6EF]/70 border border-[#E2D7C3] space-y-3 flex flex-col justify-between">
            <div className="space-y-2.5">
              <div className="font-bold text-[#1F2A37]">Non-Tunai &amp; Rekapitulasi Bulanan</div>
              <div className="flex justify-between text-[#5B6B7A]">
                <span>• Biaya tetap tunai</span>
                <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.tunai.subtotalTunai)}</span>
              </div>
              <div className="flex justify-between text-[#5B6B7A]">
                <span>• Penyusutan &amp; amortisasi</span>
                <span className="font-mono font-semibold text-[#1F2A37] tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.penyusutanDanAmortisasi)}</span>
              </div>
            </div>
            <div className="pt-3 border-t border-[#E2D7C3] flex justify-between font-bold text-sm text-[#2F5D3A]">
              <span>Total Biaya Tetap / Bulan</span>
              <span className="font-mono tabular-nums">{formatRupiah(BIAYA_TETAP_RINCIAN.totalBulanan)}</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#FAF6EF]/40 border border-[#E2D7C3] space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#1F2A37]">Rincian Investasi Awal (CAPEX &amp; Modal Kerja)</span>
            <span className="font-mono font-bold text-[#2F5D3A] tabular-nums">Total: {formatRupiah(INVESTASI_AWAL.total)}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {INVESTASI_AWAL.items.map((c) => (
              <div key={c.item} className="bg-white p-3.5 rounded-xl border border-[#E2D7C3] space-y-1">
                <div className="font-semibold text-[#1F2A37]">{c.item}</div>
                <div className="font-mono font-bold text-[#2F5D3A] tabular-nums">{formatRupiah(c.estimasi)}</div>
                <div className="text-[10px] text-[#5B6B7A]">{c.keterangan}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
