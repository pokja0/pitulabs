---
version: 1.2
name: Pitu Labs — Retro TV Terang
description: >
  Gaya visual default untuk video edukasi & storytelling data Pitu Labs berbasis HyperFrames.
  Menggabungkan ritme pengungkapan Retro TV dengan latar terang bersih dan ilustrasi garis.
  Acuan produksi: Konten 3 final · Selisih Tukin CPNS 2026 · Retro TV Terang.
unit: "1080×1920 (9:16 vertical Reels/Shorts/TikTok), 30 fps; adaptif ke 1920×1080"
principle: whitespace lega · hierarki 3 lapis · 1 fokus visual per beat · karakter hadir saat melakukan tindakan yang relevan

colors:
  ground: "#FCFCFB"         # Putih hangat — kanvas utama polos, bersih tanpa grid atau tekstur berat
  surface: "#FFFFFF"        # Putih — layar monitor, kartu kalender, objek bersih
  surface-soft: "#EEF3F7"   # Navy Soft — latar blok sekunder / kartu ringan
  ink: "#063459"            # Pitu Navy — teks judul hook, pill aktif, border tegas
  ink-deep: "#04233D"       # Navy Tua — teks berkontras tinggi
  ink-muted: "#4B5A68"      # Abu Teks — subteks/caption sekunder di latar terang
  character: "#17252E"      # Siluet stickman
  passive: "#94A3B8"        # Abu Siluet — pembanding atau penanda pasif
  accent: "#FD9E07"         # Pitu Amber — CTA, penanda, progress bar, selempang, dan node
  accent-soft: "#FFF4E0"    # Amber Soft — badge lembut & sorotan latar angka
  highlight: "#FFE8B6"     # Amber muda — stabilo di belakang teks gelap
  positive: "#15803D"       # Hijau Sukses — batang grafik puncak / indikator hasil berhasil
  negative: "#C92A15"       # Merah Bata — indikator gagal / risiko / koreksi
  wood-light: "#D6B792"     # Krem Kayu Muda — properti netral (meja, bangku, papan)
  floor-line: "#DCE3EA"     # Garis lantai tipis (2px) sebagai pijakan karakter & properti

radii:
  pill: "9999px"
  card: "16px"
  screen: "14px"
  prop: "8px"
  bar: "6px"
  highlight: "4px"

typography:
  hook:       { fontFamily: "Archivo Black", weight: 400, px: "54–74", lineHeight: 1.08, tracking: "-0.02em", color: "ink" }
  stat-hero:  { fontFamily: "Noto Sans", weight: 700, px: "98–128", lineHeight: 1.0, tabularNums: true, color: "ink" }
  pill-label: { fontFamily: "Noto Sans", weight: 700, px: "30–38", lineHeight: 1.1, color: "ink" }
  prop-label: { fontFamily: "JetBrains Mono", weight: 600, px: "28–34", lineHeight: 1.1, color: "ink" }
  body:       { fontFamily: "Noto Sans", weight: 600, px: "30–36", lineHeight: 1.3, color: "ink" }
  caption:    { fontFamily: "Noto Sans", weight: 600, px: "40–44", lineHeight: 1.2, color: "ink" }

spacing:
  # Zona aman platform vertikal 9:16 (Reels + TikTok + Shorts)
  watermark-pos: "left: 124px, top: 196px (tampil awal, tengah, akhir saja)"
  watermark-gap: "~130px jarak bersih ke tajuk atas konten"
  content-start-y: "372–380px (tajuk digeser ke bawah agar tidak mepet watermark)"
  safe-y-top: "288px"
  safe-y-bottom: "1248px"
  safe-x-left: "120px"
  safe-x-right-upper: "888px"  # y < 840 px
  safe-x-right-lower: "780px"  # y >= 840 px (hindari rel tombol kanan)
  floor-y: "1460–1510px"       # pijakan karakter dan properti yang menyentuh lantai
  stack-gap: "44px"            # jarak antarlapis (Hook -> Jangkar -> Adegan)
  floor-stroke: "2px"

components:
  keyword-highlight:
    backgroundColor: "{colors.highlight}"
    rounded: "{radii.highlight}"
    height: "36% tinggi baris teks (stabilo bawah kata kunci)"
    paddingX: "8px"
    zIndex: "di bawah teks {colors.ink}"
    description: "Amber muda di belakang kata kunci atau caption. Pertahankan warna teks navy atau hitam."
  context-anchor:
    backgroundColor: "{colors.surface}"
    border: "3px solid {colors.ink}"
    headerFill: "{colors.ink}"
    rounded: "{radii.card}"
    typography: "{typography.stat-hero}"
    description: "1 ikon konteks tunggal di tengah-atas (mis. kalender flip 'HARI 25', stopwatch, atau kartu metrik)."
  comparison-pill:
    activeFill: "{colors.accent-soft}"
    passiveFill: "{colors.surface-soft}"
    rounded: "{radii.pill}"
    typography: "{typography.pill-label}"
    progressTrack: "tinggi 8px, warna {colors.accent}, lebar menunjukkan level progres/bobot"
    description: "Label singkat kubu perbandingan (maks 2–3 kata) dengan strip progres amber di bawahnya."
  watermark-badge:
    position: "left: 124px; top: 196px (Track 4 atas)"
    cadence: "Hanya muncul di awal (hook), tengah, dan akhir video dengan fade-in/out halus"
    implementation: "1 node media tunggal (icon-7node.png + @pitulabs) yang dianimasikan opacity-nya agar lolos lint"
    description: "Lencana brand Pitu Labs yang jelas terlihat dari tepi atas namun berjarak lega (~130 px) di atas tajuk scene."
  character-flat:
    style: "Kepala bulat polos tanpa fitur wajah, badan garis ramping dengan ujung membulat, kaki panjang."
    activeRole: "Garis {colors.character} dengan selempang diagonal dan tas pinggul kecil {colors.accent}. Tinggi karakter sekitar 420–460 px."
    placement: "Gunakan pada tindakan yang membantu cerita, seperti mengangkat remote atau mengarahkan perhatian ke CTA. Sisakan area tersendiri untuk gestur."
    description: "Angka, grafik, kartu perbandingan, serta daftar sumber mendapat adegan tanpa karakter."
  prop-flat:
    style: "Bentuk geometris 2D solid bersih (meja, bangku, monitor, chart) tanpa bevel 3D, gradient, atau drop-shadow berat"
    groundedOn: "{colors.floor-line} (karakter & kaki meja wajib menapak tepat di garis lantai)"
  chart-minimal:
    bars: "Maksimal 4–6 batang atau 1 garis tren utama per scene"
    highlightFill: "{colors.positive} atau {colors.accent}"
    defaultFill: "{colors.ink}"
    description: "Grafik langsung terbaca dalam 1 detik tanpa grid rumit atau legenda kecil."
---

# Pitu Labs — Retro TV Terang (`design.md`)

Gaya ini menjadi acuan visual default untuk video HyperFrames Pitu Labs. Pakai [Konten 3 final](<Konten/Konten 3 - Selisih Tukin Instansi Pusat CPNS 2026/index.html>) sebagai referensi yang bisa diedit.

## 1. Tujuan & Rasa Visual
- **Minimalis tapi tetap hidup:** Menghilangkan elemen dekorasi latar yang tidak membawa makna sehingga mata audiens langsung menangkap **1 ide atau 1 perbandingan utama** dalam detik pertama.
- **Ramah ditonton tanpa suara (*mute-friendly*):** Hook 1–2 baris di atas, jangkar konteks di tengah-atas, dan aksi/perbandingan visual di bawahnya harus mampu bercerita bahkan sebelum audio terdengar.
- **Selaras Pitu Labs:** Memakai `#FCFCFB` sebagai ruang bernapas yang hangat, `#063459` sebagai pembawa bobot utama, dan `#FD9E07` secara hemat hanya pada titik fokus yang benar-benar ingin disorot.

## 2. Komposisi 3 Lapis (Template Adegan Skala Penuh)
Untuk adegan perbandingan, paradoks, atau setup cerita di kanvas `1080×1920`:
1. **Watermark Brand Opsional (`Awal / Tengah / Akhir`):** Lencana `@pitulabs` (`x = 124 px, y = 196 px`) muncul hanya pada hook pembuka, pertengahan video, dan penutup, tidak sepanjang seluruh adegan.
2. **Lapis Atas (Hook / Klaim):** 1–2 baris Archivo Black berukuran 54–74 px. Mulai dekat `y ≈ 376 px`. Sorot maksimal satu frasa dengan stabilo amber muda `#FFE8B6`.
3. **Lapis Tengah (Jangkar Konteks / Kartu):** 1 kartu atau jangkar konteks lebar penuh (`width: 756 px` pada `x = 124–880 px`) di rentang `y ≈ 540–840 px` (teks bawah kartu dijaga berhenti di `y < 840 px` jika melampaui `x = 780 px`).
4. **Lapis Bawah (Aksi atau Detail):** Pakai ruang ini untuk pengungkapan angka, detail grafik, atau gestur yang membawa cerita maju. Gambar karakter dan lintasan tangannya harus berjauhan dari teks, angka, logo, dan label grafik di semua pose.

## 3. Aturan Gerak (*Motion Language*)
- **Clean Modern Easing:**
  - Masuk elemen UI & teks: `power4.out` / `power3.out` (`0.22–0.35 s`) tanpa efek fade-and-slide-up seragam untuk semua objek.
  - Munculnya kartu dan angka: pakai `sine.out` atau `power2.out` selama 0,3–0,6 detik. Tahan posisi setelah mendarat.
  - Stabilo kata kunci (`keyword-highlight`): animasi sapuan `scaleX: 0 -> 1` dari kiri (`transformOrigin: "left center"`, `0.25–0.35 s`) tepat saat kata kunci diucapkan/disorot.
  - Aksi karakter: gunakan `sine.inOut` selama 0,65–1,1 detik untuk mengangkat, menunjuk, atau menurunkan tangan. Putar dari bahu, pertahankan kaki menapak, lalu tahan pose.
  - Urutan pengungkapan: munculkan informasi sesuai cue VO. Gunakan perpindahan fokus seperti layar TV ke kartu atau kartu ke grafik ketika ada informasi baru.
- **Berikan Jeda Baca (*Hold*):** Setelah elemen dalam satu *beat* mendarat lengkap (sekitar `0.8–1.5 s` pertama), tahan pose/teks hingga akhir *beat* sehingga setiap frame yang dijeda terbaca seperti poster utuh.

## 4. Do's & Don'ts (Wajib & Dilarang)
### Do's
- Pakai stabilo **amber muda `#FFE8B6`** di belakang teks navy atau hitam. Cadangkan biru untuk elemen data seperti batang grafik. Gunakan amber jenuh untuk aksen dan latar CTA dengan teks gelap.
- **Salin atau baca file ini** sebelum menyusun `SPEC.md` pada setiap proyek HyperFrames baru di workspace Pitulabs.
- Pertahankan **ruang kosong yang lega (`#FCFCFB`)** agar tampilan terasa lapang di layar HP.
- Gunakan logo resmi instansi atau brand. Beri tiap instansi satu baris untuk logo, nama, dan angkanya.
- Periksa frame sebelum, saat, dan sesudah gestur untuk memastikan informasi terbaca. Periksa juga caption dan stabilo pada ukuran layar HP.
- Pastikan semua teks terbaca berukuran **≥ 28 px** (`30 px+` disarankan), mengisi bingkai secara tegas (tajuk `54–74 px`, kartu `756 px`), dan berada di dalam zona aman `9:16`.
- Akhiri video sesuai mode di `AGENTS.md`: **Mode Edukasi Umum** (logo + tagline *"Berhenti kira-kira, mulai dari data."* + CTA follow `@pitulabs`) atau **Mode Promosi Produk** (solusi + CTA bio/komen kata kunci).

### Don'ts (BANNED untuk gaya ini)
- **DILARANG** memakai grid kertas kotak-kotak di latar, panggung ruangan berperspektif berat, atau *line boil* sketsa tangan 12 fps (kecuali proyek secara eksplisit meminta gaya sketsa).
- **DILARANG** memakai latar gelap pekat (*dark void*), efek glow/bloom/neon, partikel dekoratif melayang, gradient berat, atau drop-shadow lebar.
- **DILARANG** menaruh paragraf panjang di layar, teks bergerak saat sedang dibaca, atau elemen informasi di zona ketutup UI Reels/TikTok (`y < 288`, `y > 1248`, atau `x > 780` di bawah `y = 840`).
