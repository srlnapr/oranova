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
      title: "Pemasok Setor Kulit Jeruk",
      desc: "Pemasok limbah (UMKM minuman jeruk, industri olahan buah, dan bank sampah) menimbang, memfoto, dan mencatat setoran ber-ID unik dengan insentif waktu nyata.",
      badge: "Inklusi Ekonomi",
      icon: Store,
    },
    {
      num: "2",
      title: "Diolah per Batch Terdokumentasi",
      desc: "Kulit dikeringkan dengan heat pump (220 kWh/batch), diekstraksi pektin-selulosa, lalu diekstrusi jadi bioplastik. Biaya dicatat per aktivitas (ABC).",
      badge: "Proses Terukur",
      icon: Factory,
    },
    {
      num: "3",
      title: "Ritel Memesan Kantong",
      desc: "Kantong ramah lingkungan (opsional cetak logo tinta kedelai) didistribusikan ke gerai dengan cap QR ketertelusuran ID Batch tercetak rapi di bawah kantong.",
      badge: "Logistik B2B",
      icon: QrCode,
    },
    {
      num: "4",
      title: "Sertifikat Dampak Terbit Otomatis",
      desc: "Sertifikat dampak berisi data jejak Scope 3 Kategori 1 dan emisi metana yang dihindari (terpisah) langsung terakumulasi ke portal ritel untuk PSPK 2.",
      badge: "Mendukung Audit ESG",
      icon: FileText,
    },
  ];

  return (
    <section id="cara-kerja" className="scroll-mt-20 py-14 lg:py-16 bg-[#2F5D3A] text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Top Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#DDEBF2] text-xs font-medium mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF8F1F]" />
            <span>Alur Sirkular Terintegrasi</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-white leading-tight">
            Dari gerobak jeruk ke laporan tahunan{" "}
            <span className="font-semibold text-[#8FB58A]">dalam 4 langkah</span>
          </h2>
        </div>

        {/* Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

          {/* Left Column: Interactive Simulator Card */}
          <div className="lg:col-span-5">
            <div className="bg-white/10 rounded-3xl p-6 sm:p-8 border border-white/15 shadow-lg space-y-6">

              {/* Card Header with Sim Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF8F1F]" />
                  <span className="text-xs font-semibold text-white">
                    Simulator Dampak Pesanan
                  </span>
                </div>
                <span className="text-[11px] font-mono text-white/75">
                  Data simulasi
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
                  <p className="text-[10px] text-white/60 mt-1">9,19 g/kantong · Metana TPA + HDPE</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Jejak Scope 3 (Kat. 1)</p>
                  <p className="text-xl font-normal text-white tabular-nums mt-1 font-mono font-semibold">
                    {formatNumber(Math.round(impact.jejakScope3Kategori1Kg))} <span className="text-xs font-sans font-normal text-white">kg CO2e</span>
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">23,18 g/kantong · Terpisah</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Limbah Jeruk Diserap</p>
                  <p className="text-xl font-normal text-[#8FB58A] tabular-nums mt-1 font-mono font-semibold">
                    {formatNumber(Math.round(impact.kulitBasahKg))} <span className="text-xs font-sans font-normal text-white">kg</span>
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Kresek diganti: {formatNumber(Math.round(impact.kresekKg))} kg</p>
                </div>

                <div className="bg-white/10 p-3.5 rounded-2xl border border-white/15">
                  <p className="text-[11px] text-[#DDEBF2]">Insentif ke Pemasok</p>
                  <p className="text-lg font-normal text-white tabular-nums mt-1 font-mono font-semibold">
                    {formatRupiah(Math.round(insentifUmkm))}
                  </p>
                  <p className="text-[10px] text-white/60 mt-1">Tarif seragam Rp500/kg</p>
                </div>
              </div>

              {/* Footer Note */}
              <p className="text-[11px] text-center text-white/70 pt-2 border-t border-white/15">
                * Parameter simulasi: IPCC 2006 (GWP biogenik 27,0), Scope 3 Kat. 1 &amp; emisi dihindari dilaporkan terpisah
              </p>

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
