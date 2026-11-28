"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  ShoppingBag, 
  ShieldCheck, 
  Target, 
  Building2, 
  FileSpreadsheet, 
  BookOpen, 
  Plus, 
  Search, 
  Bell, 
  ArrowLeft, 
  Menu, 
  X,
  Sparkles
} from "lucide-react";
import { SparkleIcon } from "@/components/DecorativeHills";

export default function RitelLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [periode, setPeriode] = useState<"bulanan" | "kuartalan" | "tahunan">("bulanan");

  const navigation = [
    { name: "Ringkasan Dampak", href: "/ritel", icon: BarChart3 },
    { name: "Riwayat Pesanan", href: "/ritel/pesanan", icon: ShoppingBag },
    { name: "Sertifikat Digital", href: "/ritel/sertifikat", icon: ShieldCheck },
    { name: "Target Reduksi", href: "/ritel/target", icon: Target },
    { name: "Cabang MartKita", href: "/ritel/cabang", icon: Building2 },
    { name: "Ekspor PSPK 2", href: "/ritel/ekspor", icon: FileSpreadsheet },
    { name: "Metodologi", href: "/metodologi", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF6EF]">
      
      {/* Sidebar Desktop (260px) */}
      <aside className="hidden lg:flex w-64 flex-col justify-between p-6 bg-white border-r border-[#E2D7C3] shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#F2A65A] to-[#D98238] flex items-center justify-center text-white font-bold shadow-md shadow-[#F2A65A]/20 transition-transform group-hover:scale-105">
              O
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold tracking-tight text-[#1F2A37]">
                oranova<span className="text-[#F2A65A]">.</span>
              </span>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-[#2F5D3A] -mt-1">
                Portal ESG Ritel
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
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

        {/* Bottom Promo & Order Button */}
        <div className="space-y-3 pt-6 border-t border-[#E2D7C3]">
          <div className="bg-[#FAF6EF] p-3.5 rounded-2xl border border-[#E2D7C3] space-y-1.5">
            <p className="text-[11px] font-semibold text-[#1F2A37] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#F2A65A]" /> Punya gerai baru?
            </p>
            <p className="text-[10px] text-[#5B6B7A] leading-relaxed">
              Daftarkan cabang MartKita berikutnya untuk ekspansi Scope 3.
            </p>
          </div>

          <Link
            href="/ritel/pesanan"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#D98238] hover:bg-[#9A4F14] text-white font-semibold text-xs shadow-sm transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Pesan Kantong</span>
          </Link>

          <Link
            href="/"
            className="flex items-center justify-center gap-1 text-[11px] font-medium text-[#5B6B7A] hover:text-[#1F2A37] py-1"
          >
            <ArrowLeft className="w-3 h-3" /> Kembali ke Landing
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
            Ritel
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
            const isActive = pathname === item.href;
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
        
        {/* Top Bar Navigation */}
        <header className="bg-white/80 backdrop-blur-md border-b border-[#E2D7C3] px-4 sm:px-8 py-3.5 sticky top-0 z-30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-[11px] text-[#5B6B7A]">Halo,</p>
              <h2 className="text-base font-semibold text-[#1F2A37]">
                Tim Keberlanjutan MartKita
              </h2>
            </div>
            <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full font-semibold hidden sm:inline-block">
              Skenario pilot · Jan–Jun 2027
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            {/* Filter Periode Segmented Control */}
            <div className="inline-flex p-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs">
              <button
                onClick={() => setPeriode("bulanan")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "bulanan" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Bulanan
              </button>
              <button
                onClick={() => setPeriode("kuartalan")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "kuartalan" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Kuartalan
              </button>
              <button
                onClick={() => setPeriode("tahunan")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "tahunan" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Tahunan
              </button>
            </div>

            {/* Notification Bell with Badge */}
            <div className="relative">
              <button className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-[#5B6B7A] transition-colors">
                <Bell className="w-4 h-4" />
              </button>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D98238] text-white text-[9px] font-bold flex items-center justify-center ring-2 ring-white">
                2
              </span>
            </div>

            {/* Client Profile Avatar */}
            <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center text-xs font-bold shadow-sm">
              MK
            </div>
          </div>
        </header>

        {/* Page Content Body */}
        <main className="flex-1 p-4 sm:p-8">
          {children}
        </main>

        {/* Bottom Disclaimer Footer */}
        <footer className="px-4 sm:px-8 py-4 border-t border-[#E2D7C3] text-center text-xs text-[#5B6B7A] bg-white">
          Seluruh data di dashboard ini adalah data simulasi percontohan 5 gerai MartKita untuk keperluan kompetisi NYBPC Accountant 2027.
        </footer>

      </div>

    </div>
  );
}
