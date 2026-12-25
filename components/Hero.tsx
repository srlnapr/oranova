"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  ShieldCheck, 
  Leaf, 
  Recycle, 
  Sparkles, 
  QrCode, 
  CheckCircle2, 
  TrendingUp, 
  Factory,
  Target
} from "lucide-react";
import { DecorativeHills } from "./DecorativeHills";
import { ParallaxLayer } from "./ScrollMotion";
import { hitungAbcBatch, hitungDampakKantong } from "@/lib/calc";
import { PILOT_STATS, PRODUKSI_BATCH, TARGET_REDUKSI_HDPE_KG } from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";

export function Hero() {
  const orderSampleImpact = hitungDampakKantong(25_000);
  const abcJuni = hitungAbcBatch(45_000);
  const targetPct = (PILOT_STATS.hdpeKg / TARGET_REDUKSI_HDPE_KG) * 100;
  const selisihJalur = 50 - targetPct;

  return (
    <section id="beranda" className="relative overflow-hidden pt-24 sm:pt-24 lg:pt-24 pb-8 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: Headline, Subheadline & Single Pill CTA */}
        <div className="text-center max-w-4xl mx-auto space-y-3 mb-2 lg:mb-4">
          
          {/* 2-line Centered Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1F2A37] leading-[1.12]">
            Kantong belanja dari <span className="font-semibold text-[#FF7A00]">kulit jeruk</span>
            <br />
            Data emisinya <span className="font-semibold text-[#2F5D3A]">ikut terkirim</span>
          </h1>

          {/* Subheadline */}
          <p className="text-sm sm:text-base text-[#5B6B7A] max-w-2xl mx-auto leading-relaxed pt-0.5">
            Oranova memasok kantong bioplastik ritel dari limbah kulit jeruk pemasok lokal.
            Dilengkapi sertifikat dampak berisi data Scope 3 dan emisi yang dihindari, dirancang untuk mendukung audit.
          </p>

          {/* Center Single CTA Pill */}
          <div className="pt-2 flex items-center justify-center">
            <Link
              href="/masuk"
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#2F5D3A] hover:bg-[#24482D] text-white font-medium text-xs sm:text-sm shadow-sm transition-colors group"
            >
              <span>Lihat Demo Dashboard</span>
              <span className="w-5 h-5 rounded-full bg-[#3B5E3C] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

        </div>

        {/* CENTER VISUAL STAGE: Curved 3D Panoramic Arc of Cards */}
        <div className="relative max-w-7xl mx-auto mt-4 lg:mt-6">

          {/* Desktop 3D Curved Perspective Carousel Array */}
          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-5 lg:gap-0 lg:min-h-[380px] lg:[perspective:1400px]">

            {/* Card 1 (Far Left - Deep Sage Tinted Card) */}
            <div className="w-full max-w-xs lg:w-56 xl:w-60 glass-card !bg-[#2F5D3A] text-white !border-white/30 p-4 rounded-3xl shadow-xl lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 lg:z-10 lg:[transform:rotateY(14deg)_rotateZ(-2deg)_translateZ(-20px)] lg:hover:rotate-0 lg:hover:z-40 transition-all duration-300">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/20 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-white/20 text-white flex items-center justify-center">
                    <Factory className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold text-white">Batch Simulasi</span>
                </div>
                <span className="text-[10px] font-mono text-[#F2A65A] bg-white/10 px-2 py-0.5 rounded-full">
                  SNI 7188-7:2022
                </span>
              </div>

              <div className="space-y-1 mb-3">
                <p className="text-[10px] text-white/70">ID Batch</p>
                <p className="text-sm font-mono font-bold tracking-tight text-white">BCH-2027-011</p>
                <p className="text-[11px] text-white/80">
                  {PRODUKSI_BATCH.kulitBasahKg} kg kulit → <strong className="text-white">{formatNumber(PRODUKSI_BATCH.outputAktualQc)} realisasi simulasi</strong> ({formatNumber(PRODUKSI_BATCH.outputTeoretis)} output standar)
                </p>
              </div>

              <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[11px] text-white/80">
                <span className="text-[#8FB58A] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#8FB58A]" /> Simulasi: target uji
                </span>
                <span className="font-mono text-white/90">{formatRupiah(Math.round(abcJuni.hppPerKantong))} <span className="text-[9px] text-white/60">/pcs</span></span>
              </div>
            </div>

            {/* Card 2 (Mid Left - White Glass Card with ESG Metric & Chart) */}
            <div className="w-full max-w-xs lg:w-56 xl:w-64 glass-card !bg-white/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl lg:absolute lg:left-[16%] xl:left-[17%] lg:top-1/2 lg:-translate-y-1/2 lg:z-20 lg:[transform:rotateY(8deg)_rotateZ(-1deg)] lg:hover:rotate-0 lg:hover:z-40 transition-all duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#1F2A37]">Dampak Pesanan</span>
                </div>
                <span className="text-[10px] font-medium text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full">
                  Simulasi
                </span>
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <p className="text-[10px] text-[#5B6B7A]">Emisi Dihindari</p>
                  <p className="text-2xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                    {formatNumber(Math.round(orderSampleImpact.netCo2eDihindari))} <span className="text-xs font-normal text-[#5B6B7A]">kg CO₂e</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-[#2F5D3A] tabular-nums">{formatNumber(Math.round(orderSampleImpact.jejakScope3Kategori1Kg))} kg</span>
                  <p className="text-[9px] text-[#5B6B7A]">Jejak Scope 3</p>
                </div>
              </div>

              {/* Sparkline Bar Chart */}
              <div className="h-10 flex items-end justify-between gap-1.5 px-1 pt-1">
                <div className="flex-1 bg-[#8FB58A]/40 rounded-t h-[30%]" />
                <div className="flex-1 bg-[#8FB58A]/50 rounded-t h-[45%]" />
                <div className="flex-1 bg-[#8FB58A]/65 rounded-t h-[60%]" />
                <div className="flex-1 bg-[#2F5D3A]/70 rounded-t h-[80%]" />
                <div className="flex-1 bg-[#2F5D3A] rounded-t h-[100%]" />
              </div>
            </div>

            {/* Center Product Subject: /oranova-hero.svg */}
            <ParallaxLayer speed={-0.18} maxOffset={70} className="relative z-10 my-2 lg:my-0 w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[320px] xl:max-w-[350px] flex items-center justify-center pointer-events-none select-none">
              <Image
                src="/oranova-hero.svg"
                alt="Kantong Bioplastik Oranova dari Kulit Jeruk"
                width={640}
                height={720}
                priority
                className="w-full h-auto object-contain drop-shadow-[0_18px_32px_rgba(15,23,42,0.12)]"
              />
            </ParallaxLayer>

            {/* Card 3 (Mid Right - White Glass Card with Certificate Data) */}
            <div className="w-full max-w-xs lg:w-56 xl:w-64 glass-card !bg-white/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl lg:absolute lg:right-[16%] xl:right-[17%] lg:top-1/2 lg:-translate-y-1/2 lg:z-20 lg:[transform:rotateY(-8deg)_rotateZ(1deg)] lg:hover:rotate-0 lg:hover:z-40 transition-all duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#1F2A37]">Sertifikat Dampak</span>
                </div>
                <span className="text-[10px] font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full">
                  Simulasi
                </span>
              </div>

              <div className="space-y-1 mb-2">
                <p className="text-[10px] text-[#5B6B7A]">Order Klien Ritel</p>
                <p className="text-sm font-mono font-bold text-[#1F2A37]">ORD-2027-0142</p>
                <p className="text-[11px] text-[#5B6B7A]">
                  25.000 kantong · <strong className="text-[#2F5D3A]">MartKita (Simulasi)</strong>
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-[#5B6B7A]">
                <span>Asal Bahan Baku</span>
                <span className="font-semibold text-[#1F2A37]">6 Pemasok Banyumas</span>
              </div>
            </div>

            {/* Card 4 (Far Right - White Glass Card with Target Progress) */}
            <div className="w-full max-w-xs lg:w-56 xl:w-60 glass-card !bg-white/90 backdrop-blur-xl p-4 rounded-3xl shadow-xl lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:z-10 lg:[transform:rotateY(-14deg)_rotateZ(2deg)_translateZ(-20px)] lg:hover:rotate-0 lg:hover:z-40 transition-all duration-300">
              <div className="flex items-center justify-between pb-2.5 border-b border-slate-200/70 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#8FB58A]/20 text-[#2F5D3A] flex items-center justify-center">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#1F2A37]">Target 2027</span>
                </div>
                <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#8FB58A]/20 px-2 py-0.5 rounded-full tabular-nums">
                  {formatNumber(targetPct, 1)}%
                </span>
              </div>

              {/* Progress bar and label */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-[#5B6B7A]">
                  <span>Fosil Tergantikan</span>
                  <span className="font-mono font-bold text-[#1F2A37] tabular-nums">{formatNumber(PILOT_STATS.hdpeKg)} kg</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden p-0.5 border border-slate-200/80">
                  <div 
                    className="h-full bg-gradient-to-r from-[#8FB58A] to-[#2F5D3A] rounded-full"
                    style={{ width: `${targetPct.toFixed(1)}%` }}
                  />
                </div>
                <p className="text-[10px] text-[#D98238] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#D98238]" /> {formatNumber(selisihJalur, 1)} poin di bawah jalur
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[10px] text-[#5B6B7A]">
                <span>Target: {formatNumber(TARGET_REDUKSI_HDPE_KG)} kg kresek</span>
                <span className="font-semibold text-[#5B6B7A]">Data simulasi</span>
              </div>
            </div>

          </div>
        </div>

        {/* BOTTOM SECTION: Split Left & Right */}
        <div className="mt-6 lg:mt-8 pt-6 border-t border-white/50 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          
          {/* Bottom Left */}
          <div className="space-y-2.5 text-center md:text-left max-w-md">
            <p className="text-3xl sm:text-4xl font-light text-[#2F5D3A] tracking-tight leading-none font-sans tabular-nums">
              7,16 g
            </p>
            <p className="text-sm font-medium text-[#1F2A37]">
              Bahan utama dari limbah kulit jeruk, dengan matriks pendukung yang dapat terurai
            </p>

            <div className="flex items-center justify-center md:justify-start gap-2 pt-0.5">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm">
                <Recycle className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm">
                <QrCode className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Bottom Right */}
          <div className="space-y-2.5 max-w-sm text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-3">
              <div className="flex items-center -space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#F2A65A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  BS
                </div>
                <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  SB
                </div>
                <div className="w-8 h-8 rounded-full bg-[#8FB58A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  BB
                </div>
                <div className="w-8 h-8 rounded-full bg-[#DDEBF2] text-[#2F5D3A] flex items-center justify-center text-[10px] font-bold ring-2 ring-white shadow-sm">
                  +15
                </div>
              </div>

              <p className="text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                180K
              </p>
            </div>

            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Simulasi 18 pemasok mitra (UMKM minuman, industri olahan buah, &amp; bank sampah) mengalirkan limbah kulit jeruk untuk rantai pasok ritel.
            </p>
          </div>

        </div>

      </div>

      {/* Decorative rolling green hills at the bottom base */}
      <DecorativeHills className="mt-8" opacity={0.35} />
    </section>
  );
}
