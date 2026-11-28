// lib/constants.ts — sumber tiap angka ada di bagian Metodologi & Panel Internal
export const KANTONG = {
  kresekKg: 0.00812, // EA UK 2011 (8,12 g)
  oranovaKg: 0.01649, // EA UK 2011 (16,49 g)
};

export const FORMULASI = {
  gliserol: 0.07, // per berat serbuk, Batóri 2019
  gula: 0.14,
  maleat: 0.0078,
  serbukFraction: 0.821, // 82,1% massa kantong
};

export const KADAR_AIR = {
  kulitSegar: 0.714,
  serbuk: 0.1737,
};

export const EF = {
  hdpeResin: 1.612, // kg CO2e / kg resin HDPE
  metanaTpa: 0.81, // kg CO2e / kg kulit basah
  grid: 0.87, // kg CO2 / kWh (Jamali)
  gliserol: 2.48, // kg CO2e / kg
  gula: 0.77, // kg CO2e / kg
};

export const ENERGI = {
  ekstrusiKwhPerKg: 0.35,
  pengeringKwhPerKgAir: 0.242, // skenario B (heat pump)
  pengeringListrikKwhPerKgAir: 0.627, // skenario C
};

export const HARGA = {
  listrikPerKwh: 1114.74,
  gliserolPerKg: 16000,
  gulaPerKg: 19189,
  tapiokaPerKg: 16000,
  tippingFeePerKg: 350,
  kulitPerKg: 500, // beli ke UMKM
  jualPerKantong: 450, // harga jual B2B ke ritel
};

export const BIAYA_TETAP_BULANAN = 12_500_000 + 316_563 + 7_423_797; // Rp 20.240.360/bulan

// Skenario pilot
export const KANTONG_PER_GERAI_PER_BULAN = 9_000;
export const KANTONG_BULANAN = [9_000, 18_000, 27_000, 36_000, 45_000, 45_000]; // Total 180.000
export const TOTAL_KANTONG_PILOT = 180_000;

export const PILOT_STATS = {
  kantong: 180_000,
  kulitKg: 7_042, // kulit jeruk diselamatkan dari TPA
  hdpeKg: 1_462, // kresek HDPE tergantikan
  co2eCleanTon: 5.9, // 5,9 ton CO2e bersih dihindari
  co2eKg: 5_945,
  umkmCount: 18,
};

export const RECORD_BINTANG = {
  order: {
    id: "ORD-2027-0142",
    klien: "MartKita",
    cabang: "Purwokerto Sudirman",
    kantong: 25_000,
    nilai: 11_250_000,
    batches: ["BCH-2027-011", "BCH-2027-012"],
    co2eKg: 826,
    hdpeKg: 203,
    kulitKg: 978,
    status: "Selesai",
  },
  batch: {
    id: "BCH-2027-011",
    kulitInputKg: 500,
    umkmCount: 6,
    outputTeoretis: 12_780,
    biayaVariabel: 1_079_171,
    hppPerKantong: 534, // pada volume Juni
  },
  setoran: {
    id: "STR-2027-0291",
    umkm: "Es Jeruk Bu Sari",
    beratKg: 12.5,
    status: "Dibayar",
    batchId: "BCH-2027-011",
  },
};
