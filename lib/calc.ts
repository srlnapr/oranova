import { KANTONG, EF, ENERGI, FORMULASI, KADAR_AIR, HARGA, BIAYA_TETAP_BULANAN } from "./constants";

/**
 * Hitung dampak emisi per kantong Oranova (Skenario B: pengering heat pump)
 */
export function hitungDampakKantong(jumlahKantong: number, _skenario?: string) {
  // 1. Kresek HDPE yang digantikan
  const kresekKg = jumlahKantong * KANTONG.kresekKg;
  // Emisi kresek HDPE dihindari = resin + ekstrusi film (sekitar 0.0156 kg CO2e / kantong)
  const co2eHdpeDihindari = kresekKg * (EF.hdpeResin + ENERGI.ekstrusiKwhPerKg * EF.grid);

  // 2. Kulit jeruk basah yang dialihkan dari TPA
  // 1 kantong butuh ~39.1 g kulit basah
  const kulitBasahPerKantongKg = 0.0391;
  const kulitBasahKg = jumlahKantong * kulitBasahPerKantongKg;
  const co2eMetanaTpaDihindari = kulitBasahKg * EF.metanaTpa;

  // 3. Emisi produksi Oranova (gliserol, gula, listrik heat pump, listrik ekstrusi)
  const co2eProduksiSendiri = jumlahKantong * 0.0142; // Skenario B

  // 4. Net Avoided CO2e
  const netCo2eDihindari = co2eHdpeDihindari + co2eMetanaTpaDihindari - co2eProduksiSendiri;

  return {
    jumlahKantong,
    kresekKg,
    kulitBasahKg,
    co2eHdpeDihindari,
    co2eMetanaTpaDihindari,
    co2eProduksiSendiri,
    netCo2eDihindari,
    // Convenience aliases
    netEmisiTerhindarKg: netCo2eDihindari,
    kantongHdpeDigantikanKg: kresekKg,
    kulitJerukBasahKg: kulitBasahKg,
    emisiProduksiHdpeKg: co2eHdpeDihindari,
    emisiMetanaTpaTerhindarKg: co2eMetanaTpaDihindari,
    emisiPengeringanOranovaKg: co2eProduksiSendiri,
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
 * Hitung Activity-Based Costing (ABC) per batch 500 kg kulit
 */
export function hitungAbcBatch(volumeBulananKantong = 45_000) {
  const kulitInputKg = 500;
  const outputTeoretis = 12_780; // kantong

  // 1. Pengumpulan & sortasi (beli ke UMKM)
  const biayaSortasi = kulitInputKg * HARGA.kulitPerKg; // Rp 250.000

  // 2. Pengeringan & penepungan (326.9 kg air * 0.242 kWh/kg = 79.1 kWh)
  const kwhPengering = 79.1;
  const biayaPengeringan = kwhPengering * HARGA.listrikPerKwh; // Rp 88.197

  // 3a. Gliserol 12.1 kg
  const biayaGliserol = 12.1 * HARGA.gliserolPerKg; // Rp 193.827
  // 3b. Gula 24.2 kg
  const biayaGula = 24.2 * HARGA.gulaPerKg; // Rp 464.919

  // 4. Ekstrusi film (210.8 kg * 0.35 kWh = 73.8 kWh)
  const kwhExtruder = 73.8;
  const biayaEkstrusi = kwhExtruder * HARGA.listrikPerKwh; // Rp 82.228

  const subtotalVariabel = biayaSortasi + biayaPengeringan + biayaGliserol + biayaGula + biayaEkstrusi; // ~ Rp 1.079.171
  const biayaVariabelPerKantong = subtotalVariabel / outputTeoretis; // ~ Rp 84,4

  // 5. Alokasi biaya tetap bulanan (Rp 20.240.360 / volumeBulanan)
  const tarifTetapPerKantong = BIAYA_TETAP_BULANAN / volumeBulananKantong;
  const alokasiTetapBatch = tarifTetapPerKantong * outputTeoretis;

  const totalBiayaBatch = subtotalVariabel + alokasiTetapBatch;
  const hppPerKantong = totalBiayaBatch / outputTeoretis;

  const rincianAktivitas: ActivityDetail[] = [
    {
      no: 1,
      nama: "Pengumpulan & Sortasi Kulit",
      costDriver: "Kg kulit jeruk segar",
      konsumsiDriver: "500 kg",
      tarifDriver: "Rp 500 / kg",
      totalBiayaPool: biayaSortasi,
      biayaPerKantong: biayaSortasi / outputTeoretis,
    },
    {
      no: 2,
      nama: "Pengeringan Heat Pump",
      costDriver: "kWh listrik pengering",
      konsumsiDriver: "79,1 kWh",
      tarifDriver: "Rp 1.115 / kWh",
      totalBiayaPool: biayaPengeringan,
      biayaPerKantong: biayaPengeringan / outputTeoretis,
    },
    {
      no: 3,
      nama: "Formulasi Gliserol",
      costDriver: "Kg gliserol USP",
      konsumsiDriver: "12,1 kg",
      tarifDriver: "Rp 16.019 / kg",
      totalBiayaPool: biayaGliserol,
      biayaPerKantong: biayaGliserol / outputTeoretis,
    },
    {
      no: 4,
      nama: "Formulasi Gula/Pati & Aditif",
      costDriver: "Kg bahan matriks",
      konsumsiDriver: "24,2 kg",
      tarifDriver: "Rp 19.212 / kg",
      totalBiayaPool: biayaGula,
      biayaPerKantong: biayaGula / outputTeoretis,
    },
    {
      no: 5,
      nama: "Ekstrusi & Pembuatan Kantong",
      costDriver: "kWh mesin ekstruder",
      konsumsiDriver: "73,8 kWh",
      tarifDriver: "Rp 1.115 / kWh",
      totalBiayaPool: biayaEkstrusi,
      biayaPerKantong: biayaEkstrusi / outputTeoretis,
    },
  ];

  return {
    kulitInputKg,
    outputTeoretis,
    biayaSortasi,
    biayaPengeringan,
    biayaGliserol,
    biayaGula,
    biayaEkstrusi,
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
 * Hitung BEP (Break-Even Point)
 * Mendukung pemanggilan fleksibel hitungBep(hargaJual, biayaTetap, biayaVariabel) atau hitungBep(hargaJual, biayaVariabel, biayaTetap)
 */
export function hitungBep(
  hargaJual = HARGA.jualPerKantong,
  arg2: number = BIAYA_TETAP_BULANAN,
  arg3: number = 84.44
) {
  // Jika arg2 lebih kecil dari 1000, kemungkinan arg2 adalah biayaVariabel
  let biayaTetap = BIAYA_TETAP_BULANAN;
  let biayaVariabel = 84.44;

  if (arg2 < 1000) {
    biayaVariabel = arg2;
    biayaTetap = arg3 > 1000 ? arg3 : BIAYA_TETAP_BULANAN;
  } else {
    biayaTetap = arg2;
    biayaVariabel = arg3;
  }

  const marginKontribusi = hargaJual - biayaVariabel;
  const bepUnit = Math.ceil(biayaTetap / Math.max(marginKontribusi, 1));
  const bepRupiah = bepUnit * hargaJual;

  return {
    hargaJual,
    biayaTetap,
    biayaVariabel,
    marginKontribusi,
    bepUnit,
    // Convenience aliases
    bepUnitPerBulan: bepUnit,
    marginKontribusiPerUnit: marginKontribusi,
    bepRupiahPerBulan: bepRupiah,
  };
}
