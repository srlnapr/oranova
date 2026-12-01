export type JenisPemasok = "umkm" | "industri" | "bank_sampah";

export interface Pemasok {
  id: string;
  nama: string;
  jenis: JenisPemasok;
  pemilik: string;
  kecamatan: string;
  kota: string;
  tarifPerKg: number;
  tanggalBergabung: string;
  avatar: string;
  jumlahNasabah?: number; // khusus bank sampah
}

// Alias backward-compatible
export type Umkm = Pemasok;

export const PEMASOK_LIST: Pemasok[] = [
  {
    id: "UMKM-001",
    nama: "Es Jeruk Bu Sari",
    jenis: "umkm",
    pemilik: "Sari Wulandari",
    kecamatan: "Purwokerto Timur",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2026-12-15",
    avatar: "🍊",
  },
  {
    id: "UMKM-002",
    nama: "Jus Segar Berkah",
    jenis: "umkm",
    pemilik: "Ahmad Fauzi",
    kecamatan: "Purwokerto Utara",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2026-12-18",
    avatar: "🥤",
  },
  {
    id: "IND-001",
    nama: "PT Sari Buah Nusantara",
    jenis: "industri",
    pemilik: "Divisi Pengolahan Sitrun",
    kecamatan: "Sokaraja",
    kota: "Banyumas",
    tarifPerKg: 450,
    tanggalBergabung: "2027-01-05",
    avatar: "🏭",
  },
  {
    id: "IND-002",
    nama: "CV Segar Citrus Indonesia",
    jenis: "industri",
    pemilik: "Budi Santoso",
    kecamatan: "Ajibarang",
    kota: "Banyumas",
    tarifPerKg: 450,
    tanggalBergabung: "2027-01-10",
    avatar: "🏭",
  },
  {
    id: "BS-001",
    nama: "Bank Sampah Berseri Purwokerto",
    jenis: "bank_sampah",
    pemilik: "Ibu Ratna (Ketua)",
    kecamatan: "Purwokerto Selatan",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-01-20",
    avatar: "♻️",
    jumlahNasabah: 64,
  },
  {
    id: "UMKM-006",
    nama: "Es Teler & Jus Nusantara",
    jenis: "umkm",
    pemilik: "Dewi Lestari",
    kecamatan: "Banyumas Kota",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-02-01",
    avatar: "🍈",
  },
];

export const UMKM_LIST = PEMASOK_LIST;
