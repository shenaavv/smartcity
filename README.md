# SmartWaste — video demonstrasi final

Video presentasi dan demonstrasi SmartWaste untuk GEMASTIK Smart City, Kelompok 11.
Dibuat dengan [Remotion](https://www.remotion.dev): setiap adegan adalah komponen React,
jadi subtitle, animasi UI, dan animasi alur kerja semuanya sinkron dengan narasi.

Hasil akhir: `out/SmartWaste-final.mp4` — 1920 × 1080, 30 fps, subtitle Indonesia tertanam.
Berkas subtitle terpisah: `subtitles/SmartWaste.srt`. Naskah: [docs/NASKAH.md](docs/NASKAH.md).

Video final yang sudah dirender diunggah ke tab **Releases** repositori ini
(berkas `SmartWaste-final.mp4`, `SmartWaste.srt`, `naskah.md`), dan juga tersimpan
sebagai artifact pada halaman run di tab **Actions**. Gambar pratinjau tiap bagian ada
di folder `stills/`.

## Isi video (sekitar 7 menit)

| Bagian | Adegan | Isi |
|---|---|---|
| 1 | `opening` | Judul, subjudul, identitas GEMASTIK Kelompok 11, tiga anggota |
| 2 | `problem` | Rekaman nyata tumpukan sampah, lalu pemantauan manual dan jadwal tetap |
| 3 | `site` | Rencana penempatan simulasi: tiga titik di InfinITS Tekno Sains Park |
| 3 | `device` | Mockup alat (animasi): ESP32, A02YYUW, LoRa, baterai, buck converter, casing |
| 3 | `sensing` | Animasi sensor mengukur jarak lalu menghitung persentase isi |
| 3 | `arch` | Animasi aliran data empat lapis dengan LoRaWAN dan ThingsBoard |
| 4 | `home`, `map`, `report`, `notif`, `edu` | Demonstrasi UI: beranda, peta, lapor, notifikasi, edukasi |
| 5 | `flow` | Simulasi alur kerja 62% → 85% → peringatan → prioritas → diangkut |
| 6 | `benefit`, `roadmap` | Manfaat bagi tiga pihak, lalu rencana pengembangan |
| 7 | `closing` | Kesimpulan, identitas, terima kasih |

Semua angka pada video adalah **data contoh** untuk simulasi alur kerja, bukan hasil
pengujian lapangan. Bagian 5 diberi tanda `SIMULASI ALUR KERJA`, dan adegan peta diberi
tanda `Rencana penempatan simulasi: Danau Infinits ITS`.

## Rekaman nyata

Adegan yang memakai rekaman nyata: pembuka, permasalahan, dan lokasi. Alat, aplikasi,
arsitektur, dan simulasi alur kerja tetap animasi.

**Foto tim (paling disarankan).** Taruh foto milik tim di `public/footage/` dengan nama:

| Berkas | Dipakai di | Isi |
|---|---|---|
| `public/footage/opening.jpg` | Pembuka | Foto papan "InfinITS Park / ITS TEKNO SAINS" |
| `public/footage/site.jpg` | Lokasi simulasi | Foto danau InfinITS, dipakai sebagai latar peta titik A, B, C |
| `public/footage/site2.jpg` | Lokasi simulasi | Foto rangka kuning-biru di tepi danau (gambar kecil) |

Foto ini menggantikan ilustrasi denah. Kalau belum ada, adegan memakai denah ilustrasi
yang mengikuti tata letak kawasan, jadi render tetap berjalan. Format `.jpg` atau `.png`.

**Klip stok untuk permasalahan.** `public/footage/problem.mp4` (tumpukan sampah di tepi
jalan, Pexels — Luis Adolfo Burgos) dan `public/footage/opening.mp4` (warga membuang
sampah, Pexels — Oleh Sokolovsky) dipakai bila foto tim belum ada, dengan kredit kecil di
sudut kanan bawah dan daftar referensi di akhir video.

Untuk menambahkan berkas, di aplikasi ini buka Files, tekan +, lalu pilih berkas dari
aplikasi Files, dan beri nama sesuai tabel di atas. Setelah itu minta render ulang. Kalau
memakai rekaman sendiri, ubah teks kredit di `src/ui/Footage.jsx` dan daftar di
`src/scenes/Closing.jsx`.

Lokasi: **InfinITS Tekno Sains Park** (Jl. Arief Rahman Hakim, Keputih, Sukolilo, Surabaya),
ditandai sebagai rencana penempatan simulasi.

## Cara render

Render berjalan di GitHub Actions karena proyek ini tidak butuh server sendiri.

1. Buka tab **Actions** → **Render SmartWaste** → **Run workflow** untuk merender semuanya,
   atau push commit dengan pesan yang memuat `[render]`.
2. Selesai render, video tersedia di dua tempat: artifact `smartwaste-video` pada halaman run,
   dan rilis terbaru di tab **Releases**.
3. Untuk sekadar memeriksa tampilan, push commit dengan pesan memuat `[stills]`.
   Adegan dirender jadi gambar di folder `stills/`, lalu di-commit otomatis.

Di komputer sendiri (butuh Node.js 20+):

```
npm install
npm run prepare     # narasi, musik, timeline, subtitle
npm run render      # video final ke out/SmartWaste-final.mp4
npm run studio      # pratinjau interaktif Remotion Studio
```

## Narasi

Narasi memakai suara panduan yang dibuat otomatis dari naskah di `src/script.js`
(berkasnya ada di `public/voice/tts/`, ikut di-commit supaya render berikutnya tidak
mengulang).

**Dubbing tim sendiri:** rekam tiap kalimat, beri nama sesuai id kalimat
(`01-1`, `01-2`, … di [docs/NASKAH.md](docs/NASKAH.md)), simpan sebagai
`public/voice/01-1.wav` (atau `.mp3` / `.m4a`). Berkas itu otomatis menggantikan suara
panduan, dan subtitle serta animasi menyesuaikan panjang rekaman. Tidak perlu mengubah kode.

Musik latar dibuat sendiri oleh `scripts/prepare.mjs` (pad ambient 64 detik, diulang),
jadi tidak ada berkas musik berlisensi pihak lain di repositori ini.

## Struktur

```
src/
├── index.jsx        titik masuk Remotion
├── Root.jsx         satu komposisi: SmartWaste, 1920×1080, 30 fps
├── Video.jsx        menyusun adegan, narasi per kalimat, musik, subtitle
├── script.js        naskah narasi, urutan adegan, ejaan untuk suara panduan
├── timeline.js      durasi dan posisi setiap kalimat serta subtitle
├── anim.js          pembantu animasi (progres, spring, keyframe, jalur)
├── theme.js         warna, tipografi, data simulasi tiga titik
├── Subtitles.jsx    subtitle tertanam, satu kalimat per baris
├── ui/              logo, kartu, peta, mockup layar aplikasi
└── scenes/          satu berkas per adegan video
scripts/
├── prepare.mjs      narasi + musik + timeline + SRT + naskah
├── stills.mjs       render gambar pratinjau
└── verify.mjs       pemeriksaan durasi, subtitle, audio
```

## Data yang dipakai

- Naskah mengikuti proposal "SmartWaste: Sistem Pemantauan Kepenuhan Tempat Sampah dan
  Pelaporan Masyarakat Berbasis Internet of Things" (Kelompok 11).
- Perangkat keras sesuai proposal: ESP32 DevKit V1, sensor ultrasonik A02YYUW, baterai
  Li-ion 18650 dengan modul pengisi daya, buck converter, casing tahan air, PCB dan kabel jumper.
- Jaringan memakai **LoRaWAN** (modul LoRa), menggantikan Wi-Fi, sesuai permintaan revisi.
- Platform ThingsBoard, aplikasi Progressive Web Application.
- Lokasi: **Danau Infinits ITS**, tiga unit tempat sampah, ditandai sebagai rencana penempatan simulasi.
- Ambang status: aman di bawah 55%, setengah terisi 55–79%, hampir penuh 80% ke atas.
