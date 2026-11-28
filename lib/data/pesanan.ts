export interface Pesanan {
  id: string;
  klienId: string;
  klienNama: string;
  cabangId: string;
  cabangNama: string;
  tanggal: string;
  unit: number;
  hargaPerUnit: number;
  totalNilai: number;
  batchIds: string[];
  hdpeTergantikanKg: number;
  kulitJerukDialihkanKg: number;
  co2eDihindariKg: number;
  status: "Diproses" | "Dikirim" | "Selesai";
}

export const PESANAN_LIST: Pesanan[] = [
  {
    id: "ORD-2027-0142",
    klienId: "KLN-001",
    klienNama: "MartKita",
    cabangId: "CBG-001",
    cabangNama: "Purwokerto Sudirman",
    tanggal: "2027-05-26",
    unit: 25_000,
    hargaPerUnit: 450,
    totalNilai: 11_250_000,
    batchIds: ["BCH-2027-011", "BCH-2027-012"],
    hdpeTergantikanKg: 203,
    kulitJerukDialihkanKg: 978,
    co2eDihindariKg: 826,
    status: "Selesai",
  },
  {
    id: "ORD-2027-0138",
    klienId: "KLN-001",
    klienNama: "MartKita",
    cabangId: "CBG-002",
    cabangNama: "Karangwangkal",
    tanggal: "2027-05-12",
    unit: 15_000,
    hargaPerUnit: 450,
    totalNilai: 6_750_000,
    batchIds: ["BCH-2027-009"],
    hdpeTergantikanKg: 121.8,
    kulitJerukDialihkanKg: 586.5,
    co2eDihindariKg: 495,
    status: "Selesai",
  },
  {
    id: "ORD-2027-0131",
    klienId: "KLN-001",
    klienNama: "MartKita",
    cabangId: "CBG-003",
    cabangNama: "Sokaraja",
    tanggal: "2027-04-28",
    unit: 12_000,
    hargaPerUnit: 450,
    totalNilai: 5_400_000,
    batchIds: ["BCH-2027-007"],
    hdpeTergantikanKg: 97.4,
    kulitJerukDialihkanKg: 469.2,
    co2eDihindariKg: 396,
    status: "Selesai",
  },
  {
    id: "ORD-2027-0125",
    klienId: "KLN-001",
    klienNama: "MartKita",
    cabangId: "CBG-004",
    cabangNama: "Ajibarang",
    tanggal: "2027-04-14",
    unit: 10_000,
    hargaPerUnit: 450,
    totalNilai: 4_500_000,
    batchIds: ["BCH-2027-005"],
    hdpeTergantikanKg: 81.2,
    kulitJerukDialihkanKg: 391,
    co2eDihindariKg: 330,
    status: "Selesai",
  },
  {
    id: "ORD-2027-0119",
    klienId: "KLN-001",
    klienNama: "MartKita",
    cabangId: "CBG-005",
    cabangNama: "Banyumas Kota",
    tanggal: "2027-03-30",
    unit: 8_000,
    hargaPerUnit: 450,
    totalNilai: 3_600_000,
    batchIds: ["BCH-2027-003"],
    hdpeTergantikanKg: 64.9,
    kulitJerukDialihkanKg: 312.8,
    co2eDihindariKg: 264,
    status: "Selesai",
  },
];

// Convenience alias matching the secondary format
export const pesananMartKita = PESANAN_LIST.map((p) => ({
  ...p,
  jumlahPcs: p.unit,
  namaCabang: p.cabangNama,
  batchList: p.batchIds,
}));
