"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { OranovaLogo } from "./OranovaLogo";

interface NavItem {
  label: string;
  sectionId: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Beranda", sectionId: "beranda", href: "/#beranda" },
  { label: "Produk", sectionId: "produk", href: "/#produk" },
  { label: "Alur", sectionId: "cara-kerja", href: "/#cara-kerja" },
  { label: "Kalkulator", sectionId: "kalkulator-emisi", href: "/#kalkulator-emisi" },
  { label: "Lacak", sectionId: "lacak", href: "/#lacak" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("beranda");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      if (pathname !== "/") return;

      const sections = NAV_ITEMS.map((item) => item.sectionId);
      let current = "beranda";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, item: NavItem) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      e.preventDefault();
      setActiveSection(item.sectionId);
      if (item.sectionId === "beranda") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const el = document.getElementById(item.sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    } else {
      e.preventDefault();
      router.push(item.href);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-3 sm:py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Left: Brand Wordmark outside the pill */}
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
            className="flex items-center group shrink-0 py-1 hover:opacity-90 transition-opacity"
          >
            <OranovaLogo subtitle="Sustainability Accounting Ledger" size="md" />
          </Link>

          {/* Center: Floating Pill Navigation */}
          <nav
            aria-label="Main Navigation"
            className={`hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-300 ${
              scrolled
                ? "bg-white/85 backdrop-blur-xl border border-white/95 shadow-[0_12px_36px_rgba(47,93,58,0.12)]"
                : "bg-white/65 backdrop-blur-md border border-white/75 shadow-[0_8px_24px_rgba(47,93,58,0.06)]"
            }`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === "/" && activeSection === item.sectionId;

              return (
                <a
                  key={item.sectionId}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-[#2F5D3A] text-white shadow-sm font-semibold"
                      : "text-[#5B6B7A] hover:text-[#1F2A37] hover:bg-white/50"
                  }`}
                >
                  {item.label}
                </a>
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
                const isActive = pathname === "/" && activeSection === item.sectionId;

                return (
                  <a
                    key={item.sectionId}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`flex items-center justify-between px-4 py-2.5 rounded-2xl text-sm transition-all ${
                      isActive
                        ? "bg-[#2F5D3A] text-white font-medium"
                        : "text-[#1F2A37] hover:bg-white/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  </a>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-200/60">
              <Link
                href="/masuk"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary w-full justify-center text-xs py-2.5"
              >
                <span>Masuk ke Konsol (Ritel / Pemasok / Akuntansi)</span>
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
