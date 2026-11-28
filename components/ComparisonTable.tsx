import React from "react";
import { Check, X } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function ComparisonTable() {
  const rows = [
    {
      kriteria: "Bahan Baku",
      singkong: "Pati singkong/jagung (bersaing pangan)",
      oranova: "100% limbah kulit jeruk pascakonsumsi",
      oranovaHighlight: true,
    },
    {
      kriteria: "Struktur Biaya",
      singkong: "Tinggi & fluktuatif mengikuti komoditas pangan",
      oranova: "Biaya variabel rendah (Rp 84/kantong) via ABC",
      oranovaHighlight: true,
    },
    {
      kriteria: "Karakteristik Fisik",
      singkong: "Lemah air, aroma tapioka biasa",
      oranova: "Kuat 2–5 kg, antimikroba alami D-limonene",
      oranovaHighlight: true,
    },
    {
      kriteria: "Dampak Sirkular",
      singkong: "Hanya mengganti plastik fosil",
      oranova: "Ganti plastik + cegah emisi metana TPA 0,81 kg/kg",
      oranovaHighlight: true,
    },
    {
      kriteria: "Nilai Tambah Akuntansi",
      singkong: "Klaim generik tanpa rantai audit",
      oranova: "Sertifikat terhubung ID batch siap lapor PSPK 2",
      oranovaHighlight: true,
    },
  ];

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Komparasi Solusi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-normal text-[#1F2A37] tracking-tight">
            Kenapa bukan <span className="font-semibold text-[#2F5D3A]">bioplastik singkong</span> biasa?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B7A]">
            Perbandingan objektif antara alternatif konvensional dengan inovasi limbah sitrus Oranova.
          </p>
        </div>

        {/* Table Container with Gino Glass */}
        <div className="glass-card-static overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/70 bg-white/40">
                  <th className="py-5 px-6 font-semibold text-sm text-[#5B6B7A] w-1/4">
                    Kriteria Evaluasi
                  </th>
                  <th className="py-5 px-6 font-semibold text-sm text-[#5B6B7A] w-3/8">
                    Bioplastik Singkong Komersial
                  </th>
                  <th className="py-5 px-6 font-semibold text-base text-[#2F5D3A] w-3/8 bg-[#8FB58A]/15 border-l border-white/60">
                    Oranova (Kulit Jeruk) ✨
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/60 text-sm">
                {rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/40 transition-colors">
                    <td className="py-4 px-6 font-medium text-[#1F2A37]">
                      {row.kriteria}
                    </td>
                    <td className="py-4 px-6 text-[#5B6B7A]">
                      <div className="flex items-center gap-2">
                        <X className="w-4 h-4 text-[#B3402E] shrink-0" />
                        <span>{row.singkong}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-medium text-[#1F2A37] bg-[#8FB58A]/10 border-l border-white/60">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#2F5D3A] font-bold shrink-0" />
                        <span className="font-semibold text-[#1F2A37]">{row.oranova}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
