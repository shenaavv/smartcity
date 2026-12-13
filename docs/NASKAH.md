# Naskah narasi SmartWaste

Durasi total: 7.71 menit (13881 frame @ 30 fps).

Kalimat di bawah ini dibacakan berurutan. Animasi dan subtitle mengikuti awal tiap kalimat, jadi rekaman tim cukup menggantikan berkas audio per kalimat.

## opening (0.0s – 34.7s)

- `0.7s` (6.2s) Setiap hari tempat sampah terus terisi, dan petugas perlu tahu mana yang harus diangkut lebih dulu.
- `7.3s` (4.0s) Kami dari Kelompok 34 memperkenalkan SmartWaste.
- `11.8s` (7.6s) Sistem pemantauan kepenuhan tempat sampah dan pelaporan masyarakat berbasis Internet of Things untuk pengelolaan sampah perkotaan.
- `19.9s` (6.4s) Alat sensor pada tempat sampah terhubung ke aplikasi yang dipakai warga, petugas, dan pengelola.
- `26.7s` (6.5s) Proyek ini disusun oleh Danuja Prasasta Bastu, Raya Ahmad Syarif, dan S. Farhan Baig.

## problem (34.7s – 63.5s)

- `0.7s` (4.4s) Di banyak kota, kondisi tempat sampah masih dipantau secara manual.
- `5.6s` (4.6s) Akibatnya sampah bisa menumpuk dan meluap sebelum petugas datang mengangkut.
- `10.7s` (5.6s) Pengangkutan mengikuti jadwal tetap, jadi tempat yang sudah penuh belum tentu didahulukan.
- `16.7s` (6.5s) Petugas tidak tahu kondisi terkini, dan warga belum punya saluran untuk melapor atau belajar memilah.
- `23.6s` (4.3s) SmartWaste menghubungkan data tempat sampah dengan orang yang menanganinya.

## site (63.5s – 77.3s)

- `0.7s` (6.7s) Untuk prototipe, simulasi kami rencanakan pada tiga tempat sampah di sekitar Danau Infinits ITS.
- `7.8s` (4.7s) Titik ini adalah rencana penempatan, bukan pemasangan yang sudah berjalan.

## device (77.3s – 121.8s)

- `0.7s` (4.8s) Setiap tempat sampah dipasangi satu unit alat SmartWaste di bagian tutupnya.
- `5.9s` (7.8s) Sensor ultrasonik A02YYUW yang tahan air dipasang menghadap ke bawah, mengukur jarak ke permukaan sampah.
- `14.1s` (7.0s) ESP32 DevKit V1 adalah otak rangkaian: membaca sensor dan menghitung persentase isi.
- `21.6s` (8.2s) Daya berasal dari baterai Li-ion 18650 dengan modul pengisi daya, dan buck converter menstabilkan tegangan.
- `30.3s` (8.0s) Untuk pengiriman data, Wi-Fi kami ganti dengan LoRaWAN melalui modul LoRa: jangkauannya lebih jauh dan dayanya lebih hemat.
- `38.7s` (4.8s) Semua komponen dirangkai pada PCB dan dilindungi casing tahan air.

## sensing (121.8s – 151.6s)

- `0.7s` (3.2s) Begini cara alat membaca isi tempat sampah.
- `4.3s` (6.7s) Sensor memancarkan gelombang ultrasonik ke bawah, lalu menghitung waktu pantulnya dari permukaan sampah.
- `11.5s` (4.4s) Semakin tinggi tumpukan sampah, semakin pendek jarak yang terbaca.
- `16.3s` (8.0s) ESP32 membandingkan jarak itu dengan kalibrasi saat kosong dan saat penuh, lalu mengubahnya menjadi persentase isi.
- `24.8s` (4.1s) Pengukuran diulang secara berkala, misalnya setiap lima menit.

## arch (151.6s – 197.2s)

- `0.7s` (4.5s) Secara keseluruhan, SmartWaste memakai arsitektur empat lapis.
- `5.7s` (7.5s) Lapisan perangkat terdiri dari ESP32 dan sensor A02YYUW yang terpasang di tempat sampah.
- `13.6s` (7.2s) Lapisan jaringan memakai LoRaWAN: gateway menerima data, lalu network server meneruskannya lewat MQTT.
- `21.2s` (8.6s) Lapisan platform adalah ThingsBoard, yang menyimpan telemetri, menampilkan dasbor, dan memeriksa ambang batas lewat rule chain.
- `30.2s` (6.7s) Lapisan aplikasi berupa Progressive Web Application untuk warga, petugas kebersihan, dan pengelola.
- `37.4s` (7.3s) Aplikasi mengambil data dari ThingsBoard melalui REST API, jadi kondisi tempat sampah bisa dilihat dari ponsel.

## home (197.2s – 223.9s)

- `0.7s` (4.5s) Sekarang kita lihat aplikasinya dari sisi warga, mulai dari beranda.
- `5.6s` (3.7s) Kartu hijau merangkum kondisi tempat sampah di sekitarnya.
- `9.8s` (6.0s) Terlihat satu dari tiga hampir penuh, jumlah laporan aktif, dan jadwal angkut berikutnya.
- `16.2s` (6.5s) Daftar di bawahnya memakai warna: merah hampir penuh, kuning setengah, hijau masih lega.
- `23.1s` (2.1s) Pengguna mengetuk Lihat peta.

## map (223.9s – 250.9s)

- `0.7s` (5.8s) Peta menampilkan titik tempat sampah di sekitar Danau Infinits, dengan persentase isinya.
- `7.0s` (5.3s) Pengguna memilih tempat sampah B, lalu lembar informasinya naik dari bawah.
- `13.0s` (7.1s) Lembar itu memuat lokasi, persentase isi, waktu pembaruan, status sensor, dan jadwal angkut.
- `20.5s` (5.0s) Dari sini pengguna bisa membuka rute atau melaporkan masalah di titik ini.

## report (250.9s – 283.5s)

- `0.7s` (4.9s) Misalnya sampah di titik B meluap, pengguna menekan Lapor titik ini.
- `6.0s` (3.3s) Pertama, ia memotret kondisi tempat sampah.
- `10.4s` (3.4s) Lokasi terisi otomatis dan masih bisa diubah.
- `14.2s` (4.4s) Lalu ia memilih kategori sampah menumpuk dan menulis deskripsi singkat.
- `20.3s` (5.5s) Setelah Kirim laporan ditekan, laporan mendapat nomor dan diteruskan ke petugas.
- `26.7s` (5.0s) Petugas memeriksa laporan, dan pengguna mendapat kabar saat masalahnya selesai.

## notif (283.5s – 304.4s)

- `1.2s` (3.0s) Kabar penting dikirim ke halaman notifikasi.
- `4.7s` (6.3s) Ketika tempat sampah A mencapai delapan puluh lima persen, warga mendapat peringatan dan jadwal angkut.
- `11.4s` (4.1s) Laporan tadi juga diberi kabar ketika sudah ditangani petugas.
- `16.0s` (4.0s) Ada juga jadwal pengangkutan dan pengingat untuk memilah sampah.

## edu (304.4s – 341.8s)

- `1.2s` (4.0s) Menu Edukasi berisi panduan pemilahan dalam tiga kategori.
- `5.7s` (6.7s) Organik, seperti sisa makanan, daun kering, dan kulit buah, bisa diolah menjadi kompos.
- `13.4s` (7.8s) Anorganik, seperti plastik, kertas, kaleng, dan kaca, dibersihkan lalu dipisahkan untuk didaur ulang.
- `22.3s` (7.8s) B3, seperti baterai, lampu, dan obat kedaluwarsa, jangan dicampur dan serahkan ke titik khusus.
- `31.1s` (5.4s) Memilah dari rumah mempercepat daur ulang dan mengurangi sampah yang berakhir di TPA.

## flow (341.8s – 387.5s)

- `0.7s` (3.9s) Sekarang kita rangkai semuanya dalam satu skenario simulasi.
- `5.1s` (3.9s) Pagi hari, tempat sampah A terisi enam puluh dua persen.
- `9.4s` (8.2s) Saat sampah bertambah, sensor membaca jarak yang makin pendek, dan ESP32 menghitung isinya menjadi delapan puluh lima persen.
- `18.1s` (5.4s) Data dikirim lewat LoRaWAN setiap lima menit, lalu diteruskan ke ThingsBoard.
- `24.0s` (5.7s) Rule chain mendeteksi isi melewati ambang delapan puluh persen, lalu membuat peringatan.
- `30.1s` (5.8s) Tempat sampah A masuk daftar prioritas angkut, dan warga melihat statusnya hampir penuh.
- `36.4s` (7.4s) Setelah sampah diangkut, jarak sensor kembali panjang, persentase turun, dan status diperbarui otomatis.

## benefit (387.5s – 423.3s)

- `0.7s` (8.9s) Bagi warga, SmartWaste memberi informasi kondisi tempat sampah, saluran pelaporan, panduan pemilahan, serta setoran dan poin.
- `10.1s` (7.6s) Bagi petugas kebersihan, peringatan dan daftar prioritas membantu menentukan urutan angkut dan menindaklanjuti laporan.
- `18.2s` (7.3s) Bagi pengelola dan Dinas Lingkungan Hidup, dasbor dan rekap data membantu memantau kondisi dan menyusun kebijakan.
- `25.9s` (9.0s) Sebagai catatan, setoran dan poin, daftar prioritas, dan dasbor pengelola ada di proposal, tetapi belum ditampilkan pada mockup ini.

## roadmap (423.3s – 442.2s)

- `0.7s` (9.2s) Ke depan, kami berencana menambah jumlah tempat sampah yang dipantau, menambahkan notifikasi push, dan mengembangkan rekomendasi rute pengangkutan.
- `10.3s` (7.7s) Kami juga ingin menambahkan sensor lain seperti sensor berat atau gas, serta memperkirakan waktu penuh dari data historis.

## closing (442.2s – 462.7s)

- `0.7s` (7.1s) SmartWaste menggabungkan pemantauan otomatis berbasis IoT dengan partisipasi warga melalui aplikasi digital.
- `8.3s` (5.9s) Harapannya, pengangkutan sampah menjadi lebih tepat waktu dan lingkungan menjadi lebih bersih.
- `14.6s` (3.3s) Kami Kelompok 34. Terima kasih.

