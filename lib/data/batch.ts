import { PRODUKSI_BATCH } from "../constants";

export interface Batch {
  id: string;
  tanggalProduksi: string;
  kulitInputKg: number;
  serbukKg: number;
  outputTeoretis: number;
  outputLulusQc: number;
  kwhPengering: number;
  kwhExtruder: number;
  setoranIds: string[];
  statusQc: "Simulasi: target uji" | "Uji Ulang";
}

export const BATCH_LIST: Batch[] = [
  {
    id: "BCH-2027-011",
    tanggalProduksi: "2027-05-18",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0291", "STR-2027-0292", "STR-2027-0293", "STR-2027-0294", "STR-2027-0295", "STR-2027-0296"],
    statusQc: "Simulasi: target uji",
  },
  {
    id: "BCH-2027-012",
    tanggalProduksi: "2027-05-22",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0301", "STR-2027-0302", "STR-2027-0303", "STR-2027-0304"],
    statusQc: "Simulasi: target uji",
  },
  {
    id: "BCH-2027-009",
    tanggalProduksi: "2027-05-08",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0282", "STR-2027-0285", "STR-2027-0288"],
    statusQc: "Simulasi: target uji",
  },
  {
    id: "BCH-2027-007",
    tanggalProduksi: "2027-04-20",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0279"],
    statusQc: "Simulasi: target uji",
  },
  {
    id: "BCH-2027-005",
    tanggalProduksi: "2027-04-05",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0260"],
    statusQc: "Simulasi: target uji",
  },
  {
    id: "BCH-2027-003",
    tanggalProduksi: "2027-03-22",
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds: ["STR-2027-0250"],
    statusQc: "Simulasi: target uji",
  },
];

export const batchOranova = BATCH_LIST.map((b) => ({
  ...b,
  jumlahKantongPcs: b.outputLulusQc,
  beratKulitBasahKg: b.kulitInputKg,
  metodePengeringan: "Heat Pump 50°C",
  ketebalanMikron: 40,
}));
