"use client";

import React, { useState } from "react";
import { Truck, MapPin, Calendar, Clock, CheckCircle2, User } from "lucide-react";

export default function PemasokJemputPage() {
  const [selectedSlot, setSelectedSlot] = useState("Pagi (09:00 - 10:30 WIB)");
  const [selectedDate, setSelectedDate] = useState("Rabu, 16 Juni 2027");
  const [rutinMingguan, setRutinMingguan] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <span className="text-xs uppercase tracking-widest font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full font-mono">
          Manajemen Logistik Sirkular
        </span>
        <h1 className="text-2xl lg:text-3xl font-semibold text-[#1F2A37] tracking-tight mt-1">
          Jadwal Jemput Armada Oranova
        </h1>
        <p className="text-sm text-[#5B6B7A] mt-0.5">
          Layanan penjemputan limbah kulit jeruk untuk UMKM, industri olahan buah (jadwal rutin mingguan), dan bank sampah.
        </p>
      </div>

      {confirmed && (
        <div className="bg-white rounded-2xl p-4 border-l-4 border-l-[#2F5D3A] text-xs flex items-center gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-[#2F5D3A] shrink-0" />
          <span>Jadwal penjemputan pada <strong>{selectedDate} ({selectedSlot})</strong> berhasil dikonfirmasi!</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2D7C3] shadow-sm space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-bold text-[#1F2A37] flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#2F5D3A]" /> Pilih Hari Penjemputan
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {["Rabu, 16 Juni 2027", "Kamis, 17 Juni 2027", "Jumat, 18 Juni 2027", "Senin Rutin (Skala Industri)"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDate(d)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedDate === d
                      ? "bg-[#2F5D3A]/10 border-[#2F5D3A] text-[#1F2A37] font-bold"
                      : "bg-[#FAF6EF]/60 border-[#E2D7C3] text-[#5B6B7A] hover:bg-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-[#1F2A37] flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#2F5D3A]" /> Pilih Slot Kedatangan
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {["Pagi (09:00 - 10:30 WIB)", "Sore (16:00 - 17:30 WIB)"].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    selectedSlot === slot
                      ? "bg-[#2F5D3A]/10 border-[#2F5D3A] text-[#1F2A37] font-bold"
                      : "bg-[#FAF6EF]/60 border-[#E2D7C3] text-[#5B6B7A] hover:bg-white"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#1F2A37] cursor-pointer p-3 rounded-xl bg-[#FAF6EF] border border-[#E2D7C3]">
            <input
              type="checkbox"
              checked={rutinMingguan}
              onChange={(e) => setRutinMingguan(e.target.checked)}
              className="accent-[#2F5D3A] w-4 h-4"
            />
            <span>Aktifkan jemput rutin mingguan (direkomendasikan untuk Industri &amp; Bank Sampah)</span>
          </label>

          <button
            onClick={() => setConfirmed(true)}
            className="w-full py-3.5 rounded-full bg-[#2F5D3A] hover:bg-[#264A2F] text-white font-semibold text-xs shadow-sm transition-colors"
          >
            Simpan &amp; Konfirmasi Jadwal Armada
          </button>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
              <User className="w-4 h-4" /> Profil Kurir Bertugas
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#2F5D3A]/10 flex items-center justify-center text-[#2F5D3A] font-bold text-base">
                PB
              </div>
              <div>
                <div className="text-sm font-bold text-[#1F2A37]">Pak Bambang Santoso</div>
                <div className="text-xs text-[#5B6B7A]">Armada Viar Listrik &amp; Pick-up Industri</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#E2D7C3] shadow-sm space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#2F5D3A]">
              <MapPin className="w-4 h-4" /> Titik Penjemputan Terdaftar
            </div>
            <p className="text-xs text-[#5B6B7A] leading-relaxed">
              Kawasan Banyumas &amp; Purwokerto (gratis biaya jemput untuk seluruh mitra terdaftar).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
