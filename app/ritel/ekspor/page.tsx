"use client";

import React, { useState } from "react";
import { pesananMartKita } from "@/lib/data/pesanan";
import { hitungDampakKantong } from "@/lib/calc";
import { Download, Printer, FileSpreadsheet, ShieldCheck, Info, Check, Copy } from "lucide-react";

export default function EksporPage() {
  const [copied, setCopied] = useState(false);

  // Aggregate stats
  const totalPcs = pesananMartKita.reduce((acc, p) => acc + p.jumlahPcs, 0);
  const totalDampak = hitungDampakKantong(totalPcs, "skenarioB_heatPump");

  const exportRows = pesananMartKita.map((p) => {
    const d = hitungDampakKantong(p.jumlahPcs, "skenarioB_heatPump");
    return {
      orderId: p.id,
      tanggal: p.tanggal,
      cabang: p.namaCabang,
      pcs: p.jumlahPcs,
      hdpeDigantikanKg: d.kantongHdpeDigantikanKg.toFixed(2),
      emisiHdpeKg: d.emisiProduksiHdpeKg.toFixed(2),
      metanaTpaTerhindarKg: d.emisiMetanaTpaTerhindarKg.toFixed(2),
      bebanPengeringanKg: d.emisiPengeringanOranovaKg.toFixed(2),
      netEmisiTerhindarKg: d.netEmisiTerhindarKg.toFixed(2),
      kulitJerukKg: d.kulitJerukBasahKg.toFixed(2),
      batch: p.batchList.join("; ")
    };
  });

  const handleCopyCsv = () => {
    const headers = [
      "Order ID",
      "Tanggal",
      "Cabang",
      "Jumlah Pcs",
      "HDPE Digantikan (kg)",
      "Emisi Produksi HDPE (kg CO2e)",
      "Metana TPA Terhindar (kg CO2e)",
      "Beban Pengeringan Oranova (kg CO2e)",
      "Net Emisi Terhindar (kg CO2e)",
      "Kulit Jeruk Basah (kg)",
      "Batch Traceability"
    ];
    const csvContent = [
      headers.join(","),
      ...exportRows.map((r) =>
        [
          r.orderId,
          r.tanggal,
          `"${r.cabang}"`,
          r.pcs,
          r.hdpeDigantikanKg,
          r.emisiHdpeKg,
          r.metanaTpaTerhindarKg,
          r.bebanPengeringanKg,
          r.netEmisiTerhindarKg,
          r.kulitJerukKg,
          `"${r.batch}"`
        ].join(",")
      )
    ].join("\n");

    navigator.clipboard.writeText(csvContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadCsv = () => {
    const headers = [
      "Order ID",
      "Tanggal",
      "Cabang",
      "Jumlah Pcs",
      "HDPE Digantikan (kg)",
      "Emisi Produksi HDPE (kg CO2e)",
      "Metana TPA Terhindar (kg CO2e)",
      "Beban Pengeringan Oranova (kg CO2e)",
      "Net Emisi Terhindar (kg CO2e)",
      "Kulit Jeruk Basah (kg)",
      "Batch Traceability"
    ];
    const csvContent = [
      headers.join(","),
      ...exportRows.map((r) =>
        [
          r.orderId,
          r.tanggal,
          `"${r.cabang}"`,
          r.pcs,
          r.hdpeDigantikanKg,
          r.emisiHdpeKg,
          r.metanaTpaTerhindarKg,
          r.bebanPengeringanKg,
          r.netEmisiTerhindarKg,
          r.kulitJerukKg,
          `"${r.batch}"`
        ].join(",")
      )
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `PSPK2_Disclosures_MartKita_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
              Sustainability Reporting Data Pack
            </span>
            <span className="text-[11px] font-mono font-semibold text-[#2F5D3A] bg-[#F2A65A]/20 border border-[#F2A65A]/40 px-2.5 py-0.5 rounded-full">
              ★ Paket Analitik
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
            Ekspor Pengungkapan PSPK 1 &amp; PSPK 2
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Termasuk paket langganan SaaS: memisahkan inventaris Scope 3 Kategori 1 dengan informasi tambahan emisi yang dihindari (WBCSD / GHG Protocol).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyCsv}
            className="btn-ghost flex items-center gap-2 text-xs font-medium px-4 py-2"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-600" />}
            {copied ? "Tersalin!" : "Salin CSV"}
          </button>
          <button
            onClick={handleDownloadCsv}
            className="btn-primary flex items-center gap-2 text-xs font-medium px-4 py-2"
          >
            <Download className="w-3.5 h-3.5 text-white" />
            Unduh CSV (.csv)
          </button>
        </div>
      </div>

      {/* Explanatory Banner */}
      <div className="glass-card p-6 border-l-4 border-l-emerald-600 space-y-3">
        <div className="flex items-center gap-2 text-emerald-800 font-semibold text-sm">
          <ShieldCheck className="w-5 h-5 text-emerald-700" />
          Kesesuaian Standar Pelaporan Iklim IAI PSPK 2
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Tabel di bawah ini memuat matriks audit emisi Scope 3 per transaksi. Data ini dapat langsung dipetakan ke dalam Lampiran Laporan Keberlanjutan Tahunan PT MartKita Retail Indonesia. Setiap baris didukung oleh log batch ketertelusuran yang dapat diuji silang (cross-audited) ke setoran bahan baku UMKM.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-200/60 text-xs">
          <div>
            <span className="text-slate-400 block text-[11px]">Total Volume Pilot:</span>
            <span className="font-semibold text-slate-800">{totalPcs.toLocaleString("id-ID")} Kantong</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Net Emisi Terhindar:</span>
            <span className="font-semibold text-emerald-700">-{totalDampak.netEmisiTerhindarKg.toFixed(1)} kg CO₂e</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">HDPE Fossil Digantikan:</span>
            <span className="font-semibold text-slate-800">{totalDampak.kantongHdpeDigantikanKg.toFixed(1)} kg</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[11px]">Limbah Jeruk Tervalorisasi:</span>
            <span className="font-semibold text-amber-700">{totalDampak.kulitJerukBasahKg.toFixed(1)} kg</span>
          </div>
        </div>
      </div>

      {/* Audit Data Table */}
      <div className="glass-card p-6 overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
            Matriks Transaksi Terverifikasi (Januari – Juni 2027)
          </h2>
          <span className="text-xs text-slate-400">Total {exportRows.length} entri pesanan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200/80 bg-slate-50/50 text-slate-600 font-semibold">
                <th className="py-3 px-3">Order ID</th>
                <th className="py-3 px-3">Tanggal</th>
                <th className="py-3 px-3">Cabang MartKita</th>
                <th className="py-3 px-3 text-right">Volume (pcs)</th>
                <th className="py-3 px-3 text-right">HDPE Sub (kg)</th>
                <th className="py-3 px-3 text-right">Emisi HDPE (kg CO₂e)</th>
                <th className="py-3 px-3 text-right">Avoided CH₄ (kg CO₂e)</th>
                <th className="py-3 px-3 text-right">Beban Mesin (kg CO₂e)</th>
                <th className="py-3 px-3 text-right font-bold text-emerald-800">Net Avoided (kg CO₂e)</th>
                <th className="py-3 px-3">Batch ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {exportRows.map((r) => (
                <tr key={r.orderId} className="hover:bg-emerald-50/30 transition-colors">
                  <td className="py-3 px-3 font-mono font-medium text-emerald-800">{r.orderId}</td>
                  <td className="py-3 px-3 text-slate-500 whitespace-nowrap">{r.tanggal}</td>
                  <td className="py-3 px-3 font-medium text-slate-900">{r.cabang}</td>
                  <td className="py-3 px-3 text-right font-mono">{r.pcs.toLocaleString("id-ID")}</td>
                  <td className="py-3 px-3 text-right font-mono">{r.hdpeDigantikanKg}</td>
                  <td className="py-3 px-3 text-right font-mono text-emerald-700">+{r.emisiHdpeKg}</td>
                  <td className="py-3 px-3 text-right font-mono text-emerald-700">+{r.metanaTpaTerhindarKg}</td>
                  <td className="py-3 px-3 text-right font-mono text-rose-600">-{r.bebanPengeringanKg}</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-emerald-800">-{r.netEmisiTerhindarKg}</td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500">{r.batch}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-emerald-700/20 bg-emerald-50/40 font-semibold text-slate-900">
                <td colSpan={3} className="py-3 px-3">TOTAL KESELURUHAN (Scope 3 Category 1)</td>
                <td className="py-3 px-3 text-right font-mono">{totalPcs.toLocaleString("id-ID")}</td>
                <td className="py-3 px-3 text-right font-mono">{totalDampak.kantongHdpeDigantikanKg.toFixed(2)}</td>
                <td className="py-3 px-3 text-right font-mono text-emerald-800">+{totalDampak.emisiProduksiHdpeKg.toFixed(2)}</td>
                <td className="py-3 px-3 text-right font-mono text-emerald-800">+{totalDampak.emisiMetanaTpaTerhindarKg.toFixed(2)}</td>
                <td className="py-3 px-3 text-right font-mono text-rose-700">-{totalDampak.emisiPengeringanOranovaKg.toFixed(2)}</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-emerald-900">-{totalDampak.netEmisiTerhindarKg.toFixed(2)}</td>
                <td className="py-3 px-3 text-slate-400 text-[11px]">Lengkap</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
