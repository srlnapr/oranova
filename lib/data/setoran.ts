export interface Setoran {
  id: string;
  umkmId: string;
  umkmNama: string;
  jenisPemasok?: "umkm" | "industri" | "bank_sampah";
  tanggal: string;
  beratKg: number;
  insentifRp: number;
  status: "Menunggu" | "Dijemput" | "Masuk Batch" | "Dibayar";
  batchId?: string;
}

export const SETORAN_LIST: Setoran[] = [
  // UMKM Minuman Jeruk
  {
    id: "STR-2027-0291",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-05-15",
    beratKg: 12.5,
    insentifRp: 6250,
    status: "Dibayar",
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
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0296",
    umkmId: "UMKM-006",
    umkmNama: "Es Teler & Jus Nusantara",
    jenisPemasok: "umkm",
    tanggal: "2027-05-17",
    beratKg: 25.0,
    insentifRp: 12500,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0285",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-05-02",
    beratKg: 20.0,
    insentifRp: 10000,
    status: "Dibayar",
    batchId: "BCH-2027-009",
  },
  {
    id: "STR-2027-0279",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
    jenisPemasok: "umkm",
    tanggal: "2027-04-18",
    beratKg: 18.5,
    insentifRp: 9250,
    status: "Dibayar",
    batchId: "BCH-2027-007",
  },

  // Industri Olahan Buah (Volume ratusan kg, tarif Rp 450/kg)
  {
    id: "STR-2027-0293",
    umkmId: "IND-001",
    umkmNama: "PT Sari Buah Nusantara",
    jenisPemasok: "industri",
    tanggal: "2027-05-16",
    beratKg: 420.0,
    insentifRp: 189000,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0294",
    umkmId: "IND-002",
    umkmNama: "CV Segar Citrus Indonesia",
    jenisPemasok: "industri",
    tanggal: "2027-05-16",
    beratKg: 310.0,
    insentifRp: 139500,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0282",
    umkmId: "IND-001",
    umkmNama: "PT Sari Buah Nusantara",
    jenisPemasok: "industri",
    tanggal: "2027-05-09",
    beratKg: 520.0,
    insentifRp: 234000,
    status: "Dibayar",
    batchId: "BCH-2027-009",
  },
  {
    id: "STR-2027-0274",
    umkmId: "IND-001",
    umkmNama: "PT Sari Buah Nusantara",
    jenisPemasok: "industri",
    tanggal: "2027-05-02",
    beratKg: 480.0,
    insentifRp: 216000,
    status: "Dibayar",
    batchId: "BCH-2027-007",
  },

  // Bank Sampah Lokal (Volume kolektif nasabah, tarif Rp 500/kg)
  {
    id: "STR-2027-0295",
    umkmId: "BS-001",
    umkmNama: "Bank Sampah Berseri Purwokerto",
    jenisPemasok: "bank_sampah",
    tanggal: "2027-05-17",
    beratKg: 65.0,
    insentifRp: 32500,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0288",
    umkmId: "BS-001",
    umkmNama: "Bank Sampah Berseri Purwokerto",
    jenisPemasok: "bank_sampah",
    tanggal: "2027-05-10",
    beratKg: 82.0,
    insentifRp: 41000,
    status: "Dibayar",
    batchId: "BCH-2027-009",
  },
  {
    id: "STR-2027-0276",
    umkmId: "BS-001",
    umkmNama: "Bank Sampah Berseri Purwokerto",
    jenisPemasok: "bank_sampah",
    tanggal: "2027-05-03",
    beratKg: 74.0,
    insentifRp: 37000,
    status: "Dibayar",
    batchId: "BCH-2027-007",
  },
];

// Convenience alias matching the secondary format
export const setoranUmkm = SETORAN_LIST.map((s) => ({
  ...s,
  idUmkm: s.umkmId,
  namaUmkm: s.umkmNama,
  nilaiRupiah: s.insentifRp,
}));
