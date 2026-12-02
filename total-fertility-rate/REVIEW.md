# Review: Total Fertility Rate — Versi 9:16 Storytelling Nalarka + Pitu Labs

## Creative Calls
- **Struktur Konten (`/stickman-master-prompt-by-nalarka` + Mode Edukasi Umum `Pitu Labs`):**
  - Mengubah naskah menjadi 11 scene berdurasi `≤ 6,0 detik` per scene (`56,5 detik` / `1695 frame`, `1080×1920` vertikal `9:16`, `30 fps`): hook paradoks (`2 = 2` kok menyusut?), setup aturan `TFR = 2,1` oleh `KAR1` Budi, ejekan & dialog `KAR2` Tetangga (`"Mana ada bayi 0,1?!"`), uji coba 10 keluarga (`20 → 19 → +0,1 penambal = 21`), lompatan data BPS Indonesia `1971 (5,61)` → terjun ke `~2,13` di tepi jurang `2,1`, kontras `Papua Pegunungan (2,78)` vs `DKI Jakarta (1,75)` (`DIY 1,84 · Jatim 1,95`), piramida usia terbalik, dan end card logo + tagline normal Pitu Labs (`"Berhenti Kira-kira, Mulai dari Data."`) + CTA `Follow Pitu Labs · @pitulabs`.
- **Visual & Brand Kit:** Gaya `B1/B2 Editorial Hand-Drawn` terpusat persis di sumbu tengah `x = 540 px` pada panggung ruangan vertikal penuh (`#FAFAF8` dengan berkas cahaya dinding `#FFF4E0`, list plafon `y = 68 px`, horizon lantai perspektif pada `y = 1580 px`, karakter berskala `~2,3×` serta tiang/kaki papan yang menapak ke lantai `1580 px`, dan watermark sudut kiri atas `@pitulabs` dengan ikon 7-node Pitu Labs), menggunakan tinta utama Pitu Navy `#063459`, aksen mark Pitu Amber `#FD9E07`, Merah Bata `#C92A15`, Cobalt `#1D4ED8`, serta tipografi `Poppins` + `Playfair Display` (semua ≥ 30 px di dalam area aman `9:16`).
- **Audio & Sinkronisasi:** File Google TTS Anda (`55,04 detik`) dinormalisasi menjadi `assets/voice/vo-google.wav` (`-16 LUFS`, `44100 Hz` mono) pada `0,25 s`; BGM CC0 (`assets/bgm/bgm.wav`) diproses `carve.mjs` (6 pita frekuensi vokal + amplop ducking 338 titik, floor `-19,2 dB`), dipadukan 17 SFX Pixabay terotasi tanpa tumpang tindih.

## What Was Measured vs Visually Checked
- **Measured (`hyperframes check --json`):** Verifikasi lengkap `lint`, `runtime`, `layout` (termasuk `outside_safe_zone` vertikal), `motion` (`index.motion.json`, 300 sampel), `contrast`, `craft` (452 sampel), dan `audio`.
- **Visually Checked (`snapshot --review` + targeted payoff `--at` frames):** Diperiksa sheet beat, seam transisi, lebar ponsel 360 px, serta momen puncak tiap scene (`4.5s`, `11.0s`, `23.1s`, `32.5s`, `39.1s`, `41.3s`, `45.5s`, `54.8s`).
- **Sound Note:** Level loudness, spectral carving, ducking, dan penempatan SFX diverifikasi berdasarkan pengukuran alat (`ffmpeg`, `ffprobe`, `carve.mjs`, `hyperframes check`), bukan didengar langsung oleh telinga manusia.

## Weakest Shot & Future Polish Note
- Di Scene 7 (`33,55–38,75s`) → Scene 8 (`38,75–41,95s`), grafik beralih dari batang vertikal ke spline turun `1971 → ~2,13` lewat hard cut; dengan waktu produksi tambahan, transisi bisa diperhalus dengan *morph* langsung dari puncak batang `5,61` menjadi titik awal kurva.

## Warnings Kept on Purpose
- Tidak ada warning yang tersisa (`0` errors, `0` warnings).
