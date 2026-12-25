"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Scale, Camera, CheckCircle2, Sparkles, ShieldCheck, ArrowRight, FileText, Users, Wallet } from "lucide-react";
import { JenisPemasok } from "@/lib/data/umkm";
import { EF, HARGA, PRODUKSI_BATCH } from "@/lib/constants";

function SetorFormContent() {
  const searchParams = useSearchParams();
  const initialJenis = (searchParams.get("jenis") as JenisPemasok) || "umkm";

  const [jenis, setJenis] = useState<JenisPemasok>(initialJenis);
  const [beratKg, setBeratKg] = useState<number>(initialJenis === "industri" ? 350 : initialJenis === "bank_sampah" ? 65 : 20);
  const [jumlahNasabah, setJumlahNasabah] = useState<number>(18);
  const [nomorSuratJalan, setNomorSuratJalan] = useState<string>("SJ-SBN-2027-088");
  const [jenisJeruk, setJenisJeruk] = useState<string>("Jeruk Peras Siem (Banyumas)");
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [saldoSaatIni, setSaldoSaatIni] = useState<number>(initialJenis === "industri" ? 710000 : initialJenis === "bank_sampah" ? 162500 : 75000);

  const tarifPerKg = HARGA.kulitPerKg;
  const estimasiInsentif = beratKg * tarifPerKg;
  const insentifPerNasabah = jenis === "bank_sampah" && jumlahNasabah > 0 ? Math.round(estimasiInsentif / jumlahNasabah) : 0;
  const estimasiKantong = Math.round(beratKg * (PRODUKSI_BATCH.outputTeoretis / PRODUKSI_BATCH.kulitBasahKg));
  const estimasiCo2eTerhindar = (beratKg * EF.metanaTpaBiogenik).toFixed(1);

  const handleJenisChange = (newJenis: JenisPemasok) => {
    setJenis(newJenis);
    if (newJenis === "industri") {
      setBeratKg(350);
      setSaldoSaatIni(710000);
    } else if (newJenis === "bank_sampah") {
      setBeratKg(65);
      setSaldoSaatIni(162500);
    } else {
      setBeratKg(20);
      setSaldoSaatIni(75000);
    }
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaldoSaatIni((prev) => prev + estimasiInsentif);
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header + Live Real-Time Balance */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
            Pencatatan Insentif Waktu Nyata · Data Simulasi
          </span>
          <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
            Catat Setoran Limbah Kulit Jeruk
          </h1>
          <p className="text-sm text-[#5B6B7A] mt-0.5">
            Saldo insentif otomatis bertambah seketika di Oranova Ledger saat setoran tercatat.
          </p>
        </div>

        <div className="bg-white rounded-2xl px-5 py-3 border border-[#E2D7C3] shadow-sm flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center">
            <Wallet className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#5B6B7A] font-semibold">Saldo Aktif (Waktu Nyata)</div>
            <div className="text-lg font-bold text-[#2F5D3A] font-mono">
              Rp {saldoSaatIni.toLocaleString("id-ID")}
            </div>
          </div>
        </div>
      </div>

      {/* Jenis Pemasok Selector */}
      <div className="bg-white p-4 rounded-3xl border border-[#E2D7C3] shadow-sm flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[#5B6B7A] mr-2">Jenis Pemasok:</span>
        {[
          { key: "umkm", label: "UMKM Minuman Jeruk" },
          { key: "industri", label: "Industri Olahan Buah" },
          { key: "bank_sampah", label: "Bank Sampah Lokal" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => handleJenisChange(item.key as JenisPemasok)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
              jenis === item.key
                ? "bg-[#2F5D3A] text-white shadow-sm"
                : "bg-[#FAF6EF] text-[#5B6B7A] hover:text-[#1F2A37]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {submitted ? (
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E2D7C3] shadow-sm text-center max-w-2xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#2F5D3A]/10 text-[#2F5D3A] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <span className="text-xs font-mono text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-semibold">
              ID Setoran: STR-2027-0305 · Saldo Diperbarui
            </span>
            <h2 className="text-2xl font-bold text-[#1F2A37] mt-3">
              Setoran Berhasil Dicatat &amp; Saldo Bertambah!
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6B7A] mt-1">
              Insentif sebesar <strong>+Rp {estimasiInsentif.toLocaleString("id-ID")}</strong> langsung masuk ke saldo akun Anda.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] text-left text-xs space-y-2.5">
            <div className="flex justify-between">
              <span className="text-[#5B6B7A]">Jenis Pemasok:</span>
              <span className="font-semibold text-[#1F2A37] uppercase">{jenis.replace("_", " ")}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#5B6B7A]">Bobot Setoran:</span>
              <span className="font-bold text-[#1F2A37] font-mono">{beratKg} kg</span>
            </div>
            {jenis === "bank_sampah" && (
              <div className="flex justify-between">
                <span className="text-[#5B6B7A]">Alokasi Nasabah ({jumlahNasabah} orang):</span>
                <span className="font-bold text-[#2F5D3A] font-mono">Rp {insentifPerNasabah.toLocaleString("id-ID")} / nasabah</span>
              </div>
            )}
            {jenis === "industri" && (
              <div className="flex justify-between">
                <span className="text-[#5B6B7A]">Surat Jalan Pabrik:</span>
                <span className="font-mono font-semibold text-[#1F2A37]">{nomorSuratJalan}</span>
              </div>
            )}
            <div className="flex justify-between pt-2 border-t border-[#E2D7C3]">
              <span className="text-[#5B6B7A]">Saldo Baru (Waktu Nyata):</span>
              <span className="font-bold text-[#2F5D3A] font-mono text-sm">Rp {saldoSaatIni.toLocaleString("id-ID")}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Link href="/pemasok" className="px-6 py-3 rounded-full bg-[#2F5D3A] text-white text-xs font-semibold">
              Kembali ke Dashboard Pemasok
            </Link>
            <button onClick={() => setSubmitted(false)} className="px-6 py-3 rounded-full bg-[#FAF6EF] border border-[#E2D7C3] text-[#1F2A37] text-xs font-semibold">
              Catat Setoran Lain
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#1F2A37] flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-[#2F5D3A]" />
                  {jenis === "industri" ? "Volume Limbah Kulit Skala Industri (kg)" : "Perkiraan Berat Kulit Jeruk (kg)"}
                </span>
                <span className="text-xl font-mono font-bold text-[#2F5D3A] bg-[#FAF6EF] px-3 py-1 rounded-xl border border-[#E2D7C3]">
                  {beratKg} kg
                </span>
              </label>
              <input
                type="range"
                min={jenis === "industri" ? 100 : 5}
                max={jenis === "industri" ? 2000 : 150}
                step={jenis === "industri" ? 25 : 5}
                value={beratKg}
                onChange={(e) => setBeratKg(Number(e.target.value))}
                className="w-full accent-[#2F5D3A] cursor-pointer h-2 bg-neutral-200 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-[#5B6B7A] font-mono">
                <span>{jenis === "industri" ? "100 kg" : "5 kg"}</span>
                <span>{jenis === "industri" ? "1.000 kg" : "75 kg"}</span>
                <span>{jenis === "industri" ? "2.000 kg" : "150 kg"}</span>
              </div>
            </div>

            {/* Bank Sampah Specific: Jumlah Nasabah Penyetor */}
            {jenis === "bank_sampah" && (
              <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] space-y-2">
                <label className="text-xs font-bold text-[#1F2A37] flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-[#2F5D3A]" /> Jumlah Nasabah Penyetor (Bank Sampah)
                </label>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={jumlahNasabah}
                  onChange={(e) => setJumlahNasabah(Math.max(1, Number(e.target.value)))}
                  className="w-full p-2.5 bg-white border border-[#E2D7C3] rounded-xl text-xs font-mono font-semibold text-[#1F2A37]"
                />
                <p className="text-[11px] text-[#2F5D3A]">
                  Estimasi bagi hasil per nasabah: <strong>Rp {insentifPerNasabah.toLocaleString("id-ID")}</strong> / nasabah
                </p>
              </div>
            )}

            {/* Industri Specific: Jadwal Rutin & Surat Jalan */}
            {jenis === "industri" && (
              <div className="p-4 rounded-2xl bg-[#FAF6EF] border border-[#E2D7C3] space-y-3">
                <label className="text-xs font-bold text-[#1F2A37] flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-[#2F5D3A]" /> Nomor &amp; Unggah Surat Jalan Pabrik
                </label>
                <input
                  type="text"
                  value={nomorSuratJalan}
                  onChange={(e) => setNomorSuratJalan(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#E2D7C3] rounded-xl text-xs font-mono font-semibold text-[#1F2A37]"
                />
                <div className="p-3 border border-dashed border-[#2F5D3A]/40 rounded-xl bg-white text-xs text-[#2F5D3A] flex items-center justify-between">
                  <span>surat_jalan_saribuah_minggu2.pdf</span>
                  <span className="text-[10px] font-semibold bg-[#2F5D3A]/10 px-2 py-0.5 rounded">Terlampir</span>
                </div>
              </div>
            )}

            {/* Jenis Jeruk */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1F2A37] block">Varietas Kulit Jeruk</label>
              <select
                value={jenisJeruk}
                onChange={(e) => setJenisJeruk(e.target.value)}
                className="w-full p-3 bg-[#FAF6EF]/60 border border-[#E2D7C3] rounded-xl text-xs font-medium text-[#1F2A37]"
              >
                <option value="Jeruk Peras Siem (Banyumas)">Jeruk Peras Siem (Pektin Tinggi)</option>
                <option value="Jeruk Manis Pontianak / Medan">Jeruk Manis Pontianak / Medan</option>
                <option value="Campuran Sitrus Olahan">Campuran Sitrus Olahan (Nipis / Lemon)</option>
              </select>
            </div>

            {/* Foto Bukti */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#1F2A37] block">Foto Wadah / Timbangan</label>
              <div className="p-4 border-2 border-dashed border-[#E2D7C3] rounded-xl bg-[#FAF6EF]/50 flex items-center justify-between text-xs text-[#5B6B7A]">
                <span className="flex items-center gap-2"><Camera className="w-4 h-4 text-[#2F5D3A]" /> bukti_timbang_pemasok.jpg</span>
                <span className="text-[#2F5D3A] font-semibold">Terverifikasi</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#2F5D3A] hover:bg-[#264A2F] text-white font-semibold text-xs shadow-md flex items-center justify-center gap-2 transition-colors"
            >
              <span>Konfirmasi Setoran &amp; Tambah Saldo (+Rp {estimasiInsentif.toLocaleString("id-ID")})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Right Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
                <Sparkles className="w-4 h-4 text-[#D98238]" /> Kalkulasi Insentif Waktu Nyata
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between py-1.5 border-b border-[#FAF6EF]">
                  <span className="text-[#5B6B7A]">Tarif ({jenis.replace("_", " ")}):</span>
                  <span className="font-mono font-medium">Rp {tarifPerKg} / kg</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-[#FAF6EF]">
                  <span className="text-[#5B6B7A]">Bobot Kulit:</span>
                  <span className="font-mono font-medium">{beratKg} kg</span>
                </div>
                <div className="flex justify-between py-2.5 px-3 rounded-xl bg-[#2F5D3A] text-white font-bold text-sm">
                  <span>Insentif Masuk Saldo:</span>
                  <span className="font-mono">+Rp {estimasiInsentif.toLocaleString("id-ID")}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#FAF6EF] text-xs text-[#5B6B7A] space-y-1">
                <div>• Potensi bioplastik: <strong>~{estimasiKantong.toLocaleString("id-ID")} pcs</strong></div>
                <div>• Metana TPA dicegah: <strong>~{estimasiCo2eTerhindar} kg CO₂e</strong></div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2 text-xs text-[#5B6B7A]">
              <div className="font-semibold text-[#1F2A37] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#2F5D3A]" /> Standar Penerimaan Limbah
              </div>
              <p className="leading-relaxed">
                Pastikan kulit bebas dari sampah non-organik (sedotan, plastik, tisu) untuk menjaga kemurnian ekstraksi pektin-selulosa.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PemasokSetorPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-[#5B6B7A]">Memuat form setoran...</div>}>
      <SetorFormContent />
    </Suspense>
  );
}
