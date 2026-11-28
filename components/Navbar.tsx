"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, Sparkles, ShieldCheck } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Lacak Kantong", href: "/lacak" },
  { label: "Dampak ESG", href: "/ritel" },
  { label: "Portal UMKM", href: "/umkm" },
  { label: "Internal & HPP", href: "/internal" },
  { label: "Metodologi", href: "/metodologi" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Brand Wordmark outside the pill */}
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0 py-1"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2F5D3A] to-[#8FB58A] flex items-center justify-center text-white shadow-md shadow-[#2F5D3A]/20 group-hover:scale-105 transition-transform">
              <SparkleIcon className="w-4 h-4 text-[#F2A65A]" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-lg tracking-tight text-[#1F2A37] leading-none">
                oranova
              </span>
              <span className="text-[10px] tracking-wider text-[#8FB58A] font-medium uppercase mt-0.5">
                Bioplastik Kulit Jeruk
              </span>
            </div>
          </Link>

          {/* Center: Floating Pill Navigation (~640px max width) */}
          <nav
            aria-label="Main Navigation"
            className={`hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-white/80 backdrop-blur-xl border border-white/90 shadow-[0_12px_36px_rgba(47,93,58,0.12)]"
                : "bg-white/60 backdrop-blur-md border border-white/70 shadow-[0_8px_24px_rgba(47,93,58,0.06)]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-[#2F5D3A] text-white shadow-sm font-semibold"
                      : "text-[#5B6B7A] hover:text-[#1F2A37] hover:bg-white/50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Masuk CTA Button outside the pill */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <Link
              href="/masuk"
              className="btn-primary text-xs py-2 px-4 shadow-md"
            >
              <span>Masuk Portal</span>
              <span className="btn-primary-arrow">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </Link>
          </div>

          {/* Mobile: Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/masuk"
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#2F5D3A] text-white shadow-sm"
            >
              Masuk
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full bg-white/70 backdrop-blur-md border border-white text-[#1F2A37] shadow-sm"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Panel */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden bg-slate-900/20 backdrop-blur-sm animate-fade-in">
          <div className="fixed top-16 left-4 right-4 p-5 glass-card shadow-2xl rounded-3xl border border-white/80 space-y-3 animate-fade-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200/60">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#8FB58A]">
                Navigasi Oranova
              </span>
              <span className="text-[11px] text-[#5B6B7A] font-mono">
                NYBPC 2027
              </span>
            </div>

            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm transition-all ${
                      isActive
                        ? "bg-[#2F5D3A] text-white font-medium"
                        : "text-[#1F2A37] hover:bg-white/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  </Link>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-200/60">
              <Link
                href="/masuk"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full justify-center text-xs py-2.5"
              >
                <span>Masuk ke Konsol (Ritel / UMKM / Internal)</span>
                <span className="btn-primary-arrow">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
