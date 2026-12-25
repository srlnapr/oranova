"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  Truck,
  History,
  GitFork,
  ArrowLeft,
  Wallet,
  Menu,
  X,
  Bell,
  Plus
} from "lucide-react";
import { JenisPemasok } from "@/lib/data/umkm";
import { OranovaLogo } from "@/components/OranovaLogo";

const PEMASOK_ACCOUNTS: Record<JenisPemasok, {
  id: string;
  nama: string;
  label: string;
  inisial: string;
  emoji: string;
  saldo: number;
  lokasi: string;
}> = {
  umkm: {
    id: "UMKM-001",
    nama: "Es Jeruk Bu Sari",
    label: "UMKM Minuman Jeruk",
    inisial: "BS",
    emoji: "🍊",
    saldo: 75000,
    lokasi: "Purwokerto Timur",
  },
  industri: {
    id: "IND-001",
    nama: "PT Sari Buah Nusantara",
    label: "Industri Olahan Buah",
    inisial: "SB",
    emoji: "🏭",
    saldo: 710000,
    lokasi: "Kawasan Industri Sokaraja",
  },
  bank_sampah: {
    id: "BS-001",
    nama: "Bank Sampah Berseri",
    label: "Bank Sampah Lokal",
    inisial: "BB",
    emoji: "♻️",
    saldo: 162500,
    lokasi: "Purwokerto Selatan (64 Nasabah)",
  },
};

function PemasokLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const paramJenis = searchParams.get("jenis") as JenisPemasok | null;
  const activeJenis: JenisPemasok = paramJenis && PEMASOK_ACCOUNTS[paramJenis] ? paramJenis : "umkm";
  const account = PEMASOK_ACCOUNTS[activeJenis];

  const navigation = [
    { name: "Ringkasan Pemasok", href: `/pemasok?jenis=${activeJenis}`, match: "/pemasok", icon: LayoutDashboard },
    { name: "Catat Setoran Kulit", href: `/pemasok/setor?jenis=${activeJenis}`, match: "/pemasok/setor", icon: PlusCircle },
    { name: "Jadwal Jemput Armada", href: `/pemasok/jemput?jenis=${activeJenis}`, match: "/pemasok/jemput", icon: Truck },
    { name: "Riwayat Transaksi", href: `/pemasok/riwayat?jenis=${activeJenis}`, match: "/pemasok/riwayat", icon: History },
    { name: "Lacak Batch Produksi", href: "/lacak", match: "/lacak", icon: GitFork },
  ];

  const switchAccount = (jenis: JenisPemasok) => {
    router.push(`${pathname}?jenis=${jenis}`);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF6EF]">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex w-64 flex-col justify-between p-6 bg-white border-r border-[#E2D7C3] shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          <Link href="/" className="group hover:opacity-90 transition-opacity">
            <OranovaLogo subtitle="Portal Pemasok" size="md" />
          </Link>

          <nav className="space-y-1.5 pt-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = item.match === "/pemasok" ? pathname === "/pemasok" : pathname.startsWith(item.match);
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

        <div className="space-y-3 pt-6 border-t border-[#E2D7C3]">
          <div className="bg-[#FAF6EF] p-3.5 rounded-2xl border border-[#E2D7C3] space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#1F2A37]">
              <span className="flex items-center gap-1.5">
                <Wallet className="w-3.5 h-3.5 text-[#2F5D3A]" /> Saldo Waktu Nyata
              </span>
              <span className="text-[10px] bg-[#2F5D3A]/10 text-[#2F5D3A] font-bold px-1.5 py-0.5 rounded">
                Data simulasi
              </span>
            </div>
            <div className="text-lg font-bold text-[#1F2A37] font-mono">
              Rp {account.saldo.toLocaleString("id-ID")}
            </div>
            <p className="text-[10px] text-[#5B6B7A] leading-relaxed">
              Akun aktif: {account.nama} ({account.id})
            </p>
          </div>

          <Link
            href={`/pemasok/setor?jenis=${activeJenis}`}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#D98238] hover:bg-[#9A4F14] text-white font-semibold text-xs shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Catat Setoran</span>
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
            {account.emoji}
          </div>
          <span className="font-sans text-lg font-bold text-[#1F2A37]">
            oranova<span className="text-[#F2A65A]">.</span>
          </span>
          <span className="text-[10px] bg-[#2F5D3A]/10 text-[#2F5D3A] font-semibold px-2 py-0.5 rounded-full ml-1">
            {account.label}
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
            const isActive = item.match === "/pemasok" ? pathname === "/pemasok" : pathname.startsWith(item.match);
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
        <header className="bg-white/80 backdrop-blur-md border-b border-[#E2D7C3] px-4 sm:px-8 py-3.5 sticky top-0 z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[11px] text-[#5B6B7A]">
                {account.nama} ({account.id})
              </p>
              <h2 className="text-sm sm:text-base font-semibold text-[#1F2A37]">
                {account.label} · {account.lokasi}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="inline-flex p-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs">
              <button
                onClick={() => switchAccount("umkm")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeJenis === "umkm" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                UMKM
              </button>
              <button
                onClick={() => switchAccount("industri")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeJenis === "industri" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Industri
              </button>
              <button
                onClick={() => switchAccount("bank_sampah")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  activeJenis === "bank_sampah" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Bank Sampah
              </button>
            </div>

            <button className="p-2 text-[#5B6B7A] hover:text-[#1F2A37] bg-white rounded-full border border-neutral-200 shadow-sm relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#D98238] absolute top-1 right-1" />
            </button>

            <div className="w-8 h-8 rounded-full bg-[#D98238] text-white flex items-center justify-center font-bold text-xs shadow-sm">
              {account.inisial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-8 max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function PemasokLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAF6EF] p-8 text-xs text-[#5B6B7A]">Memuat Portal Pemasok...</div>}>
      <PemasokLayoutInner>{children}</PemasokLayoutInner>
    </Suspense>
  );
}
