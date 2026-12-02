# 02 — MODEL BISNIS, HARGA FINAL, PROFIT & BANK DATA

> Panduan penetapan harga, target keuangan, infrastruktur digital modal Rp0, dan model bisnis Bank Data BPS Sulbar.

---

## 1. Diagnosis Masalah & Model Dua Mesin

### 5 Hambatan Awal yang Harus Diselesaikan Sebelum Jualan
1. **Harga belum dikunci** → lead dingin di DM; **solusi:** kunci tabel pricelist final (§2).
2. **Belum ada bukti (0 testimoni)** → **solusi:** rekrut 3 klien pilot (diskon 50%) dalam 14 hari pertama untuk tukar testimoni + before-after.
3. **Belum ada jalur masuk 1 pintu** → **solusi:** `lynk.id/pitulabs` → WA template → Google Form 6 pertanyaan.
4. **Waktu habis di admin** → **solusi:** SOP revisi tertulis + library template Jamovi/R.
5. **Ketergantungan pada 1 orang** → **solusi:** batasi slot awal (8/bln), kerja batch, lalu rekrut asisten rev-share 30–40% setelah 15 proyek.

### Model Dua Mesin (Jalan Bersamaan)
| Aspek | Mesin A — Kas Lokal *(Prioritas)* | Mesin B — Audiens Nasional |
|---|---|---|
| **Produk** | Jasa olah data, kuesioner, pendampingan (tatap muka/WA) | Produk digital, Bank Data BPS, template, free tools, kelas |
| **Pasar** | Sulbar (Majene–Mamuju–Polman) & Sulteng (Palu) | Seluruh Indonesia (online) |
| **Porsi Waktu** | **70%** | **30%** |
| **Aturan** | Fokus utama hingga kas stabil | **Dilarang** memakan waktu Mesin A sampai Mesin A ≥ Rp3 juta/bln |

---

## 2. Pricelist Final & Aturan Main

Harga diposisikan **10–20% di bawah pasar nasional** (memakai harga psikologis), tetap di atas pemain termurah karena menawarkan tatap muka, respons cepat, dan pemahaman format kampus Sulbar.

### Daftar Harga Layanan Inti (Jamovi & R)
| Paket | Cakupan Layanan | Harga Final |
|---|---|---|
| **Konsultasi 15 Menit** | Cek judul + arah metode, tanpa olah data | **Gratis** *(pintu masuk)* |
| **Cek Cepat** | Review Bab 3/4 klien + catatan perbaikan | **Rp95.000** |
| **Olah Data Basic** | 1 analisis di Jamovi/R (validitas/reliabilitas/deskriptif/normalitas) | **Rp149.000** |
| **Kuesioner** | Pembuatan dari definisi operasional → Google Form siap sebar | **Rp149.000** |
| **Kelas Privat** | Pendampingan olah data legal Jamovi/R (1 sesi 90 menit, Zoom/tatap muka) | **Rp149.000** |
| **Olah Data Standar** | Regresi berganda + asumsi klasik + interpretasi | **Rp249.000** |
| **Bundling Hemat** | Paket Kuesioner + Olah Data Standar | **Rp349.000** *(hemat Rp49.000)* |
| **Olah Data Lengkap** | Full Bab 4 + interpretasi siap tulis + 2× revisi minor | **Rp399.000** |
| **PLS-SEM (R)** | Outer + inner model + bootstrapping + mediasi/moderasi (`seminr`/`cSEM`) | **Rp499.000** |
| **Add-on Interpretasi Bab 4** | Template kalimat + penjelasan per tabel | **Rp99.000** |
| **Add-on Kilat 24 Jam** | Prioritas antrean selesai 1 hari | **+30%** |

### Paket Ceruk & Ekspansi *(Opsional / On-Demand)*
| Paket | Cakupan | Acuan Harga |
|---|---|---|
| **Paket Agribisnis** | `R/C ratio`, `B/C ratio`, margin pemasaran, LQ, shift share, Cobb-Douglas | **Rp250.000–500.000** *(atau sejajar Standar/Lengkap)* |
| **Paket Bibliometrik & Sinta** | Pemetaan `VOSviewer` / `Biblioshiny` (R) + pendampingan metode artikel | **Mulai Rp300.000** |
| **Riset Instansi / Dosen** | Survei & analisis terapan non-mahasiswa | **2× tarif mahasiswa** |

> **Anchor Pembanding Pasar Nasional (untuk legitimasi harga coret/materi jualan):**
> Uji tunggal nasional Rp100–349rb · Regresi berganda Rp300–499rb · Paket lengkap olah data Rp500–900rb · PLS-SEM Rp400–949rb (RagamData Rp899rb, Restat Rp949rb) · CB-SEM/AMOS Rp800rb–2,2 jt · Konsultasi Rp100rb/30 mnt · Responden riil Rp400–2.000/orang *(belum perlu masuk jasa cari responden di awal karena butuh jaringan enumerator)*.

### 5 Aturan Harga yang Tidak Boleh Dilanggar
1. **DP 50% di muka:** Tanpa DP = tidak masuk papan antrean; pelunasan setelah output dicek klien. *(Paket ≥ Rp300rb dapat dicicil 2× secara fleksibel sebagai nilai tambah lokal).*
2. **Diskon terbatas hanya 3 alasan:** Klien pilot (maks. 3 orang @50% off), referral (potong Rp25.000), atau promo musim sepi/awal puncak (maks. 15%).
3. **Data berubah di tengah jalan:** Jika responden/file berubah setelah dikerjakan → olah ulang **50% harga paket**.
4. **Batas revisi tertulis:** Gratis **2× revisi minor**; lewat batas tersebut dikenakan **Rp50.000/revisi**.
5. **Eskalasi harga:** Naikkan harga **10–15% setelah terkumpul 10 testimoni** (jangan menunggu 100 proyek).

---

## 3. Matematika Target Profit & Papan KPI Mingguan

Asumsi tiket rata-rata **Rp250.000** (waktu efektif 2–4 jam/proyek, biaya software Rp0, margin kotor ≈ 100%; batasnya adalah **waktu**, bukan modal).

| Target Omzet/Bln | Proyek/Bln | Proyek/Minggu | Jam Kerja | Catatan Kapasitas |
|---|---|---|---|---|
| Rp2.500.000 | 10 | 2–3 | 20–40 jam | Aman dikerjakan solo |
| **Rp5.000.000** | **20** | **5** | **40–80 jam** | Target ideal bulan ke-3 |
| Rp8.000.000 | 32 | 8 | 64–128 jam | ⚠️ Melewati batas solo → wajib delegasi asisten |

**Turunan Funnel untuk 20 Proyek/Bulan** *(asumsi 50% DM → konsultasi, 40% konsultasi → bayar)*:
* 20 closing/bln ← **50 konsultasi/bln** ← **±100 DM masuk/bln (3–4 DM/hari)** ← **±2.000–3.000 kunjungan profil/bln**.
* **Fokus metrik harian:** Kejar **3–4 DM berkualitas/hari**, bukan mengejar angka 10.000 followers.

### Papan KPI Mingguan (Catat Setiap Minggu Malam)
| Metrik | Target Awal | Diagnosa Jika Melenceng |
|---|---|---|
| DM / pesan masuk | 15–25 / minggu | DM sedikit + closing bagus → perbaiki jangkauan, hook, & kanal offline |
| Konsultasi dilakukan | 6–10 / minggu | — |
| Proyek closing | 2–5 / minggu | DM banyak + closing rendah → perbaiki penawaran, harga, & kecepatan respons |
| Tiket rata-rata | ≥ Rp220.000 | Terlalu rendah → dorong bundling & paket Standar/Lengkap |
| Jam kerja / proyek | < 3 jam | Terlalu lama → pakai template/library; jika kewalahan, naikkan harga atau batasi slot |
| Sumber lead teratas | 1 kanal dominan | Lipatgandakan tenaga di kanal paling menghasilkan |

---

## 4. Infrastruktur Jualan Digital (Modal Rp0 → Bertahap)

| Fase | Platform & Setup | Biaya & Potongan | Kapan Pakai |
|---|---|---|---|
| **Fase 1 (Bulan 1–6)** | **`lynk.id` Basic** + **WA manual (QRIS/transfer pribadi)** | **Rp0/bln** (`lynk.id` potong **5%**/transaksi + tarik dana Rp5rb min. saldo Rp100rb; WA manual fee **0%**) | Mulai sekarang |
| **Fase 2** | **`lynk.id` Pro** + domain `.my.id` | **Rp99.000/bln** *(belum PPN 11%)*, fee turun ke **3%** + tarik gratis + custom domain (±Rp25–65rb/thn) | Baru balik modal jika omzet produk digital **≥ Rp5 juta/bln** |
| **Fase 3 (Jangka Panjang)** | Website sendiri (WordPress + SSL gratis) + **iPaymu**/QRIS (paling longgar untuk perorangan dibanding Midtrans/Xendit yang butuh NIB/NPWP) | ±Rp200.000–600.000/tahun pertama | Saat butuh SEO Google artikel penuh |

> **Peringatan kredibilitas:** Hindari menjual ulang paket generik *"ribuan produk digital PLR"* di `lynk.id` karena merusak citra spesialis laboratorium data.

---

## 5. Model Bisnis "Bank Data" BPS Sulbar (Mesin B)

### Aspek Legal (Wajib Dipatuhi)
* **Publikasi / Tabel Website BPS (PDF KDA/DDA, rilis):** **Legal dipakai komersial** & didistribusikan ke pihak ketiga dengan 3 syarat: (1) wajib sitasi lengkap (judul, tanggal akses, tautan asli), (2) cantumkan disclaimer *"hasil olahan pihak ketiga, bukan produk resmi BPS"*, dan (3) tanggung jawab penuh atas hasil olahan ada di Pitu Labs.
* **WebAPI BPS:** Gratis **hanya non-komersial**. Dilarang scraping massal via API untuk dijual tanpa Perjanjian Kerja Sama (PKS) resmi ke BPS Prov. Sulbar.

### Katalog Produk Bank Data Sulbar (Seri NASANG)
Nilai jualnya adalah **penghematan waktu** (data sudah diekstrak dari PDF/web, dibersihkan jadi format *tidy* siap olah, dilengkapi data dictionary, lembar sitasi, dan contoh syntax Jamovi/R).

| Produk | Isi | Harga Saran |
|---|---|---|
| **Lead Magnet (Rp0)** | IPM Sulbar 2015–2025 (CSV + panduan pakai) | **Gratis** *(tukar nomor WA)* |
| Indikator Sosial Sulbar | IPM, kemiskinan, pengangguran, stunting (CSV + grafik + contoh olah) | **Rp25.000** |
| Produksi Pertanian Sulbar | Kakao, kopi, kelapa per kabupaten + template hitung `R/C ratio` | **Rp25.000** |
| Tenaga Kerja & Keuangan Daerah | PAD, belanja daerah, naker (CSV panel) | **Rp25.000** |
| PDRB 6 Kabupaten Sulbar | ADHK & ADHB 2015–2025 (CSV tidy + dictionary + sitasi) | **Rp35.000** |
| Kecamatan Dalam Angka (Majene/Mamuju/Polman) | Penduduk, kesehatan, pendidikan per kecamatan (3 file Excel siap regresi) | **Rp50.000** |
| **Bundel Komplit Sulbar** | Semua dataset di atas + bonus template/syntax | **Rp99.000–149.000** |
| Jasa Ekstraksi Custom | *"Minta data BPS apa saja, kami rapikan siap olah"* | **Rp50.000–150.000** |

> **Peran strategis:** Margin satuan produk data kecil; nilai terbesarnya adalah sebagai **lead magnet**, **bahan konten mingguan** (*"Data Sulbar Minggu Ini"*), dan **bundling** dengan jasa olah data untuk menaikkan tiket rata-rata.
