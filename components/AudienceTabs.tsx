"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Store, Scale, ArrowRight, CheckCircle2 } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function AudienceTabs() {
  const [activeTab, setActiveTab] = useState<"ritel" | "umkm" | "auditor">("ritel");

  const tabContents = {
    ritel: {
      title: "Untuk Manajer Keberlanjutan & Tim ESG Ritel",
      subtitle: "Kantong ramah lingkungan dan data Scope 3 dalam satu kali pengadaan.",
      benefits: [
        "Sertifikat dampak digital otomatis di setiap delivery order (DO).",
        "Inventaris Scope 3 Kategori 1 dan metana TPA dihindari terformat standar PSPK 2.",
        "Dukungan ekspor data langsung ke Excel dan PDF resmi siap audit.",
        "Citra brand hijau yang kredibel tanpa bayang-bayang greenwashing.",
      ],
      ctaText: "Lihat Dashboard Ritel MartKita",
      ctaHref: "/ritel",
    },
    umkm: {
      title: "Untuk Pemilik Usaha Jeruk Peras & Kedai Jus",
      subtitle: "Kulit jeruk Anda bukan lagi sampah yang dibuang sia-sia.",
      benefits: [
        "Pendapatan tambahan: kulit jeruk ditimbang dan dibeli Rp 500/kg.",
        "Penjemputan terjadwal langsung ke lokasi usaha Anda.",
        "Catat setoran mudah lewat HP dengan bukti foto timbangan.",
        "Ikut berkontribusi nyata menjaga kebersihan kota dan mengurangi beban TPA.",
      ],
      ctaText: "Buka Portal Pemasok UMKM",
      ctaHref: "/umkm",
    },
    auditor: {
      title: "Untuk Auditor Keuangan, Juri IAI, & Investor",
      subtitle: "Setiap angka punya rumus transparan, sumber literatur, dan jejak transaksi.",
      benefits: [
        "Metodologi LCA berbasis literatur bereputasi (Batóri 2019, IPCC 2006 AR6).",
        "Penetapan HPP berbasis Activity-Based Costing (ABC) yang terperinci.",
        "Simulasi Break-Even Point (BEP) dan Environmental Cost Accounting (ECA).",
        "Bebas klaim palsu: label data simulasi konsisten di seluruh aplikasi.",
      ],
      ctaText: "Jelajahi Panel Internal & Ledger",
      ctaHref: "/internal/ledger",
    },
  };

  const current = tabContents[activeTab];

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Solusi untuk Semua Pemangku Kepentingan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight">
            Dibuat untuk siapa <span className="font-semibold text-[#2F5D3A]">Oranova</span>?
          </h2>
        </div>

        {/* Tab Pills with Gino Glass */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-full bg-white/60 backdrop-blur-md border border-white/80 shadow-md">
            <button
              onClick={() => setActiveTab("ritel")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "ritel"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Tim ESG Ritel</span>
            </button>
            <button
              onClick={() => setActiveTab("umkm")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "umkm"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Store className="w-4 h-4" />
              <span>Pemasok UMKM</span>
            </button>
            <button
              onClick={() => setActiveTab("auditor")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === "auditor"
                  ? "bg-[#2F5D3A] text-white shadow-sm"
                  : "text-[#5B6B7A] hover:text-[#1F2A37]"
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Auditor & Juri IAI</span>
            </button>
          </div>
        </div>

        {/* Tab Content Card in Gino Glass */}
        <div className="glass-card p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-medium text-[#1F2A37]">
              {current.title}
            </h3>
            <p className="text-base text-[#5B6B7A]">
              {current.subtitle}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              {current.benefits.map((b, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-[#1F2A37]">
                  <CheckCircle2 className="w-4 h-4 text-[#2F5D3A] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end">
            <Link
              href={current.ctaHref}
              className="btn-primary !py-3.5 !px-6"
            >
              <span>{current.ctaText}</span>
              <span className="btn-icon-circle">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
            <span className="text-[11px] text-[#5B6B7A] mt-2.5 font-mono">
              Demo Interaktif Langsung
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
