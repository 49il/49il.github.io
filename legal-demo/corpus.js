const legalCorpus = [
  {
    id: 1,
    title: "Pasal 26 PP No. 35 Tahun 2021",
    source: "PP Nomor 35 Tahun 2021 (Halaman 17)",
    topic: "Batas Waktu Kerja Lembur",
    content: "Waktu Kerja Lembur hanya dapat dilakukan paling banyak 4 (empat) jam dalam 1 (satu) hari dan 18 (delapan belas) jam dalam 1 (satu) minggu. Ketentuan waktu kerja lembur tersebut tidak termasuk kerja lembur yang dilakukan pada waktu istirahat mingguan dan/atau hari libur resmi."
  },
  {
    id: 2,
    title: "Pasal 27 PP No. 35 Tahun 2021",
    source: "PP Nomor 35 Tahun 2021 (Halaman 18)",
    topic: "Kewajiban Pembayaran Upah Kerja Lembur & Pengecualian Jabatan",
    content: "Pengusaha yang mempekerjakan Pekerja/Buruh melebihi waktu kerja wajib membayar Upah Kerja Lembur. Kewajiban membayar upah lembur dikecualikan bagi pekerja/buruh dalam golongan jabatan tertentu yang mempunyai tanggung jawab sebagai pemikir, perencana, pelaksana, dan/atau pengendali jalannya perusahaan dengan upah lebih tinggi."
  },
  {
    id: 3,
    title: "Pasal 15 PP No. 35 Tahun 2021",
    source: "PP Nomor 35 Tahun 2021 (Halaman 12-13)",
    topic: "Kewajiban Uang Kompensasi PKWT",
    content: "Pengusaha wajib memberikan uang kompensasi kepada Pekerja/Buruh yang hubungan kerjanya berdasarkan PKWT. Uang kompensasi diberikan kepada Pekerja/Buruh yang telah mempunyai masa kerja paling sedikit 1 (satu) bulan secara terus menerus saat berakhirnya jangka waktu PKWT."
  },
  {
    id: 4,
    title: "Pasal 16 PP No. 35 Tahun 2021",
    source: "PP Nomor 35 Tahun 2021 (Halaman 13)",
    topic: "Formula Perhitungan Uang Kompensasi PKWT",
    content: "Besaran uang kompensasi PKWT dihitung dengan ketentuan: PKWT selama 12 bulan terus menerus diberikan sebesar 1 bulan upah. Jika masa kerja kurang atau lebih dari 12 bulan, dihitung proporsional: (Masa Kerja dalam bulan / 12) x 1 bulan upah."
  },
  {
    id: 5,
    title: "Pasal 81 angka 22 UU No. 6 Tahun 2023",
    source: "UU Nomor 6 Tahun 2023 (Halaman 549)",
    topic: "Waktu Kerja Lembur & Persetujuan Tertulis",
    content: "Pengusaha yang mempekerjakan Pekerja/Buruh melebihi waktu kerja harus memenuhi syarat: ada persetujuan Pekerja/Buruh yang bersangkutan, dan waktu kerja lembur hanya dapat dilakukan paling banyak 4 jam dalam 1 hari dan 18 jam dalam 1 minggu."
  },
  {
    id: 6,
    title: "Pasal 81 angka 23 UU No. 6 Tahun 2023",
    source: "UU Nomor 6 Tahun 2023 (Halaman 550)",
    topic: "Hak Istirahat Mingguan & Cuti Tahunan",
    content: "Pengusaha wajib memberi waktu istirahat dan cuti kepada Pekerja/Buruh meliputi: istirahat antara jam kerja paling sedikit setengah jam setelah bekerja selama 4 jam terus-menerus, istirahat mingguan 1 atau 2 hari, dan cuti tahunan paling sedikit 12 hari kerja setelah pekerja bekerja selama 12 bulan terus-menerus."
  },
  {
    id: 7,
    title: "Pasal 81 angka 15 UU No. 6 Tahun 2023 jo. Pasal 58 UU 13/2003",
    source: "UU Nomor 6 Tahun 2023",
    topic: "Larangan Masa Percobaan (Probation) pada PKWT",
    content: "Perjanjian Kerja Waktu Tertentu (PKWT) tidak dapat mensyaratkan adanya masa percobaan kerja. Dalam hal disyaratkan masa percobaan kerja dalam PKWT, masa percobaan kerja yang disyaratkan tersebut batal demi hukum dan masa kerja tetap dihitung."
  },
  {
    id: 8,
    title: "Pasal 36 PP No. 35 Tahun 2021 jo. Pasal 50",
    source: "PP Nomor 35 Tahun 2021 (Halaman 26-35)",
    topic: "Hak Pekerja yang Mengundurkan Diri (Resign)",
    content: "Pekerja/Buruh yang mengundurkan diri atas kemauan sendiri dan memenuhi syarat berhak atas uang penggantian hak dan uang pisah yang besarannya diatur dalam Perjanjian Kerja, Peraturan Perusahaan, atau Perjanjian Kerja Bersama. Pekerja yang resign tidak mendapatkan uang pesangon tetapi berhak atas kompensasi sisa cuti dan ongkos pulang."
  }
];
