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

function buatBatch(id: string, tanggalProduksi: string, setoranIds: string[]): Batch {
  return {
    id,
    tanggalProduksi,
    kulitInputKg: PRODUKSI_BATCH.kulitBasahKg,
    serbukKg: PRODUKSI_BATCH.serbukKeringKg,
    outputTeoretis: PRODUKSI_BATCH.outputTeoretis,
    outputLulusQc: PRODUKSI_BATCH.outputAktualQc,
    kwhPengering: PRODUKSI_BATCH.kwhPengeringan,
    kwhExtruder: PRODUKSI_BATCH.kwhEkstrusi,
    setoranIds,
    statusQc: "Simulasi: target uji",
  };
}

export const BATCH_LIST: Batch[] = [
  buatBatch("BCH-2027-011", "2027-05-18", ["STR-2027-0291", "STR-2027-0292", "STR-2027-0293", "STR-2027-0294", "STR-2027-0295", "STR-2027-0296"]),
  buatBatch("BCH-2027-012", "2027-05-22", ["STR-2027-0301", "STR-2027-0302", "STR-2027-0303", "STR-2027-0304"]),
  buatBatch("BCH-2027-019", "2027-06-21", ["STR-2027-0335"]),
  buatBatch("BCH-2027-018", "2027-06-12", ["STR-2027-0330"]),
  buatBatch("BCH-2027-017", "2027-06-10", ["STR-2027-0325"]),
  buatBatch("BCH-2027-016", "2027-06-03", ["STR-2027-0320"]),
  buatBatch("BCH-2027-015", "2027-06-01", ["STR-2027-0315"]),
  buatBatch("BCH-2027-014", "2027-05-10", ["STR-2027-0310"]),
  buatBatch("BCH-2027-013", "2027-05-08", ["STR-2027-0306"]),
  buatBatch("BCH-2027-010", "2027-05-02", ["STR-2027-0289"]),
  buatBatch("BCH-2027-009", "2027-04-25", ["STR-2027-0282", "STR-2027-0285", "STR-2027-0288"]),
  buatBatch("BCH-2027-008", "2027-04-11", ["STR-2027-0280"]),
  buatBatch("BCH-2027-007", "2027-04-04", ["STR-2027-0279"]),
  buatBatch("BCH-2027-006", "2027-03-26", ["STR-2027-0268"]),
  buatBatch("BCH-2027-005", "2027-03-16", ["STR-2027-0260"]),
  buatBatch("BCH-2027-004", "2027-03-05", ["STR-2027-0254"]),
  buatBatch("BCH-2027-003", "2027-02-20", ["STR-2027-0250"]),
  buatBatch("BCH-2027-002", "2027-02-07", ["STR-2027-0244"]),
  buatBatch("BCH-2027-001", "2027-01-17", ["STR-2027-0238"]),
];

export const batchOranova = BATCH_LIST.map((b) => ({
  ...b,
  jumlahKantongPcs: b.outputLulusQc,
  beratKulitBasahKg: b.kulitInputKg,
  metodePengeringan: "Heat Pump 50°C",
  ketebalanMikron: 40,
}));
