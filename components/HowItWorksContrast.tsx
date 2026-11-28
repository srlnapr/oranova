"use client";

import React, { useState } from "react";
import Link from "next/link";
import { hitungDampakKantong } from "@/lib/calc";
import { formatNumber, formatRupiah } from "@/lib/utils";
import { ArrowRight, Sliders, FileText, QrCode, Factory, Store } from "lucide-react";
import { SparkleIcon, DecorativeHills } from "./DecorativeHills";

export function HowItWorksContrast() {
  const [sliderKantong, setSliderKantong] = useState(25000);
  const impact = hitungDampakKantong(sliderKantong);
  const insentifUmkm = impact.kulitBasahKg * 500;

  const steps = [
    {
      num: "1",
      title: "UMKM Setor Kulit Jeruk",
      desc: "Setiap setoran kulit ditimbang, difoto, dan diberi ID Setoran unik. Pemilik usaha jeruk peras dibayar tunai/transfer Rp 500/kg.",
      badge: "Inklusi Ekonomi",
      icon: Store,
    },
    {
      num: "2",
      title: "Diolah per Batch Bersertifikat",
      desc: "Kulit dikeringkan dengan heat pump hemat energi, diekstraksi pektin-selulosa, lalu diekstrusi jadi bioplastik. Biaya dicatat per aktivitas (ABC).",
      badge: "Zero-Waste Lab",
      icon: Factory,
    },
    {
      num: "3",
      title: "Ritel Memesan Kantong",
      desc: "Kantong ramah lingkungan didistribusikan ke gerai dengan cap QR ID Batch tercetak rapi di bagian bawah kantong.",
      badge: "Logistik B2B",
      icon: QrCode,
    },
    {
      num: "4",
      title: "Sertifikat Dampak Terbit Otomatis",
      desc: "Laporan Scope 3 Kategori 1 dan emisi metana yang dihindari langsung terakumulasi ke portal ritel, siap diekspor ke format PSPK 2.",
      badge: "Siap Audit ESG",
      icon: FileText,
    },
  ];

  return (
    <section id="cara-kerja" className="py-28 bg-gradient-to-b from-[#2F5D3A] via-[#285032] to-[#24462C] text-white relative overflow-hidden">
      {/* Soft atmospheric ambient glow */}
      <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-[#8FB58A]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-[450px] h-[450px] bg-[#F2A65A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Top Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#DDEBF2] text-xs font-semibold mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Alur Sirkular Terintegrasi</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-white leading-tight">
            Dari gerobak jeruk ke laporan tahunan{" "}
            <span className="font-semibold text-[#8FB58A]">dalam 4 langkah</span>.
          </h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Interactive Frosted Glass Simulator Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-2xl rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl space-y-6">
              
              {/* Card Header with Sim Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F2A65A] animate-pulse" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-white">
                    Simulator Dampak Pesanan
                  </span>
                </div>
                <span className="text-[10px] font-mono bg-white/15 text-[#DDEBF2] px-2.5 py-1 rounded-full border border-white/20">
                  Real-time Calc
                </span>
              </div>

              {/* Slider Controller */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#DDEBF2]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Sliders className="w-3.5 h-3.5 text-[#F2A65A]" /> Jumlah Kantong:
                  </span>
                  <span className="font-mono text-base font-bold text-white tabular-nums">
                    {formatNumber(sliderKantong)} pcs
                  </span>
                </div>
                <input
                  type="range"
                  min="5000"
                  max="100000"
                  step="5000"
                  value={sliderKantong}
                  onChange={(e) => setSliderKantong(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#F2A65A]"
                />
                <div className="flex justify-between text-[10px] font-mono text-white/60">
                  <span>5.000</span>
                  <span>50.000</span>
                  <span>100.000</span>
                </div>
              </div>

              {/* Computed Impact Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Emisi Bersih Dihindari</p>
                  <p className="text-xl font-normal text-[#F2A65A] tabular-nums mt-1 font-mono font-semibold">
                    {formatNumber(Math.round(impact.netCo2eDihindari))} <span className="text-xs font-sans font-normal text-white">kg CO2e</span>
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Metana TPA + Fosil</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Kresek Tergantikan</p>
                  <p className="text-xl font-normal text-white tabular-nums mt-1 font-mono font-semibold">
                    {formatNumber(Math.round(impact.kresekKg))} <span className="text-xs font-sans font-normal text-white">kg HDPE</span>
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Basis 8,12g/lembar</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Limbah Jeruk Diserap</p>
                  <p className="text-xl font-normal text-[#8FB58A] tabular-nums mt-1 font-mono font-semibold">
                    {formatNumber(Math.round(impact.kulitBasahKg))} <span className="text-xs font-sans font-normal text-white">kg</span>
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Bahan baku non-pangan</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Insentif ke UMKM</p>
                  <p className="text-lg font-normal text-white tabular-nums mt-1 font-mono font-semibold">
                    {formatRupiah(Math.round(insentifUmkm))}
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Tarif Rp 500/kg</p>
                </div>
              </div>

              {/* Action Button inside Simulator */}
              <div className="pt-2">
                <Link
                  href="/ritel"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-5 rounded-full bg-white text-[#2F5D3A] font-semibold text-sm transition-all hover:bg-[#DDEBF2] shadow-lg text-center group"
                >
                  <span>Buka di Dashboard Klien Ritel</span>
                  <span className="w-5 h-5 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
                <p className="text-[10px] text-center text-white/60 mt-2.5">
                  * Parameter rumus merujuk pada standar IPCC 2006 & Batóri et al. (2019)
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: 4 Connected Steps in Gino Frosted Glass */}
          <div className="lg:col-span-7 space-y-4">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/15 transition-all flex items-start gap-4 group"
                >
                  <div className="w-11 h-11 rounded-2xl bg-white/15 text-[#8FB58A] flex items-center justify-center shrink-0 font-bold text-lg border border-white/20 group-hover:bg-[#F2A65A] group-hover:text-white transition-colors">
                    {step.num}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <h3 className="text-lg font-medium text-white group-hover:text-[#8FB58A] transition-colors">
                        {step.title}
                      </h3>
                      <span className="text-[10px] font-mono text-[#DDEBF2] bg-white/10 px-2.5 py-0.5 rounded-full border border-white/15">
                        {step.badge}
                      </span>
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Rolling Hills transition at the bottom */}
      <DecorativeHills className="mt-16" opacity={0.25} />
    </section>
  );
}
