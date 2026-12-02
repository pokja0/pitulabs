---
version: 0.2
name: Pitu Labs — Analog Signal (studi gaya dari referensi b3-tv)
description: >
  Gaya turunan dari dua video referensi (`b3-tv-night-signal.mp4`, `b3-tv-dog.mp4`):
  latar hitam pekat, tipografi tebal rapat, aksen merah untuk koreksi/misconception,
  HUD mono kecil, dan finish sinyal analog (grain, vignette, chromatic aberration).
  Alternatif gelap dari `design.md` — bukan pengganti default.
sumber:
  - "b3-tv-night-signal.mp4 — 22,3 s, 1280×720, 30 fps, mono, −24,2 LUFS / −9,7 dBTP"
  - "b3-tv-dog.mp4 — 27,8 s, 1280×720, 30 fps, mono, −24,1 LUFS / −9,5 dBTP"
  - "Pilot: `Konten/Konten 5 - Signifikansi 0,052/` — 25,3 s, 1080×1920, 10 beat"
unit: "1080×1920 (9:16 Reels/Shorts/TikTok), 30 fps; sumber referensi 16:9 sehingga layout ditulis ulang, bukan di-scale"
principle: 1 klaim per beat · kontras ekstrem hitam↔putih · teks adalah gambar utama · merah hanya untuk koreksi · tanpa gerak dekoratif

colors:
  ground: "#020306"        # Hitam sinyal — latar seluruh frame
  panel: "#0A0E14"         # Panel gelap untuk layar/kartu bukti
  white: "#FFFFFF"         # Isi ilustrasi utama & teks kunci
  gray: "#B1BEBF"          # Abu biru — shading ilustrasi, kata kunci caption, label sekunder
  steel: "#4B5A63"         # Baja — garis objek, bayangan lembut, label yang diredam
  faint: "#1A2227"         # Garis HUD, bracket, garis lantai
  red: "#D93A42"           # Merah koreksi — garis bawah, coret, larangan, penekanan salah
  red-hot: "#FE5054"       # Merah terang — coret pada kata yang dinegasikan
  amber: "#C9790D"         # Amber sinyal — hanya fringe/detail kecil, bukan teks utama

typography:
  statement:   { fontFamily: "Archivo Black", weight: 400, px: "76–210", lineHeight: 1.0, tracking: "-0.01em", color: "white" }
  caption:     { fontFamily: "Archivo Black", weight: 400, px: "52–64", lineHeight: 1.07, maxWidth: "660px", color: "#F6F8F9" }
  kicker:      { fontFamily: "JetBrains Mono", weight: 500, px: 28, tracking: "0.18em", uppercase: true, color: "steel" }
  mono-note:   { fontFamily: "JetBrains Mono", weight: 500, px: 28, tracking: "0.14em", uppercase: true, color: "gray" }
  hud:         { fontFamily: "JetBrains Mono", weight: 500, px: 19, tracking: "0.16em", uppercase: true, color: "#45525B" }

layout:
  safe-band: "y 288–1248, x 120–888; di bawah y=840 sisi kanan menyempit ke x=780"
  content-column: "x 120–780 (lebar 660); sisi kanan 300 px sengaja dibiarkan gelap untuk action rail Reels"
  hud-top: "y = 298 (kiri: brand/berkas · kanan: nomor beat)"
  content-top: "y ≈ 372"
  content-bottom: "y ≈ 1080"
  caption: "y = 1108, tinggi maks 2 baris → berakhir ±1240"
  frame: "garis 1 px rgba(255,255,255,0.07) sebagai box-shadow inset di root scene"
  floor-line: "1 px #1A2227 hanya bila ada objek/diagram"

motion:
  beat: "1,9–2,7 s; total 22–28 s → 9–10 beat"
  entrance: "statement sudah terbaca di frame cut; maksimal scale 1.02→1 atau y 14→0 dalam 0,2 s; TANPA fade dari 0"
  hold: "komposisi diam; drift kamera 0,8 % per beat (scale 1→1.008)"
  build: "elemen pendukung (label, garis, panel) menyusul 0,2–0,8 s setelah cut"
  caption: "statis sejak frame cut, bukan karaoke; ganti utuh per beat"
  accent: "garis/coret merah tumbuh scaleX 0→1 dalam 0,24–0,3 s"

finish:
  grain: "noise 512×512 tile, opacity 0.05, sebagai ::before di belakang konten (bukan overlay di atas teks)"
  vignette: "radial-gradient di background root scene, bukan elemen overlay"
  aberration: "text-shadow merah/cyan 2 px hanya pada angka/judul besar"
  glow: "halus pada objek 'menyala' (mis. titik data), blur 26 px opacity 0.45"
  audio: "drone ambient 38/55,5/82,5 Hz + pink noise, mono, −23 LUFS, true peak −6 dBTP; tanpa VO"
---

# Pitu Labs — Analog Signal

Gaya ini **bukan** default. Default tetap `design.md` (terang, lega, Poppins). Pakai gaya ini hanya
bila brief memang horisontal-gelap / "berkas sinyal" / koreksi mitos bernuansa gelap.

## 1. Yang terukur dari referensi

| Aspek | `night-signal` | `dog` |
|---|---|---|
| Durasi | 22,3 s | 27,8 s |
| Jumlah beat visual | ~15 pergantian | ~10 pergantian |
| Ritme | 1,4–2,2 s per beat | 1,8–2,6 s per beat |
| Caption | 1 baris, swap per beat | 1 baris, swap per beat |
| Kata kunci | putih semua | 1 kata jadi abu/merah |
| Latar | `#020306` | `#020306` |
| Aksen | merah `#B7333C` | merah `#FE5054` + amber fringe |
| Audio | drone + hiss, tanpa narasi | drone + hiss, tanpa narasi |

Temuan penting: ilustrasi **hampir tidak bergerak** (diff antar frame 0,5 s cuma ~1,6 % piksel, dan itu
pun caption). Yang menghidupkan cuma (a) ganti komposisi per beat, (b) drift kamera sangat halus,
(c) label/diagram yang menyusul masuk. Jangan mengisi dengan animasi berlebih.

## 2. Anatomi frame

1. **Hairline border** 1 px mengelilingi frame, dibuat sebagai `box-shadow: inset` di root scene
   (bukan elemen overlay, agar tidak dianggap menutupi teks oleh `check`).
2. **HUD atas** `y = 298`: kiri `PITULABS / BERKAS 01`, kanan `01 / 10`, tengah 10 titik progres.
   Mono, uppercase, redup. Diberi `data-layout-ignore` karena metadata, bukan teks bacaan.
3. **Zona konten** `x 120–780`, satu statement besar + satu diagram/objek.
4. **Zona pernyataan** teks tebal + garis bawah merah selebar teks.
5. **Caption** di `y = 1108`, satu atau dua baris, ukuran 52–64 px, konstanta sepanjang video.
6. **Detail mikro**: garis lantai, bracket sudut, label mono, titik progres.

## 3. Peta ke 9:16 (sudah diterapkan di pilot)

| Elemen | 16:9 referensi | 9:16 Pitu Labs |
|---|---|---|
| HUD | sudut atas | `y = 298` (dalam safe band), brand di kiri, nomor beat di kanan |
| Pernyataan besar | 2 baris kiri | 1–3 baris, `y 372–900`, lebar maks 660 px |
| Ilustrasi | 1 objek besar, boleh crop | 1 diagram, `y 780–1080`, lebar maks 660 px |
| Caption | y = 88 % | `y = 1108` (batas aman bawah 1248) |
| Callout mono | di bawah objek | 28 px, maks 2 baris |
| Garis lantai | di bawah objek | 1 px `#1A2227` |

Karena panggung vertikal, caption **tidak boleh** memakai ukuran 16:9: 52–64 px, maks 2 baris.
Kalau lebih, pecah jadi dua beat.

## 4. Struktur cerita (pola kedua referensi)

1. **HOOK (0–2,3 s)** — satu angka/objek + satu kalimat yang membuat penasaran.
2. **PREMIS / ATURAN** — kartu bernomor (`RULE 02`) atau pertanyaan lanjutan.
3. **BUKTI per beat** — satu klaim pendek + diagram yang menyusun label; kata kunci diwarnai.
4. **KOREKSI** — keyakinan salah dicoret merah (`BERPENGARUH`), atau larangan dilingkari merah.
5. **PROOF / REVEAL** — diagram skematik + callout mono + pernyataan besar bergaris merah.
6. **PENUTUP** — tagline + CTA follow (mode edukasi) atau CTA bio/kata kunci (mode promosi).

## 5. Adaptasi brand

- **Logo instansi/brand nyata**: dipakai sebagai **barang bukti** di dalam ilustrasi, dirender putih
  atau abu `#B1BEBF`, bukan berwarna.
- **Karakter**: siluet Pitu Labs tetap dipakai, tetapi selempang dibiarkan putih/abu dan hanya satu
  aksen merah yang hidup — supaya tidak bertabrakan dengan merah koreksi.
- **Amber**: turun pangkat jadi detail kecil (garis penutup), bukan teks.
- **Data**: angka besar boleh jadi "statement" (mis. `0,052`) dengan garis bawah merah.

## 6. Beat sheet pilot (25,3 s)

| Beat | Durasi | Visual | Caption |
|---|---|---|---|
| 1 | 2,33 s | `0,052` 210 px + bracket sudut | `HAMPIR SIGNIFIKAN?` |
| 2 | 1,93 s | `TIDAK.` + garis merah | `AMBANGNYA TETAP 0,05.` |
| 3 | 2,73 s | gerbang dua kolom: `0,05` vs `0,052`, zona merah | `LEWAT 0,002 DARI BATAS.` |
| 4 | 2,20 s | `BUKTI BELUM CUKUP.` + panel `0,052 DI ATAS 0,05` | `JADI H0 TIDAK DITOLAK.` |
| 5 | 2,40 s | `BERPENGARUH` dicoret merah | `JANGAN TULIS 'BERPENGARUH'.` |
| 6 | 2,67 s | `RULE 02` + `0,06` dicoret | `AMBANG DIKUNCI SEBELUM DATA.` |
| 7 | 2,60 s | `TIDAK SIGNIFIKAN ≠ TIDAK ADA EFEK` | `BUKTI BELUM CUKUP, BUKAN NOL.` |
| 8 | 2,67 s | diagram CI 95 % (bar, titik estimasi) | `LIHAT UKURAN EFEK & INTERVALNYA.` |
| 9 | 2,60 s | `TULIS APA ADANYA.` + panel kalimat | `TIDAK PERLU DIBELOKKAN.` |
| 10 | 3,20 s | tagline + `@pitulabs` + CTA | `FOLLOW @PITULABS UNTUK BERKAS LAIN.` |

## 7. Larangan gaya ini

- Jangan mencampur dengan `design.md`: latar terang, Poppins, kartu putih, stabilo amber.
- Jangan memakai caption karaoke per kata, emoji, atau panah dekoratif.
- Jangan animasikan ilustrasi terus-menerus (bouncing, wiggle, line boil).
- Jangan pakai lebih dari satu aksen merah per frame.
- Jangan menaruh teks di luar safe band `288–1248` / `120–888` (kanan menyempit ke 780 di bawah 840).
- Jangan memakai musik ceria/beat-driven; referensi memakai drone gelap tanpa ketukan.
- Jangan menyalin judul referensi; buat label seri sendiri.

## 8. Jebakan implementasi HyperFrames

- **Root scene kehilangan `id`.** Runtime mengganti/menghapus `id="root"`, jadi selector `#root.scene`
  tidak berlaku dan teks jatuh ke Times New Roman hitam. Selalu gaya `.scene` (class), seperti pilot.
- **Grain jangan jadi overlay di atas teks.** `check` menandainya `text_occluded`. Pakai
  `.scene::before` dengan `z-index: 0` dan beri `.drift` `z-index: 1`.
- **Vignette jangan jadi div overlay.** Taruh sebagai `background-image` di root scene.
- **Border frame** memakai `box-shadow: inset` agar tidak menutupi teks.
- **`to()` dengan scaleX** pada elemen yang sudah punya `transform` di CSS: tulis
  `transform: rotate(...) scaleX(0)` di CSS, lalu tween `{ scaleX: 1, rotate: ... }`. Kalau tidak,
  coret merah sudah penuh sejak frame cut.
- **Jangan fade statement dari opacity 0 di awal scene.** Frame cut harus langsung memperlihatkan
  kalimat kunci; cukup scale/y 0,2 s. Caption juga statis sejak cut.
- **Audio** dipotong ke durasi file; set `data-duration` audio ke durasi file (mis. 25,27) agar tidak
  ada peringatan slot.

## 9. Checklist produksi

- [ ] 1080×1920, 30 fps, caption 1–2 baris ≤ 34 karakter, ukuran 52–64 px.
- [ ] 9–10 beat, 22–28 s, statement terbaca sejak frame cut.
- [ ] HUD kiri `PITULABS / BERKAS NN`, kanan `NN / NN`, `data-layout-ignore`.
- [ ] Maksimum satu aksen merah per frame; garis/coret tumbuh dari kiri.
- [ ] Drift kamera 0,8 % per beat, tanpa gerak dekoratif lain.
- [ ] Drone mono −23 LUFS, true peak ≤ −6 dBTP, tanpa klip.
- [ ] Caption `y = 1108`, konten `y 372–1080`, semua teks dalam safe band.
- [ ] Penutup sesuai mode (edukasi/promosi) di `AGENTS.md`.
