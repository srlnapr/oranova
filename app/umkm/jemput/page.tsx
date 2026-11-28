"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Truck, MapPin, Calendar, Clock, CheckCircle2, User, PhoneCall, ShieldCheck } from "lucide-react";

export default function UmkmJemputPage() {
  const [selectedSlot, setSelectedSlot] = useState("Pagi (09:00 - 10:30 WIB)");
  const [selectedDate, setSelectedDate] = useState("Rabu, 16 Juni 2027");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
          Manajemen Logistik Sirkular
        </span>
        <h1 className="text-2xl lg:text-3xl font-medium text-slate-800 tracking-tight mt-1">
          Jadwal Jemput Armada Oranova
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          Layanan penjemputan limbah kulit jeruk berkala tanpa biaya menggunakan armada roda tiga listrik ramah lingkungan.
        </p>
      </div>

      {confirmed && (
        <div className="glass-card p-4 rounded-2xl bg-emerald-100/90 text-emerald-950 text-xs flex items-center gap-3 border border-emerald-300">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>Perubahan jadwal jemput pada <strong>{selectedDate} ({selectedSlot})</strong> berhasil disimpan dan diteruskan ke kurir!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Schedule Configuration (7 cols) */}
        <div className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-700" />
              Pilih Tanggal Penjemputan
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {["Rabu, 16 Juni 2027", "Kamis, 17 Juni 2027", "Jumat, 18 Juni 2027", "Sabtu, 19 Juni 2027"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedDate === d
                      ? "bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-sm"
                      : "bg-white/70 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-700" />
              Pilih Waktu Slot Kedatangan
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {["Pagi (09:00 - 10:30 WIB)", "Sore (16:00 - 17:30 WIB)"].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedSlot === slot
                      ? "bg-emerald-50 border-emerald-600 text-emerald-900 font-bold shadow-sm"
                      : "bg-white/70 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => setConfirmed(true)}
              className="btn-primary w-full justify-center text-xs font-bold py-3.5 shadow-md"
            >
              Simpan & Konfirmasi Jadwal Armada
            </button>
          </div>
        </div>

        {/* Right: Courier & Point Info (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          {/* Driver Card */}
          <div className="glass-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <User className="w-4 h-4 text-emerald-700" />
              Profil Kurir Bertugas
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 flex items-center justify-center text-emerald-800 font-bold text-base shadow-sm">
                PB
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Pak Bambang Santoso</div>
                <div className="text-xs text-slate-500">Armada Viar Roda 3 Listrik #02</div>
                <div className="text-[10px] text-emerald-700 font-semibold">Wilayah Purwokerto Timur</div>
              </div>
            </div>
            <div className="p-3 bg-white/70 rounded-xl border border-white text-xs text-slate-600 space-y-1">
              <div>Status Armada: <strong>Siap Operasi</strong></div>
              <div>Kapasitas Angkut: <strong>Hingga 250 kg / rit</strong></div>
            </div>
          </div>

          {/* Point Address Card */}
          <div className="glass-card p-6 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
              <MapPin className="w-4 h-4 text-emerald-700" />
              Titik Penjemputan Terdaftar
            </div>
            <div className="text-sm font-semibold text-slate-900">
              Kios Es Jeruk Segar Bu Sari
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Jl. Prof. Dr. Suharso No. 42 (Kawasan Kuliner GOR Satria), Purwokerto Timur, Kab. Banyumas, Jawa Tengah 53114.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
