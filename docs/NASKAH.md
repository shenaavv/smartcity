# Naskah narasi SmartWaste

Durasi total: 7.85 menit (14127 frame @ 30 fps).

Kalimat di bawah ini dibacakan berurutan. Animasi dan subtitle mengikuti awal tiap kalimat, jadi rekaman tim cukup menggantikan berkas audio per kalimat.

## opening (0.0s – 34.4s)

- `01-1` · `0.7s` (6.2s) Setiap hari tempat sampah terus terisi, dan petugas perlu tahu mana yang harus diangkut lebih dulu.
- `01-2` · `7.3s` (3.6s) Kami dari Kelompok 11 memperkenalkan SmartWaste.
- `01-3` · `11.4s` (7.6s) Sistem pemantauan kepenuhan tempat sampah dan pelaporan masyarakat berbasis Internet of Things untuk pengelolaan sampah perkotaan.
- `01-4` · `19.5s` (6.4s) Alat sensor pada tempat sampah terhubung ke aplikasi yang dipakai warga, petugas, dan pengelola.
- `01-5` · `26.3s` (6.6s) Proyek ini disusun oleh Kanafira Vanesha Putri, S. Farhan Baig, dan Adiwidya Budi Pratama.

## problem (34.4s – 63.2s)

- `02-1` · `0.7s` (4.4s) Di banyak kota, kondisi tempat sampah masih dipantau secara manual.
- `02-2` · `5.6s` (4.6s) Akibatnya sampah bisa menumpuk dan meluap sebelum petugas datang mengangkut.
- `02-3` · `10.7s` (5.6s) Pengangkutan mengikuti jadwal tetap, jadi tempat yang sudah penuh belum tentu didahulukan.
- `02-4` · `16.7s` (6.5s) Petugas tidak tahu kondisi terkini, dan warga belum punya saluran untuk melapor atau belajar memilah.
- `02-5` · `23.6s` (4.3s) SmartWaste menghubungkan data tempat sampah dengan orang yang menanganinya.

## site (63.2s – 77.5s)

- `03-1` · `0.7s` (7.1s) Untuk prototipe, simulasi kami rencanakan pada tiga tempat sampah di InfinITS Tekno Sains Park ITS.
- `03-2` · `8.3s` (4.7s) Titik ini adalah rencana penempatan, bukan pemasangan yang sudah berjalan.

## device (77.5s – 122.0s)

- `04-1` · `0.7s` (4.8s) Setiap tempat sampah dipasangi satu unit alat SmartWaste di bagian tutupnya.
- `04-2` · `5.9s` (7.8s) Sensor ultrasonik A02YYUW yang tahan air dipasang menghadap ke bawah, mengukur jarak ke permukaan sampah.
- `04-3` · `14.1s` (7.0s) ESP32 DevKit V1 adalah otak rangkaian: membaca sensor dan menghitung persentase isi.
- `04-4` · `21.6s` (8.2s) Daya berasal dari baterai Li-ion 18650 dengan modul pengisi daya, dan buck converter menstabilkan tegangan.
- `04-5` · `30.3s` (8.0s) Untuk pengiriman data, Wi-Fi kami ganti dengan LoRaWAN melalui modul LoRa: jangkauannya lebih jauh dan dayanya lebih hemat.
- `04-6` · `38.7s` (4.8s) Semua komponen dirangkai pada PCB dan dilindungi casing tahan air.

## sensing (122.0s – 151.8s)

- `05-1` · `0.7s` (3.2s) Begini cara alat membaca isi tempat sampah.
- `05-2` · `4.3s` (6.7s) Sensor memancarkan gelombang ultrasonik ke bawah, lalu menghitung waktu pantulnya dari permukaan sampah.
- `05-3` · `11.5s` (4.4s) Semakin tinggi tumpukan sampah, semakin pendek jarak yang terbaca.
- `05-4` · `16.3s` (8.0s) ESP32 membandingkan jarak itu dengan kalibrasi saat kosong dan saat penuh, lalu mengubahnya menjadi persentase isi.
- `05-5` · `24.8s` (4.1s) Pengukuran diulang secara berkala, misalnya setiap lima menit.

## arch (151.8s – 197.4s)

- `06-1` · `0.7s` (4.5s) Secara keseluruhan, SmartWaste memakai arsitektur empat lapis.
- `06-2` · `5.7s` (7.5s) Lapisan perangkat terdiri dari ESP32 dan sensor A02YYUW yang terpasang di tempat sampah.
- `06-3` · `13.6s` (7.2s) Lapisan jaringan memakai LoRaWAN: gateway menerima data, lalu network server meneruskannya lewat MQTT.
- `06-4` · `21.2s` (8.6s) Lapisan platform adalah ThingsBoard, yang menyimpan telemetri, menampilkan dasbor, dan memeriksa ambang batas lewat rule chain.
- `06-5` · `30.2s` (6.7s) Lapisan aplikasi berupa Progressive Web Application untuk warga, petugas kebersihan, dan pengelola.
- `06-6` · `37.4s` (7.3s) Aplikasi mengambil data dari ThingsBoard melalui REST API, jadi kondisi tempat sampah bisa dilihat dari ponsel.

## home (197.4s – 224.1s)

- `07-1` · `0.7s` (4.5s) Sekarang kita lihat aplikasinya dari sisi warga, mulai dari beranda.
- `07-2` · `5.6s` (3.7s) Kartu hijau merangkum kondisi tempat sampah di sekitarnya.
- `07-3` · `9.8s` (6.0s) Terlihat satu dari tiga hampir penuh, jumlah laporan aktif, dan jadwal angkut berikutnya.
- `07-4` · `16.2s` (6.5s) Daftar di bawahnya memakai warna: merah hampir penuh, kuning setengah, hijau masih lega.
- `07-5` · `23.1s` (2.1s) Pengguna mengetuk Lihat peta.

## map (224.1s – 251.7s)

- `08-1` · `0.7s` (6.4s) Peta menampilkan titik tempat sampah di kawasan InfinITS Tekno Sains Park, dengan persentase isinya.
- `08-2` · `7.5s` (5.3s) Pengguna memilih tempat sampah B, lalu lembar informasinya naik dari bawah.
- `08-3` · `13.6s` (7.1s) Lembar itu memuat lokasi, persentase isi, waktu pembaruan, status sensor, dan jadwal angkut.
- `08-4` · `21.1s` (5.0s) Dari sini pengguna bisa membuka rute atau melaporkan masalah di titik ini.

## report (251.7s – 284.3s)

- `09-1` · `0.7s` (4.9s) Misalnya sampah di titik B meluap, pengguna menekan Lapor titik ini.
- `09-2` · `6.0s` (3.3s) Pertama, ia memotret kondisi tempat sampah.
- `09-3` · `10.4s` (3.4s) Lokasi terisi otomatis dan masih bisa diubah.
- `09-4` · `14.2s` (4.4s) Lalu ia memilih kategori sampah menumpuk dan menulis deskripsi singkat.
- `09-5` · `20.3s` (5.5s) Setelah Kirim laporan ditekan, laporan mendapat nomor dan diteruskan ke petugas.
- `09-6` · `26.7s` (5.0s) Petugas memeriksa laporan, dan pengguna mendapat kabar saat masalahnya selesai.

## notif (284.3s – 305.2s)

- `10-1` · `1.2s` (3.0s) Kabar penting dikirim ke halaman notifikasi.
- `10-2` · `4.7s` (6.3s) Ketika tempat sampah A mencapai delapan puluh lima persen, warga mendapat peringatan dan jadwal angkut.
- `10-3` · `11.4s` (4.1s) Laporan tadi juga diberi kabar ketika sudah ditangani petugas.
- `10-4` · `16.0s` (4.0s) Ada juga jadwal pengangkutan dan pengingat untuk memilah sampah.

## edu (305.2s – 342.6s)

- `11-1` · `1.2s` (4.0s) Menu Edukasi berisi panduan pemilahan dalam tiga kategori.
- `11-2` · `5.7s` (6.7s) Organik, seperti sisa makanan, daun kering, dan kulit buah, bisa diolah menjadi kompos.
- `11-3` · `13.4s` (7.8s) Anorganik, seperti plastik, kertas, kaleng, dan kaca, dibersihkan lalu dipisahkan untuk didaur ulang.
- `11-4` · `22.3s` (7.8s) B3, seperti baterai, lampu, dan obat kedaluwarsa, jangan dicampur dan serahkan ke titik khusus.
- `11-5` · `31.1s` (5.4s) Memilah dari rumah mempercepat daur ulang dan mengurangi sampah yang berakhir di TPA.

## flow (342.6s – 388.2s)

- `12-1` · `0.7s` (3.9s) Sekarang kita rangkai semuanya dalam satu skenario simulasi.
- `12-2` · `5.1s` (3.9s) Pagi hari, tempat sampah A terisi enam puluh dua persen.
- `12-3` · `9.4s` (8.2s) Saat sampah bertambah, sensor membaca jarak yang makin pendek, dan ESP32 menghitung isinya menjadi delapan puluh lima persen.
- `12-4` · `18.1s` (5.4s) Data dikirim lewat LoRaWAN setiap lima menit, lalu diteruskan ke ThingsBoard.
- `12-5` · `24.0s` (5.7s) Rule chain mendeteksi isi melewati ambang delapan puluh persen, lalu membuat peringatan.
- `12-6` · `30.1s` (5.8s) Tempat sampah A masuk daftar prioritas angkut, dan warga melihat statusnya hampir penuh.
- `12-7` · `36.4s` (7.4s) Setelah sampah diangkut, jarak sensor kembali panjang, persentase turun, dan status diperbarui otomatis.

## benefit (388.2s – 424.1s)

- `13-1` · `0.7s` (8.9s) Bagi warga, SmartWaste memberi informasi kondisi tempat sampah, saluran pelaporan, panduan pemilahan, serta setoran dan poin.
- `13-2` · `10.1s` (7.6s) Bagi petugas kebersihan, peringatan dan daftar prioritas membantu menentukan urutan angkut dan menindaklanjuti laporan.
- `13-3` · `18.2s` (7.3s) Bagi pengelola dan Dinas Lingkungan Hidup, dasbor dan rekap data membantu memantau kondisi dan menyusun kebijakan.
- `13-4` · `25.9s` (9.0s) Sebagai catatan, setoran dan poin, daftar prioritas, dan dasbor pengelola ada di proposal, tetapi belum ditampilkan pada mockup ini.

## roadmap (424.1s – 443.0s)

- `14-1` · `0.7s` (9.2s) Ke depan, kami berencana menambah jumlah tempat sampah yang dipantau, menambahkan notifikasi push, dan mengembangkan rekomendasi rute pengangkutan.
- `14-2` · `10.3s` (7.7s) Kami juga ingin menambahkan sensor lain seperti sensor berat atau gas, serta memperkirakan waktu penuh dari data historis.

## closing (443.0s – 470.9s)

- `15-1` · `0.7s` (7.1s) SmartWaste menggabungkan pemantauan otomatis berbasis IoT dengan partisipasi warga melalui aplikasi digital.
- `15-2` · `8.3s` (5.9s) Harapannya, pengangkutan sampah menjadi lebih tepat waktu dan lingkungan menjadi lebih bersih.
- `15-3` · `14.6s` (3.0s) Kami Kelompok 11. Terima kasih.
- `15-4` · `19.2s` (6.2s) Cuplikan suasana memakai rekaman stok dari Pexels, dengan kredit pada daftar referensi di layar.

