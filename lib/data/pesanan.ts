import { hitungDampakKantong } from "../calc";
import { HARGA } from "../constants";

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
  jejakScope3Kg: number;
  co2eDihindariKg: number;
  status: "Simulasi: Diproses" | "Simulasi: Dikirim" | "Simulasi: Selesai";
}

function buatPesanan(
  id: string,
  cabangId: string,
  cabangNama: string,
  tanggal: string,
  unit: number,
  batchIds: string[],
  status: Pesanan["status"] = "Simulasi: Selesai"
): Pesanan {
  const d = hitungDampakKantong(unit);
  return {
    id,
    klienId: "KLN-001",
    klienNama: "MartKita Group (Simulasi)",
    cabangId,
    cabangNama,
    tanggal,
    unit,
    hargaPerUnit: HARGA.jualPerKantong,
    totalNilai: unit * HARGA.jualPerKantong,
    batchIds,
    hdpeTergantikanKg: Number(d.kresekKg.toFixed(1)),
    kulitJerukDialihkanKg: Number(d.kulitBasahKg.toFixed(1)),
    jejakScope3Kg: Math.round(d.jejakScope3Kategori1Kg),
    co2eDihindariKg: Math.round(d.netCo2eDihindari),
    status,
  };
}

export const PESANAN_LIST: Pesanan[] = [
  // Juni 2027: 45.000 kantong (3 DO)
  buatPesanan("ORD-2027-0153", "CBG-003", "Sokaraja", "2027-06-25", 10_000, ["BCH-2027-019"]),
  buatPesanan("ORD-2027-0149", "CBG-002", "Karangwangkal", "2027-06-15", 15_000, ["BCH-2027-017", "BCH-2027-018"]),
  buatPesanan("ORD-2027-0146", "CBG-001", "Purwokerto Sudirman", "2027-06-05", 20_000, ["BCH-2027-015", "BCH-2027-016"]),

  // Mei 2027: 45.000 kantong (3 DO)
  buatPesanan("ORD-2027-0142", "CBG-001", "Purwokerto Sudirman", "2027-05-26", 25_000, ["BCH-2027-011", "BCH-2027-012"]),
  buatPesanan("ORD-2027-0138", "CBG-002", "Karangwangkal", "2027-05-12", 15_000, ["BCH-2027-013", "BCH-2027-014"]),
  buatPesanan("ORD-2027-0134", "CBG-005", "Banyumas Kota", "2027-05-04", 5_000, ["BCH-2027-010"]),

  // April 2027: 36.000 kantong (3 DO)
  buatPesanan("ORD-2027-0131", "CBG-003", "Sokaraja", "2027-04-28", 12_000, ["BCH-2027-009"]),
  buatPesanan("ORD-2027-0125", "CBG-004", "Ajibarang", "2027-04-14", 12_000, ["BCH-2027-008"]),
  buatPesanan("ORD-2027-0122", "CBG-001", "Purwokerto Sudirman", "2027-04-06", 12_000, ["BCH-2027-007"]),

  // Maret 2027: 27.000 kantong (3 DO)
  buatPesanan("ORD-2027-0119", "CBG-005", "Banyumas Kota", "2027-03-30", 8_000, ["BCH-2027-006"]),
  buatPesanan("ORD-2027-0115", "CBG-004", "Ajibarang", "2027-03-19", 9_000, ["BCH-2027-005"]),
  buatPesanan("ORD-2027-0112", "CBG-001", "Purwokerto Sudirman", "2027-03-08", 10_000, ["BCH-2027-004"]),

  // Februari 2027: 18.000 kantong (2 DO)
  buatPesanan("ORD-2027-0108", "CBG-003", "Sokaraja", "2027-02-24", 8_000, ["BCH-2027-003"]),
  buatPesanan("ORD-2027-0105", "CBG-002", "Karangwangkal", "2027-02-10", 10_000, ["BCH-2027-002"]),

  // Januari 2027: 9.000 kantong (1 DO)
  buatPesanan("ORD-2027-0101", "CBG-001", "Purwokerto Sudirman", "2027-01-20", 9_000, ["BCH-2027-001"]),
];

export const pesananMartKita = PESANAN_LIST.map((p) => ({
  ...p,
  jumlahPcs: p.unit,
  namaCabang: p.cabangNama,
  batchList: p.batchIds,
}));
