import React from "react";
import Link from "next/link";
import { TraceTree } from "@/components/ledger/TraceTree";
import { ArrowLeft, QrCode } from "lucide-react";

interface LacakIdPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return [
    { id: "BCH-2027-011" },
    { id: "BCH-2027-012" },
    { id: "BCH-2027-009" },
    { id: "BCH-2027-007" },
    { id: "BCH-2027-005" },
    { id: "BCH-2027-003" },
    { id: "ORD-2027-0142" },
    { id: "STR-2027-0291" },
  ];
}

export default async function LacakIdPage({ params }: LacakIdPageProps) {
  const resolvedParams = await params;
  const id = resolvedParams.id;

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
          <div className="flex items-center gap-2 text-xs font-mono text-[#2F5D3A] bg-white/70 px-3.5 py-1.5 rounded-full border border-white shadow-sm">
            <QrCode className="w-3.5 h-3.5" />
            <span>Scan QR Terverifikasi: {id}</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="eyebrow-pill">Ketertelusuran Sampel Prototipe</span>
          <h1 className="text-3xl sm:text-4xl font-light text-[#1F2A37] tracking-tight">
            Hasil Lacak <span className="font-semibold text-[#2F5D3A] font-mono">{id}</span>
          </h1>
          <p className="text-sm text-[#5B6B7A]">
            Data rantai pasok dari UMKM penyetor limbah kulit jeruk hingga pesanan ritel modern terkait.
          </p>
        </div>

        {/* TraceTree with the ID from QR scan */}
        <TraceTree initialId={id} />

      </div>
    </div>
  );
}
