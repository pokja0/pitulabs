# Aturan Workspace Pitulabs

## Format Prompt VO (Voiceover)
Saat membuat atau menulis ulang naskah/prompt VO untuk TTS:
- Tambahkan tag ekspresi atau nada suara di awal setiap baris dalam tanda `<` dan `>`, misalnya `<sad> Teks naskah...`.
- Isi tag **hanya** berisi ekspresi/nada suara (tanpa instruksi jeda, kecepatan, atau arahan teknis lain di dalam tag).
- Setiap tag baru wajib dimulai di **baris baru**.
- Jangan mengubah isi naskah apabila diminta menulis ulang naskah yang sudah ada.

## Struktur Konten & 2 Mode Video Pitu Labs
- **Alur Cerita (Nalarka Story):** Hook mengejutkan/pertanyaan di kalimat #1 → setup singkat → tokoh dengan detail aturan/angka spesifik → keraguan/ejekan & dialog ringan → twist/reveal berbasis data → penutup kuat. Pecah menjadi scene **≤ 6 detik** dengan pembaruan visual tiap 1–2 kalimat.
- **Kalibrasi Tempo Google TTS Indonesia:** Target video `60 detik` memakai sekitar **105–112 kata lisan** (`~10–12` kata per scene, dibagi menjadi `11–13` baris `<ekspresi>`) agar durasi audio pas `~52–57` detik termasuk jeda pergantian baris.
- **Identitas Brand Default:** Palet Pitu Labs (`#063459` Pitu Navy, `#FD9E07` Pitu Amber sebagai aksen/ikon—bukan teks di latar putih, `#FAFAF8` Putih Gading; lihat `Rencana Bisnis/01_BRAND_DAN_PASAR.md`) dan logo di `Logo/`.
- **Gaya Visual Default HyperFrames (`design.md`):** Setiap video HyperFrames baru mengacu pada [`design.md`](design.md) (*Pitu Labs — Retro TV Terang*, berdasarkan Konten 3 final: kanvas `#FCFCFB`, judul Archivo Black, teks dan caption Noto Sans, label JetBrains Mono, angka dan grafik sebagai fokus, serta stabilo amber muda `#FFE8B6` dengan teks gelap), kecuali diminta gaya berbeda untuk proyek tertentu.
- **Gaya Alternatif Gelap (`design-analog-signal.md`):** Untuk brief horor-analog / "berkas sinyal" / koreksi mitos bernuansa gelap. Turunan dari referensi `b3-tv-night-signal.mp4` dan `b3-tv-dog.mp4` (latar `#020306`, ilustrasi putih, caption Archivo Black, HUD mono, aksen merah koreksi, grain + vignette + chromatic aberration). Gaya ini menyimpang dari larangan *dark void*/glow di `design.md`, jadi hanya dipakai bila brief memang meminta; jangan dicampur dengan gaya default dalam satu video.

## Standar Produksi & Revisi Terkunci (HyperFrames Pitu Labs)
- **Struktur Folder & Bank Konten:** Simpan setiap proyek video baru di dalam `Konten/` (mis. `Konten/Konten N - Judul/`) dan catat/perbarui entri di [`Konten/Bank_Konten_&_Checklist_Pitulabs.xlsx`](Konten/Bank_Konten_%26_Checklist_Pitulabs.xlsx) untuk pelacakan produksi & checklist unduhan.
- **Karakter Pitu Labs:** Pakai kepala bulat polos tanpa fitur wajah, badan garis ramping, kaki panjang, dan selempang serta tas kecil amber. Tampilkan hanya untuk tindakan yang membantu cerita, misalnya menyalakan TV di pembuka atau menunjuk CTA. Saat menampilkan angka, grafik, perbandingan, atau daftar sumber, beri informasi ruang sendiri. Gunakan gerak lengan dan kepala yang halus dengan jeda sebelum dan sesudah gestur.
- **Aset Logo Resmi:** Saat menyebut instansi, lembaga, atau brand nyata dalam cerita, carikan dan gunakan **logo resminya** (`SVG`/`PNG` bersih), bukan ikon placeholder generik.
- **Skala Penuh & Posisi Konten Lebih Ke Bawah (`9:16`):** Isi bingkai `1080×1920` secara proporsional dan mantap (tajuk `~54–74 px`, angka kunci `~98–128 px`, kartu lebar penuh `756 px`, tinggi karakter `~420–460 px` bila hadir, garis lantai `y ≈ 1460–1510 px`). Mulai tajuk atas agak ke bawah (**`y ≈ 372–380 px`**) agar ada ruang napas lega dan seluruh teks tetap aman di zona platform (`y <= 1248 px`, dan teks kanan `x > 780 px` berhenti sebelum `y = 840 px`).
- **Watermark `@pitulabs` Awal, Tengah & Akhir:** Tampilkan lencana ikon 7-node + `@pitulabs` di **`x = 124 px, y = 196 px`** (lebih jelas terlihat daripada sudut teratas `y = 90 px`, namun tetap berjarak **`~130 px`** di atas tajuk konten). Gunakan 1 node media tunggal yang muncul halus (*fade*) hanya di **awal, tengah, dan akhir** video—bukan di semua scene.
- **Penyelarasan VO Eksternal (jika tersedia):** Masterkan VO (`highpass ~85 Hz`, `loudnorm ~-15,5 LUFS`, `48 kHz` stereo, `0` clipping), lalu sinkronkan durasi tiap scene, animasi internal, dan klip SFX ke jeda napas kalimat VO dengan musik latar rendah di bawah vokal.
- **2 Mode Tujuan Video:**
  - **Mode Edukasi Umum:** Konten informatif/storytelling data murni. Penutup memakai tagline normal Pitu Labs (*"Berhenti kira-kira, mulai dari data"*) **plus CTA follow Pitu Labs** (*"Follow Pitu Labs"* / `@pitulabs`), **tanpa** ajakan memakai jasa olah data.
  - **Mode Promosi Produk:** Konten funnel/layanan Pitu Labs (mengacu `Rencana Bisnis/04_STRATEGI_KONTEN_30_HARI.md`). Penutup mengarah ke solusi & CTA (`"Cek bio Pitu Labs!"` atau funnel komen kata kunci).

## Skill Proyek (OpenCode & Agen)
Seluruh skill proyek disimpan di `.agents/skills/` dan di-symlink ke `.opencode/skills/` agar langsung aktif di OpenCode saat membuka proyek ini (atau subfolder video di dalamnya), baik melalui pemanggilan otomatis tool `skill`, mention `@<nama-skill>`, maupun slash command `.opencode/commands/`:

- **Suite HyperFrames** (video HTML-to-MP4 Pitu Labs):
  - `hyperframes` (`/hyperframes`) — muat terlebih dahulu saat membuat, mengedit, menganimasikan, atau merender video HyperFrames (termasuk proyek baru di `Konten/`), lalu terapkan [`design.md`](design.md) dan standar Pitu Labs di atas.
  - `hyperframes-cli` (`/hyperframes-cli`) — jalankan CLI HyperFrames lewat launcher `node "<SKILLS>/hyperframes/scripts/plugin-cli.mjs" <command>` dari folder proyek video terkait (mis. `Konten/Konten N - Judul/`), bukan `npx hyperframes` polos.
  - `hyperframes-registry` (`/hyperframes-registry`) — cari blok/komponen siap pakai sebelum membuat efek visual, transisi, chart, atau caption manual.
  - `media-use` (`/media-use`) — cari/olah musik, SFX, logo resmi, voiceover, transkripsi, grading, dan mixing audio.
  - `reverse-any-video` (`/reverse-any-video`) — replikasi video referensi frame-by-frame.
  - `style-sampling` (`/style-sampling`) — episode baru berbasis template gaya terkurasi.
- **Nalarka Stickman** (pipeline Shorts animasi stickman Google Flow):
  - `stickman-master-prompt-by-nalarka` (`/nalarka` atau `/stickman-master-prompt-by-nalarka`) — muat skill ini saat user meminta ide Shorts animasi stickman, *Shorts Studio Director*, atau prompt Google Flow; ikuti workflow-nya persis satu tahap per pesan tanpa melompati langkah.

