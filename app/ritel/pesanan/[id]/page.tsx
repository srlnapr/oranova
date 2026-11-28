import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Download, QrCode, FileText, CheckCircle2, TrendingUp, Building2, Factory } from "lucide-react";
import { PESANAN_LIST } from "@/lib/data/pesanan";
import { BATCH_LIST } from "@/lib/data/batch";
import { formatNumber, formatRupiah } from "@/lib/utils";

interface DetailPesananProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PESANAN_LIST.map((p) => ({ id: p.id }));
}

export default async function DetailPesananPage({ params }: DetailPesananProps) {
  const resolvedParams = await params;
  const orderId = resolvedParams.id;
  const order = PESANAN_LIST.find((p) => p.id === orderId) || PESANAN_LIST[0];

  // Calculation breakdown for this order
  // Basis: 25.000 kantong (skenario B)
  const co2ePlastik = Math.round(order.unit * 0.0156);
  const co2eMetana = Math.round(order.unit * 0.0317);
  const co2eProduksi = Math.round(order.unit * 0.0142);
  const co2eBersih = co2ePlastik + co2eMetana - co2eProduksi;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Back and Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#E2D7C3]">
        <Link
          href="/ritel/pesanan"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B6B7A] hover:text-[#1F2A37] bg-white px-3.5 py-1.5 rounded-full border border-[#E2D7C3]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Riwayat Pesanan</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/ritel/sertifikat"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold hover:bg-[#264A2F] transition-colors shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Unduh Sertifikat PDF</span>
          </Link>
        </div>
      </div>

      {/* Main Order Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-[#FAF6EF]">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xl sm:text-2xl font-bold text-[#1F2A37]">{order.id}</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#2F5D3A]/10 text-[#2F5D3A]">
                {order.status}
              </span>
            </div>
            <p className="text-xs text-[#5B6B7A] mt-1">
              Tanggal Pesanan: <strong className="text-[#1F2A37]">{order.tanggal}</strong> · Penerima: <strong className="text-[#1F2A37]">{order.cabangNama}</strong>
            </p>
          </div>

          <div className="text-right">
            <span className="text-xs text-[#5B6B7A] block">Total Nilai Tagihan</span>
            <span className="font-mono text-xl font-bold text-[#1F2A37]">{formatRupiah(order.totalNilai)}</span>
          </div>
        </div>

        {/* 4 Summary Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3]/60">
            <span className="text-[#5B6B7A] block text-[11px]">Volume Dipesan</span>
            <span className="text-lg font-bold text-[#1F2A37] tabular-nums font-mono mt-1 block">
              {formatNumber(order.unit)} pcs
            </span>
            <span className="text-[10px] text-[#5B6B7A]">Bioplastik 16,5g</span>
          </div>

          <div className="bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3]/60">
            <span className="text-[#5B6B7A] block text-[11px]">Plastik Tergantikan</span>
            <span className="text-lg font-bold text-[#1F2A37] tabular-nums font-mono mt-1 block">
              {order.hdpeTergantikanKg} kg
            </span>
            <span className="text-[10px] text-[#5B6B7A]">Basis kresek 8,12g</span>
          </div>

          <div className="bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3]/60">
            <span className="text-[#5B6B7A] block text-[11px]">Kulit Jeruk Dialihkan</span>
            <span className="text-lg font-bold text-[#D98238] tabular-nums font-mono mt-1 block">
              {order.kulitJerukDialihkanKg} kg
            </span>
            <span className="text-[10px] text-[#5B6B7A]">6 UMKM pemasok</span>
          </div>

          <div className="bg-[#2F5D3A]/10 p-4 rounded-2xl border border-[#2F5D3A]/20">
            <span className="text-[#2F5D3A] block text-[11px] font-semibold">Net CO2e Dihindari</span>
            <span className="text-lg font-bold text-[#2F5D3A] tabular-nums font-mono mt-1 block">
              {co2eBersih} kg
            </span>
            <span className="text-[10px] text-[#2F5D3A]">Skenario Heat Pump</span>
          </div>
        </div>
      </div>

      {/* Rincian 3 Komponen CO2e (WBCSD & GHG Protocol Compliance) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
        <div>
          <h3 className="text-base font-bold text-[#1F2A37]">
            Rincian 3 Komponen Emisi Karbon (Net Avoided CO2e)
          </h3>
          <p className="text-xs text-[#5B6B7A] mt-0.5">
            Dihitung menggunakan rumus IPCC AR6 dan dilaporkan terpisah dari inventaris Scope 1–3
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Komponen 1 */}
          <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1F2A37]">1. Kresek HDPE Dihindari</span>
              <span className="text-xs font-mono font-bold text-[#2F5D3A]">+{co2ePlastik} kg</span>
            </div>
            <p className="text-[11px] text-[#5B6B7A] leading-relaxed">
              Massa plastik fosil 203 kg × (EF resin 1,612 + ekstrusi film grid PLN).
            </p>
          </div>

          {/* Komponen 2 */}
          <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1F2A37]">2. Metana TPA Dihindari</span>
              <span className="text-xs font-mono font-bold text-[#2F5D3A]">+{co2eMetana} kg</span>
            </div>
            <p className="text-[11px] text-[#5B6B7A] leading-relaxed">
              978 kg kulit basah teralihkan × EF metana anaerobik 0,81 kg CO2e/kg kulit.
            </p>
          </div>

          {/* Komponen 3 */}
          <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/70 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1F2A37]">3. Emisi Produksi Sendiri</span>
              <span className="text-xs font-mono font-bold text-[#B3402E]">−{co2eProduksi} kg</span>
            </div>
            <p className="text-[11px] text-[#5B6B7A] leading-relaxed">
              Konsumsi listrik heat pump dryer (79,1 kWh) + ekstrusi Oranova + aditif gliserol/gula.
            </p>
          </div>

        </div>

        <div className="p-4 rounded-2xl bg-[#2F5D3A]/10 border border-[#2F5D3A]/20 flex items-center justify-between text-xs">
          <span className="font-semibold text-[#1F2A37]">Hasil Bersih (Net Avoided Emission):</span>
          <span className="font-mono text-base font-bold text-[#2F5D3A]">{co2eBersih} kg CO2e</span>
        </div>
      </div>

      {/* Daftar Batch Produksi Asal */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-4">
        <h3 className="text-base font-bold text-[#1F2A37]">
          Daftar Batch Produksi Terkait
        </h3>
        <div className="space-y-3">
          {order.batchIds.map((bId) => (
            <div key={bId} className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3]/60 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#D98238]/20 text-[#D98238] flex items-center justify-center font-bold">
                  <Factory className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-mono font-bold text-[#1F2A37]">{bId}</p>
                  <p className="text-[11px] text-[#5B6B7A]">500 kg kulit input · 12.780 output teoretis · HPP Rp 534</p>
                </div>
              </div>
              <Link
                href={`/lacak/${bId}`}
                className="btn-ghost !py-2 !px-4 !text-xs"
              >
                <span>Lacak Batch QR</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
