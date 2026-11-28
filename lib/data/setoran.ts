export interface Setoran {
  id: string;
  umkmId: string;
  umkmNama: string;
  tanggal: string;
  beratKg: number;
  insentifRp: number;
  status: "Menunggu" | "Dijemput" | "Masuk Batch" | "Dibayar";
  batchId?: string;
}

export const SETORAN_LIST: Setoran[] = [
  {
    id: "STR-2027-0291",
    umkmId: "UMKM-001",
    umkmNama: "Es Jeruk Bu Sari",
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
    tanggal: "2027-05-15",
    beratKg: 18.0,
    insentifRp: 9000,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0293",
    umkmId: "UMKM-003",
    umkmNama: "Warung Es Barokah",
    tanggal: "2027-05-16",
    beratKg: 14.5,
    insentifRp: 7250,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0294",
    umkmId: "UMKM-004",
    umkmNama: "Kios Buah Manis Makmur",
    tanggal: "2027-05-16",
    beratKg: 22.0,
    insentifRp: 11000,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0295",
    umkmId: "UMKM-005",
    umkmNama: "Es Peras Mawar",
    tanggal: "2027-05-17",
    beratKg: 16.0,
    insentifRp: 8000,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
  {
    id: "STR-2027-0296",
    umkmId: "UMKM-006",
    umkmNama: "Depot Jeruk Segar Banyumas",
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
    tanggal: "2027-04-18",
    beratKg: 18.5,
    insentifRp: 9250,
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
