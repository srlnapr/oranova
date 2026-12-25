"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { 
  BarChart3, 
  ShoppingBag, 
  ShieldCheck, 
  Target, 
  Building2, 
  FileSpreadsheet, 
  BookOpen, 
  Plus, 
  Bell, 
  ArrowLeft, 
  Menu, 
  X
} from "lucide-react";
import { OranovaLogo } from "@/components/OranovaLogo";

type PeranRitel = "keberlanjutan" | "pengadaan" | "keuangan";

const PERAN_CONFIG: Record<PeranRitel, {
  label: string;
  namaUser: string;
  jabatan: string;
  inisial: string;
  badgeColor: string;
  fokus: string;
  defaultHref: string;
}> = {
  keberlanjutan: {
    label: "Keberlanjutan",
    namaUser: "Ibu Larasati",
    jabatan: "Kepala Divisi Keberlanjutan · MartKita Group",
    inisial: "LK",
    badgeColor: "bg-[#2F5D3A] text-white",
    fokus: "Fokus: Dampak Scope 3, Target 2027 & Sertifikat",
    defaultHref: "/ritel?peran=keberlanjutan",
  },
  pengadaan: {
    label: "Pengadaan",
    namaUser: "Bapak Hendra",
    jabatan: "Manajer Pengadaan · MartKita Group",
    inisial: "HP",
    badgeColor: "bg-[#D98238] text-white",
    fokus: "Fokus: Kontrak Harga Berjenjang & Cetak Logo Kedelai",
    defaultHref: "/ritel/pesanan?peran=pengadaan",
  },
  keuangan: {
    label: "Keuangan",
    namaUser: "Ibu Nadia",
    jabatan: "Direktur Keuangan · MartKita Group",
    inisial: "ND",
    badgeColor: "bg-[#1F2A37] text-white",
    fokus: "Fokus: Audit PSPK 1 & PSPK 2 serta Valuasi Biaya",
    defaultHref: "/ritel/ekspor?peran=keuangan",
  },
};

function RitelLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const paramPeran = searchParams.get("peran") as PeranRitel | null;
  const inferredPeran: PeranRitel =
    paramPeran && PERAN_CONFIG[paramPeran]
      ? paramPeran
      : pathname.startsWith("/ritel/pesanan")
      ? "pengadaan"
      : pathname.startsWith("/ritel/ekspor")
      ? "keuangan"
      : "keberlanjutan";

  const activeAccount = PERAN_CONFIG[inferredPeran];

  const navigation = [
    { name: "Ringkasan Dampak", href: `/ritel?peran=${inferredPeran}`, match: "/ritel", icon: BarChart3 },
    { name: "Riwayat Pesanan", href: `/ritel/pesanan?peran=${inferredPeran}`, match: "/ritel/pesanan", icon: ShoppingBag },
    { name: "Sertifikat Digital", href: `/ritel/sertifikat?peran=${inferredPeran}`, match: "/ritel/sertifikat", icon: ShieldCheck },
    { name: "Target Reduksi", href: `/ritel/target?peran=${inferredPeran}`, match: "/ritel/target", icon: Target },
    { name: "Cabang MartKita", href: `/ritel/cabang?peran=${inferredPeran}`, match: "/ritel/cabang", icon: Building2 },
    { name: "Ekspor PSPK 2", href: `/ritel/ekspor?peran=${inferredPeran}`, match: "/ritel/ekspor", icon: FileSpreadsheet },
    { name: "Metodologi", href: "/metodologi", match: "/metodologi", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF6EF]">
      {/* Sidebar Desktop (260px) */}
      <aside className="hidden lg:flex w-64 flex-col justify-between p-6 bg-white border-r border-[#E2D7C3] shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          <Link href="/" className="group hover:opacity-90 transition-opacity">
            <OranovaLogo subtitle="Portal ESG Ritel" size="md" />
          </Link>

          <nav className="space-y-1.5 pt-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = item.match === "/ritel" ? pathname === "/ritel" : pathname.startsWith(item.match);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#2F5D3A] text-white shadow-sm"
                      : "text-[#5B6B7A] hover:text-[#1F2A37] hover:bg-neutral-100"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-[#5B6B7A]"}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Account Manager B2B Card & Order Button */}
        <div className="space-y-3 pt-6 border-t border-[#E2D7C3]">
          <div className="bg-[#FAF6EF] p-3.5 rounded-2xl border border-[#E2D7C3] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#2F5D3A]">
                Manajer Akun B2B
              </span>
              <span className="text-[9px] font-mono bg-[#2F5D3A]/10 text-[#2F5D3A] px-1.5 py-0.5 rounded font-semibold">
                Data simulasi
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                RA
              </div>
              <div>
                <div className="text-xs font-bold text-[#1F2A37] leading-tight">Raka Aditama</div>
                <div className="text-[10px] text-[#5B6B7A]">raka@oranova.id</div>
              </div>
            </div>
            <Link
              href={`/ritel/ekspor?peran=${inferredPeran}`}
              className="block w-full text-center py-1.5 px-2.5 rounded-xl bg-white border border-[#E2D7C3] hover:border-[#2F5D3A] text-[10px] font-semibold text-[#2F5D3A] transition-colors"
            >
              Jadwalkan Pendampingan PSPK 2
            </Link>
          </div>

          <Link
            href={`/ritel/pesanan?peran=${inferredPeran}`}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#D98238] hover:bg-[#9A4F14] text-white font-semibold text-xs shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Pesan Kantong</span>
          </Link>

          <Link
            href="/masuk"
            className="flex items-center justify-center gap-1 text-[11px] font-medium text-[#5B6B7A] hover:text-[#1F2A37] py-1"
          >
            <ArrowLeft className="w-3 h-3" /> Ganti Akun / Portal
          </Link>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white border-b border-[#E2D7C3] sticky top-0 z-40">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F2A65A] to-[#D98238] flex items-center justify-center text-white font-bold text-sm">
            O
          </div>
          <span className="font-sans text-lg font-bold text-[#1F2A37]">
            oranova<span className="text-[#F2A65A]">.</span>
          </span>
          <span className="text-[10px] bg-[#2F5D3A]/10 text-[#2F5D3A] font-semibold px-2 py-0.5 rounded-full ml-1">
            {activeAccount.label}
          </span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-[#1F2A37] hover:bg-neutral-100 rounded-xl"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2D7C3] p-4 space-y-2 z-40 shadow-xl">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = item.match === "/ritel" ? pathname === "/ritel" : pathname.startsWith(item.match);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold ${
                  isActive ? "bg-[#2F5D3A] text-white" : "text-[#5B6B7A] hover:bg-neutral-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar Navigation with Account Persona Switcher */}
        <header className="bg-white/80 backdrop-blur-md border-b border-[#E2D7C3] px-4 sm:px-8 py-3.5 sticky top-0 z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[11px] text-[#5B6B7A]">
                {activeAccount.namaUser} · MartKita Group
              </p>
              <h2 className="text-sm sm:text-base font-semibold text-[#1F2A37]">
                {activeAccount.jabatan}
              </h2>
            </div>
            <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full font-semibold hidden xl:inline-block">
              {activeAccount.fokus}
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Switcher Akun Divisi Ritel */}
            <div className="inline-flex p-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs">
              {(["keberlanjutan", "pengadaan", "keuangan"] as PeranRitel[]).map((key) => (
                <button
                  key={key}
                  onClick={() => router.push(PERAN_CONFIG[key].defaultHref)}
                  className={`px-3 py-1 rounded-full font-medium transition-all ${
                    inferredPeran === key
                      ? "bg-white text-[#1F2A37] shadow-sm font-semibold"
                      : "text-[#5B6B7A] hover:text-[#1F2A37]"
                  }`}
                >
                  {PERAN_CONFIG[key].label}
                </button>
              ))}
            </div>

            <div className="relative">
              <button className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#5B6B7A] transition-colors">
                <Bell className="w-4 h-4" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D98238] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                2
              </span>
            </div>

            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow-sm ${activeAccount.badgeColor}`}>
              {activeAccount.inisial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function RitelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF6EF] p-8 text-xs text-[#5B6B7A]">Memuat Portal Ritel...</div>}>
      <RitelLayoutInner>{children}</RitelLayoutInner>
    </Suspense>
  );
}
