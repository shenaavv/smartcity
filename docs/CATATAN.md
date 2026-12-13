# Catatan pengerjaan video

## Sumber

- Proposal Kelompok 11 (latar belakang, tujuan, batasan, arsitektur, alur kerja, rencana pengembangan).
- Mockup Figma `mockup_smartcity.pdf` (beranda, peta, lapor, notifikasi, edukasi).
- Mockup perangkat keras `mockup_smartcity.pdf` halaman kedua (komponen, diagram alur).
- Video draf sebelumnya dan dua video referensi (NAGARA, BIMA) untuk gaya penyampaian.

## Perubahan konsep dari draf sebelumnya

1. Lokasi uji coba dipindah dari Gedung Tower 2 ITS ke **Infinits Park ITS**,
   dan ditandai sebagai **rencana penempatan simulasi** pada peta ilustrasi.
2. Jaringan pengiriman data memakai **LoRaWAN** melalui modul LoRa, bukan Wi-Fi, agar jangkauan
   lebih jauh dan konsumsi daya lebih hemat.
3. Objek yang dipantau adalah **tempat sampah**, bukan TPS atau TPA.

## Batasan yang dijaga

- Tidak mengubah konsep SmartWaste dan tidak menambah fitur yang tidak ada di proposal.
- UI mengikuti mockup (warna hijau, latar terang, kartu status, peta dan lembar informasi).
- Tidak mengklaim integrasi real-time: data sensor pada video adalah simulasi alur kerja.
- Cuplikan suasana memakai rekaman stok Pexels dengan kredit di sudut dan daftar
  referensi di akhir video; rekaman tim sendiri bisa menggantikannya.
- Tidak mengarang angka hasil pengujian, statistik, atau keberhasilan implementasi.
- Fitur yang ada di proposal tetapi belum ada di mockup (setoran dan poin, daftar prioritas
  petugas, dasbor pengelola) disebut sebagai bagian proposal, bukan sebagai tampilan aplikasi.

## Cara memeriksa

- `npm run prepare` menulis `out/naskah.md` (waktu tiap kalimat) dan `subtitles/SmartWaste.srt`.
- `npm run verify` memeriksa durasi 5–10 menit, kelengkapan audio tiap kalimat, dan berkas SRT.
- Adegan dapat dilihat sebagai gambar lewat `npm run stills`.
