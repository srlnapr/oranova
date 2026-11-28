import React from "react";
import Link from "next/link";
import { Building2, Store, Scale, ArrowRight, ShieldCheck } from "lucide-react";
import { SparkleIcon } from "@/components/DecorativeHills";

export default function MasukPage() {
  const roles = [
    {
      title: "Dashboard Klien Ritel",
      role: "Tim ESG & Keberlanjutan MartKita",
      desc: "Pantau realisasi pengadaan kantong, kepatuhan emisi Scope 3 Kategori 1, dan unduh laporan resmi siap audit PSPK 2.",
      href: "/ritel",
      badge: "Klien B2B",
      icon: Building2,
      accent: "bg-[#2F5D3A] text-white",
    },
    {
      title: "Portal Pemasok UMKM",
      role: "Es Jeruk Bu Sari (Purwokerto)",
      desc: "Catat timbangan kulit jeruk, unggah foto bukti, atur jadwal penjemputan, dan pantau akumulasi insentif mingguan.",
      href: "/umkm",
      badge: "Pemasok Limbah",
      icon: Store,
      accent: "bg-[#F2A65A] text-white",
    },
    {
      title: "Panel Internal & Akuntansi",
      role: "Tim Manajemen & Juri Akuntansi IAI",
      desc: "Akses Ledger Ketertelusuran, kalkulasi HPP Activity-Based Costing (ABC), simulasi Break-Even Point (BEP), dan ECA.",
      href: "/internal/ledger",
      badge: "Keuangan & Audit",
      icon: Scale,
      accent: "bg-[#1F2A37] text-white",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-8 relative">
      {/* Top Header */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between pb-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#F2A65A] to-[#D98238] flex items-center justify-center text-white font-bold shadow-md shadow-[#F2A65A]/20">
            O
          </div>
          <span className="font-sans text-2xl font-bold text-[#1F2A37]">
            oranova<span className="text-[#F2A65A]">.</span>
          </span>
        </Link>
        <Link
          href="/"
          className="btn-ghost !py-2 !px-4 !text-xs"
        >
          ← Kembali ke Landing Page
        </Link>
      </div>

      {/* Main Role Selection Cards */}
      <div className="max-w-4xl mx-auto w-full my-auto py-10">
        <div className="text-center mb-12">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Mode Demo MVP · Bebas Kata Sandi</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Pilih Peran <span className="font-semibold text-[#2F5D3A]">Pengguna</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B7A] max-w-lg mx-auto">
            Seluruh portal membaca dan menulis ke satu set rantai data ketertelusuran yang sama.
            Pilih portal untuk menguji alur kerja.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roles.map((r, idx) => {
            const Icon = r.icon;
            return (
              <Link
                key={idx}
                href={r.href}
                className="glass-card p-7 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-2xl ${r.accent} flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                      {r.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[#1F2A37] group-hover:text-[#2F5D3A] transition-colors">
                    {r.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#F2A65A] mt-0.5 mb-3">
                    {r.role}
                  </p>
                  <p className="text-xs text-[#5B6B7A] leading-relaxed">
                    {r.desc}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/60 flex items-center justify-between text-xs font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">
                  <span>Masuk ke Portal</span>
                  <span className="w-6 h-6 rounded-full bg-white/80 flex items-center justify-center group-hover:bg-[#2F5D3A] group-hover:text-white transition-all shadow-sm">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-5xl mx-auto w-full text-center pt-8 border-t border-white/60 text-xs text-[#5B6B7A]">
        Dibuat untuk NYBPC Accountant 2027 · Seluruh data adalah data simulasi percontohan
      </div>
    </div>
  );
}
