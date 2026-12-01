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
  kulitPerKg: 500, // beli ke pemasok
  jualPerKantong: 450, // harga jual B2B tier standar
  cetakLogoPerKantong: 25, // jasa cetak logo tinta kedelai
  ampasKomposPerKg: 800, // estimasi nilai jual ampas sisa ekstraksi untuk kompos
};

export const TIER_HARGA_B2B = [
  {
    tier: "Tier 1 (Starter)",
    minUnit: 0,
    maxUnit: 49_999,
    rentang: "< 50.000 kantong",
    hargaPerUnit: 450,
    diskon: "Harga Standar",
  },
  {
    tier: "Tier 2 (Regional)",
    minUnit: 50_000,
    maxUnit: 200_000,
    rentang: "50.000 – 200.000 kantong",
    hargaPerUnit: 420,
    diskon: "Hemat 6,7%",
  },
  {
    tier: "Tier 3 (Nasional)",
    minUnit: 200_001,
    maxUnit: Infinity,
    rentang: "> 200.000 kantong",
    hargaPerUnit: 390,
    diskon: "Hemat 13,3%",
  },
];

export const BIAYA_TETAP_BULANAN = 12_500_000 + 316_563 + 7_423_797; // Rp 20.240.360/bulan

export const BIAYA_BMC_TAMBAHAN = {
  variabelPerBatch: {
    bbmPenjemputan: 65_000, // bahan bakar & logistik penjemputan
    asamSitrat: 42_000, // pelarut asam sitrat ekstraksi pektin-selulosa
    tintaKedelai: 18_500, // tinta kedelai cap QR / logo dasar
    kemasanPengiriman: 35_000, // kardus & ikat pengiriman B2B
  },
  tetapBulananTambahan: {
    gajiDeveloper: 4_500_000, // gaji pengembang sistem
    serverCloud: 450_000, // pemeliharaan server cloud
    pemasaranB2B: 1_800_000, // pemasaran & akuisisi B2B
  },
  capexInvestasi: [
    { item: "Ekstraktor Pektin-Selulosa", estimasi: 18_500_000, keterangan: "Unit ekstraksi kapasitas 500 kg/batch" },
    { item: "Mesin Pencampur Biopolimer (Mixer)", estimasi: 12_000_000, keterangan: "Pencampur termal pektin, gliserol & pati" },
    { item: "Mesin Pengering Heat Pump", estimasi: 24_000_000, keterangan: "Dehydrator COP 3.5 suhu terkontrol 50°C" },
    { item: "Perizinan & Legalitas Usaha", estimasi: 3_500_000, keterangan: "NIB, Izin Edar, HKI merek Oranova" },
    { item: "Uji Sertifikasi Laboratorium Awal", estimasi: 8_500_000, keterangan: "Uji biodegradabilitas & tarik SNI 7188.7" },
    { item: "Pembangunan Sistem Web Ledger", estimasi: 6_000_000, keterangan: "Oranova Sustainability Accounting Ledger" },
  ],
};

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
  umkmCount: 18, // total pemasok (15 UMKM, 2 industri olahan buah, 1 bank sampah)
  pemasokBreakdown: {
    umkm: 15,
    industri: 2,
    bankSampah: 1,
  },
};

export const RECORD_BINTANG = {
  order: {
    id: "ORD-2027-0142",
    klien: "MartKita Group",
    cabang: "MartKita Purwokerto Sudirman",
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
