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
  statusQc: "Lolos" | "Uji Ulang";
}

export const BATCH_LIST: Batch[] = [
  {
    id: "BCH-2027-011",
    tanggalProduksi: "2027-05-18",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_500,
    kwhPengering: 79.1,
    kwhExtruder: 73.8,
    setoranIds: ["STR-2027-0291", "STR-2027-0292", "STR-2027-0293", "STR-2027-0294", "STR-2027-0295", "STR-2027-0296"],
    statusQc: "Lolos",
  },
  {
    id: "BCH-2027-012",
    tanggalProduksi: "2027-05-22",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_500,
    kwhPengering: 79.1,
    kwhExtruder: 73.8,
    setoranIds: ["STR-2027-0301", "STR-2027-0302", "STR-2027-0303", "STR-2027-0304"],
    statusQc: "Lolos",
  },
  {
    id: "BCH-2027-009",
    tanggalProduksi: "2027-05-08",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_600,
    kwhPengering: 78.5,
    kwhExtruder: 73.0,
    setoranIds: ["STR-2027-0280", "STR-2027-0281"],
    statusQc: "Lolos",
  },
  {
    id: "BCH-2027-007",
    tanggalProduksi: "2027-04-20",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_550,
    kwhPengering: 79.0,
    kwhExtruder: 73.5,
    setoranIds: ["STR-2027-0270", "STR-2027-0271"],
    statusQc: "Lolos",
  },
  {
    id: "BCH-2027-005",
    tanggalProduksi: "2027-04-05",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_480,
    kwhPengering: 79.3,
    kwhExtruder: 74.0,
    setoranIds: ["STR-2027-0260"],
    statusQc: "Lolos",
  },
  {
    id: "BCH-2027-003",
    tanggalProduksi: "2027-03-22",
    kulitInputKg: 500,
    serbukKg: 173.1,
    outputTeoretis: 12_780,
    outputLulusQc: 12_520,
    kwhPengering: 78.8,
    kwhExtruder: 73.2,
    setoranIds: ["STR-2027-0250"],
    statusQc: "Lolos",
  },
];

// Convenience alias matching the secondary format
export const batchOranova = BATCH_LIST.map((b) => ({
  ...b,
  jumlahKantongPcs: b.outputLulusQc,
  beratKulitBasahKg: b.kulitInputKg,
  metodePengeringan: "Heat Pump 50°C",
  ketebalanMikron: 40,
}));
