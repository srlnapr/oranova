import React from "react";
import { Sparkles, DollarSign, ShieldCheck, Citrus, CheckCircle2 } from "lucide-react";
import { SparkleIcon } from "./DecorativeHills";

export function ValueProposition() {
  const values = [
    {
      title: "100% Limbah, Nol Rebutan Pangan",
      desc: "Bahan baku kami murni kulit jeruk pascakonsumsi dari kedai minuman, pedagang es, industri olahan buah, dan bank sampah. Kulit yang biasanya berakhir di TPA dan membusuk menjadi gas metana kini diolah jadi kantong. Tanpa tepung singkong atau pati jagung yang bisa memicu inflasi bahan pokok pangan.",
      subStat: "± 39 g kulit jeruk diselamatkan dari TPA per kantong",
      badge: "Sirkularitas Murni",
      icon: Citrus,
      color: "bg-[#F2A65A]/15 text-[#F2A65A]",
    },
    {
      title: "Harga Masuk Akal untuk Ritel",
      desc: "Bahan baku limbah bernilai rendah membuat biaya variabel kami sangat kompetitif (Rp 84/kantong). Struktur HPP kami hitung transparan per aktivitas (ABC), bukan ditebak, dengan harga berjenjang untuk skala kontrak nasional.",
      badge: "HPP ABC Terukur",
      icon: DollarSign,
      color: "bg-[#2F5D3A]/10 text-[#2F5D3A]",
    },
    {
      title: "Kuat, Antimikroba, Wangi Sitrus Alami",
      desc: "Kandungan pektin dan selulosa alami memberikan daya tahan beban 2–5 kg, sedangkan ekstrak alami D-limonene memberikan sifat antibakteri alami yang higienis untuk produk belanja segar.",
      badge: "Higienitas Segar",
      icon: Sparkles,
      color: "bg-[#F2A65A]/15 text-[#F2A65A]",
    },
    {
      title: "Data Siap Audit di Setiap Pesanan",
      desc: "Bukan sertifikat klaim sepihak. Setiap lembar pesanan dilengkapi sertifikat dampak berisi data jejak Scope 3 Kategori 1 dan emisi metana TPA yang dihindari (dilaporkan terpisah), merujuk langsung ke batch produksi dan setoran pemasok.",
      badge: "Kepatuhan PSPK 2",
      icon: ShieldCheck,
      color: "bg-[#2F5D3A]/10 text-[#2F5D3A]",
    },
  ];

  return (
    <section id="produk" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow-pill mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-[#F2A65A]" />
            <span>Keunggulan Kompetitif</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-[#1F2A37] tracking-tight">
            Lebih dari sekadar <span className="font-semibold text-[#2F5D3A]">pengganti plastik</span>.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#5B6B7A]">
            Oranova Sustainability Accounting Ledger menyatukan sains polimer organik limbah sitrus dengan sistem akuntansi keberlanjutan yang rigid.
          </p>
        </div>

        {/* 2x2 Grid with Gino Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div
                key={idx}
                className="glass-card p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl ${v.color} flex items-center justify-center border border-white/80`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono font-medium px-3 py-1 rounded-full bg-white/70 border border-white/80 text-[#5B6B7A]">
                      {v.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-medium text-[#1F2A37] mb-3 group-hover:text-[#2F5D3A] transition-colors">
                    {v.title}
                  </h3>

                  <p className="text-base text-[#5B6B7A] leading-relaxed">
                    {v.desc}
                  </p>

                  {v.subStat && (
                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#2F5D3A] bg-[#2F5D3A]/10 px-3 py-1 rounded-full">
                      <span>{v.subStat}</span>
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-4 border-t border-white/60 flex items-center gap-2 text-xs font-medium text-[#2F5D3A]">
                  <CheckCircle2 className="w-4 h-4 text-[#8FB58A]" />
                  <span>Target uji laboratorium pilot 2027</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
