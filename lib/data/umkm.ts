export interface Umkm {
  id: string;
  nama: string;
  pemilik: string;
  kecamatan: string;
  kota: string;
  tarifPerKg: number;
  tanggalBergabung: string;
  avatar: string;
}

export const UMKM_LIST: Umkm[] = [
  {
    id: "UMKM-001",
    nama: "Es Jeruk Bu Sari",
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
    pemilik: "Ahmad Fauzi",
    kecamatan: "Purwokerto Utara",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2026-12-18",
    avatar: "🥤",
  },
  {
    id: "UMKM-003",
    nama: "Warung Es Barokah",
    pemilik: "Bambang Sutrisno",
    kecamatan: "Sokaraja",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-01-05",
    avatar: "🧊",
  },
  {
    id: "UMKM-004",
    nama: "Kios Buah Manis Makmur",
    pemilik: "Hj. Siti Aminah",
    kecamatan: "Ajibarang",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-01-10",
    avatar: "🍋",
  },
  {
    id: "UMKM-005",
    nama: "Kedai Citrus Kita",
    pemilik: "Hendro Prasetyo",
    kecamatan: "Purwokerto Selatan",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-01-20",
    avatar: "🍹",
  },
  {
    id: "UMKM-006",
    nama: "Es Teler & Jus Nusantara",
    pemilik: "Dewi Lestari",
    kecamatan: "Banyumas Kota",
    kota: "Banyumas",
    tarifPerKg: 500,
    tanggalBergabung: "2027-02-01",
    avatar: "🍈",
  },
];
