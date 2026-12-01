import React from "react";
import Link from "next/link";
import { Building2, Store, Scale, ArrowRight, Factory, Recycle, FileSpreadsheet, ShoppingBag, BarChart3 } from "lucide-react";
import { SparkleIcon } from "@/components/DecorativeHills";
import { OranovaLogo } from "@/components/OranovaLogo";

export default function MasukPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between p-4 sm:p-8 relative">
      {/* Top Header */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between pb-6">
        <Link href="/" className="hover:opacity-90 transition-opacity">
          <OranovaLogo subtitle="Sustainability Accounting Ledger" size="lg" />
        </Link>
        <Link
          href="/"
          className="btn-ghost !py-2 !px-4 !text-xs"
        >
          ← Kembali ke Landing Page
        </Link>
      </div>

      {/* Main Role Selection Cards */}
      <div className="max-w-6xl mx-auto w-full my-auto py-8">
        <div className="text-center mb-10">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Mode Demo MVP · Bebas Kata Sandi</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Pilih Peran <span className="font-semibold text-[#2F5D3A]">Pengguna</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B7A] max-w-xl mx-auto">
            Seluruh portal terhubung ke satu rantai ketertelusuran <strong>Oranova Sustainability Accounting Ledger</strong>. Pilih peran atau jenis pemasok untuk menguji alur kerja.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 1. Dashboard Ritel B2B (3 Persona: Pengadaan, Keberlanjutan, Keuangan) */}
          <div className="glass-card p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#2F5D3A] text-white flex items-center justify-center shadow-md">
                  <Building2 className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                  Klien B2B Ritel
                </span>
              </div>

              <h3 className="text-xl font-medium text-[#1F2A37]">
                Dashboard Klien Ritel
              </h3>
              <p className="text-xs font-semibold text-[#F2A65A] mt-0.5 mb-3">
                MartKita Group (Minimarket &amp; Super)
              </p>
              <p className="text-xs text-[#5B6B7A] leading-relaxed mb-5">
                Pilih persona divisi untuk langsung menuju halaman utama sesuai tanggung jawab kerja:
              </p>

              <div className="space-y-2.5">
                <Link
                  href="/ritel?peran=keberlanjutan"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <BarChart3 className="w-4 h-4 text-[#2F5D3A]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Kepala Divisi Keberlanjutan</div>
                      <div className="text-[10px] text-[#5B6B7A]">Ringkasan Dampak &amp; Target 2027</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/ritel/pesanan?peran=pengadaan"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-[#D98238]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Manajer Pengadaan</div>
                      <div className="text-[10px] text-[#5B6B7A]">Pesanan, Harga Berjenjang &amp; Cetak Logo</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/ritel/ekspor?peran=keuangan"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <FileSpreadsheet className="w-4 h-4 text-[#2F5D3A]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Direktur Keuangan</div>
                      <div className="text-[10px] text-[#5B6B7A]">Ekspor Data Audit PSPK 1 &amp; PSPK 2</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* 2. Portal Pemasok (3 Jenis: UMKM, Industri Olahan Buah, Bank Sampah) */}
          <div className="glass-card p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#F2A65A] text-white flex items-center justify-center shadow-md">
                  <Store className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                  Pemasok Limbah
                </span>
              </div>

              <h3 className="text-xl font-medium text-[#1F2A37]">
                Portal Pemasok
              </h3>
              <p className="text-xs font-semibold text-[#2F5D3A] mt-0.5 mb-3">
                Pencatatan Insentif Waktu Nyata
              </p>
              <p className="text-xs text-[#5B6B7A] leading-relaxed mb-5">
                Pilih jenis pemasok kulit jeruk untuk menyesuaikan formulir timbangan, volume, &amp; pembagian insentif:
              </p>

              <div className="space-y-2.5">
                <Link
                  href="/pemasok?jenis=umkm"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <Store className="w-4 h-4 text-[#D98238]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">UMKM Minuman Jeruk</div>
                      <div className="text-[10px] text-[#5B6B7A]">Es Jeruk Bu Sari · Setoran harian</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/pemasok?jenis=industri"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <Factory className="w-4 h-4 text-[#2F5D3A]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Industri Olahan Buah</div>
                      <div className="text-[10px] text-[#5B6B7A]">PT Sari Buah Nusantara · Ratusan kg + Surat Jalan</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/pemasok?jenis=bank_sampah"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <Recycle className="w-4 h-4 text-[#2F5D3A]" />
                    <div>
                      <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Bank Sampah Lokal</div>
                      <div className="text-[10px] text-[#5B6B7A]">Bank Sampah Berseri · Bagi hasil nasabah</div>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* 3. Oranova Ledger: Panel Akuntansi */}
          <div className="glass-card p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#1F2A37] text-white flex items-center justify-center shadow-md">
                  <Scale className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                  Keuangan &amp; Audit
                </span>
              </div>

              <h3 className="text-xl font-medium text-[#1F2A37]">
                Oranova Ledger: Panel Akuntansi
              </h3>
              <p className="text-xs font-semibold text-[#F2A65A] mt-0.5 mb-3">
                Panel Internal &amp; Verifikasi Juri
              </p>
              <p className="text-xs text-[#5B6B7A] leading-relaxed mb-5">
                Pilih peran pengawasan internal untuk melihat Ledger, HPP ABC, BEP, dan ECA:
              </p>

              <div className="space-y-2.5">
                <Link
                  href="/internal/hpp?akun=manajemen"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div>
                    <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Tim Manajemen &amp; Akuntansi</div>
                    <div className="text-[10px] text-[#5B6B7A]">Kalkulator HPP ABC, BEP &amp; Pendapatan Ampas</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/internal/ledger?akun=auditor"
                  className="flex items-center justify-between p-3 rounded-2xl bg-white/80 hover:bg-white border border-white/90 text-xs transition-all group shadow-sm"
                >
                  <div>
                    <div className="font-semibold text-[#1F2A37] group-hover:text-[#2F5D3A]">Auditor &amp; Juri IAI</div>
                    <div className="text-[10px] text-[#5B6B7A]">Audit Ledger 3 Tingkat &amp; Akuntansi ECA</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B6B7A] group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-6xl mx-auto w-full text-center pt-8 border-t border-white/60 text-xs text-[#5B6B7A]">
        Oranova Sustainability Accounting Ledger · Dibuat untuk NYBPC Accountant 2027 · Seluruh data adalah data simulasi percontohan
      </div>
    </div>
  );
}
