"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Layers,
  GitFork,
  Calculator,
  TrendingUp,
  PieChart,
  BookOpen,
  ArrowLeft,
  Menu,
  X,
  Sparkles,
  Bell,
  Plus,
  ShieldCheck
} from "lucide-react";

export default function InternalLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [periode, setPeriode] = useState<"h1" | "q2" | "juni">("juni");

  const navigation = [
    { name: "Ringkasan Internal", href: "/internal", icon: Layers, exact: true },
    { name: "Ledger Ketertelusuran", href: "/internal/ledger", icon: GitFork },
    { name: "Kalkulator HPP ABC", href: "/internal/hpp", icon: Calculator },
    { name: "Simulasi BEP", href: "/internal/bep", icon: TrendingUp },
    { name: "Akuntansi ECA", href: "/internal/eca", icon: PieChart },
    { name: "Metodologi & Standar", href: "/metodologi", icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#FAF6EF]">
      {/* Sidebar Desktop (260px) */}
      <aside className="hidden lg:flex w-64 flex-col justify-between p-6 bg-white border-r border-[#E2D7C3] shrink-0 sticky top-0 h-screen overflow-y-auto">
        <div className="space-y-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[#2F5D3A] to-[#1F3D26] flex items-center justify-center text-white font-bold shadow-md shadow-[#2F5D3A]/20 transition-transform group-hover:scale-105">
              OA
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-bold tracking-tight text-[#1F2A37]">
                oranova<span className="text-[#F2A65A]">.</span>
              </span>
              <span className="text-[9px] uppercase tracking-wider font-semibold text-[#2F5D3A] -mt-1">
                Internal Audit & HPP
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5 pt-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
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

        {/* Bottom Production Status & CTA Button */}
        <div className="space-y-3 pt-6 border-t border-[#E2D7C3]">
          <div className="bg-[#FAF6EF] p-3.5 rounded-2xl border border-[#E2D7C3] space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#1F2A37]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2F5D3A]" /> Audit Model
              </span>
              <span className="text-[10px] bg-[#2F5D3A]/10 text-[#2F5D3A] font-bold px-1.5 py-0.5 rounded">
                NYBPC 2027
              </span>
            </div>
            <div className="text-xs font-bold text-[#1F2A37]">
              HPP Riil: Rp 534 / kantong
            </div>
            <p className="text-[10px] text-[#5B6B7A] leading-relaxed">
              Titik impas (BEP): 55.302 kantong/bln.
            </p>
          </div>

          <Link
            href="/internal/hpp"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#2F5D3A] hover:bg-[#264A2F] text-white font-semibold text-xs shadow-sm transition-all"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulasi HPP ABC</span>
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
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2F5D3A] to-[#1F3D26] flex items-center justify-center text-white font-bold text-sm">
            OA
          </div>
          <span className="font-sans text-lg font-bold text-[#1F2A37]">
            oranova<span className="text-[#F2A65A]">.</span>
          </span>
          <span className="text-[10px] bg-[#2F5D3A]/10 text-[#2F5D3A] font-semibold px-2 py-0.5 rounded-full ml-1">
            Internal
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
            const isActive = item.exact ? pathname === item.href : pathname.startsWith(item.href);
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
                Tim Akuntansi Manajemen & Mutu
              </h2>
            </div>
            <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2.5 py-0.5 rounded-full font-semibold hidden sm:inline-block">
              Simulasi Pilot · H1 2027
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="inline-flex p-1 rounded-full bg-neutral-100 border border-neutral-200 text-xs">
              <button
                onClick={() => setPeriode("h1")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "h1" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                H1 2027
              </button>
              <button
                onClick={() => setPeriode("q2")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "q2" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Q2 2027
              </button>
              <button
                onClick={() => setPeriode("juni")}
                className={`px-3 py-1 rounded-full font-medium transition-all ${
                  periode === "juni" ? "bg-white text-[#1F2A37] shadow-sm font-semibold" : "text-[#5B6B7A]"
                }`}
              >
                Bulan Juni
              </button>
            </div>

            <button className="p-2 text-[#5B6B7A] hover:text-[#1F2A37] bg-white rounded-full border border-neutral-200 shadow-sm relative">
              <Bell className="w-4 h-4" />
              <span className="w-2 h-2 rounded-full bg-[#D98238] absolute top-1 right-1" />
            </button>

            <div className="w-8 h-8 rounded-full bg-[#2F5D3A] text-white flex items-center justify-center font-bold text-xs shadow-sm">
              OA
            </div>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-6 sm:p-8 lg:p-10 space-y-8 max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
}
