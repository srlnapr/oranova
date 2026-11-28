# Brief MVP Website — Bioplastik Kulit Jeruk (NYBPC Accountant 2027)

Nov 24, 2026 · @serlin aprilia

## Ringkasan MVP

MVP website ini adalah satu aplikasi Next.js: landing page publik plus tiga portal (Ritel, UMKM, Internal) yang membaca satu set data yang sama. Dengan begitu, setiap angka dampak di dashboard ritel bisa dilacak mundur sampai ke UMKM pemasok kulit jeruknya.

**Nama produk: Oranova (Orange + Innovation).** Tagline: "From Peel to Possibility."

| Bagian | Route | Pengguna | Fungsinya di depan juri | Prioritas |
| --- | --- | --- | --- | --- |
| Landing page | `/` | Calon klien ritel, juri | Menjual proposisi "kantong + data kepatuhan PSPK" | P0 |
| Lacak Kantong | `/lacak/[id]` | Siapa pun yang scan QR di prototipe kantong | Demo ketertelusuran langsung dari sampel fisik | P0 |
| Dashboard Klien Ritel | `/ritel` | Tim ESG / keberlanjutan ritel | Kepatuhan PSPK 2, emisi Scope 3 | P0 |
| Portal Pemasok UMKM | `/umkm` | Pemilik usaha jeruk peras | Catat setoran limbah, lihat pendapatan | P0 |
| Panel Internal | `/internal` | Tim keuangan perusahaan, juri IAI | Ledger, HPP ABC, simulasi BEP, ECA | P0 |
| Metodologi | `/metodologi` | Auditor, juri | Transparansi rumus dan faktor emisi | P1 |

Prinsip yang dipegang di seluruh MVP:

- **Angka tidak di-hardcode.** Data hanya menyimpan kuantitas mentah (kg, pcs, Rp). Semua dampak (CO2e, plastik tergantikan, HPP, BEP) dihitung lewat satu file rumus, `lib/calc.ts`. Ini poin jual ke juri akuntansi: rumus di proposal = rumus di kode.
- **Setiap angka bisa diklik ke asalnya.** Angka di dashboard punya tautan ke ID Pesanan → ID Batch → ID Setoran.
- **Label "Data simulasi" di setiap halaman.** Konsisten dengan sikap anti-*greenwashing* di proposal.
- **Klien ritel fiktif ("MartKita")**, bukan nama Indomaret/Alfamart, karena volume pesanannya masih skenario. Nama ritel nyata cukup disebut di proposal sebagai target pasar.
- **Tanpa login sungguhan.** Halaman `/masuk` berisi tiga kartu peran (Ritel, UMKM, Internal) yang langsung membuka portalnya.

## Sitemap & alur ketertelusuran

Ketiga portal menulis ke satu rantai data: UMKM mencatat setoran, panel internal menggabungkannya jadi batch, dan ritel memesan dari batch itu. Halaman Lacak dan Ledger membaca rantai yang sama dari arah sebaliknya.

&#91;embedded content: Sitemap & rantai ketertelusuran · 3 portal, 4 entitas\]

Landing page (`/`), Metodologi (`/metodologi`), dan pemilih peran (`/masuk`) berada di luar rantai ini: ketiganya hanya menampilkan dan mengarahkan ke portal.

## Identitas visual

Identitas Oranova (Orange + Innovation) dibangun dari empat warna brand: oranye kulit jeruk sebagai aksen, hijau tua sebagai warna kepercayaan, krem sebagai latar, dan charcoal untuk teks. Nuansanya mengikuti tagline **"From Peel to Possibility"**: hangat dan organik di landing page, lebih tenang di dashboard, dengan oranye hanya untuk aksi dan sorotan.

### Color system

Empat warna inti dari brand:

| Token | Nama | Hex | Peran |
| --- | --- | --- | --- |
| `peel` | Oranova Orange | `#D98238` | Tombol CTA landing, highlight, ikon, logo. Teks di atasnya `#343A32` bold minimal 18 px (kontras 4,0:1, lolos WCAG AA untuk teks besar). Jangan dipakai sebagai warna teks di atas krem (hanya 2,5:1). |
| `leaf` | Grove Green | `#405C43` | Sidebar dashboard, footer, tombol utama di dashboard (teks krem, kontras 6,3:1), angka CO2e |
| `pith` | Peel Cream | `#F3EBDD` | Latar landing page, teks di atas hijau |
| `ink` | Charcoal | `#343A32` | Teks utama dan heading (kontras 9,9:1 di atas krem) |

Warna turunan untuk kebutuhan UI (diturunkan dari empat warna di atas):

| Token | Hex | Peran |
| --- | --- | --- |
| `peel-ink` | `#9A4F14` | Teks atau link oranye di atas krem/putih (5,1:1), hover tombol oranye |
| `zest` | `#F0C9A3` | Tint oranye: badge, latar kartu sorotan, highlight angka hero |
| `sprout` | `#8DA38E` | Tint hijau: isi progress bar, badge status Selesai |
| `paper` | `#FAF6EF` | Latar area konten dashboard; kartu tetap `#FFFFFF` |
| `line` | `#E2D7C3` | Border kartu, garis tabel |
| `muted` | `#5E625A` | Teks sekunder dan label sumbu chart (5,4:1 di atas krem) |
| `danger` | `#B3402E` | Error form, status ditolak QC (5,7:1 di atas putih) |

Status "menunggu" atau "di bawah jalur" memakai `peel` dengan teks `ink`; tidak perlu warna kuning terpisah.

Warna chart, satu warna untuk satu metrik di semua halaman. Warnanya dipilih sesuai makna:

- **kg kulit jeruk diselamatkan dari TPA** → `peel` `#D98238` (warna kulit jeruk)
- **kg kresek HDPE tergantikan** → `ink` `#343A32` (plastik fosil)
- **kg CO2e dihindari** → `leaf` `#405C43`
- Pembanding/baseline (kresek, biaya TPA, skenario lain) → abu `#A8A49A`

### Tipografi

| Peran | Font (Google Fonts, via `next/font`) | Pemakaian |
| --- | --- | --- |
| Display | **Fraunces** (600, sedikit *soft*) | Headline landing page, angka besar di hero dan impact counter |
| UI & body | **Plus Jakarta Sans** (400/500/700) | Semua teks lain, dashboard, form |
| Data & ID | **JetBrains Mono** (500) | ID ledger (`BCH-2027-011`), angka di tabel ledger dan kalkulator |

Skala: H1 56/64 px (mobile 36/44), H2 36/44, H3 24/32, body 16/26, caption 13/18. Semua angka di tabel pakai `font-variant-numeric: tabular-nums` dan format Indonesia (`1.250 kg`, `0,0330 kg CO2e`, `Rp 2.540.000`).

### Gaya komponen

- Radius 14 px untuk kartu, 10 px untuk tombol dan input, *pill* untuk badge.
- Bayangan sangat tipis (`0 1px 2px rgb(28 28 26 / .06)`); pemisah utama tetap border `line`.
- Badge status: Menunggu (`warning`), Diproduksi (`zest`), Dikirim (`peel`), Selesai (`sprout`).
- ID ledger selalu tampil sebagai *chip* mono dengan ikon salin, dan bisa diklik ke halaman lacak.
- Ilustrasi: irisan jeruk dan potongan kulit dengan tekstur pori halus (SVG flat), bukan foto stok. Foto hanya untuk prototipe kantong asli.
- Ikon: `lucide-react` (Leaf, Recycle, Factory, Store, ReceiptText, ShieldCheck, ScanLine).

## Landing page

Landing page punya satu tugas: meyakinkan manajer keberlanjutan ritel bahwa Oranova menjual **kantong sekaligus data kepatuhan**, lalu mengarahkan mereka ke demo dashboard. Urutannya 12 section, dari atas ke bawah. Angka dampak di bawah dihitung dari data riset dan skenario pilot 5 gerai, dan diberi label "Skenario pilot".

### 1. Navbar (sticky)

- Kiri: logo Oranova (irisan jeruk + daun).
- Tengah: Produk · Cara Kerja · Dampak · Metodologi · Untuk UMKM
- Kanan: link **Masuk** dan tombol **Minta Sampel** (`peel`).

### 2. Hero

- **Eyebrow:** From Peel to Possibility · Bioplastik kulit jeruk siap PSPK 2
- **Headline:** Kantong belanja dari kulit jeruk. Data emisinya ikut terkirim.
- **Subheadline:** Oranova memasok kantong bioplastik untuk ritel modern dari limbah kulit jeruk UMKM. Setiap pesanan dilengkapi sertifikat dampak dan data emisi Scope 3 yang siap masuk laporan keberlanjutan Anda.
- **CTA utama:** Lihat Demo Dashboard → `/ritel`
- **CTA sekunder:** Lacak Kantong → `/lacak` (input ID batch atau scan QR)
- **Trust strip kecil:** Selaras PSPK 1 & PSPK 2 · GHG Protocol Scope 3 (Kategori 1 & 5) · Faktor emisi IPCC
- **Visual:** mockup kantong oranye-krem dengan QR di bagian bawah, dikelilingi dua kartu mengambang: "`ORD-2027-0142` · 25.000 kantong · **826 kg CO2e dihindari**" dan "Asal: 978 kg kulit jeruk dari 6 UMKM".

### 3. Impact counter

Judul kecil: **Dampak pilot sejauh ini** (label: Skenario pilot 5 gerai, Jan–Jun 2027)

| Angka | Label |
| --- | --- |
| 180.000 | kantong terkirim ke ritel |
| 7.042 kg | kulit jeruk tidak jadi dibuang ke TPA |
| 1.462 kg | kresek HDPE tergantikan |
| 5,9 ton | CO2e bersih dihindari |
| 18 | UMKM jeruk peras jadi pemasok |

Angka dianimasikan *count-up* saat masuk viewport.

### 4. Masalah

- **Headline:** Dua masalah, satu tumpukan sampah.
- Kartu 1 — **Plastik sekali pakai makin dibatasi.** Ritel modern harus beralih dari kantong berbahan fosil, tapi alternatif yang ada mahal atau bersaing dengan bahan pangan.
- Kartu 2 — **Kulit jeruk membusuk di TPA.** Penjual es jeruk dan jus membuang kulit setiap hari. Di TPA, limbah organik ini menghasilkan gas metana.
- Kartu 3 — **Mulai 1 Januari 2027, emisi harus diungkap.** PSPK 1 dan PSPK 2 menuntut data keberlanjutan dan iklim yang terukur, termasuk dari rantai pasok (Scope 3). Kantong biasa tidak membawa data apa pun.

### 5. Cara kerja (4 langkah horizontal, terhubung garis)

- **Headline:** Dari gerobak jeruk ke laporan tahunan.

1. **UMKM setor kulit jeruk.** Setiap setoran ditimbang, difoto, dan mendapat ID Setoran. UMKM dibayar per kg.
2. **Diolah per batch.** Kulit dikeringkan, diekstrak pektin dan selulosanya, lalu dicetak jadi kantong. Setiap batch mencatat biaya dan outputnya.
3. **Ritel memesan.** Kantong dikirim ke cabang dengan QR ID Batch tercetak di bagian bawah.
4. **Sertifikat dampak terbit otomatis.** Angka plastik yang tergantikan, limbah yang dialihkan, dan CO2e yang dihindari siap dilampirkan ke laporan PSPK 2.

### 6. Value proposition (grid 2×2)

- **Headline:** Lebih dari pengganti plastik.
- **100% limbah, nol rebutan pangan.** Bahan bakunya kulit jeruk pascakonsumsi, bukan singkong atau jagung.
- **Harga yang masuk akal untuk ritel.** Bahan baku hampir gratis membuat HPP rendah. Biayanya kami hitung per aktivitas, bukan ditebak.
- **Kuat, antimikroba, wangi sitrus.** Pektin, selulosa, dan D-limonene alami membuat kantong cocok untuk produk segar.
- **Data siap audit di setiap pesanan.** Sertifikat dampak dan ekspor PSPK 2 merujuk ke batch produksi yang nyata.

### 7. Perbandingan

- **Headline:** Kenapa bukan plastik singkong?
- Tabel 2 kolom (Bioplastik singkong vs Oranova), 5 baris: Bahan baku · Struktur biaya · Karakteristik · Dampak sirkular · Nilai tambah akuntansi. Isi diringkas dari tabel bagian 3 guideline, maksimal 10 kata per sel. Kolom Oranova diberi latar `pith` dan ikon centang `sprout`.

### 8. Lacak kantong (section interaktif)

- **Headline:** Pegang kantongnya. Lacak asalnya.
- **Body:** Setiap kantong Oranova membawa kode batch. Masukkan kodenya, atau scan QR di bagian bawah kantong.
- Input + tombol **Lacak**. Placeholder: `BCH-2027-011`. Di bawahnya preview rantai mini: UMKM → Batch → Pesanan.
- Ini jembatan ke prototipe fisik: saat presentasi final, juri scan QR di sampel kantong dan langsung melihat halaman ini.

### 9. Untuk siapa (tabs)

- Tab **Ritel:** "Kantong ramah lingkungan dan data Scope 3 dalam satu pesanan." → Lihat Dashboard Ritel
- Tab **UMKM:** "Kulit jeruk Anda bukan sampah. Setor, kami jemput, Anda dibayar." → Gabung jadi Pemasok
- Tab **Auditor & Investor:** "Setiap angka punya rumus, sumber, dan jejak transaksinya." → Baca Metodologi

### 10. Metodologi (teaser)

- **Headline:** Angka kami bisa diaudit, bukan sekadar klaim.
- Satu rumus besar Net Avoided CO2e (versi ringkas) dengan tiga komponen berwarna: plastik tergantikan (`peel`) + metana TPA dihindari (`zest`) − emisi produksi sendiri (`leaf`).
- Link: Lihat rumus lengkap dan faktor emisi → `/metodologi`

### 11. FAQ (accordion)

- **Apakah kantongnya kuat untuk belanjaan?** Prototipe dirancang menahan 2–5 kg dan tahan percikan air sementara.
- **Berapa lama terurai?** Kantong terurai alami di tanah. Durasi pastinya menunggu hasil uji laboratorium.
- **Apakah data dampaknya bisa dipakai untuk laporan PSPK 2?** Ekspor laporan disusun mengikuti struktur pengungkapan emisi Scope 3, lengkap dengan faktor emisi dan sumbernya.
- **Bisakah logo ritel kami dicetak?** Bisa, dengan tinta berbasis kedelai.
- **Bagaimana UMKM bergabung?** Daftar lewat portal pemasok, lalu pilih jadwal penjemputan.

### 12. CTA penutup + footer

- **Headline:** Siap mengganti kantong plastik di cabang Anda?
- **Body:** Minta sampel kantong dan contoh sertifikat dampak untuk tim keberlanjutan Anda.
- **Tombol:** Minta Sampel · Lihat Demo Dashboard
- Footer (latar `leaf`): tagline, link halaman, "Dibuat untuk NYBPC Accountant 2027", dan catatan: "Seluruh data di situs ini adalah data simulasi untuk keperluan MVP."

## Dashboard Klien Ritel (`/ritel`)

Dashboard ini dibuat untuk tim ESG klien fiktif **MartKita** (5 cabang di Banyumas). Pertanyaan yang harus terjawab dalam 5 detik: "Berapa emisi yang sudah kami hindari, apakah target kami di jalur, dan mana datanya untuk laporan PSPK 2?"

**Layout:** sidebar kiri `leaf` (lebar 240 px) + area konten `paper`. Top bar berisi nama klien, filter periode **Bulanan / Kuartalan / Tahunan** (segmented control), pemilih rentang tanggal, dan badge "Data simulasi".

Menu sidebar: Ringkasan Dampak · Riwayat Pesanan · Sertifikat · Target · Cabang · Ekspor PSPK 2 · Metodologi

| Halaman | Isi & komponen | Prioritas |
| --- | --- | --- |
| **Ringkasan Dampak** `/ritel` | 4 kartu KPI: kantong diterima (180.000), plastik tergantikan (1.462 kg), kulit jeruk dialihkan (7.042 kg), CO2e dihindari (5.945 kg). Setiap kartu menampilkan perubahan vs periode sebelumnya. Di bawahnya: line chart CO2e per bulan, kartu progres target, tabel 5 pesanan terbaru. | P0 ★ |
| **Riwayat Pesanan** `/ritel/pesanan` | Tabel: ID Pesanan · Tanggal · Cabang · Unit · Nilai (Rp) · Plastik tergantikan (kg) · CO2e (kg) · ID Batch · Status · Aksi. Bisa dicari, difilter per cabang/status, diurutkan. Klik baris membuka drawer detail dampak pesanan. | P0 ★ |
| **Detail Pesanan** `/ritel/pesanan/[id]` | Ringkasan pesanan, rincian 3 komponen CO2e (plastik, metana, produksi), daftar batch asal, tombol **Unduh Sertifikat (PDF)**. | P0 ★ |
| **Sertifikat** `/ritel/sertifikat` | Grid kartu sertifikat per pesanan. Preview PDF berisi logo, nama klien, ID pesanan, ID batch, 3 angka dampak, rumus singkat, QR ke halaman lacak, dan catatan "Data simulasi". | P0 ★ |
| **Ekspor PSPK 2** `/ritel/ekspor` | Pilih periode → preview tabel → tombol **Unduh Excel** dan **Unduh PDF**. Dua bagian terpisah: inventaris Scope 3 Kategori 1 (jejak kantong yang dibeli) dan emisi dihindari (metana TPA, tidak dikurangkan dari inventaris). Kolom tabel: Kategori Scope 3 · Aktivitas · Kuantitas · Satuan · Faktor emisi · Sumber faktor · Emisi dihindari (kg CO2e) · Metode · ID referensi. | P0 ★ |
| **Target** `/ritel/target` | Form tetapkan target (metrik, angka, tahun), lalu progress bar `sprout`. Contoh: target 3.000 kg plastik 2027, realisasi 1.462 kg (48,7%), garis "jalur seharusnya" di 50% per akhir Juni. | P1 + |
| **Cabang** `/ritel/cabang` | Bar chart horizontal kantong per cabang + tabel peringkat kontribusi. | P1 + |

### Microcopy dashboard

- Sapaan: "Selamat datang, Tim Keberlanjutan MartKita"
- Judul KPI: "Plastik fosil tergantikan", "Kulit jeruk diselamatkan dari TPA", "Emisi bersih dihindari"
- Tooltip CO2e: "Dihitung dari plastik HDPE yang tergantikan + metana TPA yang dihindari − emisi produksi bioplastik. Lihat Metodologi."
- Kartu target (di jalur): "Anda 6,4 poin di atas jalur target tahunan."
- Kartu target (tertinggal): "Butuh sekitar 38 kg kresek tergantikan lagi untuk kembali ke jalur."
- Empty state pesanan: "Belum ada pesanan pada periode ini. Coba ubah filter periode."
- Toast ekspor: "Laporan PSPK 2 periode Jan–Jun 2027 berhasil diunduh."
- Footer sertifikat: "Angka di sertifikat ini dapat ditelusuri melalui ID batch yang tercantum."

### Brief tampilan Ringkasan Dampak (gaya clean)

Halaman `/ritel` memakai pola tiga kolom seperti referensi: sidebar putih di kiri, area kerja terang di tengah dengan kartu-kartu membulat, dan panel gelap di kanan berisi ilustrasi dan jadwal pengiriman. Kesannya lega dan ramah, tetapi setiap kartu tetap menjawab satu pertanyaan tim ESG.

&#91;embedded content: Wireframe Ringkasan Dampak · sidebar, 5 kartu, panel jadwal\]

Kotak bergaris tebal adalah satu-satunya elemen yang disorot di tiap area: kartu KPI CO2e, titik "Dikirim", bar bulan terakhir, kartu target hijau, dan tombol pesan.

#### Aturan visual

- **Kanvas:** latar `paper` `#FAF6EF`, kartu putih `#FFFFFF`, radius 20 px untuk kartu dan 12 px untuk tombol/input, bayangan sangat halus (`0 8px 24px rgb(52 58 50 / .06)`), tanpa border tebal.
- **Ruang:** jarak antar kartu 24 px, padding kartu 24 px, lebar konten tengah maks. 880 px. Satu kartu = satu pertanyaan.
- **Tipografi:** Plus Jakarta Sans. Sapaan 14 px `muted`, nama 28 px semibold, judul kartu 18 px semibold, angka KPI 26 px semibold, label 12 px `muted`.
- **Warna:** hanya satu elemen oranye yang "berteriak" per layar (bar bulan berjalan dan tombol utama). Sisanya tint `zest` `#F0C9A3`, hijau `leaf`, dan netral.
- **Ilustrasi:** flat, bentuk membulat, palet Oranova saja (kebun jeruk, gerobak es jeruk, gerai minimarket, kantong oranye). Dipakai di tiga tempat: kartu promo sidebar, ikon bulat di kartu, dan header panel kanan.
- **Ikon:** `lucide-react` outline 20 px, warna `muted`; item menu aktif berwarna `leaf` dengan teks semibold.

#### Isi per area

| Area | Komponen | Isi dan copy |
| --- | --- | --- |
| Sidebar kiri (putih, 240 px) | Logo, menu, kartu promo | Logo Oranova + tagline kecil "From Peel to Possibility". Menu: Ringkasan · Pesanan · Sertifikat · Target · Cabang · Ekspor PSPK 2 · Pengaturan. Kartu promo di bawah berilustrasi gerai: "Punya gerai baru? Tambahkan ke program Oranova." Tombol oranye **+ Pesan Kantong**. |
| Top bar | Pencarian, notifikasi, profil | Search pill: "Cari ID pesanan atau batch…". Lonceng dengan badge angka oranye (mis. 2: "Sertifikat ORD-2027-0142 terbit"). Avatar + "Tim ESG MartKita". |
| Sapaan | Teks | "Halo," lalu **Tim Keberlanjutan MartKita**, chip kecil "Skenario pilot · Jan–Jun 2027". |
| Kartu utama (kiri atas) | Alur pesanan dengan 4 titik bulat | Judul "Perjalanan pesanan terbaru", dropdown pilih pesanan (default `ORD-2027-0142`). Garis lengkung menghubungkan: **Kulit disetor** (6 UMKM) → **Diproduksi** (`BCH-2027-011`, `-012`) → **Dikirim** (Purwokerto Sudirman) → **Sertifikat terbit**. Titik aktif diberi tooltip gelap, mis. "826 kg CO2e". Klik titik membuka halaman lacak. |
| Tiga kartu KPI (kanan atas, bertumpuk) | Ikon bulat berilustrasi + label + angka + menu ⋯ | Kartu pertama disorot dengan latar `zest`: **CO2e dihindari · 5.945 kg**. Lalu **Kresek tergantikan · 1.462 kg** dan **Kulit jeruk diselamatkan · 7.042 kg**. Menu ⋯: Lihat rincian · Lihat rumus. |
| Bar chart (kiri bawah) | Bar membulat, 6 bulan | Judul "Emisi dihindari per bulan", subjudul "kg CO2e, dibanding periode lalu". Nilai Jan–Jun: 297 · 595 · 892 · 1.189 · 1.486 · 1.486. Bar bulan terakhir `peel`, sisanya `zest`, label bulan aktif tebal. Tombol outline **Ekspor PSPK 2** di kanan atas kartu. |
| Kartu target (kanan bawah, hijau `leaf`) | Gauge setengah lingkaran | Gauge gradasi `peel` → `sprout`, angka besar **48,7%** di tengah, label "dari target 3.000 kg kresek 2027". Teks bawah: "1,3 poin di bawah jalur. Butuh sekitar 38 kg lagi." Link krem "Atur target". |
| Panel kanan (gelap `ink` `#343A32`, 320 px) | Ilustrasi + daftar jadwal | Header ilustrasi kebun jeruk dan truk pengantar. Judul krem **Jadwal pengiriman**, subjudul "Pesanan yang sedang diproses untuk gerai Anda." Daftar 2–3 item: thumbnail ilustrasi gerai, nama gerai, jumlah kantong, tanggal dan jam. Contoh: "MartKita Sokaraja · 9.000 kantong · 1 Jul 2027 · 09.00" dan "MartKita Banyumas · 9.000 kantong · 3 Jul 2027 · 09.00". |

#### Interaksi dan responsif

- Hover kartu: bayangan sedikit naik; hover bar chart: tooltip gelap kecil dengan angka dan jumlah kantong bulan itu.
- Angka KPI berganti saat filter periode di top bar diubah, dengan animasi count-up singkat (300 ms).
- Lebar di bawah 1280 px: panel kanan turun ke bawah area tengah. Di bawah 768 px: sidebar jadi bottom navigation, kartu ditumpuk satu kolom dengan urutan KPI → target → alur pesanan → chart → jadwal.
- Empty state (belum ada pesanan): ilustrasi kantong kosong + "Belum ada pesanan di periode ini." dan tombol **+ Pesan Kantong**.

Portal UMKM dan Panel Internal memakai kerangka yang sama (sidebar putih, kartu membulat, satu aksen oranye). Bedanya, panel kanan gelap di Panel Internal diisi "Batch hari ini", dan di Portal UMKM (mobile) panel itu menjadi kartu "Jadwal jemput berikutnya".

## Portal Pemasok UMKM (`/umkm`, mobile-first)

Portal ini dirancang untuk dipakai satu tangan di HP oleh pemilik usaha jeruk peras. Bahasanya santai dan sopan ("Bu/Pak" tidak perlu, cukup "Anda"), tombolnya besar, dan angka uang selalu paling menonjol. Lebar desain 390 px; di desktop tampil sebagai kolom tengah dengan bingkai HP.

**Navigasi bawah:** Beranda · Setor · Jemput · Riwayat. Akun demo: **Es Jeruk Bu Sari** (UMKM fiktif, Purwokerto).

| Layar | Isi | Prioritas |
| --- | --- | --- |
| **Beranda** | Kartu saldo besar: "Pendapatan dari kulit jeruk bulan ini: Rp 75.000". Di bawahnya: total kg disetor (150 kg), jadwal jemput berikutnya, tombol besar **Catat Setoran Baru**. | P0 ★ |
| **Catat Setoran** `/umkm/setor` | Form: berat (kg, *stepper* + input angka), tanggal setor (default hari ini), jenis kulit (Jeruk peras / Jeruk nipis / Campuran), unggah foto bukti (kamera HP). Ringkasan sebelum kirim: "12,5 kg × Rp 500 = Rp 6.250". | P0 ★ |
| **Setoran Berhasil** | Layar sukses dengan ID baru `STR-2027-0318` (chip mono + tombol salin), status "Menunggu dijemput", dan catatan "ID ini akan tercatat di batch produksi dan bisa dilacak oleh ritel." | P0 ★ |
| **Riwayat & Pendapatan** `/umkm/riwayat` | Ringkasan atas: total kg sepanjang waktu, total insentif, jumlah setoran. Daftar kartu setoran: tanggal, kg, Rp, status (Menunggu / Dijemput / Masuk Batch `BCH-…` / Dibayar). Mini bar chart kg per minggu. | P0 ★ |
| **Jadwal Penjemputan** `/umkm/jemput` | Pilih tanggal (7 hari ke depan) dan slot (Pagi 07–10 · Siang 11–14 · Sore 15–18), perkiraan kg, catatan untuk kurir. Konfirmasi: "Kurir Oranova akan datang Kamis, 14 Jan, pukul 07.00–10.00." | P1 + |

### Microcopy UMKM

- Sapaan beranda: "Halo, Es Jeruk Bu Sari! Kulit jeruk Anda bulan ini sudah jadi 3.834 kantong belanja."
- Tombol utama: "Catat Setoran Baru"
- Hint foto: "Foto kulit jeruk di atas timbangan, supaya beratnya terlihat jelas."
- Validasi berat: "Berat minimal 1 kg per setoran."
- Sukses: "Setoran tercatat! Kami akan menjemput sesuai jadwal Anda."
- Empty state riwayat: "Belum ada setoran. Kulit jeruk hari ini bisa jadi pendapatan pertama Anda."
- Catatan pembayaran: "Insentif dibayar setiap Jumat untuk setoran yang sudah dijemput."

Setoran baru yang diisi saat demo disimpan di `localStorage` (lewat Zustand), jadi langsung muncul di riwayat tanpa backend.

## Panel Internal (`/internal`)

Ini halaman yang paling dinilai juri IAI, jadi setiap angka harus menampilkan rumusnya. Pola tiap kalkulator sama: **input di kiri, hasil + rumus di kanan**, dan tombol "Tampilkan perhitungan" yang membuka langkah hitungan baris per baris. Layout sama dengan dashboard ritel (sidebar `leaf`), menu: Ledger · Kalkulator HPP (ABC) · Simulasi BEP & Harga · Akuntansi Biaya Lingkungan.

### Ledger Ketertelusuran (P0 ★) `/internal/ledger`

- Kolom pencarian tunggal: terima ID Pesanan, ID Batch, ID Setoran, atau nama UMKM.
- Hasil berupa pohon 3 tingkat: **Pesanan** `ORD-2027-0142` → **Batch** `BCH-2027-011`, `BCH-2027-012` → **Setoran** `STR-2027-0291` … → **UMKM** (nama, kg, tanggal, foto, status bayar).
- Panel kanan menampilkan akumulasi per node: total kg kulit, biaya ABC batch, unit lulus QC, CO2e.
- Tabel audit trail di bawahnya: Waktu · Event (setoran dicatat, dijemput, masuk batch, QC, dikirim) · ID · Oleh.

### Kalkulator HPP Activity-Based Costing (P0 ★) `/internal/hpp`

Satu batch = 500 kg kulit basah → 173,1 kg serbuk → 210,8 kg bioplastik → **12.780 kantong** (teoretis, sebelum susut QC). Biaya variabelnya Rp84 per kantong, tetapi pada volume pilot Juni (45.000 kantong) HPP penuhnya **Rp534 per kantong** karena biaya tetap masih besar. Tarif dan konsumsinya bisa diedit di website:

| Aktivitas | Cost driver | Tarif (sumber) | Konsumsi per batch | Biaya |
| --- | --- | --- | --- | --- |
| 1. Pengumpulan & sortasi | kg kulit basah | Rp500/kg, harga beli ke UMKM (keputusan bisnis) | 500 kg | Rp250.000 |
| 2. Pengeringan & penepungan | kWh pengering | Rp1.114,74/kWh, tarif PLN I-3 ([Metro TV, Okt 2026](https://www.metrotvnews.com/read/KYVC0xdL-rincian-lengkap-tarif-listrik-periode-26-31-oktober-2026)) | 79,1 kWh (326,9 kg air × 0,242) | Rp88.197 |
| 3a. Pencampuran: gliserol | kg gliserol | Rp16.000/kg ([Indotrading](https://en.indotrading.com/jual-gliserin)) | 12,1 kg | Rp193.827 |
| 3b. Pencampuran: gula | kg gula | Rp19.189/kg, rata-rata nasional awal Nov 2026 ([BPS via BCA Sekuritas](https://bcasekuritas.co.id/latest-news/news/bps-catat-harga-gula-di-sejumlah-daerah-di-atas-hap)) | 24,2 kg | Rp464.919 |
| 4. Ekstrusi film | kWh extruder | Rp1.114,74/kWh | 73,8 kWh (210,8 kg × 0,35) | Rp82.228 |
| **Subtotal biaya variabel** |  |  |  | **Rp1.079.171 (Rp84/kantong)** |
| 5. Biaya tetap teralokasi | kantong | Rp20.240.360/bulan ÷ 45.000 kantong (Juni) = Rp449,79 | 12.780 kantong | Rp5.748.316 |
| **Total batch** |  |  |  | **Rp6.827.487 → HPP Rp534/kantong** |

Rincian biaya tetap Rp20.240.360 per bulan:

- Sewa gudang 400 m² di Purwokerto: Rp150 juta/tahun = Rp12.500.000/bulan ([Rumah123](https://www.rumah123.com/sewa/banyumas/purwokerto/gudang/)).
- Penyusutan extruder 5–10 kg/jam seharga Rp15.195.000 ([Tokopedia](https://www.tokopedia.com/ppmachine/extrusion-machine-mesin-ekstrusi-plastik-precious-plastic-1729818063917581660)), garis lurus 4 tahun (kelompok 1 UU PPh): Rp316.563/bulan.
- Gaji 3 operator × UMK Banyumas 2026 Rp2.474.598,99 ([Pemprov Jateng](https://jatengprov.go.id/?p=182990)): Rp7.423.797/bulan. Jumlah operator adalah rencana tim.

Yang belum masuk karena belum ada harganya: pengering heat pump, mesin penggiling, susut QC, maleat anhidrida, dan asam sitrat. Minta penawaran vendor, lalu tambahkan ke tabel.

### Simulasi BEP & Harga (P0 ★) `/internal/bep`

- Input default: biaya tetap Rp20.240.360/bulan, biaya variabel Rp84/kantong, harga jual B2B Rp450/kantong.
- Harga jual Rp450 adalah keputusan tim, diposisikan di antara kresek biasa (sekitar Rp248 per lembar, dari Rp30.500/kg × 8,12 g; [Tokopedia](https://www.tokopedia.com/booktoks/product?perpage=40)) dan kantong singkong eceran Rp1.730–2.374 per lembar ([Tokopedia](https://www.tokopedia.com/find/plastik-ramah-lingkungan-singkong)).
- **Slider volume** 20.000–150.000 kantong per bulan.
- Output: margin kontribusi Rp366/kantong, **BEP 55.302 kantong/bulan** (setara 6,1 gerai × 9.000 kantong), HPP per unit pada volume terpilih, dan laba/rugi bulanan.
- Chart: kurva HPP per unit turun mengikuti volume, garis harga jual, titik BEP ditandai.
- Narasi otomatis: "Pada 63.000 kantong/bulan (7 gerai), HPP per unit turun ke Rp405 dan laba bulanan Rp2.817.640."

### Akuntansi Biaya Lingkungan / ECA (P1 +) `/internal/eca`

- **Penghematan bahan baku per batch:** (Rp16.000 tapioka − Rp1.954 tepung kulit) × 173,1 kg = **Rp2.430.778**. Harga tapioka Rp16.000/kg per November 2026 ([Kontan](https://insight.kontan.co.id/news/penyelamatan-kerupuk-1)); biaya tepung kulit = (Rp250.000 + Rp88.197) ÷ 173,1 kg.
- **Nilai manfaat lingkungan per batch:** (Rp350 tipping fee + Rp500 pendapatan UMKM) × 500 kg = **Rp425.000**. Tipping fee Rp350.000/ton, dengan beberapa daerah sampai Rp500.000/ton ([RRI](https://rri.co.id/regional/2599613/pemkab-bekasi-pastikan-psel-beroperasi-tanpa-biaya-tipping-fee)).
- Catatan sensitivitas: harga tapioka baru naik dari sekitar Rp10.000/kg. Pada Rp10.000, penghematannya turun ke Rp1.392.412 per batch.
- Bar chart per bulan Jan–Jun 2027: biaya bila kulit dibuang ke TPA vs nilai kulit sebagai bahan baku. Tabelnya bisa diekspor ke Excel.

## Halaman Metodologi (`/metodologi`)

Halaman ini berupa dokumentasi publik satu kolom (lebar baca 720 px) dengan daftar isi lengket di kiri: Batas perhitungan · Rumus CO2e · Faktor emisi · HPP ABC · BEP · ECA · Ketertelusuran · Keterbatasan. Rumus ditulis dengan KaTeX, dan setiap rumus diberi contoh hitung untuk satu kantong.

Rumus utama yang ditampilkan:

```latex
\text{CO}_2\text{e dihindari} = (M_{plastik} \times EF_{plastik}) + (M_{jeruk} \times EF_{metana\,TPA}) - (M_{bioplastik} \times EF_{produksi})
```

```latex
\text{HPP per kantong} = \frac{\sum (\text{Tarif Aktivitas} \times \text{Konsumsi Driver}) + \text{Bahan Baku Langsung}}{\text{Output Lulus QC}}
```

```latex
\text{BEP (unit)} = \frac{\text{Total Biaya Tetap}}{\text{Harga Jual} - \text{Biaya Variabel per Kantong}}
```

### Parameter dan faktor emisi (semua bersumber)

Semua angka fisik dan faktor emisi di bawah diambil dari literatur atau data resmi. Rute proses yang dipakai adalah **film pektin-selulosa dari serbuk kulit jeruk utuh** (Batóri et al., 2019), bukan ekstraksi pektin murni, karena rute ini paling mirip dengan aktivitas di guideline (pengeringan, penepungan, pencampuran gliserol, ekstrusi).

| Parameter | Nilai | Satuan | Sumber |
| --- | --- | --- | --- |
| Massa kresek HDPE yang digantikan | 8,12 | g/kantong | [Environment Agency UK (2011)](https://assets.publishing.service.gov.uk/media/5a7bff74ed915d01ba1ca7c7/scho0711buan-e-e.pdf), Tabel 3.1. Cek pasar Indonesia: kresek Klin ukuran 35, 50 lembar = 387 g (7,7 g/lembar) ([Lazada](https://www.lazada.co.id/videodetail/?video_id=30216212653)) |
| Massa kantong Oranova | 16,49 | g/kantong | Environment Agency UK (2011), Tabel 3.1: kantong bioplastik pati-poliester, pembanding komersial terdekat |
| Formulasi film (per berat serbuk kulit) | gliserol 7%, gula 14%, maleat anhidrida 0,78% | % | [Batóri et al. (2019), Polymers 11(3):392](https://pmc.ncbi.nlm.nih.gov/articles/PMC6474150) → serbuk kulit = 82,1% massa kantong |
| Kadar air kulit jeruk segar / setelah dijemur | 71,4 / 17,37 | % | Studi ekstraksi minyak kulit jeruk SFME ([NASA ADS via science.gov](https://www.science.gov/topicpages/o/orange+peel+extract)) |
| Kulit jeruk segar per kantong | 39,1 | g | Dihitung: 13,54 g serbuk × (1 − 0,1737) ÷ (1 − 0,714) |
| Air yang diuapkan per kantong | 25,6 | g | Dihitung: 39,1 − 13,5 g |
| Energi ekstrusi film | 0,35 (rentang 0,32–0,38) | kWh/kg | Lini blown film komersial ([Plastics Technology](https://ptonline.com/products/five-layer-polyolefin-dedicated-film-line)) |
| Energi pengering heat pump | 0,242 | kWh/kg air | SMER 3,42–4,12 kg/kWh ([J. Sains & Teknologi Unri](https://jst.ejournal.unri.ac.id/index.php/JST/article/download/3998/3882)) |
| Panas laten penguapan air | 0,627 (2,257 MJ/kg) | kWh/kg air | Konstanta fisika; batas bawah teoretis untuk pemanas listrik biasa |
| EF resin HDPE (cradle-to-gate) | 1,612 | kg CO2e/kg | [Franklin Associates untuk ACC (2020)](https://americanchemistry.com/content/download/8059/file/Cradle-to-Gate-Life-Cycle-Analysis-of-High-Density-Polyethylene-HDPE-Resin.pdf), Tabel 6 |
| EF gliserol (dari inti sawit) | 2,48 | kg CO2e/kg | [Studi LCA gliserol sawit, Tabel 7 (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10030342/table/Tab7) |
| EF gula tebu | 0,77 | kg CO2e/kg | [Int. J. Life Cycle Assess. (2023)](https://link.springer.com/article/10.1007/s11367-023-02228-z) |
| EF metana TPA per kg kulit basah | 0,81 | kg CO2e/kg | Diturunkan dari parameter IPCC di bawah |
|  DOC sisa makanan (basis basah) | 0,15 (0,08–0,20) | fraksi | [IPCC 2006 Vol. 5 Bab 2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/5_Volume5/V5_2_Ch2_Waste_Data.pdf), Tabel 2.4 |
|  DOCf, F | 0,5 dan 0,5 | fraksi | [IPCC 2006 Vol. 5 Bab 3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/5_Volume5/V5_3_Ch3_SWDS.pdf), hlm. 3.13–3.15 |
|  MCF (TPA tidak terkategori) | 0,6 (0,4–1,0) | fraksi | IPCC 2006 Vol. 5 Bab 3, Tabel 3.1. Konteks: 66% dari 550 TPA di Indonesia masih *open dumping* per Januari 2026 ([Kompas](https://lestari.kompas.com/read/2026/02/13/184300086/66-persen-tpa-open-dumping-masa-operasionalnya-capai-batas-maksimal)) |
|  OX | 0 | fraksi | IPCC 2006 Vol. 5 Bab 3, Tabel 3.2 |
|  GWP100 CH4 non-fosil | 27,0 | kg CO2e/kg CH4 | IPCC AR6 WGI Tabel 7.15, via [GHG Protocol (2024)](https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values%20%28August%202024%29.pdf) |
| Faktor emisi grid Jawa-Madura-Bali | 0,87 | kg CO2/kWh | Kepmen ESDM No. 163.K/HK.02/MEM.S/2021, rentang 0,84–0,87 ([Antara](https://www.antaranews.com/berita/5601169/kai-kembangkan-113-unit-plts-di-92-lokasi-perkuat-transisi-energi-bersih)) |

Turunan EF metana TPA (Persamaan 3.2–3.3 IPCC 2006, OX = 0):

```latex
EF_{metana\,TPA} = DOC \times DOC_f \times MCF \times F \times \tfrac{16}{12} \times GWP_{CH_4} = 0{,}15 \times 0{,}5 \times 0{,}6 \times 0{,}5 \times \tfrac{16}{12} \times 27{,}0 = 0{,}81
```

### Hasil per kantong: tiga cara pengeringan

Cara mengeringkan kulit adalah penentu terbesar. Website memakai **skenario B (pengering heat pump) sebagai angka utama: 0,0330 kg CO2e bersih per kantong**, atau 826 kg untuk pesanan 25.000 kantong. Halaman Metodologi menampilkan ketiganya.

| Komponen (kg CO2e/kantong) | A. Jemur matahari | B. Pengering heat pump | C. Pemanas listrik biasa (batas bawah) |
| --- | --- | --- | --- |
| Kresek HDPE dihindari (resin + ekstrusi) | +0,0156 | +0,0156 | +0,0156 |
| Metana TPA dihindari (39,1 g kulit) | +0,0317 | +0,0317 | +0,0317 |
| Gliserol + gula | −0,0038 | −0,0038 | −0,0038 |
| Ekstrusi film Oranova | −0,0050 | −0,0050 | −0,0050 |
| Pengeringan kulit (25,6 g air) | 0 | −0,0054 | −0,0140 |
| **Emisi bersih dihindari** | **0,0384** | **0,0330** | **0,0245** |

Skenario C adalah batas bawah teoretis (efisiensi 100%); pengering listrik nyata bisa 2–4 kali lebih boros, sehingga hasil bersihnya bisa mendekati nol.

### Catatan yang perlu siap dijawab di depan juri

- **Untuk Scope 3 Kategori 1 klien, kantong Oranova hanya sedikit lebih rendah dari kresek:** 0,0142 vs 0,0156 kg CO2e per kantong (skenario B), sekitar 9% lebih rendah. Kantongnya dua kali lebih berat, jadi keunggulan iklimnya bukan dari bahan.
- **Dua pertiga manfaat datang dari metana TPA (0,0317 dari 0,0473 kg).** Ini potensi metana total yang lepas bertahun-tahun (model *first order decay*), dan berlaku hanya bila kulit memang akan dibuang ke TPA. Bila TPA setempat dangkal (MCF 0,4), EF metana turun ke 0,54.
- **Emisi dihindari tidak boleh dikurangkan dari inventaris Scope 1–3 klien.** Panduan WBCSD menegaskan *avoided emissions* dilaporkan terpisah ([WBCSD](https://wbcsd.org/actions/avoided-emissions); [GHG Protocol](https://GHGprotocol.org/sites/default/files/2023-03/18_WP_Comparative-Emissions_final.pdf)).
- **Hindari rute pektin murni.** LCA ekstraksi pektin dari kulit jeruk mencatat 9,69 kg CO2e per kg pektin (skenario dasar) dan 2,29 (skenario terbaik) ([ACS Engineering Au, 2021](https://pubs.acs.org/doi/pdf/10.1021/acsengineeringau.1c00025)). Dengan angka itu, manfaat bersih per kantong bisa negatif.
- **Kekuatan kantong belum terbukti.** Film Batóri mencapai kuat tarik 26,65 MPa, sedangkan kresek ritel 85,30 MPa ([Universitas Jember](https://repository.unej.ac.id/handle/123456789/124595)). Bila prototipe perlu lebih tebal dari 16,49 g, semua angka per kantong ikut berubah. Acuan uji: [SNI 7188-7:2022](https://enviliance.com/regions/southeast-asia/id/report_8024) (ekolabel kemasan bioplastik dapat dikompos).
- **Belum dihitung:** transport penjemputan, penggilingan, asam sitrat, maleat anhidrida, tinta, dan kemasan. Tambahkan begitu tim punya datanya.

Section "Keterbatasan" tetap wajib ada: angka proses berasal dari literatur skala lab dan industri, belum dari prototipe Oranova sendiri, dan belum diverifikasi pihak ketiga.

## Tech stack & struktur folder

Semuanya jalan di Next.js saja, tanpa database: data berupa file TypeScript, input demo disimpan di `localStorage`, dan deploy gratis ke Vercel. Nanti kalau mau naik ke backend sungguhan, cukup ganti isi folder `lib/data/` dengan pemanggilan API atau database.

| Kebutuhan | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js (versi stabil terbaru, App Router) + TypeScript | Satu repo untuk landing dan 3 portal; route group per peran |
| Styling | Tailwind CSS + token warna di bagian Identitas visual | Cepat, konsisten |
| Komponen UI | shadcn/ui (Card, Table, Tabs, Dialog, Drawer, Slider, Select, Badge, Toast/Sonner) | Komponen siap pakai, bisa di-*restyle* penuh |
| Chart | Recharts | Line, bar, donut, `ReferenceLine` untuk titik BEP |
| Tabel | TanStack Table | Cari, filter, urut di Riwayat Pesanan & Ledger |
| Form | react-hook-form + zod | Validasi form setoran dan target |
| State demo | Zustand + `persist` (localStorage) | Setoran baru dan target tersimpan antar halaman |
| PDF sertifikat & laporan | `@react-pdf/renderer` | Sertifikat dampak dan Ekspor PSPK 2 versi PDF, dibuat di browser |
| Excel | SheetJS (`xlsx`) | Ekspor PSPK 2 dan laporan ECA ke `.xlsx` |
| QR | `qrcode.react` | QR di sertifikat; QR prototipe kantong mengarah ke `/lacak/BCH-2027-011` |
| Rumus | KaTeX (`react-katex`) | Rumus di halaman Metodologi |
| Animasi | Framer Motion (`motion`) | Count-up hero, transisi kecil; secukupnya |
| Ikon & font | `lucide-react`, `next/font` (Fraunces, Plus Jakarta Sans, JetBrains Mono) |  |
| Format angka & tanggal | `Intl.NumberFormat('id-ID')`, `date-fns` locale `id` | Format Indonesia |
| Deploy | Vercel | URL publik untuk QR kantong dan juri |

Struktur folder yang disarankan:

```text
app/
  (marketing)/
    page.tsx                 # landing page
    metodologi/page.tsx
    lacak/page.tsx           # input ID / scan
    lacak/[id]/page.tsx      # rantai Pesanan → Batch → Setoran → UMKM
  masuk/page.tsx             # pilih peran (tanpa auth)
  ritel/
    layout.tsx               # sidebar + top bar + filter periode
    page.tsx                 # Ringkasan Dampak
    pesanan/page.tsx
    pesanan/[id]/page.tsx
    sertifikat/page.tsx
    ekspor/page.tsx
    target/page.tsx
    cabang/page.tsx
  umkm/
    layout.tsx               # bottom nav, bingkai mobile
    page.tsx                 # Beranda
    setor/page.tsx
    riwayat/page.tsx
    jemput/page.tsx
  internal/
    layout.tsx
    ledger/page.tsx
    hpp/page.tsx
    bep/page.tsx
    eca/page.tsx
components/
  ui/                        # shadcn
  charts/                    # ImpactTrend, BepChart, CostDonut, BranchBar
  ledger/                    # IdChip, TraceTree, AuditTrail
  pdf/                       # CertificatePdf, Pspk2ReportPdf
lib/
  data/                      # data: umkm.ts, setoran.ts, batch.ts, pesanan.ts, cabang.ts, klien.ts, target.ts
  constants.ts               # faktor emisi & asumsi per kantong
  calc.ts                    # semua rumus: co2e, hppAbc, bep, eca
  selectors.ts               # agregasi per periode/cabang, rantai ledger
  format.ts                  # rupiah(), kg(), co2e(), tanggal()
  store.ts                   # Zustand (setoran baru, target)
```

Aturan penting di kode: komponen tidak boleh menghitung sendiri. Semua angka dampak dan biaya diambil dari fungsi di `lib/calc.ts` dan `lib/selectors.ts`, supaya rumus di proposal, halaman Metodologi, dan dashboard selalu sama.

## Data riset & skenario demo

Angka fisik, emisi, dan harga di website sekarang berasal dari riset (lihat Metodologi dan Panel Internal). Yang tersisa hanya dua jenis angka yang memang tidak bisa diriset: **skenario pilot** (klien fiktif, jumlah gerai, jadwal masuknya gerai) dan **keputusan bisnis** (harga jual, harga beli kulit, jumlah operator). Keduanya diberi label di website.

### Dasar skenario pilot

| Parameter | Nilai | Dasar |
| --- | --- | --- |
| Pemakaian kantong per gerai | 300 lembar/hari ≈ 9.000/bulan | Data KLHK: 100 toko anggota APRINDO menghasilkan 10,95 juta lembar per tahun ([CNN Indonesia](https://www.cnnindonesia.com/gaya-hidup/20160222182308-277-112685/indonesia-penyumbang-)); 32 ribu toko berpotensi 9,6–11,68 juta lembar per hari ([Liputan6](https://www.liputan6.com/bisnis/read/2482292/ironis-ri-penyumbang-sampah-plastik-kedua-terbanyak-di-dunia)) |
| Klien dan gerai | MartKita (fiktif), 5 gerai, masuk bertahap 1 gerai per bulan Jan–Mei 2027 | Skenario |
| Kantong per bulan | 9.000 · 18.000 · 27.000 · 36.000 · 45.000 · 45.000 (total 180.000) | Dihitung |
| Kebutuhan kulit Juni | 1.760 kg, ± 98 kg per UMKM per bulan (18 UMKM, ± 3,3 kg/hari) | Dihitung. Pembanding: pedagang buah di pasar membuang 2–3 kg limbah jeruk per hari ([Poltekkes Yogyakarta](https://www.e-journal.poltekkesjogja.ac.id/index.php/Sanitasi/article/download/1026/734/2519)) |
| Harga beli kulit ke UMKM | Rp500/kg | Keputusan bisnis |
| Harga jual B2B | Rp450/kantong | Keputusan bisnis (pembanding di Panel Internal) |

Hasil skenario: 180.000 kantong, 1.462 kg kresek tergantikan, 7.042 kg kulit dialihkan dari TPA, dan **5.945 kg CO2e** dihindari (skenario B). Pilot 5 gerai belum mencapai BEP (45.000 vs 55.302 kantong/bulan); butuh minimal 7 gerai. Ini bisa jadi argumen di presentasi kenapa kerja sama dengan jaringan ritel besar penting.

### Entitas

| Entitas | Field utama | Jumlah di demo |
| --- | --- | --- |
| `Umkm` | id, nama, kecamatan, tarifPerKg (Rp500), tanggalBergabung | 18 |
| `Setoran` | id (`STR-2027-0001`), umkmId, tanggal, beratKg, fotoUrl, status (menunggu / dijemput / masuk\_batch / dibayar), batchId | ± 560 (rata-rata 12,5 kg) |
| `Batch` | id (`BCH-2027-001`), tanggalProduksi, setoranIds\[\], kulitInputKg (500), outputTeoretis (12.780), outputLulusQc (diisi setelah uji), kwhPengering, kwhExtruder | ± 15 |
| `Klien` | id, nama ("MartKita"), sektor | 1 |
| `Cabang` | id, klienId, nama, kota, bulanMulai | 5 |
| `Pesanan` | id (`ORD-2027-0101`), klienId, cabangId, tanggal, unit, hargaPerUnit (Rp450), batchIds\[\], status | ± 15 |
| `Target` | klienId, metrik, nilai, tahun | 1 (3.000 kg plastik, 2027) |

Setoran per UMKM dan pesanan per bulan bisa dibuat oleh `scripts/seed.ts` dengan random ber-*seed* tetap, asalkan totalnya mengikuti angka di atas.

### Konstanta

```ts
// lib/constants.ts — sumber tiap angka ada di bagian Metodologi & Panel Internal
export const KANTONG = { kresekKg: 0.00812, oranovaKg: 0.01649 };          // EA UK 2011
export const FORMULASI = { gliserol: 0.07, gula: 0.14, maleat: 0.0078 };   // per berat serbuk, Batóri 2019
export const KADAR_AIR = { kulitSegar: 0.714, serbuk: 0.1737 };
export const EF = { hdpeResin: 1.612, metanaTpa: 0.81, grid: 0.87, gliserol: 2.48, gula: 0.77 };
export const ENERGI = { ekstrusiKwhPerKg: 0.35, pengeringKwhPerKgAir: 0.242 }; // skenario B
export const HARGA = {
  listrikPerKwh: 1114.74, gliserolPerKg: 16000, gulaPerKg: 19189, tapiokaPerKg: 16000,
  tippingFeePerKg: 350,
  kulitPerKg: 500,        // keputusan bisnis
  jualPerKantong: 450,    // keputusan bisnis
};
export const BIAYA_TETAP_BULANAN = 12_500_000 + 316_563 + 7_423_797; // sewa + penyusutan + 3 operator
// turunan di lib/calc.ts: kulit 39,1 g/kantong, bersih 0,0330 kg CO2e/kantong, biaya variabel Rp84

// Skenario pilot
export const KANTONG_PER_GERAI_PER_BULAN = 9_000;
export const KANTONG_BULANAN = [9_000, 18_000, 27_000, 36_000, 45_000, 45_000];
export const KANTONG_CABANG = {
  'Purwokerto Sudirman': 54_000, // mulai Jan
  'Karangwangkal': 45_000,       // mulai Feb
  'Sokaraja': 36_000,            // mulai Mar
  'Ajibarang': 27_000,           // mulai Apr
  'Banyumas': 18_000,            // mulai Mei
};
```

### Record bintang (ditulis manual)

| ID | Isi | Dipakai di |
| --- | --- | --- |
| `ORD-2027-0142` | MartKita Purwokerto Sudirman, 25.000 kantong, Rp11.250.000, batch `BCH-2027-011` dan `-012`, status Selesai → 826 kg CO2e, 203 kg kresek, 978 kg kulit | Hero landing, detail pesanan, sertifikat |
| `BCH-2027-011` | 500 kg kulit dari 6 UMKM, 12.780 kantong teoretis, biaya variabel Rp1.079.171, HPP Rp534 (volume Juni) | QR prototipe kantong, kalkulator ABC, ledger |
| `STR-2027-0291` | Es Jeruk Bu Sari, 12,5 kg, status Dibayar, masuk `BCH-2027-011` | Contoh rantai ledger |
| UMKM `Es Jeruk Bu Sari` | Akun demo portal UMKM: 150 kg bulan ini, Rp75.000 | `/umkm` |

Angka turunan tidak disimpan di data; semuanya dihitung dari konstanta di atas oleh `lib/calc.ts`.

## Skenario demo juri & urutan build

Demo final idealnya 4–5 menit dan dimulai dari sampel kantong fisik, karena itu momen paling diingat juri.

1. **Pegang kantong, scan QR** → `/lacak/BCH-2027-011` muncul di layar: 6 UMKM asal, 500 kg kulit, 12.780 kantong, pesanan MartKita.
2. **Klik pesanan** `ORD-2027-0142` → masuk Dashboard Ritel: KPI 5,9 ton CO2e, target 48,7% (sedikit di bawah jalur).
3. **Unduh Sertifikat Dampak** pesanan itu (PDF) → tunjukkan ID batch dan rumusnya.
4. **Ekspor PSPK 2** periode Jan–Jun → buka file Excel, tunjukkan kolom faktor emisi dan sumber.
5. **Pindah ke Panel Internal** → Kalkulator ABC batch yang sama: HPP Rp534, dengan biaya variabel hanya Rp84.
6. **Geser slider BEP** dari 45.000 ke 63.000 kantong/bulan → HPP turun, BEP 55.302 terlewati.
7. **Tutup dengan ECA**: Rp2.430.778 penghematan bahan baku dan Rp425.000 nilai manfaat lingkungan per batch.
8. (Opsional) **Buka portal UMKM di HP**, catat setoran 12,5 kg → ID baru muncul di Ledger.

### Urutan build

P0 (fitur ★ di guideline) dulu sampai bisa didemokan ujung ke ujung, baru P1 (fitur +).

- [ ] Setup Next.js + Tailwind + shadcn, token warna dan font
- [ ] `lib/constants.ts`, `lib/calc.ts`, `lib/data/` + record bintang, `scripts/seed.ts`
- [ ] Halaman `/lacak/[id]` + komponen `TraceTree` (dipakai juga di Ledger)
- [ ] Landing page section 1–6, 8, 12
- [ ] Dashboard Ritel: Ringkasan, Riwayat Pesanan, Detail, Sertifikat PDF, Ekspor PSPK 2
- [ ] Panel Internal: Ledger, Kalkulator HPP ABC, Simulasi BEP
- [ ] Portal UMKM: Beranda, Catat Setoran, Riwayat
- [ ] Deploy Vercel, cetak QR ke `/lacak/BCH-2027-011` untuk prototipe kantong
- [ ] P1: Target, Cabang, Jadwal Penjemputan, ECA, halaman Metodologi, landing section 7, 9–11
- [ ] Ganti angka literatur dengan hasil ukur prototipe (massa kantong, kWh pengering dan extruder, susut QC), lalu cek ulang semua angka di proposal

Yang masih perlu diputuskan tim: nama produk final, dan apakah klien demo tetap fiktif atau boleh memakai nama ritel nyata dengan keterangan "simulasi".

## Sumber

Emisi dan proses:

- Environment Agency UK (2011). [Life cycle assessment of supermarket carrier bags](https://assets.publishing.service.gov.uk/media/5a7bff74ed915d01ba1ca7c7/scho0711buan-e-e.pdf). Tabel 3.1: kresek HDPE 8,12 g, kantong pati-poliester 16,49 g.
- Batóri V. et al. (2019). [The Effect of Glycerol, Sugar, and Maleic Anhydride on Pectin-Cellulose Thin Films Prepared from Orange Waste](https://pmc.ncbi.nlm.nih.gov/articles/PMC6474150). Polymers 11(3):392.
- Franklin Associates untuk ACC (2020). [Cradle-to-Gate LCA of HDPE Resin](https://americanchemistry.com/content/download/8059/file/Cradle-to-Gate-Life-Cycle-Analysis-of-High-Density-Polyethylene-HDPE-Resin.pdf).
- IPCC (2006). [Vol. 5 Bab 2](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/5_Volume5/V5_2_Ch2_Waste_Data.pdf) dan [Vol. 5 Bab 3](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/5_Volume5/V5_3_Ch3_SWDS.pdf).
- GHG Protocol (2024). [Global Warming Potential Values](https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values%20%28August%202024%29.pdf).
- Antara (2025). [Faktor emisi Jamali menurut Kepmen ESDM 163.K/2021](https://www.antaranews.com/berita/5601169/kai-kembangkan-113-unit-plts-di-92-lokasi-perkuat-transisi-energi-bersih).
- [Kadar air kulit jeruk segar dan kering (studi SFME, NASA ADS)](https://www.science.gov/topicpages/o/orange+peel+extract).
- [SEC pengering heat pump (J. Sains & Teknologi Unri)](https://jst.ejournal.unri.ac.id/index.php/JST/article/download/3998/3882).
- [Energi lini blown film 0,32–0,38 kWh/kg (Plastics Technology)](https://ptonline.com/products/five-layer-polyolefin-dedicated-film-line).
- [Jejak karbon gliserol sawit 2,48 kg CO2e/kg (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10030342/table/Tab7).
- [Gula tebu 0,77 kg CO2e/kg (Int. J. LCA, 2023)](https://link.springer.com/article/10.1007/s11367-023-02228-z).
- ACS Engineering Au (2021). [Sustainability Challenges and Opportunities in Pectin Extraction from Fruit Waste](https://pubs.acs.org/doi/pdf/10.1021/acsengineeringau.1c00025).
- [Kuat tarik kantong plastik Alfamart, Indomaret, dan pasar (Universitas Jember)](https://repository.unej.ac.id/handle/123456789/124595).
- [SNI 7188-7:2022 ekolabel kemasan bioplastik dapat dikompos (Enviliance)](https://enviliance.com/regions/southeast-asia/id/report_8024).
- [66% TPA masih open dumping, Januari 2026 (Kompas)](https://lestari.kompas.com/read/2026/02/13/184300086/66-persen-tpa-open-dumping-masa-operasionalnya-capai-batas-maksimal).
- WBCSD. [Guidance on Avoided Emissions](https://wbcsd.org/actions/avoided-emissions); GHG Protocol (2023). [Comparative Emissions Impacts of Products](https://GHGprotocol.org/sites/default/files/2023-03/18_WP_Comparative-Emissions_final.pdf).

Harga, upah, dan pasar:

- [Tarif listrik PLN I-3 Rp1.114,74/kWh (Metro TV, Okt 2026)](https://www.metrotvnews.com/read/KYVC0xdL-rincian-lengkap-tarif-listrik-periode-26-31-oktober-2026).
- [UMK Banyumas 2026 (Pemprov Jawa Tengah)](https://jatengprov.go.id/?p=182990).
- [Harga gula rata-rata nasional Nov 2026 (BPS via BCA Sekuritas)](https://bcasekuritas.co.id/latest-news/news/bps-catat-harga-gula-di-sejumlah-daerah-di-atas-hap).
- [Harga tapioka Nov 2026 (Kontan)](https://insight.kontan.co.id/news/penyelamatan-kerupuk-1).
- [Harga gliserin (Indotrading)](https://en.indotrading.com/jual-gliserin).
- [Tipping fee TPA (RRI)](https://rri.co.id/regional/2599613/pemkab-bekasi-pastikan-psel-beroperasi-tanpa-biaya-tipping-fee).
- [Sewa gudang Purwokerto (Rumah123)](https://www.rumah123.com/sewa/banyumas/purwokerto/gudang/).
- [Mesin extruder 5–10 kg/jam (Tokopedia)](https://www.tokopedia.com/ppmachine/extrusion-machine-mesin-ekstrusi-plastik-precious-plastic-1729818063917581660).
- [Kresek kiloan (Tokopedia)](https://www.tokopedia.com/booktoks/product?perpage=40), [kresek Klin 50 lembar 387 g (Lazada)](https://www.lazada.co.id/videodetail/?video_id=30216212653), dan [kantong singkong (Tokopedia)](https://www.tokopedia.com/find/plastik-ramah-lingkungan-singkong).
- Pemakaian kantong di ritel: [CNN Indonesia (2016)](https://www.cnnindonesia.com/gaya-hidup/20160222182308-277-112685/indonesia-penyumbang-) dan [Liputan6 (2016)](https://www.liputan6.com/bisnis/read/2482292/ironis-ri-penyumbang-sampah-plastik-kedua-terbanyak-di-dunia).
- [Limbah jeruk pedagang pasar 2–3 kg/hari (Poltekkes Yogyakarta)](https://www.e-journal.poltekkesjogja.ac.id/index.php/Sanitasi/article/download/1026/734/2519).
