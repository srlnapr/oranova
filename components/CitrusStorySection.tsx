"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Sparkles, Citrus } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";
import { ScrollReveal, ParallaxLayer } from "./ScrollMotion";
import { PILOT_STATS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";

export function CitrusStorySection() {
  return (
    <section id="produk" className="scroll-mt-20 py-10 lg:py-14 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
        {/* BLOK 1: SOURCING & ORIGIN */}
        <ScrollReveal direction="up">
          <div className="bg-[#FAF6EF] rounded-[32px] p-6 sm:p-8 lg:p-11 border border-[#1F2A37]/10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            {/* Left Visual Image with Parallax */}
            <div className="lg:col-span-6 relative">
              <ParallaxLayer speed={-0.16} maxOffset={65}>
                <div className="relative rounded-2xl overflow-hidden shadow-md border-2 border-white aspect-[4/3] bg-white">
                  <Image
                    src="/images/citrus-origin.jpg"
                    alt="Kulit jeruk segar Banyumas diolah menjadi kantong bioplastik Oranova"
                    fill
                    className="object-cover"
                  />
                </div>
              </ParallaxLayer>

              {/* Playful Postage Stamp Badge */}
              <ParallaxLayer speed={0.22} maxOffset={75} className="absolute -bottom-3 -right-2 sm:right-4 z-10">
                <div className="bg-[#2F5D3A] text-white px-4 py-3 rounded-xl shadow-md border border-white/40 rotate-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#FF8F1F] font-semibold">
                    <MapPin className="w-3.5 h-3.5" /> Banyumas Origin
                  </div>
                  <div className="text-sm font-semibold leading-tight mt-0.5 tabular-nums">
                    ± 39,1 g kulit / kantong
                  </div>
                  <div className="text-[11px] text-white/75">Diselamatkan dari TPA</div>
                </div>
              </ParallaxLayer>
            </div>

            {/* Right Punchy Copy */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF7A00]/10 text-[#9A4F14] text-xs font-semibold">
                <Citrus className="w-3.5 h-3.5" />
                <span>Sirkularitas Limbah Sitrus</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight leading-[1.12]">
                Kulit jeruk dari TPA, jadi <span className="font-semibold text-[#D98238]">kantong belanja</span>
              </h2>

              <p className="text-base text-[#5B6B7A] leading-relaxed">
                Bahan utama dari limbah kulit jeruk pascakonsumsi (UMKM minuman, industri olahan buah, dan bank sampah), dengan matriks pendukung yang dapat terurai.
              </p>

              {/* 3 Compact Visual Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="bg-white p-3.5 rounded-2xl border border-[#E2D7C3]">
                  <div className="text-lg font-bold text-[#2F5D3A] font-mono tabular-nums">{formatNumber(PILOT_STATS.kantong)}</div>
                  <div className="text-[11px] text-[#5B6B7A]">Kantong simulasi pilot</div>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-[#E2D7C3]">
                  <div className="text-lg font-bold text-[#D98238] font-mono tabular-nums">{PILOT_STATS.pemasokCount} Mitra</div>
                  <div className="text-[11px] text-[#5B6B7A]">UMKM, Industri &amp; Bank Sampah</div>
                </div>
                <div className="bg-white p-3.5 rounded-2xl border border-[#E2D7C3]">
                  <div className="text-lg font-bold text-[#2F5D3A] font-mono tabular-nums">2–5 kg</div>
                  <div className="text-[11px] text-[#5B6B7A]">Target daya angkut kantong</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#2F5D3A] pt-1">
                <CheckCircle2 className="w-4 h-4 text-[#8FB58A]" />
                <span>Target uji laboratorium pilot 2027 (SNI 7188-7:2022)</span>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* BLOK 2: PRODUCT & B2B CAPABILITIES */}
        <ScrollReveal direction="up" delayMs={100}>
          <div className="bg-[#2F5D3A] text-white rounded-[32px] p-6 sm:p-8 lg:p-11 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative overflow-hidden">
            {/* Left Punchy Copy */}
            <div className="lg:col-span-6 space-y-5 relative z-10 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 text-[#FF8F1F] text-xs font-semibold border border-white/15">
                <SparkleIcon className="w-3.5 h-3.5" />
                <span>Untuk Ritel Modern</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight leading-[1.12]">
                Bukan sekadar kantong, <span className="font-semibold text-[#F2A65A]">data emisinya</span> ikut terkirim
              </h2>

              <p className="text-base text-white/80 leading-relaxed">
                Setiap pesanan minimarket, supermarket, dan hipermarket dilengkapi <strong>Sertifikat Dampak Oranova</strong> berisi data Scope 3 Kategori 1 dan emisi yang dihindari secara terpisah.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/15 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#F2A65A] shrink-0 mt-0.5" />
                  <span>Harga berjenjang B2B &amp; opsi cetak logo tinta kedelai</span>
                </div>
                <div className="bg-white/10 p-4 rounded-2xl border border-white/15 flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#8FB58A] shrink-0 mt-0.5" />
                  <span>QR ketertelusuran batch &amp; ekspor format PSPK 2</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href="#kalkulator-emisi"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F2A65A] hover:bg-[#D98238] text-[#1F2A37] font-bold text-xs sm:text-sm shadow-sm transition-colors"
                >
                  <span>Hitung Dampak Gerai</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/metodologi"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-medium text-xs sm:text-sm transition-colors"
                >
                  <span>Baca Metodologi</span>
                </Link>
              </div>
            </div>

            {/* Right Product Showcase Image */}
            <div className="lg:col-span-6 relative order-1 lg:order-2">
              <ParallaxLayer speed={-0.16} maxOffset={65}>
                <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-white/20 aspect-[4/3] bg-[#FAF6EF]">
                  <Image
                    src="/images/oranova-showcase.jpg"
                    alt="Koleksi kantong bioplastik kulit jeruk Oranova untuk ritel modern"
                    fill
                    className="object-cover"
                  />
                </div>
              </ParallaxLayer>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
