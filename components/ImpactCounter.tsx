import React from "react";
import { PILOT_STATS } from "@/lib/constants";
import { formatNumber } from "@/lib/utils";
import { ShoppingBag, Trash2, ShieldAlert, CloudSun, Store } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function ImpactCounter() {
  const metrics = [
    {
      value: formatNumber(PILOT_STATS.kantong),
      unit: "kantong",
      label: "Terkirim ke ritel modern",
      sub: "Bebas dari bahan bakar fosil",
      icon: ShoppingBag,
      color: "text-[#1F2A37]",
      badge: "Vol. Pesanan",
    },
    {
      value: `${formatNumber(PILOT_STATS.kulitKg)} kg`,
      unit: "limbah",
      label: "Kulit jeruk dialihkan dari TPA",
      sub: "Diolah jadi pektin-selulosa",
      icon: Trash2,
      color: "text-[#F2A65A]",
      badge: "Waste Diverted",
    },
    {
      value: `${formatNumber(PILOT_STATS.hdpeKg)} kg`,
      unit: "plastik",
      label: "Kresek HDPE fosil tergantikan",
      sub: "Perhitungan 8,12g/kantong kresek",
      icon: ShieldAlert,
      color: "text-[#1F2A37]",
      badge: "Fossil Offset",
    },
    {
      value: "5,9 ton",
      unit: "CO2e",
      label: "Emisi bersih dihindari",
      sub: "Skenario B: heat pump dryer",
      icon: CloudSun,
      color: "text-[#2F5D3A]",
      badge: "Net Avoided",
    },
    {
      value: "18",
      unit: "pemasok",
      label: "UMKM jeruk peras bermitra",
      sub: "Menerima insentif Rp 500/kg",
      icon: Store,
      color: "text-[#F2A65A]",
      badge: "Social Impact",
    },
  ];

  return (
    <section id="dampak" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Metrik Terverifikasi</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Dampak pilot <span className="font-semibold text-[#2F5D3A]">sejauh ini</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#5B6B7A]">
            Skenario pilot 5 gerai MartKita · Jan–Jun 2027
          </p>
        </div>

        {/* Counter Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="glass-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-2xl bg-white/70 group-hover:bg-[#2F5D3A]/10 flex items-center justify-center text-[#2F5D3A] transition-colors border border-white/80">
                      <Icon className="w-5 h-5 text-[#1F2A37]" />
                    </div>
                    <span className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                      {item.badge}
                    </span>
                  </div>

                  <p className={`text-3xl sm:text-4xl font-normal tracking-tight ${item.color} tabular-nums mb-1`}>
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-[#1F2A37] leading-tight">
                    {item.label}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/60">
                  <p className="text-xs text-[#5B6B7A]">
                    {item.sub}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Anti-Greenwashing Disclaimer Pill */}
        <div className="mt-10 text-center">
          <p className="text-xs text-[#5B6B7A] max-w-2xl mx-auto">
            * Seluruh data dampak dihitung dinamis menggunakan rumus <code className="font-mono text-[#2F5D3A] bg-white/60 px-2 py-0.5 rounded-full border border-white/80">lib/calc.ts</code> berbasis faktor emisi IPCC AR6 & kalkulator aktivitas ABC.
          </p>
        </div>

      </div>
    </section>
  );
}
