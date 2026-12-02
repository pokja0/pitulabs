# Review Produksi — Konten 2: Jebakan Passing Grade CPNS

**Status:** Final + VO terpadu, lulus `check --json` (`0` error, `0` warning) & verifikasi visual (`1080×1920`, `30 fps`, `66,5 detik` / `1995` frame, 14 scene).  
**Gaya Visual:** Pitu Labs — Clean Minimalist Explainer (`#FAFAF8`, `#063459`, `#FD9E07`, `#94A3B8`, `Poppins`).

---

## 1. Keputusan Kreatif & Integrasi VO

- **Alur terpilih (`Persimpangan Dua Pintu`):** Mengubah konsep passing grade menjadi perbandingan fisik dua pintu pada jabatan & jurusan identik (**S-1 Akuntansi — Analis Pengelolaan Keuangan APBN Ahli Pertama**), disertai logo resmi **Kejaksaan Agung** dan **Kementerian Perindustrian** serta pratinjau aplikasi nyata `CASN_Formasi_Explorer` di Scene 13.
- **Desain Karakter Orisinal Pitu Labs (`assets/pitu-explainer.js`):** Menggunakan siluet datar minimalis khas tanpa mulut (`#063459` untuk tokoh utama, `#94A3B8` untuk kerumunan pasif) yang dibedakan jelas dari referensi awal melalui **selempang diagonal `#FD9E07`** bergesper putih + tas selempang pinggul, kerah V kecil, kepala *squircle* bermata pil putih ekspresif (`normal`, `happy`, `shocked`, `stressed`, `confused`), serta sneaker minimalis bersol putih beraksen amber.
- **Watermark Awal, Tengah & Akhir (`compositions/watermark.html` · Track 4):** Lencana `@pitulabs` dengan ikon 7-node (`assets/icon-7node.png`) memakai 1 elemen media tunggal (`left: 124px; top: 196px;`) yang dianimasikan *fade* halus hanya di **awal (`0,12–4,15 s`, Scene 1)**, **tengah (`32,22–36,32 s`, Scene 8)**, dan **akhir (`61,18–66,33 s`, Scene 14)**.
- **Tata Letak Skala Penuh `9:16` (Revisi Akhir):** Seluruh judul atas dan kartu isi digeser turun (`top: 372–378 px` untuk tajuk utama, membuka jarak lega `~130 px` di bawah watermark; lantai diturunkan ke `y = 1510 px`) dengan ukuran tipografi (`54–74 px`), angka kunci (`98–128 px`), kartu lebar penuh (`756 px`), pratinjau aplikasi Radar Formasi (`756×344 px`), karakter (`scale 1,66×–1,80×`), serta pintu (`425–450 px`) tetap menjaga seluruh teks aman di atas batas tepi kanan TikTok (`y < 840 px`) dan batas bawah teks (`y: 288–1248`).
- **Storyline yang dibuang:** *Mesin Pencetak Tiket Antrean* dan *Benturan Angka Tipografi*.
- **Penyelarasan VO (`vo-cpns.wav` -> `vo-cpns-mastered.wav`):**
  - Rekaman VO (`64,75 s`) dimastering ke `48 kHz` stereo (`-16,6 LUFS`, `-4,5 dBTP`, `0` clipping) dan dipasang pada Track 3 (`data-start="0.15"`, `data-volume="1.15"`).
  - Titik potong ke-14 scene (`total 66,5 s`), tempo animasi internal (`scene01`–`scene14`), serta seluruh 29 klip SFX (Track 2) disinkronkan tepat ke jeda napas antar-kalimat VO sehingga tidak ada kalimat terpotong ataupun jeda hening panjang di antar-scene, dengan akhir video memberi ruang `1,60 s` tahanan kartu CTA sambil musik latar (`data-volume="0.16"`) melakukan *fade-out*.

---

## 2. Apa yang Diperiksa Visual vs Diukur

- **Diperiksa visual (`snapshot --review`):**
  - *Pass awal & perbaikan layout (`eade3678...` & `03a7941a...`):* Memperbaiki pemisahan stempel `GUGUR` dan kartu `401+` di Scene 11, penyelarasan kotak scan amber ke 3 kolom Radar Formasi + pil 1 baris di Scene 13, serta tata letak Scene 3, 4, 6, dan 9.
  - *Pass final + watermark awal/tengah/akhir (`ee7da1fd-fa2d-446e-b767-ae9614c3e494`):* Memeriksa `review-beats-1.jpg` dan `review-beats-2.jpg` (`29` titik ketukan dari seluruh 14 scene) — `@pitulabs` hanya muncul di awal (Scene 1), tengah (Scene 8), dan akhir (Scene 14) pada `x = 124 px, y = 196 px` dengan jarak lega `~130 px` di atas konten yang sudah diturunkan (`y = 372–378 px`), karakter siluet bermata pil tanpa mulut dengan selempang diagonal tampil bersih, dan teks sumber Scene 14 rata tengah rapi di bawah CTA.
- **Diukur secara programatik (`hyperframes check --json` & `hyperframes audio`):**
  - `check --json` (`7b0b5131-a029-4f8c-b639-fc9612835789.json`): `ok: true` — `runtime`, `layout` (`0` temuan), `contrast` (`23/23` lulus), `craft` (`532/532` sampel bersih), dan `audio` seluruhnya **`0` error, `0` warning**.
  - Audio pada file render final (`renders/Konten 2 - Jebakan Passing Grade.mp4`, **`7,7 MB`** / `8.100.973 byte`) **diukur via `hyperframes audio --json`, tidak didengarkan langsung oleh agen**: durasi `66,5 s`, `48000 Hz` stereo, integrated loudness **`-14,7 LUFS`**, short-term max **`-11,4 LUFS`**, sample/true peak **`-1,1 dBTP`**, **`0` clipping**, `0` silent gaps, dan `0` warnings.

---

## 3. Peringatan yang Dipertahankan

- **`check --json` (runtime, layout, contrast, craft, audio):** **Tidak ada** (`0` error, `0` warning).
- **`hyperframes lint`:** `0` error, `10` warning statis yang sengaja dipertahankan karena tidak memengaruhi render (`6` info `timeline_track_too_dense` pada sub-komposisi berdurasi 4–5 klip dan `4` info `negative_z_index` pada `.s*-hl-bar` di dalam kontainer `z-index: 3`).

---

## 4. Shot Terlemah & Catatan Perbaikan Berikutnya

- **Shot terlemah sebelumnya (`Scene 8`) sudah terbantu** oleh pemangkasan durasi ke `4,55 s` (mengikuti VO) dan perpanjangan gerak langkah kerumunan hingga `t = 4,2 s`, sehingga tidak lagi statis lama di akhir adegan.
- **Keterbatasan tersisa:** Pada `Scene 4` (`13,0–20,4 s`), durasi scene menjadi `7,40 s` untuk menampung penuh kalimat #4 VO (*"Contohnya sarjana akuntansi, formasi analis pengelolaan keuangan saat CPNS 2024"*), sedikit di atas patokan umum `≤ 6 s` per scene — namun di dalam scene tetap terdapat pergantian visual tiap `~1,5 s` (plakat Kejaksaan `0,35 s`, Kemenperin `1,0 s`, kartu jurusan `1,7 s`, geser kiri `3,1 s`, geser kanan `5,0 s`). Jika suatu saat VO baris #4 direkam ulang lebih singkat, durasi Scene 4 bisa ikut dirapatkan.
