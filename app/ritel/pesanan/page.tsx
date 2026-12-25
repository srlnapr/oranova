"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Filter, ShoppingBag, ArrowRight, ExternalLink, Download, FileText, Tag, Sparkles, CheckCircle2 } from "lucide-react";
import { PESANAN_LIST, Pesanan } from "@/lib/data/pesanan";
import { TIER_HARGA_B2B, HARGA } from "@/lib/constants";
import { formatNumber, formatRupiah } from "@/lib/utils";

export function PesananListPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCabang, setSelectedCabang] = useState("Semua");
  const [orderVolume, setOrderVolume] = useState(50000);
  const [cetakLogo, setCetakLogo] = useState(true);
  const [namaLogo, setNamaLogo] = useState("MartKita");

  const activeTier =
    TIER_HARGA_B2B.find((t) => orderVolume >= t.minUnit && orderVolume <= t.maxUnit) || TIER_HARGA_B2B[0];
  const hargaSatuan = activeTier.hargaPerUnit + (cetakLogo ? HARGA.cetakLogoPerKantong : 0);
  const totalEstimasiPesanan = orderVolume * hargaSatuan;

  const filteredOrders = PESANAN_LIST.filter((p) => {
    const matchSearch = p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.cabangNama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.batchIds.some((b) => b.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchCabang = selectedCabang === "Semua" || p.cabangNama.includes(selectedCabang);
    return matchSearch && matchCabang;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">

      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-[#1F2A37]">Riwayat Pesanan &amp; Kontrak B2B Ritel</h1>
            <span className="text-[11px] font-mono font-semibold bg-[#2F5D3A]/10 text-[#2F5D3A] px-2.5 py-0.5 rounded-full">
              Klien Tier 2 (Regional · kontrak jaringan 50rb+/bulan)
            </span>
          </div>
          <p className="text-xs text-[#5B6B7A] mt-0.5">
            Daftar delivery order kantong bioplastik MartKita Group beserta harga berjenjang &amp; opsi co-branding cetak logo tinta kedelai
          </p>
        </div>
        <Link
          href="/ritel/sertifikat"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold hover:bg-[#264A2F] transition-colors shadow-sm"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Lihat Semua Sertifikat</span>
        </Link>
      </div>

      {/* Tier Harga Berjenjang & Simulasi Cetak Logo (Co-Branding Tinta Kedelai) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tabel Tier Harga */}
        <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-[#E2D7C3] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#1F2A37] flex items-center gap-2">
              <Tag className="w-4 h-4 text-[#D98238]" /> Harga Berjenjang Kontrak B2B
            </h2>
            <span className="text-[10px] font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-2 py-0.5 rounded-full font-semibold">
              Volume per Bulan
            </span>
          </div>
          <div className="space-y-2.5">
            {TIER_HARGA_B2B.map((t) => {
              const isActive = t.tier === activeTier.tier;
              return (
                <div
                  key={t.tier}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs transition-all ${isActive
                    ? "bg-[#2F5D3A]/5 border-[#2F5D3A] shadow-sm"
                    : "bg-[#FAF6EF]/60 border-[#E2D7C3]"
                    }`}
                >
                  <div>
                    <div className="font-bold text-[#1F2A37] flex items-center gap-1.5">
                      {t.tier}
                      {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5D3A]" />}
                    </div>
                    <div className="text-[11px] text-[#5B6B7A] font-mono">{t.rentang}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-sm text-[#2F5D3A]">Rp{t.hargaPerUnit}/pcs</div>
                    <div className="text-[10px] text-[#D98238] font-semibold">{t.diskon}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Simulasi Pesanan & Mockup Cetak Logo */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#E2D7C3] shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          <div className="sm:col-span-7 space-y-4">
            <h2 className="text-sm font-bold text-[#1F2A37] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#F2A65A]" /> Simulasi Pesanan &amp; Cetak Logo Tinta Kedelai
            </h2>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="text-[#5B6B7A]">Volume Pesanan:</span>
                <span className="font-mono font-bold text-[#1F2A37]">{formatNumber(orderVolume)} pcs</span>
              </div>
              <input
                type="range"
                min="10000"
                max="300000"
                step="10000"
                value={orderVolume}
                onChange={(e) => setOrderVolume(Number(e.target.value))}
                className="w-full accent-[#2F5D3A] h-2 bg-neutral-200 rounded-lg cursor-pointer"
              />
            </div>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] text-xs cursor-pointer">
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={cetakLogo}
                  onChange={(e) => setCetakLogo(e.target.checked)}
                  className="accent-[#2F5D3A] w-4 h-4"
                />
                <span className="font-semibold text-[#1F2A37]">Cetak Logo Ritel (Tinta Kedelai)</span>
              </div>
              <span className="font-mono text-[#D98238] font-semibold">+Rp{HARGA.cetakLogoPerKantong}/pcs</span>
            </label>

            {cetakLogo && (
              <input
                type="text"
                value={namaLogo}
                onChange={(e) => setNamaLogo(e.target.value)}
                placeholder="Nama/Logo Ritel..."
                className="w-full px-3.5 py-2 rounded-xl border border-[#E2D7C3] bg-[#FAF6EF]/50 text-xs font-semibold text-[#1F2A37]"
              />
            )}

            <div className="pt-2 border-t border-[#FAF6EF] flex items-center justify-between text-xs">
              <span className="text-[#5B6B7A]">Estimasi Total ({formatRupiah(hargaSatuan)}/pcs):</span>
              <span className="font-mono font-bold text-base text-[#2F5D3A]">{formatRupiah(totalEstimasiPesanan)}</span>
            </div>
          </div>

          {/* Preview Mockup Kantong dengan Logo Klien */}
          <div className="sm:col-span-5 bg-[#FAF6EF] p-4 rounded-2xl border border-[#E2D7C3] flex flex-col items-center justify-center text-center space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-wider text-[#5B6B7A]">Preview Kantong Co-Branding</div>
            <div className="w-32 h-40 rounded-2xl bg-gradient-to-b from-[#F9C082] to-[#F2A65A] border-2 border-[#D98238]/30 shadow-md flex flex-col items-center justify-between p-3 relative">
              <div className="w-12 h-3 rounded-full border-2 border-[#D98238]/50 -mt-1 bg-[#FAF6EF]" />
              <div className="text-center space-y-1">
                {cetakLogo ? (
                  <div className="px-2.5 py-1 rounded-lg bg-white/90 text-[#2F5D3A] font-bold text-xs shadow-sm border border-[#2F5D3A]/20">
                    {namaLogo || "MartKita"}
                  </div>
                ) : (
                  <div className="text-[11px] font-semibold text-white/90">Oranova Polos</div>
                )}
                <div className="text-[8px] font-mono text-[#1F2A37]/80">Bioplastik Kulit Jeruk</div>
              </div>
              <div className="w-full bg-white/80 rounded px-1.5 py-0.5 text-[7px] font-mono text-[#1F2A37]">
                QR: BCH-2027-011
              </div>
            </div>
            <span className="text-[10px] text-[#2F5D3A] font-medium">Tinta Kedelai Bebas Toksin</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-3xl border border-[#E2D7C3] shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8292A1]" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari ID pesanan, cabang, atau batch..."
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-xs text-[#1F2A37] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#5B6B7A]" />
          <span className="text-xs text-[#5B6B7A]">Cabang:</span>
          <select
            value={selectedCabang}
            onChange={(e) => setSelectedCabang(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#E2D7C3] bg-[#FAF6EF] text-xs font-semibold text-[#1F2A37] focus:outline-none"
          >
            <option value="Semua">Semua Gerai (5 Cabang)</option>
            <option value="Sudirman">Purwokerto Sudirman</option>
            <option value="Karangwangkal">Karangwangkal</option>
            <option value="Sokaraja">Sokaraja</option>
            <option value="Ajibarang">Ajibarang</option>
            <option value="Banyumas">Banyumas</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-[#E2D7C3] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#E2D7C3] bg-[#FAF6EF]/60 text-[#5B6B7A]">
                <th className="py-3.5 px-4 font-semibold">ID Pesanan</th>
                <th className="py-3.5 px-4 font-semibold">Tanggal</th>
                <th className="py-3.5 px-4 font-semibold">Cabang MartKita</th>
                <th className="py-3.5 px-4 font-semibold">Unit Kantong</th>
                <th className="py-3.5 px-4 font-semibold">Total Nilai</th>
                <th className="py-3.5 px-4 font-semibold">HDPE Tergantikan</th>
                <th className="py-3.5 px-4 font-semibold">Net CO2e Dihindari</th>
                <th className="py-3.5 px-4 font-semibold">ID Batch Asal</th>
                <th className="py-3.5 px-4 font-semibold">Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {filteredOrders.map((p) => (
                <tr key={p.id} className="hover:bg-[#FAF6EF]/40 transition-colors">
                  <td className="py-4 px-4 font-mono font-bold text-[#1F2A37]">{p.id}</td>
                  <td className="py-4 px-4 text-[#5B6B7A]">{p.tanggal}</td>
                  <td className="py-4 px-4 font-medium text-[#1F2A37]">{p.cabangNama}</td>
                  <td className="py-4 px-4 font-mono tabular-nums font-semibold">{formatNumber(p.unit)}</td>
                  <td className="py-4 px-4 font-mono">{formatRupiah(p.totalNilai)}</td>
                  <td className="py-4 px-4 font-mono">{formatNumber(p.hdpeTergantikanKg, 1)} kg</td>
                  <td className="py-4 px-4 font-mono text-[#2F5D3A] font-bold">{formatNumber(p.co2eDihindariKg)} kg</td>
                  <td className="py-4 px-4 font-mono text-[#D98238]">
                    {p.batchIds.map((b) => (
                      <Link key={b} href={`/lacak/${b}`} className="hover:underline mr-1 block">
                        {b}
                      </Link>
                    ))}
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#2F5D3A]/10 text-[#2F5D3A]">
                      {p.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-right space-x-2">
                    <Link
                      href={`/ritel/pesanan/${p.id}`}
                      className="font-semibold text-[#D98238] hover:underline"
                    >
                      Rincian
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default PesananListPage;
