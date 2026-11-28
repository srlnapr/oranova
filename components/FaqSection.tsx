"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Apakah kantong bioplastik Oranova cukup kuat untuk belanjaan ritel?",
      a: "Ya. Film komposit pektin-selulosa dari serbuk kulit jeruk utuh yang kami kembangkan dirancang untuk menahan beban belanjaan antara 2 hingga 5 kg dengan ketahanan percikan air sementara, ideal untuk produk supermarket dan ritel modern.",
    },
    {
      q: "Berapa lama kantong ini dapat terurai di alam?",
      a: "Kantong Oranova bersifat 100% biodegradable dan dapat terurai secara alami di tanah tanpa meninggalkan mikroplastik sintetis berbahaya. Pengujian durasi degradasi lanjutan mengacu pada parameter standar SNI 7188-7:2022 (ekolabel kemasan bioplastik mudah terurai).",
    },
    {
      q: "Apakah data dampaknya dapat langsung digunakan untuk pelaporan PSPK 2?",
      a: "Tentu. Setiap pesanan menghasilkan berkas pengungkapan emisi Scope 3 (Kategori 1: Pembelian Barang & Jasa) dan penghindaran emisi metana TPA yang disajikan secara terpisah sesuai pedoman WBCSD & GHG Protocol, lengkap dengan faktor emisi IPCC AR6.",
    },
    {
      q: "Bisakah logo ritel atau merek dagang kami dicetak pada kantong?",
      a: "Bisa. Kami mendukung pencetakan identitas grafis ritel menggunakan tinta organik berbasis minyak kedelai (soy-based ink) yang tetap ramah lingkungan dan tidak mengganggu proses penguraian di tanah.",
    },
    {
      q: "Bagaimana mekanisme UMKM penjual es jeruk bergabung menjadi pemasok?",
      a: "Pedagang es jeruk peras atau kedai jus cukup mendaftar melalui Portal Pemasok UMKM Oranova. Kulit jeruk segar ditimbang dan difoto via HP, lalu kurir Oranova akan menjemput sesuai jadwal yang dipilih. Insentif Rp 500/kg ditransfer setiap pekan.",
    },
  ];

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Pertanyaan Umum</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight">
            Kerap <span className="font-semibold text-[#2F5D3A]">ditanyakan</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B7A]">
            Jawaban seputar karakteristik material, legalitas pelaporan iklim, dan kemitraan pasokan.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="glass-card !rounded-2xl overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 font-medium text-base sm:text-lg text-[#1F2A37] hover:text-[#2F5D3A] transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-white/70 flex items-center justify-center shrink-0 border border-white transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#2F5D3A]/10 text-[#2F5D3A]" : "text-[#5B6B7A]"}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#5B6B7A] leading-relaxed border-t border-white/60">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
