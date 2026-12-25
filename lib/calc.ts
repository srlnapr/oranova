import {
  KANTONG,
  PRODUKSI_BATCH,
  EF,
  HARGA,
  BIAYA_VARIABEL_BATCH,
  BIAYA_TETAP_BULANAN,
} from "./constants";

/**
 * Hitung dampak emisi per jumlah kantong Oranova secara penuh (dibulatkan saat ditampilkan).
 * Memisahkan Jejak Produk Scope 3 Kategori 1 dan Emisi Bersih Dihindari.
 */
export function hitungDampakKantong(jumlahKantong: number, _skenario?: string) {
  const { outputTeoretis, kulitBasahKg: kulitPerBatchKg, kwhPengeringan, kwhEkstrusi, gliserolKg, matriksKg } =
    PRODUKSI_BATCH;

  // 1. HDPE digantikan: 8,12 g x 2,05 = 16,646 g CO2e / kantong
  const kresekKg = jumlahKantong * KANTONG.kresekKg;
  const co2eHdpeDihindari = kresekKg * EF.hdpeProduksi;

  // 2. Metana TPA dicegah: (500 / 12.780) kg x 0,4017 = 15,716 g CO2e / kantong
  const kulitBasahPerKantongKg = kulitPerBatchKg / outputTeoretis;
  const kulitBasahKg = jumlahKantong * kulitBasahPerKantongKg;
  const co2eMetanaTpaDihindari = kulitBasahKg * EF.metanaTpaBiogenik;

  // 3. Jejak produk Scope 3 Kategori 1 (proses + bahan)
  // Listrik proses: (220 + 73,8) x 0,761 / 12.780 = 17,495 g CO2e / kantong
  const co2eListrikProsesPerKantong = ((kwhPengeringan + kwhEkstrusi) * EF.gridPln) / outputTeoretis;
  // Gliserol & matriks: 36,3 kg x 2,0 / 12.780 = 5,681 g CO2e / kantong
  const co2eBahanPerKantong = ((gliserolKg + matriksKg) * EF.gliserolDanMatriksAsumsi) / outputTeoretis;

  const co2eListrikProses = jumlahKantong * co2eListrikProsesPerKantong;
  const co2eBahanPendukung = jumlahKantong * co2eBahanPerKantong;
  const jejakScope3Kategori1Kg = co2eListrikProses + co2eBahanPendukung; // 23,175 g / kantong

  // 4. Emisi bersih dihindari: 16,646 + 15,716 - 23,175 = 9,187 g / kantong (9,19 g)
  const netCo2eDihindari = co2eHdpeDihindari + co2eMetanaTpaDihindari - jejakScope3Kategori1Kg;

  return {
    jumlahKantong,
    kresekKg,
    kulitBasahKg,
    co2eHdpeDihindari,
    co2eMetanaTpaDihindari,
    co2eListrikProses,
    co2eBahanPendukung,
    co2eProduksiSendiri: jejakScope3Kategori1Kg,
    jejakScope3Kategori1Kg,
    netCo2eDihindari,
    // Convenience aliases
    netEmisiTerhindarKg: netCo2eDihindari,
    kantongHdpeDigantikanKg: kresekKg,
    kulitJerukBasahKg: kulitBasahKg,
    emisiProduksiHdpeKg: co2eHdpeDihindari,
    emisiMetanaTpaTerhindarKg: co2eMetanaTpaDihindari,
    emisiPengeringanOranovaKg: jejakScope3Kategori1Kg,
  };
}

export interface ActivityDetail {
  no: number;
  nama: string;
  costDriver: string;
  konsumsiDriver: string;
  tarifDriver: string;
  totalBiayaPool: number;
  biayaPerKantong: number;
}

/**
 * Hitung Activity-Based Costing (ABC) per batch 500 kg kulit (12.780 kantong teoretis)
 */
export function hitungAbcBatch(volumeBulananKantong = 45_000) {
  const { kulitBasahKg: kulitInputKg, outputTeoretis, outputAktualQc } = PRODUKSI_BATCH;
  const bv = BIAYA_VARIABEL_BATCH;

  const subtotalVariabel = bv.totalBatch; // Rp1.535.667 (termasuk cadangan 10% Rp139.606)
  const biayaVariabelPerKantong = subtotalVariabel / outputTeoretis; // Rp120,1617... -> tampil Rp120,2

  const tarifTetapPerKantong = BIAYA_TETAP_BULANAN / volumeBulananKantong;
  const alokasiTetapBatch = tarifTetapPerKantong * outputTeoretis;

  const totalBiayaBatch = subtotalVariabel + alokasiTetapBatch;
  const hppPerKantong = biayaVariabelPerKantong + tarifTetapPerKantong;

  const rincianAktivitas: ActivityDetail[] = [
    {
      no: 1,
      nama: "Pengumpulan & Penjemputan Kulit",
      costDriver: "Kg kulit jeruk basah + rit jemput",
      konsumsiDriver: "500 kg + logistik",
      tarifDriver: "Rp500/kg + Rp65.000",
      totalBiayaPool: bv.pengumpulanDanPenjemputan.total,
      biayaPerKantong: bv.pengumpulanDanPenjemputan.total / outputTeoretis,
    },
    {
      no: 2,
      nama: "Pengeringan Heat Pump",
      costDriver: "kWh listrik pengering",
      konsumsiDriver: "220 kWh",
      tarifDriver: "Rp1.115 / kWh",
      totalBiayaPool: bv.pengeringan.total,
      biayaPerKantong: bv.pengeringan.total / outputTeoretis,
    },
    {
      no: 3,
      nama: "Ekstraksi Pektin-Selulosa & Pemlastis",
      costDriver: "Asam sitrat + 12,1 kg gliserol",
      konsumsiDriver: "Batch + 12,1 kg",
      tarifDriver: "Rp42.000 + Rp193.600",
      totalBiayaPool: bv.ekstraksiDanPemlastis.total,
      biayaPerKantong: bv.ekstraksiDanPemlastis.total / outputTeoretis,
    },
    {
      no: 4,
      nama: "Compounding (Matriks & Aditif)",
      costDriver: "24,2 kg matriks & aditif",
      konsumsiDriver: "24,2 kg",
      tarifDriver: "Rp19.189 / kg",
      totalBiayaPool: bv.compoundingMatriksAditif,
      biayaPerKantong: bv.compoundingMatriksAditif / outputTeoretis,
    },
    {
      no: 5,
      nama: "Pencetakan & Pengemasan",
      costDriver: "73,8 kWh + tinta + kemasan",
      konsumsiDriver: "73,8 kWh + paket",
      tarifDriver: "Rp82.287 + Rp53.500",
      totalBiayaPool: bv.pencetakanDanPengemasan.total,
      biayaPerKantong: bv.pencetakanDanPengemasan.total / outputTeoretis,
    },
    {
      no: 6,
      nama: "Cadangan Biaya Variabel (10%)",
      costDriver: "10% dari subtotal Rp1.396.061",
      konsumsiDriver: "10%",
      tarifDriver: "Buffer varians proses",
      totalBiayaPool: bv.cadangan10Persen,
      biayaPerKantong: bv.cadangan10Persen / outputTeoretis,
    },
  ];

  return {
    kulitInputKg,
    outputTeoretis,
    outputAktualQc,
    subtotalVariabel,
    biayaVariabelPerKantong,
    alokasiTetapBatch,
    totalBiayaBatch,
    hppPerKantong,
    // Convenience aliases
    totalBiayaVariabelBatch: subtotalVariabel,
    biayaTetapBulanan: BIAYA_TETAP_BULANAN,
    alokasiOverheadTetapPerKantong: tarifTetapPerKantong,
    hppPenuhPerKantong: hppPerKantong,
    rincianAktivitas,
  };
}

/**
 * Hitung BEP (Break-Even Point) dengan nilai penuh
 * Default pendapatan sampingan ampas kompos = Rp0 (opsional via slider)
 */
export function hitungBep(
  hargaJual = HARGA.jualPerKantong,
  arg2: number = BIAYA_TETAP_BULANAN,
  arg3: number = BIAYA_VARIABEL_BATCH.totalBatch / PRODUKSI_BATCH.outputTeoretis,
  pendapatanSampinganPerUnit = 0
) {
  let biayaTetap = BIAYA_TETAP_BULANAN;
  let biayaVariabel = BIAYA_VARIABEL_BATCH.totalBatch / PRODUKSI_BATCH.outputTeoretis;

  if (arg2 < 1000) {
    biayaVariabel = arg2;
    biayaTetap = arg3 > 1000 ? arg3 : BIAYA_TETAP_BULANAN;
  } else {
    biayaTetap = arg2;
    biayaVariabel = arg3;
  }

  const marginKontribusi = hargaJual + pendapatanSampinganPerUnit - biayaVariabel;
  const bepUnit = Math.ceil(biayaTetap / Math.max(marginKontribusi, 1));
  const bepRupiah = bepUnit * hargaJual;

  return {
    hargaJual,
    biayaTetap,
    biayaVariabel,
    pendapatanSampinganPerUnit,
    marginKontribusi,
    bepUnit,
    // Convenience aliases
    bepUnitPerBulan: bepUnit,
    marginKontribusiPerUnit: marginKontribusi,
    bepRupiahPerBulan: bepRupiah,
  };
}
