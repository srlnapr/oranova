// lib/constants.ts — Seluruh parameter terpusat sesuai proposal bisnis Oranova
export const KANTONG = {
  kresekKg: 0.00812, // 8,12 g (EA UK 2011)
  oranovaKg: 0.00716, // 7,16 g (ganti 16,49 g)
};

export const PRODUKSI_BATCH = {
  kulitBasahKg: 500,
  kadarAir: 0.88, // 88% (Asumsi tim, rentang pustaka 80-90%)
  serbukKeringKg: 60,
  gliserolKg: 12.1,
  matriksKg: 24.2,
  komponKg: 96.3, // 60 + 12,1 + 24,2
  rasioLolosQc: 0.95, // 95%
  outputTeoretis: 12_780,
  outputAktualQc: 12_500,
  kwhPengeringan: 220, // kWh/batch (ganti 79,1 kWh)
  kwhEkstrusi: 73.8, // kWh/batch
  tarifListrikPerKwh: 1115, // Rp1.115/kWh
};

export const EF = {
  hdpeProduksi: 2.05, // kg CO2e / kg HDPE (8,12 g x 2,05 = 16,6 g CO2e)
  metanaTpaBiogenik: 0.4017, // 0,4434 x 27,0 / 29,8 (GWP biogenik 27,0)
  gwpBiogenikCh4: 27.0,
  gridPln: 0.761, // kg CO2e / kWh
  gliserolDanMatriksAsumsi: 2.0, // kg CO2e / kg (asumsi sampai ada LCA primer)
};

export const HARGA = {
  listrikPerKwh: PRODUKSI_BATCH.tarifListrikPerKwh,
  kulitPerKg: 500, // Tarif seragam Rp500/kg untuk seluruh pemasok
  jualPerKantong: 450, // Harga jual B2B standar
  cetakLogoPerKantong: 15, // Jasa cetak logo tinta kedelai
  ampasKomposPerKg: 800, // Opsional simulasi kompos
};

export const BIAYA_VARIABEL_BATCH = {
  pengumpulanDanPenjemputan: {
    beliKulit: 250_000, // 500 kg x Rp500
    penjemputan: 65_000,
    total: 315_000,
  },
  pengeringan: {
    kwh: PRODUKSI_BATCH.kwhPengeringan,
    total: 245_300, // 220 x 1.115
  },
  ekstraksiDanPemlastis: {
    asamSitrat: 42_000,
    gliserol: 193_600,
    total: 235_600,
  },
  compoundingMatriksAditif: 464_374,
  pencetakanDanPengemasan: {
    listrikEkstrusi: 82_287, // 73,8 x 1.115
    tinta: 18_500,
    kemasan: 35_000,
    total: 135_787,
  },
  subtotalSebelumCadangan: 1_396_061,
  cadangan10Persen: 139_606,
  totalBatch: 1_535_667, // Rp1.535.667 / 12.780 = Rp120,2 per kantong
};

export const BIAYA_TETAP_RINCIAN = {
  tunai: {
    upah4Pekerja: 10_630_920,
    thrDanBpjs: 1_977_000,
    sewa: 3_000_000,
    perawatanDanUjiMutu: 1_250_000,
    tunjangan3Pendiri: 4_500_000,
    pemasaran: 1_800_000,
    serverAdminListrikKantor: 1_200_000,
    subtotalTunai: 24_357_920,
  },
  penyusutanDanAmortisasi: 3_107_292,
  totalBulanan: 27_465_212, // Rp27.465.212
};

export const BIAYA_TETAP_BULANAN = BIAYA_TETAP_RINCIAN.totalBulanan;

export const INVESTASI_AWAL = {
  total: 377_500_000,
  items: [
    { item: "Mesin Blow Film", estimasi: 125_000_000, keterangan: "Lini ekstrusi film bioplastik" },
    { item: "Mesin Potong-Segel", estimasi: 35_000_000, keterangan: "Pemotongan & penyegelan kantong" },
    { item: "Mesin Pengering Heat Pump", estimasi: 24_000_000, keterangan: "Pengering suhu terkontrol (220 kWh/batch)" },
    { item: "Ekstraktor Pektin-Selulosa", estimasi: 18_500_000, keterangan: "Unit ekstraksi kapasitas 500 kg/batch" },
    { item: "Mesin Pencampur Biopolimer (Mixer)", estimasi: 12_000_000, keterangan: "Compounding serbuk, gliserol & matriks" },
    { item: "Kendaraan Roda Tiga", estimasi: 32_000_000, keterangan: "Armada penjemputan kulit jeruk" },
    { item: "Timbangan, Penepung & Alat Uji", estimasi: 8_000_000, keterangan: "Penimbangan & pengujian mutu dasar" },
    { item: "Instalasi & Penyiapan Ruang", estimasi: 15_000_000, keterangan: "Listrik produksi & tata ruang kerja" },
    { item: "Perizinan & Legalitas Usaha", estimasi: 3_500_000, keterangan: "NIB, izin edar, dan dokumen legal" },
    { item: "Uji Sertifikasi Laboratorium Awal", estimasi: 8_500_000, keterangan: "Target uji SNI 7188-7:2022" },
    { item: "Sistem Web Ledger", estimasi: 6_000_000, keterangan: "Oranova Sustainability Accounting Ledger" },
    { item: "Modal Kerja Awal", estimasi: 90_000_000, keterangan: "Operasional & cadangan bahan baku awal" },
  ],
  proyeksi5Tahun: {
    npvJuta: 247.4,
    diskontoPersen: 14,
    irrPersen: 30.1,
    paybackTahun: 3.3,
  },
};

export const ECA_BATCH = {
  penghematanBahanRp: 264_280,
  biayaPembuanganDihindariRp: 75_000,
  pendapatanPemasokRp: 250_000,
  manfaatLingkunganSosialRp: 325_000, // 75.000 + 250.000
};

export const KAPASITAS_MODUL_1 = 150_000; // kantong/bulan

export const TIER_HARGA_B2B = [
  {
    tier: "Tier 1 (Starter)",
    minUnit: 0,
    maxUnit: 49_999,
    rentang: "< 50.000 kantong/bln",
    hargaPerUnit: 480,
    diskon: "Harga Awal",
  },
  {
    tier: "Tier 2 (Regional)",
    minUnit: 50_000,
    maxUnit: 200_000,
    rentang: "50.000 – 200.000 kantong/bln",
    hargaPerUnit: 450,
    diskon: "Hemat 6,3%",
  },
  {
    tier: "Tier 3 (Nasional)",
    minUnit: 200_001,
    maxUnit: Infinity,
    rentang: "> 200.000 kantong/bln",
    hargaPerUnit: 420,
    diskon: "Hemat 12,5%",
  },
];

// Skenario pilot (data simulasi)
export const KANTONG_BULANAN = [9_000, 18_000, 27_000, 36_000, 45_000, 45_000]; // Total 180.000
export const TOTAL_KANTONG_PILOT = 180_000;
export const TARGET_REDUKSI_HDPE_KG = 3_000;

export const PILOT_STATS = {
  kantong: 180_000,
  kulitKg: 7_042, // (500 / 12.780) x 180.000 = 7.042,25 kg
  hdpeKg: 1_462, // 180.000 x 0,00812 = 1.461,6 kg
  pemasokCount: 18,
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
    status: "Simulasi: Selesai",
  },
  batch: {
    id: "BCH-2027-011",
    kulitInputKg: 500,
    pemasokCount: 6,
    outputTeoretis: 12_780,
    outputAktualQc: 12_500,
  },
  setoran: {
    id: "STR-2027-0291",
    pemasok: "Es Jeruk Bu Sari",
    beratKg: 12.5,
    status: "Simulasi: Dibayar",
    batchId: "BCH-2027-011",
  },
};
