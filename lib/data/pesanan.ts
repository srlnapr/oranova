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
  buatPesanan("ORD-2027-0142", "CBG-001", "Purwokerto Sudirman", "2027-05-26", 25_000, ["BCH-2027-011", "BCH-2027-012"]),
  buatPesanan("ORD-2027-0138", "CBG-002", "Karangwangkal", "2027-05-12", 15_000, ["BCH-2027-009"]),
  buatPesanan("ORD-2027-0131", "CBG-003", "Sokaraja", "2027-04-28", 12_000, ["BCH-2027-007"]),
  buatPesanan("ORD-2027-0125", "CBG-004", "Ajibarang", "2027-04-14", 10_000, ["BCH-2027-005"]),
  buatPesanan("ORD-2027-0119", "CBG-005", "Banyumas Kota", "2027-03-30", 8_000, ["BCH-2027-003"]),
];

export const pesananMartKita = PESANAN_LIST.map((p) => ({
  ...p,
  jumlahPcs: p.unit,
  namaCabang: p.cabangNama,
  batchList: p.batchIds,
}));
