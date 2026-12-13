# Naskah narasi SmartWaste

Durasi total: 10.66 menit (19183 frame @ 30 fps).

Kalimat di bawah ini dibacakan berurutan. Animasi dan subtitle mengikuti awal tiap kalimat, jadi rekaman tim cukup menggantikan berkas audio per kalimat.

## opening (0.0s – 49.0s)

- `0.7s` (10.2s) Setiap hari, tempat sampah di lingkungan kampus terus terisi, dan petugas kebersihan perlu tahu mana yang harus diangkut lebih dulu.
- `11.4s` (5.1s) Kami dari Kelompok 34 memperkenalkan SmartWaste.
- `17.0s` (11.2s) SmartWaste adalah sistem pemantauan kepenuhan tempat sampah dan pelaporan masyarakat berbasis Internet of Things untuk pengelolaan sampah perkotaan.
- `28.6s` (10.1s) Sistem ini menghubungkan alat sensor pada tempat sampah dengan aplikasi yang dipakai warga, petugas kebersihan, dan pengelola.
- `39.2s` (8.3s) Proyek ini disusun oleh Danuja Prasasta Bastu, Raya Ahmad Syarif, dan S. Farhan Baig.

## problem (49.0s – 95.4s)

- `0.7s` (6.9s) Di banyak kota, kondisi tempat penampungan sampah masih dipantau secara manual.
- `8.1s` (6.6s) Akibatnya, sampah bisa menumpuk bahkan meluap sebelum petugas datang mengangkutnya.
- `15.1s` (11.4s) Pengangkutan juga mengikuti jadwal tetap, sehingga tempat yang sudah penuh belum tentu didahulukan, sementara tempat yang masih kosong tetap didatangi.
- `27.0s` (10.5s) Petugas tidak mendapat informasi kondisi terkini, dan warga belum punya saluran yang mudah untuk melapor atau belajar memilah sampah.
- `38.0s` (7.6s) SmartWaste kami rancang untuk menghubungkan data dari tempat sampah dengan orang-orang yang menanganinya.

## site (95.4s – 113.7s)

- `0.7s` (9.4s) Untuk tahap prototipe, simulasi kami rencanakan pada tiga unit tempat sampah di sekitar Danau Infinits ITS.
- `10.6s` (6.4s) Titik-titik ini adalah rencana penempatan, bukan pemasangan yang sudah berjalan.

## device (113.7s – 177.2s)

- `0.7s` (6.2s) Setiap tempat sampah dipasangi satu unit alat SmartWaste di bagian tutupnya.
- `7.3s` (10.1s) Sensor ultrasonik A02YYUW yang tahan air dipasang menghadap ke bawah untuk mengukur jarak ke permukaan sampah.
- `17.9s` (10.2s) ESP32 DevKit V1 berperan sebagai otak rangkaian. Ia membaca sensor dan menghitung persentase isi.
- `28.5s` (14.1s) Daya berasal dari baterai Li-ion 18650 dengan modul pengisi daya, sedangkan modul buck converter menstabilkan tegangan untuk ESP32 dan sensor.
- `43.0s` (11.3s) Untuk mengirim data, kami mengganti Wi-Fi dengan LoRaWAN melalui modul LoRa, karena jangkauannya lebih jauh dan konsumsi dayanya lebih hemat.
- `54.7s` (7.8s) Seluruh komponen dirangkai pada PCB dengan kabel jumper, lalu dilindungi casing tahan air.

## sensing (177.2s – 215.8s)

- `0.7s` (4.1s) Begini cara alat membaca isi tempat sampah.
- `5.2s` (8.7s) Sensor memancarkan gelombang ultrasonik ke bawah, lalu menghitung waktu pantulnya dari permukaan sampah.
- `14.4s` (5.6s) Semakin tinggi tumpukan sampah, semakin pendek jarak yang terbaca.
- `20.4s` (11.5s) ESP32 membandingkan jarak itu dengan hasil kalibrasi saat tempat sampah kosong dan saat penuh, lalu mengubahnya menjadi persentase isi.
- `32.4s` (5.3s) Pengukuran diulang secara berkala, misalnya setiap lima menit.

## arch (215.8s – 276.6s)

- `0.7s` (5.8s) Secara keseluruhan, SmartWaste memakai arsitektur empat lapis.
- `6.9s` (9.6s) Lapisan perangkat terdiri dari ESP32 dan sensor A02YYUW yang terpasang di tempat sampah.
- `17.0s` (11.1s) Lapisan jaringan memakai LoRaWAN. Data diterima gateway, lalu network server meneruskannya ke platform melalui protokol MQTT.
- `28.5s` (11.3s) Lapisan platform adalah ThingsBoard, yang menyimpan telemetri, menampilkan dasbor, dan memeriksa ambang batas melalui rule chain.
- `40.3s` (9.1s) Lapisan aplikasi berupa Progressive Web Application yang dipakai warga, petugas kebersihan, dan pengelola.
- `49.8s` (10.1s) Aplikasi mengambil data dari ThingsBoard melalui REST API, sehingga kondisi tempat sampah bisa dilihat langsung dari ponsel.

## home (276.6s – 318.9s)

- `0.7s` (6.6s) Sekarang kita lihat aplikasinya dari sisi warga, mulai dari halaman beranda.
- `7.8s` (6.9s) Pengguna disapa, lalu kartu hijau merangkum kondisi tempat sampah di sekitarnya.
- `15.1s` (9.2s) Di sini terlihat satu dari tiga tempat sampah hampir penuh, jumlah laporan aktif, dan jadwal angkut berikutnya.
- `24.7s` (10.9s) Di bawahnya ada daftar tempat sampah terdekat. Merah berarti hampir penuh, kuning setengah terisi, dan hijau masih lega.
- `36.1s` (4.7s) Untuk melihat lokasinya, pengguna mengetuk Lihat peta.

## map (318.9s – 354.4s)

- `0.7s` (7.9s) Peta menampilkan titik tempat sampah di sekitar Danau Infinits, lengkap dengan persentase isinya.
- `9.1s` (6.8s) Pengguna memilih tempat sampah B, dan lembar informasinya muncul dari bawah.
- `16.7s` (9.7s) Lembar ini memuat lokasi, persentase isi, waktu pembaruan data, status sensor, dan jadwal angkut.
- `26.8s` (7.3s) Dari sini, pengguna bisa membuka rute atau langsung melaporkan masalah di titik ini.

## report (354.4s – 402.6s)

- `0.7s` (7.2s) Misalnya sampah di sekitar tempat sampah B meluap. Pengguna menekan Lapor titik ini.
- `8.4s` (4.2s) Pertama, ia memotret kondisi tempat sampah.
- `13.6s` (6.9s) Lokasi terisi otomatis dari posisi saat ini, dan bisa diubah bila perlu.
- `21.0s` (8.0s) Lalu ia memilih kategori masalah, yaitu sampah menumpuk, dan menulis deskripsi singkat.
- `30.6s` (7.7s) Setelah Kirim Laporan ditekan, laporan mendapat nomor dan diteruskan ke petugas kebersihan.
- `39.1s` (8.2s) Petugas memeriksa laporan, dan pengguna akan mendapat notifikasi saat masalahnya selesai ditangani.

## notif (402.6s – 432.9s)

- `1.2s` (3.9s) Kabar penting dikirim ke halaman notifikasi.
- `5.5s` (8.9s) Ketika tempat sampah A mencapai delapan puluh lima persen, warga mendapat peringatan beserta jadwal pengangkutannya.
- `14.9s` (6.8s) Laporan yang tadi dikirim juga diberi kabar ketika sudah selesai ditangani petugas.
- `22.2s` (7.2s) Ada juga informasi jadwal pengangkutan dan pengingat untuk memilah sampah sebelum dibuang.

## edu (432.9s – 482.8s)

- `1.2s` (5.7s) Menu Edukasi berisi panduan pemilahan sampah dalam tiga kategori.
- `7.4s` (9.1s) Sampah organik, seperti sisa makanan, daun kering, dan kulit buah, bisa diolah menjadi kompos.
- `17.5s` (10.5s) Sampah anorganik, seperti plastik, kertas, kaleng, dan kaca, dibersihkan lalu dipisahkan untuk didaur ulang.
- `29.1s` (10.4s) Sampah B3, seperti baterai, lampu, dan obat kedaluwarsa, jangan dicampur dan serahkan ke titik khusus.
- `40.6s` (8.5s) Sampah yang sudah dipilah dari rumah membuat daur ulang lebih cepat dan mengurangi sampah yang berakhir di TPA.

## flow (482.8s – 542.6s)

- `0.7s` (5.0s) Sekarang kita rangkai semuanya dalam satu skenario simulasi.
- `6.2s` (5.0s) Pagi hari, tempat sampah A terisi enam puluh dua persen.
- `11.7s` (10.7s) Saat sampah bertambah, sensor membaca jarak yang makin pendek, dan ESP32 menghitung isinya menjadi delapan puluh lima persen.
- `22.8s` (6.9s) Data dikirim lewat LoRaWAN setiap lima menit, lalu diteruskan ke ThingsBoard.
- `30.2s` (7.7s) Rule chain mendeteksi isi sudah melewati ambang delapan puluh persen, lalu membuat peringatan.
- `38.3s` (9.0s) Tempat sampah A masuk daftar prioritas angkut petugas, dan warga melihat statusnya hampir penuh di aplikasi.
- `47.7s` (10.2s) Setelah petugas mengangkut sampah, jarak sensor kembali panjang, persentase turun, dan status diperbarui otomatis.

## benefit (542.6s – 590.4s)

- `0.7s` (12.0s) Bagi warga, SmartWaste memberi informasi kondisi tempat sampah, saluran pelaporan, panduan pemilahan, serta fitur setoran dan poin.
- `13.1s` (10.8s) Bagi petugas kebersihan, peringatan dan daftar prioritas membantu menentukan urutan pengangkutan serta menindaklanjuti laporan warga.
- `24.4s` (9.4s) Bagi pengelola dan Dinas Lingkungan Hidup, dasbor dan rekap data membantu memantau kondisi dan menyusun kebijakan.
- `34.3s` (12.6s) Sebagai catatan, setoran dan poin, daftar prioritas petugas, dan dasbor pengelola sudah ada di proposal, tetapi belum ditampilkan pada mockup ini.

## roadmap (590.4s – 614.2s)

- `0.7s` (11.9s) Ke depan, kami berencana menambah jumlah tempat sampah yang dipantau, menambahkan notifikasi push, dan mengembangkan rekomendasi rute pengangkutan.
- `13.0s` (9.9s) Kami juga ingin menambahkan sensor lain seperti sensor berat atau gas, serta memperkirakan waktu penuh dari data historis.

## closing (614.2s – 639.4s)

- `0.7s` (9.2s) SmartWaste menggabungkan pemantauan otomatis berbasis IoT dengan partisipasi warga melalui aplikasi digital.
- `10.4s` (7.6s) Harapannya, pengangkutan sampah menjadi lebih tepat waktu dan lingkungan menjadi lebih bersih.
- `18.4s` (4.3s) Kami Kelompok 34. Terima kasih.

