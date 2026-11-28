"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Scale, Camera, CheckCircle2, Sparkles, Info, ShieldCheck, ArrowRight } from "lucide-react";

export default function UmkmSetorPage() {
  const [beratKg, setBeratKg] = useState<number>(20);
  const [jenisJeruk, setJenisJeruk] = useState<string>("Jeruk Peras Siem (Banyumas)");
  const [kondisi, setKondisi] = useState<string>("Segar hari ini (Tanpa ampas biji)");
  const [submitted, setSubmitted] = useState<boolean>(false);

  const tarifPerKg = 500;
  const estimasiInsentif = beratKg * tarifPerKg;
  const estimasiKantong = Math.round(beratKg * 25.56);
  const estimasiCo2eTerhindar = (beratKg * 0.4434).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <span className="text-xs font-mono text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            ID Setoran: STR-2027-0305
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-3">Setoran Kulit Berhasil Dicatat!</h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
            Notifikasi telah dikirimkan ke armada Pak Bambang untuk penjemputan besok pagi di kios Bu Sari.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-white/80 border border-slate-200 text-left text-xs space-y-3">
          <div className="flex justify-between">
            <span className="text-slate-500">Estimasi Bobot Timbangan:</span>
            <span className="font-bold text-slate-800 font-mono text-sm">{beratKg} kg</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Estimasi Insentif Tabungan:</span>
            <span className="font-bold text-emerald-700 font-mono text-sm">Rp {estimasiInsentif.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Varietas Kulit:</span>
            <span className="font-medium text-slate-800">{jenisJeruk}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Estimasi Jadi Bioplastik:</span>
            <span className="font-medium text-slate-800 font-mono">~{estimasiKantong} kantong</span>
          </div>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/umkm"
            className="btn-primary text-xs font-semibold px-6 py-3"
          >
            Kembali ke Dashboard Pemasok
          </Link>
          <button
            onClick={() => setSubmitted(false)}
            className="btn-ghost text-xs font-semibold px-6 py-3"
          >
            Catat Setoran Lain
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
          Formulir Digital Mitra
        </span>
        <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
          Catat Setoran Limbah Kulit Jeruk
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Laporkan perkiraan berat kulit jeruk siap angkut untuk penjadwalan timbang & penjemputan armada Oranova.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form (7 cols) */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-800 block flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-emerald-700" />
                Perkiraan Berat Kulit Jeruk
              </span>
              <span className="text-xl font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200/60">
                {beratKg} kg
              </span>
            </label>
            <input
              type="range"
              min="5"
              max="60"
              step="1"
              value={beratKg}
              onChange={(e) => setBeratKg(Number(e.target.value))}
              className="w-full accent-emerald-800 cursor-pointer h-2 bg-slate-200 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-slate-400 font-mono">
              <span>5 kg (1 ember)</span>
              <span>20 kg (1 karung kecil)</span>
              <span>40 kg (2 karung)</span>
              <span>60 kg (karung jumbo)</span>
            </div>
          </div>

          {/* Jenis Jeruk */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Varietas Jeruk Utama</label>
            <select
              value={jenisJeruk}
              onChange={(e) => setJenisJeruk(e.target.value)}
              className="w-full p-3 bg-white/80 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
            >
              <option value="Jeruk Peras Siem (Banyumas)">Jeruk Peras Siem (Banyumas - Kandungan Pektin Tinggi)</option>
              <option value="Jeruk Manis Pontianak">Jeruk Manis Pontianak / Medan</option>
              <option value="Jeruk Nipis / Lemon Lokal">Jeruk Nipis / Lemon Lokal</option>
            </select>
          </div>

          {/* Kondisi Kulit */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block">Kondisi & Kebersihan Limbah</label>
            <select
              value={kondisi}
              onChange={(e) => setKondisi(e.target.value)}
              className="w-full p-3 bg-white/80 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-700/30"
            >
              <option value="Segar hari ini (Tanpa ampas biji)">Segar hari ini (Telah dipisahkan dari biji dan sedotan)</option>
              <option value="Kemarin sore (Tersimpan dalam karung kering)">Kemarin sore (Tersimpan dalam karung kering berpori)</option>
            </select>
          </div>

          {/* Simulated Photo Upload */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-800 block flex items-center justify-between">
              <span>Foto Wadah / Timbangan (QC Mutu Awal)</span>
              <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-100 px-2 py-0.5 rounded">
                Terlampir
              </span>
            </label>
            <div className="p-4 border-2 border-dashed border-emerald-300 rounded-xl bg-emerald-50/30 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                <Camera className="w-4 h-4 text-emerald-700" />
                <span>wadah_kulit_busari_1606.jpg (1.8 MB)</span>
              </div>
              <button type="button" className="text-[11px] text-emerald-800 font-semibold hover:underline">
                Ganti Foto
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-primary w-full justify-center text-xs font-bold py-3.5 shadow-lg"
          >
            <span>Konfirmasi Catat Setoran ({beratKg} kg)</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </form>

        {/* Right: Live Calculation & Sorting Guidance (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-card p-6 border-l-4 border-l-emerald-600 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              Kalkulasi Insentif Instan
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Tarif Standar Oranova:</span>
                <span className="font-mono font-medium text-slate-800">Rp 500 / kg</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-200/60">
                <span className="text-slate-500">Estimasi Bobot:</span>
                <span className="font-mono font-medium text-slate-800">{beratKg} kg</span>
              </div>
              <div className="flex justify-between py-2 font-bold text-sm bg-emerald-50 p-2.5 rounded-xl border border-emerald-200/80">
                <span className="text-emerald-900">Total Insentif Tunai:</span>
                <span className="text-emerald-900 font-mono">Rp {estimasiInsentif.toLocaleString("id-ID")}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-500 space-y-1">
              <div>• Potensi output: <strong>~{estimasiKantong} pcs kantong bioplastik</strong></div>
              <div>• Emisi metana dicegah: <strong>~{estimasiCo2eTerhindar} kg CO₂e</strong></div>
            </div>
          </div>

          <div className="glass-card p-6 space-y-3 text-xs text-slate-600">
            <div className="font-semibold text-slate-800 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              Panduan Pemilahan Mutu Oranova:
            </div>
            <ul className="list-disc list-inside space-y-1.5 pl-1 text-[11px] text-slate-500">
              <li>Pastikan kulit jeruk tidak tercampur sedotan plastik, cup plastik, atau puntung rokok.</li>
              <li>Kulit tidak boleh berjamur hitam atau membusuk berlendir.</li>
              <li>Timbangan resmi akan diverifikasi ulang oleh Pak Bambang di lokasi menggunakan timbangan gantung digital bersertifikasi.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
