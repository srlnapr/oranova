export interface Setoran {
  id: string;
  umkmId: string;
  umkmNama: string;
  jenisPemasok: "umkm" | "industri" | "bank_sampah";
  tanggal: string;
  beratKg: number;
  insentifRp: number;
  status: "Simulasi: Menunggu" | "Simulasi: Dijemput" | "Simulasi: Masuk Batch" | "Simulasi: Dibayar";
  batchId?: string;
}

// 6 setoran untuk BCH-2027-011 tepat 500 kg dengan tarif seragam Rp500/kg:
// 12,5 + 18 + 25 + 220 + 160 + 64,5 = 500,0 kg
export const SETORAN_LIST: Setoran[] = [
  {
    id: "STR-2027-0291",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-05-15",
    beratKg: 12.5,
    insentifRp: 6250,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0292",
    umkmId: "UMKM-002",
    umkmNama: "Jus Segar Berkah",
    jenisPemasok: "umkm",
    tanggal: "2027-05-15",
    beratKg: 18.0,
    insentifRp: 9000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0293",
    umkmId: "UMKM-006",
    umkmNama: "Es Teler & Jus Nusantara",
    jenisPemasok: "umkm",
    tanggal: "2027-05-16",
    beratKg: 25.0,
    insentifRp: 12500,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0294",
    umkmId: "IND-001",
    umkmNama: "PT Sari Buah Nusantara",
    jenisPemasok: "industri",
    tanggal: "2027-05-16",
    beratKg: 220.0,
    insentifRp: 110000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0295",
    umkmId: "IND-002",
    umkmNama: "CV Segar Citrus Indonesia",
    jenisPemasok: "industri",
    tanggal: "2027-05-17",
    beratKg: 160.0,
    insentifRp: 80000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0296",
    umkmId: "BS-001",
    umkmNama: "Bank Sampah Berseri",
    jenisPemasok: "bank_sampah",
    tanggal: "2027-05-17",
    beratKg: 64.5,
    insentifRp: 32250,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
  // Riwayat tambahan pemasok untuk simulasi batch lain
  {
    id: "STR-2027-0285",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-04-23",
    beratKg: 20.0,
    insentifRp: 10000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-009",
  },
  {
    id: "STR-2027-0279",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-04-02",
    beratKg: 18.5,
    insentifRp: 9250,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-007",
  },
  {
    id: "STR-2027-0282",
    umkmId: "IND-001",
    umkmNama: "PT Sari Buah Nusantara",
    jenisPemasok: "industri",
    tanggal: "2027-04-22",
    beratKg: 240.0,
    insentifRp: 120000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-009",
  },
  {
    id: "STR-2027-0288",
    umkmId: "BS-001",
    umkmNama: "Bank Sampah Berseri",
    jenisPemasok: "bank_sampah",
    tanggal: "2027-04-24",
    beratKg: 72.0,
    insentifRp: 36000,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-009",
  },
];

export const setoranUmkm = SETORAN_LIST.map((s) => ({
  ...s,
  idUmkm: s.umkmId,
  namaUmkm: s.umkmNama,
  nilaiRupiah: s.insentifRp,
}));
