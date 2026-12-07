const GAME_LEVELS = [
  {
    id: 0,
    chapter: "TUTORIAL",
    title: "Kalibrasi Awal Terminal Brankas",
    story: "Selamat datang, Agen. Sebelum membuka brankas utama, lakukan kalibrasi sistem. Jika nilai awal adalah 25 dan ditambahkan 13, berapa kode aksesnya?",
    hint: "Jumlahkan langsung 25 + 13.",
    answer: "38",
    solution: "25 + 13 = 38. Masukkan angka 38 lalu tekan ENTER untuk membuka brankas."
  },
  {
    id: 1,
    chapter: "CHAPTER 1",
    title: "Brankas Arsip Keuangan (Aritmatika Sosial)",
    story: "Brankas ini menyimpan dokumen transaksi rahasia. Catatan di meja menunjukkan: Harga sebuah flashdisk terenkripsi adalah Rp80.000 dengan diskon 25%. Berapa rupiah yang harus dibayar? (Masukkan angkanya saja tanpa nol ribu, contoh: jika Rp50.000 masukkan 50).",
    hint: "Besar diskon = 25% × 80. Harga bayar = Harga awal - Besar diskon.",
    answer: "60",
    solution: "Diskon = 25% × 80 = 20. Harga yang dibayar = 80 - 20 = 60 (Rp60.000)."
  },
  {
    id: 2,
    chapter: "CHAPTER 2",
    title: "Pintu Sandi Ruang Server (PLSV)",
    story: "Panel kontrol meminta nilai x untuk mengaktifkan jalur daya. Persamaan pada layar monitor tertulis: 2x + 14 = 50. Berapakah nilai x?",
    hint: "Pindahkan +14 ke ruas kanan menjadi pengurangan, lalu bagi hasilnya dengan 2.",
    answer: "18",
    solution: "2x + 14 = 50 → 2x = 50 - 14 → 2x = 36 → x = 36 ÷ 2 = 18."
  },
  {
    id: 3,
    chapter: "CHAPTER 3",
    title: "Kubah Logika Utama (Pola Bilangan)",
    story: "Kunci terakhir menggunakan deret angka yang hilang: 4, 9, 16, 25, [?], 49. Temukan angka yang tepat untuk menggantikan tanda tanya.",
    hint: "Perhatikan pola bilangan kuadrat: 2², 3², 4², 5², ...",
    answer: "36",
    solution: "Pola deret adalah n² mulai dari n = 2: 2²=4, 3²=9, 4²=16, 5²=25, maka berikutnya 6² = 36."
  },
  {
    id: 4,
    chapter: "CHAPTER 4",
    title: "Loker Logistik Gudang (Aritmatika Sosial)",
    story: "Seorang pedagang membeli paket kabel jaringan seharga Rp120.000 dan menjualnya kembali dengan untung 15%. Berapa harga jualnya? (Masukkan angka tanpa nol ribu, contoh: Rp50.000 tulis 50).",
    hint: "Untung = 15% × 120. Harga jual = Harga beli + Untung.",
    answer: "138",
    solution: "Untung = 15% × 120 = 18. Harga jual = 120 + 18 = 138 (Rp138.000)."
  },
  {
    id: 5,
    chapter: "CHAPTER 5",
    title: "Kunci Akses Firewall (PLSV)",
    story: "Sistem keamanan meminta nilai y dari persamaan: 4y - 12 = 68. Berapakah nilai y agar firewall terbuka?",
    hint: "Tambahkan 12 ke kedua ruas terlebih dahulu, lalu bagi 4.",
    answer: "20",
    solution: "4y - 12 = 68 → 4y = 68 + 12 → 4y = 80 → y = 80 ÷ 4 = 20."
  },
  {
    id: 6,
    chapter: "CHAPTER 6",
    title: "Deret Sinyal Radar (Pola Bilangan)",
    story: "Sensor radar menangkap urutan pulsa: 3, 7, 15, 31, [?]. Berapa nilai pulsa berikutnya?",
    hint: "Coba kalikan angka sebelumnya dengan 2, lalu tambah 1.",
    answer: "63",
    solution: "(3×2)+1 = 7, (7×2)+1 = 15, (15×2)+1 = 31, maka berikutnya (31×2)+1 = 63."
  },
  {
    id: 7,
    chapter: "CHAPTER 7",
    title: "Brankas Cicilan Operasional (Aritmatika Sosial)",
    story: "Biaya langganan server tahunan sebesar Rp240.000 dicicil sama rata selama 6 bulan. Berapa besar cicilan per bulan? (Masukkan angka tanpa nol ribu).",
    hint: "Bagi total biaya 240 dengan 6 bulan.",
    answer: "40",
    solution: "Cicilan per bulan = 240 ÷ 6 = 40 (Rp40.000/bulan)."
  },
  {
    id: 8,
    chapter: "CHAPTER 8",
    title: "Kode Dekripsi Enkripsi (PLSV)",
    story: "Kunci dekripsi tersimpan pada variabel z dari persamaan: 5(z + 3) = 75. Tentukan nilai z.",
    hint: "Bagi 75 dengan 5 terlebih dahulu, lalu kurangi 3.",
    answer: "12",
    solution: "5(z + 3) = 75 → z + 3 = 15 → z = 15 - 3 = 12."
  },
  {
    id: 9,
    chapter: "CHAPTER 9",
    title: "Matriks Kunci Ganda (Pola Bilangan)",
    story: "Urutan kode cadangan muncul beruntun: 2, 6, 12, 20, 30, [?]. Berapa angka selanjutnya?",
    hint: "Selisih antar suku bertambah 2: +4, +6, +8, +10, ...",
    answer: "42",
    solution: "Selisihnya 4, 6, 8, 10, maka selisih berikutnya +12 → 30 + 12 = 42."
  },
  {
    id: 10,
    chapter: "CHAPTER 10",
    title: "Inti Brankas Komando (Campuran)",
    story: "Misi puncak! Sebuah perangkat bernilai Rp200.000 mendapat diskon 10%, lalu dikenakan pajak layanan 5 dari harga setelah diskon (dalam satuan ribuan). Berapa total yang harus dibayar?",
    hint: "Hitung dulu harga setelah diskon 10% dari 200, lalu tambahkan 5.",
    answer: "185",
    solution: "Diskon 10% dari 200 = 20 → harga setelah diskon = 180. Ditambah biaya layanan 5 = 185 (Rp185.000)."
  }
];