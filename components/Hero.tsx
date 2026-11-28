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

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-2 pb-16 lg:pt-4 lg:pb-24">
      {/* Soft atmospheric cloud lighting overlays */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[800px] h-[550px] bg-white/50 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] bg-[#8FB58A]/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 w-[420px] h-[420px] bg-[#BFD9EE]/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* TOP SECTION: Headline, Subheadline & Single Pill CTA     */}
        {/* (TANPA Eyebrow Pill sesuai permintaan user)               */}
        {/* ========================================================= */}
        <div className="text-center max-w-4xl mx-auto space-y-3 mb-2 lg:mb-4">
          
          {/* 2-line Centered Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#1F2A37] leading-[1.12]">
            Kantong belanja dari <span className="font-semibold text-[#F2A65A]">kulit jeruk</span>.
            <br />
            Data emisinya <span className="font-semibold text-[#2F5D3A]">ikut terkirim</span>.
          </h1>

          {/* Subheadline (Muted gray, 2 lines max) */}
          <p className="text-sm sm:text-base text-[#5B6B7A] max-w-xl mx-auto leading-relaxed pt-0.5">
            Oranova memasok kantong bioplastik ritel dari limbah kulit jeruk UMKM.
            Dilengkapi sertifikat dampak Scope 3 yang siap masuk laporan keberlanjutan.
          </p>

          {/* Center Single CTA Pill (Sesuai persis tombol Download di referensi) */}
          <div className="pt-2 flex items-center justify-center">
            <Link
              href="/ritel"
              className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-[#2F5D3A] hover:bg-[#264A2F] text-white font-medium text-xs sm:text-sm shadow-md shadow-[#2F5D3A]/20 transition-all hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>Lihat Demo Dashboard</span>
              <span className="w-5 h-5 rounded-full bg-[#437D50] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          </div>

        </div>

        {/* ========================================================= */}
        {/* CENTER VISUAL STAGE: Curved 3D Panoramic Arc of Cards     */}
        {/* Posisi dinaikkan ke atas (-mt) agar dekat dengan tombol   */}
        {/* persis seperti referensi visual                           */}
        {/* ========================================================= */}
        <div className="relative max-w-6xl mx-auto -mt-2 sm:-mt-4 lg:-mt-6">
          
          {/* Circular atmosphere glow behind center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] sm:w-[560px] h-[420px] sm:h-[560px] bg-gradient-to-b from-white/80 via-[#DDEBF2]/50 to-transparent rounded-full blur-2xl pointer-events-none -z-10" />

          {/* Desktop 3D Curved Perspective Carousel Array */}
          <div className="relative flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0 lg:[perspective:1400px]">

            {/* ------------------------------------------------------------- */}
            {/* Card 1 (Far Left - Deep Sage Tinted Card)                     */}
            {/* ------------------------------------------------------------- */}
            <div className="w-full max-w-xs lg:w-60 xl:w-64 glass-card !bg-[#2F5D3A]/90 text-white !border-white/30 p-4 rounded-3xl shadow-xl lg:absolute lg:left-0 lg:top-[42%] lg:-translate-y-1/2 lg:z-10 lg:[transform:rotateY(16deg)_rotateZ(-2deg)_translateZ(-20px)] lg:hover:rotate-0 transition-all duration-300">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/20 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-white/20 text-white flex items-center justify-center">
                    <Factory className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold text-white">Today's Batch</span>
                </div>
                <span className="text-[10px] font-mono text-[#F2A65A] bg-white/10 px-2 py-0.5 rounded-full">
                  SNI 7188.7
                </span>
              </div>

              <div className="space-y-1 mb-3">
                <p className="text-[10px] text-white/70">ID Batch Aktif</p>
                <p className="text-sm font-mono font-bold tracking-tight text-white">BCH-2027-011</p>
                <p className="text-[11px] text-white/80">
                  500 kg kulit → <strong className="text-white">12.780 kantong</strong>
                </p>
              </div>

              <div className="pt-2 border-t border-white/20 flex items-center justify-between text-[11px] text-white/80">
                <span className="text-[#8FB58A] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#8FB58A]" /> QC Lolos Uji
                </span>
                <span className="font-mono text-white/90">Rp 534 <span className="text-[9px] text-white/60">/pcs</span></span>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* Card 2 (Mid Left - White Glass Card with ESG Metric & Chart)  */}
            {/* ------------------------------------------------------------- */}
            <div className="w-full max-w-xs lg:w-64 xl:w-72 glass-card p-4 sm:p-5 rounded-3xl shadow-xl lg:absolute lg:left-[17%] lg:top-[42%] lg:-translate-y-1/2 lg:z-20 lg:[transform:rotateY(8deg)_rotateZ(-1deg)] lg:hover:rotate-0 transition-all duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-white/60 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                    <TrendingUp className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#1F2A37]">Daily ESG Metric</span>
                </div>
                <span className="text-[10px] font-medium text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full">
                  Scope 3
                </span>
              </div>

              <div className="flex items-baseline justify-between mb-2">
                <div>
                  <p className="text-[10px] text-[#5B6B7A]">Emisi Terhindar</p>
                  <p className="text-2xl font-light text-[#1F2A37] tracking-tight">
                    826 <span className="text-xs font-normal text-[#5B6B7A]">kg CO₂e</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold text-[#2F5D3A]">+24%</span>
                  <p className="text-[9px] text-[#5B6B7A]">vs HDPE Virgin</p>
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

            {/* ------------------------------------------------------------- */}
            {/* Center Product Subject: /oranova-hero.svg (Float Animation)   */}
            {/* ------------------------------------------------------------- */}
            <div className="relative z-30 my-2 lg:my-0 w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[390px] xl:max-w-[420px] flex items-center justify-center pointer-events-none select-none">
              <Image
                src="/oranova-hero.svg"
                alt="Kantong Bioplastik Oranova dari Kulit Jeruk"
                width={640}
                height={720}
                priority
                className="w-full h-auto object-contain animate-float-slow drop-shadow-[0_25px_40px_rgba(47,93,58,0.22)]"
              />
            </div>

            {/* ------------------------------------------------------------- */}
            {/* Card 3 (Mid Right - White Glass Card with Certificate Data)   */}
            {/* ------------------------------------------------------------- */}
            <div className="w-full max-w-xs lg:w-64 xl:w-72 glass-card p-4 sm:p-5 rounded-3xl shadow-xl lg:absolute lg:right-[17%] lg:top-[42%] lg:-translate-y-1/2 lg:z-20 lg:[transform:rotateY(-8deg)_rotateZ(1deg)] lg:hover:rotate-0 transition-all duration-300">
              <div className="flex items-center justify-between pb-2 border-b border-white/60 mb-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-semibold text-[#1F2A37]">Sertifikat Digital</span>
                </div>
                <span className="text-[10px] font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full">
                  Valid
                </span>
              </div>

              <div className="space-y-1 mb-2">
                <p className="text-[10px] text-[#5B6B7A]">Order Klien Ritel</p>
                <p className="text-sm font-mono font-bold text-[#1F2A37]">ORD-2027-0142</p>
                <p className="text-[11px] text-[#5B6B7A]">
                  25.000 kantong · <strong className="text-[#2F5D3A]">MartKita</strong>
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/60 flex items-center justify-between text-[11px] text-[#5B6B7A]">
                <span>Asal Bahan Baku</span>
                <span className="font-semibold text-[#1F2A37]">6 UMKM Banyumas</span>
              </div>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* Card 4 (Far Right - White Glass Card with Progress / Mood)    */}
            {/* ------------------------------------------------------------- */}
            <div className="w-full max-w-xs lg:w-60 xl:w-64 glass-card p-4 rounded-3xl shadow-xl lg:absolute lg:right-0 lg:top-[42%] lg:-translate-y-1/2 lg:z-10 lg:[transform:rotateY(-16deg)_rotateZ(2deg)_translateZ(-20px)] lg:hover:rotate-0 transition-all duration-300">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/60 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-[#8FB58A]/20 text-[#2F5D3A] flex items-center justify-center">
                    <Target className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#1F2A37]">Target 2027</span>
                </div>
                <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#8FB58A]/20 px-2 py-0.5 rounded-full">
                  75%
                </span>
              </div>

              {/* Progress bar and label */}
              <div className="space-y-2">
                <div className="flex justify-between text-[11px] text-[#5B6B7A]">
                  <span>Fosil Tergantikan</span>
                  <span className="font-mono font-bold text-[#1F2A37]">1.462 kg</span>
                </div>
                {/* Striped progress bar matching reference styling */}
                <div className="w-full bg-white/70 h-3 rounded-full overflow-hidden p-0.5 border border-white">
                  <div 
                    className="h-full bg-gradient-to-r from-[#8FB58A] to-[#2F5D3A] rounded-full"
                    style={{ width: "48.7%" }}
                  />
                </div>
                <p className="text-[10px] text-[#2F5D3A] font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-[#2F5D3A]" /> 6,4% di atas jalur
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/60 flex items-center justify-between text-[10px] text-[#5B6B7A]">
                <span>Target: 3.000 kg kresek</span>
                <span className="font-semibold text-[#2F5D3A]">On Track</span>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM SECTION: Split Left & Right (Exact Reference Look) */}
        {/* (Left: Big Metric + 5 Circle Icon Pills; Right: Avatars)  */}
        {/* ========================================================= */}
        <div className="mt-8 lg:mt-12 pt-6 border-t border-white/50 max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-end justify-between gap-6">
          
          {/* Bottom Left: Big 100% Metric + 5 Green Circular Icon Pills */}
          <div className="space-y-2.5 text-center md:text-left">
            <p className="text-4xl sm:text-5xl font-light text-[#2F5D3A] tracking-tight leading-none font-sans">
              100%
            </p>
            <p className="text-sm font-medium text-[#1F2A37]">
              Bahan baku organik terbarukan bebas fosil
            </p>

            {/* 5 Green Circular Icon Pills */}
            <div className="flex items-center justify-center md:justify-start gap-2 pt-0.5">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                <Leaf className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                <Recycle className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center shadow-sm hover:scale-110 transition-transform">
                <QrCode className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Bottom Right: Avatar Stack + 180K+ Metric + Explanation */}
          <div className="space-y-2.5 max-w-sm text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-3">
              {/* Avatar Stack */}
              <div className="flex items-center -space-x-2">
                <div className="w-8 h-8 rounded-full bg-[#F2A65A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  BS
                </div>
                <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  AF
                </div>
                <div className="w-8 h-8 rounded-full bg-[#8FB58A] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                  SA
                </div>
                <div className="w-8 h-8 rounded-full bg-[#DDEBF2] text-[#2F5D3A] flex items-center justify-center text-[10px] font-bold ring-2 ring-white shadow-sm">
                  +15
                </div>
              </div>

              {/* Big Metric (Like 128K+ in reference) */}
              <p className="text-3xl font-light text-[#1F2A37] tracking-tight tabular-nums">
                180K+
              </p>
            </div>

            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              18 UMKM mitra pemasok aktif di Banyumas mengalirkan limbah bernilai ekonomi untuk rantai pasok ritel modern.
            </p>
          </div>

        </div>

      </div>

      {/* Decorative rolling green hills at the bottom base */}
      <DecorativeHills className="mt-8" opacity={0.35} />
    </section>
  );
}
