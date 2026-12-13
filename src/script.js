// Naskah narasi SmartWaste.
// Satu cue = satu kalimat narasi = satu subtitle. Animasi tiap adegan berjalan mengikuti awal tiap cue,
// jadi gambar selalu sinkron dengan narasi, berapa pun panjang rekamannya.
// Dubbing tim: rekam tiap cue sebagai public/voice/<id>.wav (atau .mp3 / .m4a). File yang ada
// otomatis menggantikan suara panduan (TTS), dan subtitle ikut menyesuaikan panjang rekaman.

export const PARTS = [
  'Pembuka',
  'Permasalahan',
  'Teknologi dan arsitektur',
  'Demonstrasi aplikasi',
  'Simulasi alur kerja',
  'Manfaat dan pengembangan',
  'Penutup',
];

export const SCENES = [
  {
    id: 'opening',
    part: 1,
    cues: [
      {id: '01-1', text: 'Setiap hari, tempat sampah di lingkungan kampus terus terisi, dan petugas kebersihan perlu tahu mana yang harus diangkut lebih dulu.'},
      {id: '01-2', text: 'Kami dari Kelompok 34 memperkenalkan SmartWaste.'},
      {id: '01-3', text: 'SmartWaste adalah sistem pemantauan kepenuhan tempat sampah dan pelaporan masyarakat berbasis Internet of Things untuk pengelolaan sampah perkotaan.'},
      {id: '01-4', text: 'Sistem ini menghubungkan alat sensor pada tempat sampah dengan aplikasi yang dipakai warga, petugas kebersihan, dan pengelola.'},
      {id: '01-5', text: 'Proyek ini disusun oleh Danuja Prasasta Bastu, Raya Ahmad Syarif, dan S. Farhan Baig.', pause: 0.6},
    ],
  },
  {
    id: 'problem',
    part: 2,
    cues: [
      {id: '02-1', text: 'Di banyak kota, kondisi tempat penampungan sampah masih dipantau secara manual.'},
      {id: '02-2', text: 'Akibatnya, sampah bisa menumpuk bahkan meluap sebelum petugas datang mengangkutnya.'},
      {id: '02-3', text: 'Pengangkutan juga mengikuti jadwal tetap, sehingga tempat yang sudah penuh belum tentu didahulukan, sementara tempat yang masih kosong tetap didatangi.'},
      {id: '02-4', text: 'Petugas tidak mendapat informasi kondisi terkini, dan warga belum punya saluran yang mudah untuk melapor atau belajar memilah sampah.'},
      {id: '02-5', text: 'SmartWaste kami rancang untuk menghubungkan data dari tempat sampah dengan orang-orang yang menanganinya.'},
    ],
  },
  {
    id: 'site',
    part: 3,
    cues: [
      {id: '03-1', text: 'Untuk tahap prototipe, simulasi kami rencanakan pada tiga unit tempat sampah di sekitar Danau Infinits ITS.'},
      {id: '03-2', text: 'Titik-titik ini adalah rencana penempatan, bukan pemasangan yang sudah berjalan.', pause: 0.4},
    ],
  },
  {
    id: 'device',
    part: 3,
    cues: [
      {id: '04-1', text: 'Setiap tempat sampah dipasangi satu unit alat SmartWaste di bagian tutupnya.'},
      {id: '04-2', text: 'Sensor ultrasonik A02YYUW yang tahan air dipasang menghadap ke bawah untuk mengukur jarak ke permukaan sampah.'},
      {id: '04-3', text: 'ESP32 DevKit V1 berperan sebagai otak rangkaian. Ia membaca sensor dan menghitung persentase isi.'},
      {id: '04-4', text: 'Daya berasal dari baterai Li-ion 18650 dengan modul pengisi daya, sedangkan modul buck converter menstabilkan tegangan untuk ESP32 dan sensor.'},
      {id: '04-5', text: 'Untuk mengirim data, kami mengganti Wi-Fi dengan LoRaWAN melalui modul LoRa, karena jangkauannya lebih jauh dan konsumsi dayanya lebih hemat.'},
      {id: '04-6', text: 'Seluruh komponen dirangkai pada PCB dengan kabel jumper, lalu dilindungi casing tahan air.'},
    ],
  },
  {
    id: 'sensing',
    part: 3,
    cues: [
      {id: '05-1', text: 'Begini cara alat membaca isi tempat sampah.'},
      {id: '05-2', text: 'Sensor memancarkan gelombang ultrasonik ke bawah, lalu menghitung waktu pantulnya dari permukaan sampah.'},
      {id: '05-3', text: 'Semakin tinggi tumpukan sampah, semakin pendek jarak yang terbaca.'},
      {id: '05-4', text: 'ESP32 membandingkan jarak itu dengan hasil kalibrasi saat tempat sampah kosong dan saat penuh, lalu mengubahnya menjadi persentase isi.'},
      {id: '05-5', text: 'Pengukuran diulang secara berkala, misalnya setiap lima menit.'},
    ],
  },
  {
    id: 'arch',
    part: 3,
    cues: [
      {id: '06-1', text: 'Secara keseluruhan, SmartWaste memakai arsitektur empat lapis.'},
      {id: '06-2', text: 'Lapisan perangkat terdiri dari ESP32 dan sensor A02YYUW yang terpasang di tempat sampah.'},
      {id: '06-3', text: 'Lapisan jaringan memakai LoRaWAN. Data diterima gateway, lalu network server meneruskannya ke platform melalui protokol MQTT.'},
      {id: '06-4', text: 'Lapisan platform adalah ThingsBoard, yang menyimpan telemetri, menampilkan dasbor, dan memeriksa ambang batas melalui rule chain.'},
      {id: '06-5', text: 'Lapisan aplikasi berupa Progressive Web Application yang dipakai warga, petugas kebersihan, dan pengelola.'},
      {id: '06-6', text: 'Aplikasi mengambil data dari ThingsBoard melalui REST API, sehingga kondisi tempat sampah bisa dilihat langsung dari ponsel.'},
    ],
  },
  {
    id: 'home',
    part: 4,
    joinNext: true,
    cues: [
      {id: '07-1', text: 'Sekarang kita lihat aplikasinya dari sisi warga, mulai dari halaman beranda.'},
      {id: '07-2', text: 'Pengguna disapa, lalu kartu hijau merangkum kondisi tempat sampah di sekitarnya.'},
      {id: '07-3', text: 'Di sini terlihat satu dari tiga tempat sampah hampir penuh, jumlah laporan aktif, dan jadwal angkut berikutnya.'},
      {id: '07-4', text: 'Di bawahnya ada daftar tempat sampah terdekat. Merah berarti hampir penuh, kuning setengah terisi, dan hijau masih lega.'},
      {id: '07-5', text: 'Untuk melihat lokasinya, pengguna mengetuk Lihat peta.', pause: 0.6},
    ],
  },
  {
    id: 'map',
    part: 4,
    joinPrev: true,
    joinNext: true,
    cues: [
      {id: '08-1', text: 'Peta menampilkan titik tempat sampah di sekitar Danau Infinits, lengkap dengan persentase isinya.'},
      {id: '08-2', text: 'Pengguna memilih tempat sampah B, dan lembar informasinya muncul dari bawah.', pause: 0.3},
      {id: '08-3', text: 'Lembar ini memuat lokasi, persentase isi, waktu pembaruan data, status sensor, dan jadwal angkut.'},
      {id: '08-4', text: 'Dari sini, pengguna bisa membuka rute atau langsung melaporkan masalah di titik ini.', pause: 0.6},
    ],
  },
  {
    id: 'report',
    part: 4,
    joinPrev: true,
    joinNext: true,
    cues: [
      {id: '09-1', text: 'Misalnya sampah di sekitar tempat sampah B meluap. Pengguna menekan Lapor titik ini.'},
      {id: '09-2', text: 'Pertama, ia memotret kondisi tempat sampah.', pause: 0.6},
      {id: '09-3', text: 'Lokasi terisi otomatis dari posisi saat ini, dan bisa diubah bila perlu.'},
      {id: '09-4', text: 'Lalu ia memilih kategori masalah, yaitu sampah menumpuk, dan menulis deskripsi singkat.', pause: 1.2},
      {id: '09-5', text: 'Setelah Kirim Laporan ditekan, laporan mendapat nomor dan diteruskan ke petugas kebersihan.', pause: 0.4},
      {id: '09-6', text: 'Petugas memeriksa laporan, dan pengguna akan mendapat notifikasi saat masalahnya selesai ditangani.'},
    ],
  },
  {
    id: 'notif',
    part: 4,
    joinPrev: true,
    joinNext: true,
    lead: 1.2,
    cues: [
      {id: '10-1', text: 'Kabar penting dikirim ke halaman notifikasi.'},
      {id: '10-2', text: 'Ketika tempat sampah A mencapai delapan puluh lima persen, warga mendapat peringatan beserta jadwal pengangkutannya.'},
      {id: '10-3', text: 'Laporan yang tadi dikirim juga diberi kabar ketika sudah selesai ditangani petugas.'},
      {id: '10-4', text: 'Ada juga informasi jadwal pengangkutan dan pengingat untuk memilah sampah sebelum dibuang.'},
    ],
  },
  {
    id: 'edu',
    part: 4,
    joinPrev: true,
    lead: 1.2,
    cues: [
      {id: '11-1', text: 'Menu Edukasi berisi panduan pemilahan sampah dalam tiga kategori.'},
      {id: '11-2', text: 'Sampah organik, seperti sisa makanan, daun kering, dan kulit buah, bisa diolah menjadi kompos.', pause: 0.6},
      {id: '11-3', text: 'Sampah anorganik, seperti plastik, kertas, kaleng, dan kaca, dibersihkan lalu dipisahkan untuk didaur ulang.', pause: 0.6},
      {id: '11-4', text: 'Sampah B3, seperti baterai, lampu, dan obat kedaluwarsa, jangan dicampur dan serahkan ke titik khusus.', pause: 0.6},
      {id: '11-5', text: 'Sampah yang sudah dipilah dari rumah membuat daur ulang lebih cepat dan mengurangi sampah yang berakhir di TPA.'},
    ],
  },
  {
    id: 'flow',
    part: 5,
    cues: [
      {id: '12-1', text: 'Sekarang kita rangkai semuanya dalam satu skenario simulasi.'},
      {id: '12-2', text: 'Pagi hari, tempat sampah A terisi enam puluh dua persen.'},
      {id: '12-3', text: 'Saat sampah bertambah, sensor membaca jarak yang makin pendek, dan ESP32 menghitung isinya menjadi delapan puluh lima persen.'},
      {id: '12-4', text: 'Data dikirim lewat LoRaWAN setiap lima menit, lalu diteruskan ke ThingsBoard.'},
      {id: '12-5', text: 'Rule chain mendeteksi isi sudah melewati ambang delapan puluh persen, lalu membuat peringatan.'},
      {id: '12-6', text: 'Tempat sampah A masuk daftar prioritas angkut petugas, dan warga melihat statusnya hampir penuh di aplikasi.'},
      {id: '12-7', text: 'Setelah petugas mengangkut sampah, jarak sensor kembali panjang, persentase turun, dan status diperbarui otomatis.', pause: 1.0},
    ],
  },
  {
    id: 'benefit',
    part: 6,
    cues: [
      {id: '13-1', text: 'Bagi warga, SmartWaste memberi informasi kondisi tempat sampah, saluran pelaporan, panduan pemilahan, serta fitur setoran dan poin.'},
      {id: '13-2', text: 'Bagi petugas kebersihan, peringatan dan daftar prioritas membantu menentukan urutan pengangkutan serta menindaklanjuti laporan warga.'},
      {id: '13-3', text: 'Bagi pengelola dan Dinas Lingkungan Hidup, dasbor dan rekap data membantu memantau kondisi dan menyusun kebijakan.'},
      {id: '13-4', text: 'Sebagai catatan, setoran dan poin, daftar prioritas petugas, dan dasbor pengelola sudah ada di proposal, tetapi belum ditampilkan pada mockup ini.'},
    ],
  },
  {
    id: 'roadmap',
    part: 6,
    cues: [
      {id: '14-1', text: 'Ke depan, kami berencana menambah jumlah tempat sampah yang dipantau, menambahkan notifikasi push, dan mengembangkan rekomendasi rute pengangkutan.'},
      {id: '14-2', text: 'Kami juga ingin menambahkan sensor lain seperti sensor berat atau gas, serta memperkirakan waktu penuh dari data historis.'},
    ],
  },
  {
    id: 'closing',
    part: 7,
    cues: [
      {id: '15-1', text: 'SmartWaste menggabungkan pemantauan otomatis berbasis IoT dengan partisipasi warga melalui aplikasi digital.'},
      {id: '15-2', text: 'Harapannya, pengangkutan sampah menjadi lebih tepat waktu dan lingkungan menjadi lebih bersih.'},
      {id: '15-3', text: 'Kami Kelompok 34. Terima kasih.', pause: 1.6},
    ],
  },
];

// Ejaan khusus untuk suara panduan (TTS) saja. Subtitle tetap memakai teks asli.
export const PRONOUNCE = [
  [/A02YYUW/g, 'A nol dua Y Y U W'],
  [/ESP32/g, 'E S P tiga dua'],
  [/DevKit V1/g, 'DevKit V satu'],
  [/Li-ion 18650/g, 'lithium ion delapan belas enam lima puluh'],
  [/LoRaWAN/g, 'Lora WAN'],
  [/\bLoRa\b/g, 'Lora'],
  [/Wi-Fi/g, 'wai fai'],
  [/MQTT/g, 'M Q T T'],
  [/REST API/g, 'rest A P I'],
  [/\bPCB\b/g, 'P C B'],
  [/\bB3\b/g, 'B tiga'],
  [/\bTPA\b/g, 'T P A'],
  [/\bIoT\b/g, 'I o T'],
  [/\bITS\b/g, 'I T S'],
  [/S\. Farhan/g, 'S Farhan'],
];
