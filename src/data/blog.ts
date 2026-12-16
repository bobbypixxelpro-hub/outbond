export interface BlogTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  numberedList?: string[];
  table?: BlogTable;
  waTemplate?: string;
  image?: { src: string; alt: string };
  relatedLink?: { label: string; href: string };
  tip?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  category: 'Tips Outbound' | 'Wisata Pujon' | 'Panduan Event';
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  ringkasanInti?: string[];
  sourceBasis?: string;
  relatedPackageSlug: string;
  relatedSlugs?: string[];
  sections: BlogSection[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'tips-memilih-paket-team-building-pujon',
    title: '7 Tips Memilih Paket Team Building di Pujon untuk Gathering Perusahaan',
    category: 'Tips Outbound',
    publishedAt: '3 Desember 2026',
    publishedIso: '2026-12-03',
    readTime: '5 menit baca',
    author: 'Andi Kurniawan',
    authorRole: 'Lead Trainer Outbound Pujon',
    image: '/images/paket/team-building.webp',
    imageAlt: 'Karyawan perusahaan bekerja sama dalam sesi outbound di hutan pinus Pujon',
    excerpt:
      'Agar anggaran gathering perusahaan tepat sasaran dan peserta pulang membawa energi baru, simak panduan memilih durasi, modul permainan, serta venue di Pujon.',
    relatedPackageSlug: 'team-building-pujon',
    sections: [
      {
        paragraphs: [
          'Merencanakan gathering sekaligus team building untuk puluhan hingga ratusan karyawan bukan perkara sepele. Salah memilih konsep bisa membuat peserta cepat lelah atau justru bosan karena kegiatan terasa monoton.',
          'Kawasan Pujon di Kabupaten Malang semakin diminati HR dan panitia kantor karena udaranya lebih sejuk, suasananya tenang jauh dari kemacetan kota, dan memiliki area hutan pinus yang luas untuk aktivitas kelompok.',
        ],
      },
      {
        heading: '1. Tentukan Tujuan Utama Sejak Awal',
        paragraphs: [
          'Sebelum melihat daftar harga, pastikan Anda dan manajemen sepakat mengenai tujuan utama acara. Apakah fokus tahun ini adalah mencairkan ketegangan setelah target kerja padat, atau memperkuat koordinasi antar-divisi yang baru direstrukturisasi?',
        ],
        bullets: [
          'Untuk penyegaran & hiburan ringan: pilih paket Fun Games setengah hari.',
          'Untuk kolaborasi lintas divisi & kepemimpinan: pilih paket Team Building 1 hari dengan sesi debriefing.',
          'Untuk apresiasi tahunan & keakraban mendalam: pertimbangkan Gathering 2 hari 1 malam.',
        ],
      },
      {
        heading: '2. Periksa Rasio Fasilitator & Kesiapan Backup Plan',
        paragraphs: [
          'Kualitas outbound sangat ditentukan oleh pemandu lapangan. Pastikan penyelenggara menyediakan rasio fasilitator yang ideal (sekitar 1 fasilitator per 15 peserta) agar setiap kelompok terpantau aktif dan aman.',
          'Selain itu, karena Pujon berada di dataran tinggi, cuaca bisa berubah cepat di sore hari. Selalu tanyakan keberadaan aula atau pendopo cadangan sehingga acara tetap berjalan lancar jika hujan turun.',
        ],
        tip: 'Minta contoh rundown tertulis dan rincian item yang termasuk (makan, snack, P3K, sound system) agar tidak muncul biaya tambahan mendadak saat hari H.',
      },
      {
        heading: '3. Sesuaikan Aktivitas dengan Rentang Usia Peserta',
        paragraphs: [
          'Jika peserta terdiri dari beragam rentang usia — dari staf muda hingga manajer senior — pilihlah permainan low-impact yang mengutamakan strategi, komunikasi, dan keceriaan bersama, bukan semata-mata adu fisik.',
        ],
      },
    ],
  },
  {
    slug: 'rekomendasi-wisata-edukasi-pujon-malang',
    title: '5 Aktivitas Wisata Edukasi & Alam Terbaik di Sekitar Pujon Malang',
    category: 'Wisata Pujon',
    publishedAt: '28 November 2026',
    publishedIso: '2026-11-28',
    readTime: '4 menit baca',
    author: 'Nadia Rahmawati',
    authorRole: 'Koordinator Program Wisata',
    image: '/images/blog/wisata-pujon.webp',
    imageAlt: 'Panorama sawah terasering dan perbukitan hijau Pujon di pagi hari',
    excerpt:
      'Selain hutan pinus untuk outbound, Pujon menyimpan banyak spot wisata edukasi mulai dari peternakan sapi perah, kafe sawah, hingga petik sayur segar.',
    relatedPackageSlug: 'fun-games-pujon',
    sections: [
      {
        paragraphs: [
          'Banyak rombongan perusahaan dan keluarga memadukan sesi outbound setengah hari dengan kunjungan ke destinasi sekitar Pujon. Jarak antar-spot yang berdekatan membuat itinerary sehari terasa padat namun tetap santai.',
        ],
      },
      {
        heading: 'Spot Favorit untuk Rombongan Setelah Outbound',
        paragraphs: [
          'Berikut beberapa aktivitas wisata populer di Pujon yang mudah diakses oleh rombongan bus maupun kendaraan pribadi:',
        ],
        bullets: [
          'Desa Wisata Pujon Kidul: menikmati kuliner di tengah hamparan sawah dan berfoto di jembatan kayu estetik.',
          'Edukasi Peternakan Sapi Perah: belajar proses pemerahan hingga mencicipi susu segar langsung dari peternak lokal.',
          'Wisata Petik Apel & Sayur Organik: cocok untuk keluarga dan rombongan pelajar yang ingin membawa pulang hasil panen segar.',
          'Tracking Ringan Hutan Pinus: berjalan santai di jalur rindang pagi hari sambil menghirup udara bersih pegunungan.',
          'Sentra Oleh-Oleh Olahan Susu: mulai dari permen susu, yoghurt, hingga keripik buah khas Malang Raya.',
        ],
        tip: 'Jika Anda memilih paket Half Day (08.00–12.30), waktu siang hingga sore sangat pas digunakan untuk makan siang di area sawah dan berbelanja oleh-oleh sebelum pulang.',
      },
    ],
  },
  {
    slug: 'persiapan-outbound-dataran-tinggi-pujon',
    title: 'Checklist Persiapan Outbound di Dataran Tinggi Pujon agar Tetap Nyaman',
    category: 'Panduan Event',
    publishedAt: '19 November 2026',
    publishedIso: '2026-11-19',
    readTime: '4 menit baca',
    author: 'Andi Kurniawan',
    authorRole: 'Lead Trainer Outbound Pujon',
    image: '/images/hero/hero-outbound-pujon.webp',
    imageAlt: 'Peserta outbound mengenakan pakaian nyaman di area hijau Pujon',
    excerpt:
      'Suhu pagi di Pujon bisa mencapai 16–19°C. Pastikan peserta membawa perlengkapan yang tepat lewat checklist praktis sebelum keberangkatan.',
    relatedPackageSlug: 'camping-pinus-pujon',
    sections: [
      {
        paragraphs: [
          'Kenyamanan peserta selama berada di lapangan sangat memengaruhi antusiasme acara. Berbeda dengan wisata dalam ruangan, kegiatan di alam terbuka dataran tinggi memerlukan persiapan pakaian dan perlengkapan pribadi yang tepat.',
        ],
      },
      {
        heading: 'Daftar Barang Wajib Dibawa Peserta',
        paragraphs: [
          'Bagikan panduan singkat berikut kepada seluruh peserta minimal tiga hari sebelum acara agar tidak ada yang salah kostum:',
        ],
        bullets: [
          'Sepatu olahraga (sneakers/running shoes) yang tidak licin di rumput atau tanah lembap.',
          'Pakaian berbahan katun atau dry-fit yang menyerap keringat serta pakaian ganti 1 stel.',
          'Jaket ringan atau hoodie untuk sesi pagi hari dan sore hari saat kabut mulai turun.',
          'Topi dan tabir surya (sunscreen) apabila sesi lapangan berlangsung menjelang tengah hari.',
          'Obat-obatan pribadi (asma, maag, atau minyak angin) yang dibutuhkan masing-masing peserta.',
        ],
      },
      {
        heading: 'Tips Tambahan untuk Panitia (PIC)',
        paragraphs: [
          'Siapkan daftar kontak darurat, data peserta yang memiliki pantangan makanan (seperti alergi seafood atau vegetarian), serta pastikan waktu keberangkatan bus memperhitungkan kepadatan jalur Batu–Pujon di akhir pekan.',
        ],
        tip: 'Berangkat lebih pagi (tiba pukul 08.00 WIB) membuat sesi permainan berlangsung saat udara masih sangat segar dan cahaya foto masih lembut.',
      },
    ],
  },
  {
    slug: 'manfaat-outbound-untuk-pelajar-dan-mahasiswa',
    title: 'Mengapa Outbound di Hutan Pinus Efektif Melatih Kepemimpinan Pelajar?',
    category: 'Tips Outbound',
    publishedAt: '10 November 2026',
    publishedIso: '2026-11-10',
    readTime: '5 menit baca',
    author: 'Nadia Rahmawati',
    authorRole: 'Koordinator Program Wisata',
    image: '/images/paket/outbound-pelajar.webp',
    imageAlt: 'Siswa bekerja sama dalam pelatihan kepemimpinan di alam terbuka Pujon',
    excerpt:
      'Metode experiential learning di alam terbuka membantu siswa belajar mengambil keputusan, mendengar pendapat teman, dan membangun percaya diri lebih cepat.',
    relatedPackageSlug: 'outbound-pelajar',
    sections: [
      {
        paragraphs: [
          'Pendidikan karakter di kelas sering kali terasa teoritis bagi siswa. Ketika mereka dibawa ke ruang terbuka seperti hutan pinus Pujon, teori kepemimpinan dan kerja sama langsung diuji melalui pengalaman nyata.',
        ],
      },
      {
        heading: 'Belajar dari Pengalaman Langsung (Experiential Learning)',
        paragraphs: [
          'Dalam permainan kelompok, siswa tidak hanya mendengar instruksi guru, melainkan mengalami sendiri konsekuensi dari kurangnya komunikasi atau ego pribadi. Dari situlah kesadaran untuk saling mendengarkan tumbuh secara alami.',
        ],
        bullets: [
          'Melatih keberanian berbicara dan memimpin teman sebaya tanpa rasa canggung.',
          'Mengurangi ketergantungan pada gawai selama berinteraksi tatap muka seharian.',
          'Menumbuhkan kepedulian terhadap kelestarian lingkungan hutan dan sumber daya alam.',
        ],
        tip: 'Untuk kegiatan OSIS atau LDKS sekolah, kombinasikan sesi permainan lapangan dengan sesi refleksi malam atau komitmen kelas agar dampaknya bertahan lama di sekolah.',
      },
    ],
  },
  {
    slug: 'paket-outbound-pujon',
    title: 'Paket Outbound Pujon untuk Tim, Sekolah, dan Keluarga: Panduan Memilih Tanpa Salah Budget',
    metaTitle: 'Paket Outbound Pujon untuk Tim, Sekolah dan Keluarga',
    metaDescription:
      'Paket outbound Pujon untuk tim, sekolah, mahasiswa, dan keluarga. Bandingkan 6 pilihan paket, durasi, dan budget, lalu booking mudah via WhatsApp sekarang.',
    category: 'Panduan Event',
    publishedAt: '16 Desember 2026',
    publishedIso: '2026-12-16',
    readTime: '9 menit baca',
    author: 'Tim Outbound Pujon',
    authorRole: 'Ditinjau oleh Tim Outbound Pujon',
    image: '/images/paket/fun-games.webp',
    imageAlt: 'Peserta paket outbound Pujon mengikuti fun games berkelompok di area luar ruang Kabupaten Malang',
    excerpt:
      'Paket outbound Pujon adalah pilihan kegiatan luar ruang terstruktur untuk tim, sekolah, mahasiswa, dan keluarga di Kabupaten Malang dengan durasi fleksibel dan booking WhatsApp.',
    ringkasanInti: [
      'Outbound Pujon menyediakan 6 pilihan paket, mulai dari Fun Games 2-3 jam sampai Camping dan Api Unggun 1 malam.',
      'Harga pada halaman paket yang diakses 16 Desember 2026 mulai dari Rp125.000 per peserta, dengan ketentuan yang perlu dikonfirmasi ulang sebelum booking.',
      'Paket yang tepat ditentukan oleh tujuan acara, usia peserta, jumlah rombongan, durasi, dan budget per orang.',
      'Pelajar dan mahasiswa umumnya cocok dengan Outbound Pelajar atau Fun Games, sedangkan perusahaan dapat memilih Team Building atau Gathering Perusahaan.',
      'Booking paling aman dilakukan dengan mengirim tanggal, jumlah peserta, tujuan acara, dan pilihan paket melalui WhatsApp resmi di website.',
    ],
    sourceBasis:
      'Halaman Paket Outbound Pujon yang diakses 16 Desember 2026 dan data wisata Kecamatan Pujon dari Pemerintah Kabupaten Malang.',
    relatedPackageSlug: 'fun-games-pujon',
    relatedSlugs: ['harga-paket-outbound-pujon', 'paket-team-building-pujon'],
    sections: [
      {
        paragraphs: [
          'Paket outbound Pujon adalah pilihan kegiatan luar ruang terstruktur untuk tim, sekolah, mahasiswa, dan keluarga di Kabupaten Malang dengan durasi fleksibel dan booking WhatsApp.',
        ],
      },
      {
        heading: 'Apa Itu Paket Outbound Pujon dan Mengapa Banyak Rombongan Memilihnya?',
        paragraphs: [
          'Paket outbound Pujon adalah rangkaian aktivitas luar ruang yang dipandu fasilitator untuk membangun kekompakan, komunikasi, kepemimpinan, dan suasana santai rombongan.',
          'Outbound bukan sekadar bermain di luar ruangan. Kegiatan outbound yang dirancang dengan baik memiliki tujuan yang jelas, alur yang terstruktur, pembagian kelompok, tantangan yang aman, dan sesi refleksi singkat. Peserta diajak menyelesaikan masalah bersama, mendengarkan instruksi, membagi peran, dan merayakan keberhasilan kelompok.',
          'Format seperti ini membuat outbound relevan untuk sekolah yang ingin melatih karakter siswa, mahasiswa yang ingin mempererat organisasi, perusahaan yang ingin memperkuat kolaborasi, dan keluarga yang ingin berkumpul tanpa acara yang kaku.',
          'Pujon berada di Kabupaten Malang, Jawa Timur, dan dikenal sebagai kawasan dataran tinggi dengan udara sejuk, lahan pertanian, hutan pinus, dan sejumlah daya tarik wisata alam. Data Pemerintah Kabupaten Malang mencatat Kecamatan Pujon memiliki 39 tempat wisata lokal pada periode pendataan 2019, terdiri dari 12 obyek wisata alam, 11 obyek wisata buatan, 6 obyek wisata edukasi, dan 10 obyek wisata budaya.',
          'Angka tersebut menunjukkan bahwa Pujon bukan hanya titik singgah, melainkan kawasan wisata yang memiliki banyak pilihan aktivitas pendukung untuk rombongan. Konteks lokal ini juga terlihat dari Desa Wisata Pujon Kidul yang menawarkan kegiatan edukatif seperti outbound dan camping.',
          'Bagi rombongan dari Kota Malang, Kota Batu, dan wilayah Malang Raya, Pujon menarik karena suasananya berbeda dari kegiatan di dalam ruangan, tetapi perjalanan masih terasa masuk akal untuk acara setengah hari maupun satu hari penuh. Udara yang lebih sejuk membantu peserta tetap nyaman saat bergerak, sementara area terbuka memberi ruang untuk permainan kelompok besar. Inilah alasan paket outbound Pujon sering dipertimbangkan untuk outing kantor, study tour, makrab, gathering komunitas, reuni, dan acara keluarga besar.',
        ],
        image: {
          src: '/images/paket/team-building.webp',
          alt: 'Tim perusahaan mengikuti kegiatan team building dalam paket outbound Pujon',
        },
      },
      {
        heading: 'Paket Outbound Pujon Apa Saja yang Tersedia?',
        paragraphs: [
          'Outbound Pujon menyediakan enam paket utama, yaitu Fun Games, Team Building, Gathering Perusahaan, Outbound Pelajar, Family Gathering, serta Camping dan Api Unggun. Berdasarkan halaman paket yang diakses pada 16 Desember 2026, enam pilihan tersebut adalah sebagai berikut. Harga dan ketentuan dapat berubah, sehingga angka di bawah ini sebaiknya dipakai sebagai titik awal perencanaan, bukan sebagai janji harga final.',
        ],
        table: {
          headers: ['Paket', 'Harga Tercantum', 'Durasi', 'Kapasitas Tercantum', 'Cocok Untuk'],
          rows: [
            ['Fun Games Pujon', 'Rp125.000 per peserta', '2-3 jam', '20-500 peserta', 'Ice breaking, komunitas, mahasiswa, acara santai'],
            ['Outbound Pelajar', 'Rp135.000 per peserta', '3-4 jam', '25-400 peserta', 'Siswa, sekolah, organisasi pelajar'],
            ['Family Gathering Pujon', 'Rp150.000 per peserta', '3-5 jam', '20-200 peserta', 'Keluarga besar, reuni, komunitas'],
            ['Team Building Pujon', 'Rp175.000 per peserta', '3-4 jam', '20-300 peserta', 'Tim kerja, divisi, perusahaan'],
            ['Gathering Perusahaan', 'Rp200.000 per peserta', '4-6 jam', '30-500 peserta', 'Outing kantor skala besar'],
            ['Camping dan Api Unggun', 'Rp350.000 per peserta', '1 malam, 2 hari', '20-150 peserta', 'Makrab, komunitas, perusahaan, keluarga'],
          ],
        },
        relatedLink: {
          label: 'Baca rincian lengkap pada artikel Harga Paket Outbound Pujon 2026',
          href: '/blog/harga-paket-outbound-pujon',
        },
      },
      {
        heading: 'Fun Games Pujon Cocok untuk Acara Seperti Apa?',
        paragraphs: [
          'Fun Games Pujon cocok untuk rombongan yang membutuhkan ice breaking ringan, permainan kelompok seru, dan suasana cair dalam waktu 2 sampai 3 jam.',
          'Paket ini masuk akal untuk pembuka acara, gathering komunitas, kegiatan mahasiswa, atau selingan dalam agenda yang sudah padat. Fokus utamanya adalah energi, tawa, dan interaksi antar peserta.',
          'Jika tujuan acara hanya mencairkan suasana, Fun Games biasanya lebih efisien daripada paket berdurasi panjang. Sebaliknya, jika panitia mengharapkan perubahan perilaku tim atau pembelajaran karakter yang mendalam, paket dengan fasilitasi dan refleksi yang lebih kuat akan lebih tepat.',
        ],
      },
      {
        heading: 'Outbound Pelajar Cocok untuk Siswa dan Mahasiswa?',
        paragraphs: [
          'Outbound Pelajar dirancang untuk siswa dan mahasiswa yang membutuhkan kegiatan edukatif, aman, terstruktur, dan tetap menyenangkan selama 3 sampai 4 jam.',
          'Untuk sekolah, kegiatan dapat diarahkan pada kerja sama, disiplin, kepemimpinan, sportivitas, dan keberanian tampil. Untuk mahasiswa, fokusnya dapat digeser pada kekompakan organisasi, komunikasi antar angkatan, dan kepemimpinan dalam kelompok.',
          'Guru dan panitia kampus sebaiknya menyampaikan usia peserta, jumlah pendamping, kondisi kesehatan khusus, dan target pembelajaran sejak awal.',
        ],
        relatedLink: {
          label: 'Lihat panduan lengkap Paket Outbound Pelajar Pujon untuk siswa & mahasiswa',
          href: '/blog/paket-outbound-pelajar-pujon',
        },
      },
      {
        heading: 'Team Building dan Gathering Perusahaan, Apa Bedanya?',
        paragraphs: [
          'Team Building Pujon berfokus pada kolaborasi tim selama 3 sampai 4 jam, sedangkan Gathering Perusahaan memberi ruang acara lebih panjang untuk outing kantor 4 sampai 6 jam.',
          'Perusahaan dengan tim kecil sampai menengah yang ingin memperbaiki komunikasi dapat memilih Team Building. Perusahaan dengan peserta lebih banyak, agenda sambutan, makan bersama, pembagian hadiah, dan hiburan dapat mempertimbangkan Gathering Perusahaan.',
          'Perbedaan ini penting karena acara perusahaan sering gagal bukan karena permainannya kurang seru, melainkan karena rundown terlalu padat atau tujuan acaranya tidak jelas.',
        ],
        relatedLink: {
          label: 'Pelajari cara menyusun acara kantor di artikel Paket Team Building Pujon',
          href: '/blog/paket-team-building-pujon',
        },
      },
      {
        heading: 'Family Gathering dan Camping Cocok untuk Siapa?',
        paragraphs: [
          'Family Gathering Pujon cocok untuk keluarga dan reuni 3 sampai 5 jam, sedangkan Camping dan Api Unggun cocok untuk rombongan yang ingin menginap dan berkumpul lebih lama.',
          'Family Gathering perlu memperhatikan rentang usia peserta. Anak-anak, orang tua, dan peserta lanjut usia membutuhkan permainan yang inklusif, tempo yang tidak terlalu melelahkan, serta area istirahat yang nyaman.',
          'Camping dan Api Unggun memberi pengalaman berbeda karena peserta memiliki waktu malam untuk berbincang, refleksi, dan menikmati suasana alam. Paket camping juga menuntut persiapan lebih matang, termasuk perlengkapan tidur, pakaian hangat, obat pribadi, dan rencana cadangan saat hujan.',
        ],
      },
      {
        heading: 'Bagaimana Cara Memilih Paket Outbound Pujon Sesuai Budget?',
        paragraphs: [
          'Cara memilih paket outbound Pujon sesuai budget adalah menentukan tujuan acara, jumlah peserta, durasi ideal, fasilitas wajib, lalu membandingkan total biaya rombongan.',
          'Kesalahan paling umum adalah memilih paket hanya dari harga per orang. Harga per peserta memang penting, tetapi total biaya acara juga dipengaruhi oleh transportasi, konsumsi, dokumentasi, kaos, hadiah, sewa venue tambahan, dan kebutuhan khusus peserta. Panitia yang hanya mengejar harga termurah dapat berakhir dengan fasilitas yang tidak sesuai, sedangkan panitia yang memilih paket termahal belum tentu mendapatkan hasil terbaik jika tujuannya sederhana.',
          'Gunakan urutan keputusan berikut agar pilihan paket lebih rasional:',
        ],
        numberedList: [
          'Tentukan satu tujuan utama, misalnya kekompakan tim, edukasi siswa, perayaan keluarga, atau refreshing.',
          'Hitung jumlah peserta realistis, bukan jumlah undangan awal, karena kapasitas dan harga per peserta bergantung pada angka tersebut.',
          'Pilih durasi yang sesuai dengan energi peserta dan waktu perjalanan dari titik kumpul.',
          'Pisahkan fasilitas wajib dan fasilitas tambahan, lalu tanyakan fasilitas apa saja yang sudah termasuk dalam harga paket.',
          'Bandingkan total biaya, bukan hanya harga per peserta, dan sisakan dana cadangan untuk perubahan jumlah peserta atau cuaca.',
          'Minta penawaran tertulis melalui WhatsApp agar tanggal, paket, harga, fasilitas, dan ketentuan pembayaran tercatat jelas.',
        ],
        tip: 'Sebagai contoh, rombongan 50 peserta yang memilih Fun Games seharga Rp125.000 per peserta perlu menyiapkan estimasi dasar Rp6.250.000 sebelum biaya lain, sedangkan Team Building seharga Rp175.000 per peserta memiliki estimasi dasar Rp8.750.000. Selisih Rp2.500.000 tersebut layak dibayar jika perusahaan memang membutuhkan fasilitasi kolaborasi yang lebih dalam.',
      },
      {
        heading: 'Kapan Waktu Terbaik Mengadakan Outbound di Pujon?',
        paragraphs: [
          'Waktu terbaik outbound di Pujon adalah pagi hari saat udara sejuk, peserta masih segar, dan panitia memiliki ruang cadangan untuk perubahan rundown.',
          'Kegiatan yang dimulai pagi memberi keuntungan untuk perjalanan, registrasi, pembagian kelompok, dan permainan utama sebelum matahari terlalu terik. Untuk rombongan sekolah dan perusahaan, jadwal pagi juga memudahkan pengaturan konsumsi dan kepulangan.',
          'Jika acara dilakukan pada akhir pekan atau musim liburan, panitia sebaiknya melakukan booking lebih awal karena tanggal populer biasanya lebih cepat terisi. Cuaca tetap perlu diantisipasi. Pujon adalah kawasan dataran tinggi, sehingga hujan dan kabut dapat memengaruhi kenyamanan kegiatan luar ruang. Panitia perlu menanyakan rencana cadangan dari penyedia, termasuk kemungkinan memindahkan permainan ke area beratap, menyesuaikan rundown, atau menjadwalkan ulang sesuai ketentuan. Peserta juga sebaiknya membawa pakaian ganti, alas kaki yang nyaman, topi, tabir surya, botol minum, dan obat pribadi.',
        ],
      },
      {
        heading: 'Apa Saja Kesalahan Umum Saat Booking Paket Outbound Pujon?',
        paragraphs: [
          'Kesalahan umum booking outbound Pujon adalah tidak menetapkan tujuan, meremehkan jumlah peserta, tidak menanyakan fasilitas termasuk, dan membayar sebelum ketentuan tertulis jelas.',
        ],
        bullets: [
          'Menulis tujuan acara terlalu umum (sekadar seru-seruan), sehingga fasilitator sulit memilih permainan dan refleksi yang relevan.',
          'Memberi estimasi peserta yang jauh dari jumlah akhir, yang memengaruhi pembagian kelompok, jumlah fasilitator, konsumsi, dan total biaya.',
          'Menganggap semua fasilitas pasti termasuk (makan, snack, air mineral, dokumentasi, banner, sound system, hadiah, dan transportasi).',
          'Tidak menanyakan kebijakan perubahan tanggal, pembatalan, dan cuaca buruk sejak awal.',
          'Memilih permainan yang terlalu berat untuk usia atau kondisi fisik peserta—outbound yang baik membuat semua peserta terlibat dengan aman.',
        ],
      },
      {
        heading: 'Bagaimana Cara Booking Paket Outbound Pujon via WhatsApp?',
        paragraphs: [
          'Cara booking paket outbound Pujon via WhatsApp adalah mengirim tanggal, jumlah peserta, asal rombongan, tujuan acara, dan paket pilihan untuk meminta penawaran resmi.',
          'Agar admin dapat memberi rekomendasi yang tepat, kirim pesan yang ringkas tetapi lengkap. Contoh format pesan yang dapat disalin adalah sebagai berikut:',
        ],
        waTemplate:
          'Halo admin Outbound Pujon, kami berencana mengadakan outbound pada tanggal [isi tanggal] untuk [jumlah] peserta dari [nama sekolah, perusahaan, komunitas, atau keluarga].\nTujuan acara kami adalah [kekompakan tim, edukasi siswa, gathering, atau tujuan lain]. Kami tertarik dengan paket [nama paket].\nMohon info ketersediaan tanggal, harga final per peserta, fasilitas yang termasuk, rundown singkat, dan ketentuan booking. Terima kasih.',
        tip: 'Setelah menerima penawaran, periksa kembali nama paket, tanggal, jam mulai, lokasi titik kumpul, jumlah peserta minimum, harga per peserta, fasilitas termasuk, biaya tambahan, uang muka, pelunasan, dan kebijakan perubahan jadwal. Simpan bukti percakapan dan pembayaran.',
      },
      {
        heading: 'Mengapa Paket Outbound Pujon Layak Dipertimbangkan untuk Malang Raya?',
        paragraphs: [
          'Paket outbound Pujon layak dipertimbangkan karena Pujon menawarkan udara sejuk, konteks wisata alam Kabupaten Malang, pilihan durasi fleksibel, dan format kegiatan untuk berbagai rombongan.',
          'Untuk pelajar, outbound memberi pengalaman belajar di luar kelas yang menekankan kerja sama dan karakter. Untuk mahasiswa, outbound membantu membangun kedekatan organisasi tanpa suasana formal. Untuk pekerja, outbound memberi ruang untuk melihat pola komunikasi tim dalam situasi yang lebih santai. Untuk keluarga, outbound menciptakan momen bersama yang lebih aktif daripada sekadar makan bersama.',
          'Nilai utama outbound terletak pada pengalaman bersama yang dirancang dengan tujuan. Permainan yang tepat dapat membuka percakapan, mengurangi sekat antar divisi, membantu siswa berani memimpin, dan membuat anggota keluarga dari berbagai usia merasa terlibat. Karena itu, pilihan paket sebaiknya tidak hanya dinilai dari harga, tetapi juga dari kesesuaian tujuan, kualitas fasilitasi, keamanan, dan kejelasan ketentuan.',
        ],
      },
      {
        heading: 'Kesimpulan Praktis',
        paragraphs: [
          'Paket outbound Pujon tersedia dalam enam pilihan untuk kebutuhan yang berbeda, mulai dari Fun Games yang ringan sampai Camping dan Api Unggun yang lebih imersif. Pelajar dan mahasiswa dapat memulai dari Outbound Pelajar atau Fun Games, perusahaan dapat membandingkan Team Building dan Gathering Perusahaan, sedangkan keluarga dapat memilih Family Gathering atau camping sesuai waktu yang tersedia.',
          'Langkah berikutnya sederhana. Tentukan tujuan acara, hitung peserta, tetapkan kisaran budget, lalu minta penawaran tertulis melalui WhatsApp resmi Outbound Pujon. Dengan cara tersebut, rombongan tidak hanya mendapatkan harga, tetapi juga kepastian fasilitas, rundown, dan ketentuan acara sebelum berangkat ke Pujon.',
        ],
      },
    ],
  },
  {
    slug: 'harga-paket-outbound-pujon',
    title: 'Harga Paket Outbound Pujon 2026: Mulai Rp125 Ribu, Ini Rincian 6 Pilihan untuk Rombonganmu',
    metaTitle: 'Harga Paket Outbound Pujon 2026 Mulai Rp125 Ribu',
    metaDescription:
      'Harga paket outbound Pujon mulai Rp125.000 per peserta. Lihat rincian 6 paket, durasi, kapasitas, dan cara menghitung total budget rombongan Anda sekarang.',
    category: 'Panduan Event',
    publishedAt: '16 Desember 2026',
    publishedIso: '2026-12-16',
    readTime: '7 menit baca',
    author: 'Tim Outbound Pujon',
    authorRole: 'Ditinjau oleh Tim Outbound Pujon',
    image: '/images/hero/hero-outbound-pujon.webp',
    imageAlt: 'Rombongan peserta membandingkan harga paket outbound Pujon sebelum kegiatan fun games dimulai',
    excerpt:
      'Harga paket outbound Pujon mulai Rp125.000 per peserta untuk Fun Games, dengan pilihan lain sampai Rp350.000 per peserta untuk camping satu malam.',
    ringkasanInti: [
      'Harga tercantum pada 16 Desember 2026 berkisar dari Rp125.000 sampai Rp350.000 per peserta.',
      'Fun Games adalah pilihan paling hemat, sedangkan Camping dan Api Unggun adalah pilihan dengan durasi terpanjang.',
      'Total budget dasar dihitung dari harga per peserta dikalikan jumlah peserta realistis.',
      'Harga final wajib dikonfirmasi melalui WhatsApp karena fasilitas termasuk dan ketentuan tanggal dapat memengaruhi penawaran.',
      'Paket termurah belum tentu paling tepat jika tujuan acara membutuhkan fasilitasi, durasi, atau fasilitas yang lebih lengkap.',
    ],
    sourceBasis: 'Halaman Paket Outbound Pujon yang diakses 16 Desember 2026.',
    relatedPackageSlug: 'fun-games-pujon',
    relatedSlugs: ['paket-outbound-pujon', 'paket-team-building-pujon'],
    sections: [
      {
        paragraphs: [
          'Harga paket outbound Pujon mulai Rp125.000 per peserta untuk Fun Games, dengan pilihan lain sampai Rp350.000 per peserta untuk camping satu malam.',
        ],
      },
      {
        heading: 'Berapa Harga Paket Outbound Pujon per Orang?',
        paragraphs: [
          'Harga paket outbound Pujon per orang berkisar Rp125.000 sampai Rp350.000, tergantung jenis paket, durasi kegiatan, kapasitas rombongan, dan fasilitas yang termasuk. Berikut rincian harga yang tercantum pada halaman paket Outbound Pujon saat diakses 16 Desember 2026.',
        ],
        table: {
          headers: ['Paket', 'Harga per Peserta', 'Durasi', 'Kapasitas'],
          rows: [
            ['Fun Games Pujon', 'Rp125.000', '2-3 jam', '20-500 peserta'],
            ['Outbound Pelajar', 'Rp135.000', '3-4 jam', '25-400 peserta'],
            ['Family Gathering Pujon', 'Rp150.000', '3-5 jam', '20-200 peserta'],
            ['Team Building Pujon', 'Rp175.000', '3-4 jam', '20-300 peserta'],
            ['Gathering Perusahaan', 'Rp200.000', '4-6 jam', '30-500 peserta'],
            ['Camping dan Api Unggun', 'Rp350.000', '1 malam, 2 hari', '20-150 peserta'],
          ],
        },
      },
      {
        paragraphs: [
          'Angka tersebut memberi gambaran awal yang cukup jelas untuk menyusun proposal budget. Selisih antara paket termurah dan paket camping adalah Rp225.000 per peserta, terutama karena camping memiliki durasi jauh lebih panjang dan kebutuhan operasional malam hari. Panitia tidak perlu langsung memilih angka terendah atau tertinggi. Pilihan yang benar adalah paket yang paling sesuai dengan tujuan acara dan kemampuan budget rombongan.',
          'Harga juga perlu dibaca bersama kapasitas minimum. Fun Games, Family Gathering, Team Building, dan Camping tercantum mulai 20 peserta, Outbound Pelajar mulai 25 peserta, sedangkan Gathering Perusahaan mulai 30 peserta. Jika jumlah peserta berada di bawah minimum, panitia perlu menanyakan apakah kegiatan tetap dapat berjalan dengan penyesuaian harga atau paket lain yang lebih sesuai.',
        ],
        image: {
          src: '/images/blog/wisata-pujon.webp',
          alt: 'Panitia menghitung budget harga paket outbound Pujon untuk rombongan sekolah dan perusahaan',
        },
      },
      {
        heading: 'Paket Outbound Pujon Mana yang Paling Hemat?',
        paragraphs: [
          'Paket outbound Pujon paling hemat adalah Fun Games seharga Rp125.000 per peserta untuk kegiatan ringan berdurasi 2 sampai 3 jam.',
          'Fun Games cocok jika panitia membutuhkan ice breaking, permainan kelompok, dan suasana cair tanpa agenda pembelajaran yang panjang. Paket ini juga masuk akal untuk komunitas dan mahasiswa yang memiliki budget terbatas tetapi tetap ingin kegiatan terstruktur. Namun, hemat tidak selalu berarti paling bernilai.',
          'Jika sekolah menginginkan pembentukan karakter atau perusahaan menginginkan perbaikan kolaborasi, durasi dan fasilitasi tambahan pada paket lain dapat memberi hasil yang lebih relevan. Outbound Pelajar seharga Rp135.000 per peserta hanya berselisih Rp10.000 dari Fun Games, tetapi durasinya 3 sampai 4 jam dan fokusnya lebih edukatif. Untuk rombongan siswa, selisih tersebut dapat terasa kecil dibandingkan manfaat rundown yang lebih terarah. Family Gathering seharga Rp150.000 per peserta berada di tengah, dengan durasi fleksibel 3 sampai 5 jam untuk peserta lintas usia.',
        ],
      },
      {
        heading: 'Bagaimana Cara Menghitung Total Budget Outbound Pujon?',
        paragraphs: [
          'Cara menghitung total budget outbound Pujon adalah mengalikan harga per peserta dengan jumlah peserta, lalu menambahkan transportasi, konsumsi, dokumentasi, dan dana cadangan. Rumus dasarnya sederhana: Total biaya dasar = harga per peserta x jumlah peserta. Contoh perhitungan untuk 50 peserta adalah sebagai berikut.',
        ],
        table: {
          headers: ['Paket', 'Perhitungan 50 Peserta', 'Estimasi Dasar'],
          rows: [
            ['Fun Games', 'Rp125.000 x 50', 'Rp6.250.000'],
            ['Outbound Pelajar', 'Rp135.000 x 50', 'Rp6.750.000'],
            ['Family Gathering', 'Rp150.000 x 50', 'Rp7.500.000'],
            ['Team Building', 'Rp175.000 x 50', 'Rp8.750.000'],
            ['Gathering Perusahaan', 'Rp200.000 x 50', 'Rp10.000.000'],
            ['Camping dan Api Unggun', 'Rp350.000 x 50', 'Rp17.500.000'],
          ],
        },
        tip: 'Panitia yang menyusun proposal untuk atasan atau orang tua siswa sebaiknya membuat dua skenario, yaitu skenario hemat (paket dan fasilitas inti) dan skenario ideal (menambahkan konsumsi, dokumentasi, dan perlengkapan pendukung).',
      },
      {
        heading: 'Apa Saja yang Perlu Ditanyakan Sebelum Membayar?',
        paragraphs: [
          'Sebelum membayar outbound Pujon, panitia perlu menanyakan fasilitas termasuk, biaya tambahan, jumlah fasilitator, ketentuan cuaca, perubahan tanggal, uang muka, dan pelunasan. Pertanyaan berikut dapat dikirim langsung melalui WhatsApp agar jawaban admin tercatat rapi:',
        ],
        bullets: [
          'Apakah harga per peserta masih berlaku untuk tanggal dan jumlah peserta kami?',
          'Fasilitas apa saja yang sudah termasuk dalam harga paket?',
          'Apakah konsumsi, air mineral, dokumentasi, dan sound system termasuk atau berbayar terpisah?',
          'Berapa jumlah fasilitator untuk rombongan kami?',
          'Di mana titik kumpul dan lokasi kegiatan yang akan digunakan?',
          'Bagaimana ketentuan jika jumlah peserta berubah mendekati hari acara?',
          'Bagaimana kebijakan perubahan tanggal, pembatalan, dan cuaca buruk?',
          'Berapa uang muka yang harus dibayar dan kapan pelunasannya?',
        ],
      },
      {
        heading: 'Apakah Harga Outbound Pujon Bisa Berubah?',
        paragraphs: [
          'Harga outbound Pujon dapat berubah mengikuti tanggal acara, jumlah peserta, fasilitas tambahan, kebutuhan khusus rombongan, dan kebijakan penyedia pada saat booking dilakukan.',
          'Karena itu, artikel harga sebaiknya tidak diperlakukan sebagai kontrak. Harga dalam artikel ini adalah harga tercantum pada 16 Desember 2026 dan berfungsi sebagai referensi perencanaan. Kepastian harga hanya diperoleh setelah admin mengonfirmasi tanggal, paket, jumlah peserta, dan fasilitas yang dipilih. Jika panitia membutuhkan harga untuk proposal jauh hari, mintalah masa berlaku penawaran secara tertulis.',
          'Perubahan harga juga dapat terjadi karena permintaan khusus—misalnya durasi lebih panjang, permainan bertema perusahaan, sesi refleksi khusus, dokumentasi profesional, atau konsumsi dengan menu tertentu.',
        ],
      },
      {
        heading: 'Bagaimana Memilih Harga yang Sesuai dengan Tujuan Acara?',
        paragraphs: [
          'Harga outbound Pujon yang sesuai ditentukan oleh tujuan acara, bukan semata-mata angka termurah, karena setiap paket memiliki durasi, fokus, dan pengalaman yang berbeda.',
          'Jika tujuan acara adalah mencairkan suasana, Fun Games sudah cukup. Jika tujuan acara adalah edukasi siswa, Outbound Pelajar lebih relevan. Jika tujuan acara adalah mempererat keluarga lintas usia, Family Gathering memberi tempo yang lebih fleksibel. Jika tujuan acara adalah kolaborasi tim, Team Building lebih tepat. Jika perusahaan membutuhkan outing besar dengan agenda lengkap, Gathering Perusahaan memberi ruang waktu lebih panjang. Jika rombongan ingin pengalaman menginap dan kebersamaan malam hari, Camping dan Api Unggun adalah pilihan yang berbeda kelas.',
        ],
        relatedLink: {
          label: 'Lihat gambaran semua paket dalam panduan utama Paket Outbound Pujon',
          href: '/blog/paket-outbound-pujon',
        },
      },
      {
        heading: 'Kesimpulan Praktis',
        paragraphs: [
          'Harga paket outbound Pujon mulai dari Rp125.000 per peserta dan naik sesuai durasi serta fokus kegiatan. Cara paling aman menyusun budget adalah menghitung biaya dasar, menambahkan kebutuhan pendukung, lalu meminta penawaran tertulis melalui WhatsApp resmi. Dengan langkah tersebut, panitia dapat memilih paket yang hemat tanpa mengorbankan tujuan acara.',
        ],
      },
    ],
  },
  {
    slug: 'paket-outbound-pelajar-pujon',
    title: 'Paket Outbound Pelajar Pujon yang Bikin Siswa Kompak: Panduan Seru untuk Guru dan Mahasiswa',
    metaTitle: 'Paket Outbound Pelajar Pujon untuk Siswa dan Mahasiswa',
    metaDescription:
      'Paket outbound pelajar Pujon untuk siswa dan mahasiswa di Malang Raya. Pelajari manfaat, rundown 3-4 jam, harga, tips guru, dan cara booking via WhatsApp.',
    category: 'Tips Outbound',
    publishedAt: '16 Desember 2026',
    publishedIso: '2026-12-16',
    readTime: '7 menit baca',
    author: 'Tim Outbound Pujon',
    authorRole: 'Ditinjau oleh Tim Outbound Pujon',
    image: '/images/paket/outbound-pelajar.webp',
    imageAlt: 'Siswa mengikuti paket outbound pelajar Pujon dengan permainan kerja sama berkelompok',
    excerpt:
      'Paket outbound pelajar Pujon adalah kegiatan luar ruang edukatif 3 sampai 4 jam untuk melatih kerja sama, kepemimpinan, disiplin, dan keberanian siswa.',
    ringkasanInti: [
      'Outbound Pelajar tercantum seharga Rp135.000 per peserta dengan durasi 3-4 jam dan kapasitas 25-400 peserta pada 16 Desember 2026.',
      'Kegiatan yang baik menggabungkan ice breaking, tantangan kelompok, permainan strategi, dan refleksi singkat yang sesuai usia.',
      'Guru dan panitia mahasiswa perlu menyampaikan usia peserta, jumlah pendamping, tujuan pembelajaran, dan kebutuhan khusus sejak awal.',
      'Keamanan peserta bergantung pada instruksi yang jelas, pembagian kelompok yang seimbang, pengawasan pendamping, dan permainan yang sesuai kondisi fisik.',
      'Booking dilakukan melalui WhatsApp dengan mengirim tanggal, jumlah siswa atau mahasiswa, asal institusi, dan tujuan kegiatan.',
    ],
    sourceBasis: 'Halaman Paket Outbound Pujon yang diakses 16 Desember 2026 dan praktik umum pembelajaran luar ruang.',
    relatedPackageSlug: 'outbound-pelajar',
    relatedSlugs: ['paket-outbound-pujon', 'harga-paket-outbound-pujon'],
    sections: [
      {
        paragraphs: [
          'Paket outbound pelajar Pujon adalah kegiatan luar ruang edukatif 3 sampai 4 jam untuk melatih kerja sama, kepemimpinan, disiplin, dan keberanian siswa.',
        ],
      },
      {
        heading: 'Mengapa Siswa dan Mahasiswa Perlu Outbound di Luar Kelas?',
        paragraphs: [
          'Siswa dan mahasiswa perlu outbound karena pembelajaran luar ruang melatih kerja sama, komunikasi, kepemimpinan, dan tanggung jawab melalui pengalaman langsung yang menyenangkan.',
          'Di dalam kelas, peserta didik banyak menerima materi secara kognitif. Di luar kelas, mereka harus mengambil keputusan, mendengarkan teman, membagi tugas, mengelola waktu, dan menghadapi kegagalan kecil dalam suasana yang aman. Pengalaman tersebut sulit digantikan oleh ceramah.',
          'Permainan kelompok yang sederhana dapat menunjukkan siapa yang berani memimpin, siapa yang pandai mengatur strategi, siapa yang perlu didorong untuk berbicara, dan bagaimana kelompok menyelesaikan konflik. Untuk siswa sekolah, outbound dapat menjadi bagian dari penguatan karakter, kegiatan tengah semester, perpisahan, latihan dasar kepemimpinan, atau study tour edukatif. Untuk mahasiswa, outbound cocok untuk makrab, upgrading organisasi, pelatihan kader, dan penyambutan anggota baru.',
          'Pujon memberi konteks alam yang mendukung pembelajaran tersebut. Udara sejuk dan area terbuka membantu peserta bergerak lebih leluasa, sementara suasana pedesaan dan dataran tinggi memberi pengalaman berbeda dari lingkungan sekolah atau kampus di perkotaan.',
        ],
        image: {
          src: '/images/paket/fun-games.webp',
          alt: 'Mahasiswa mengikuti kegiatan outbound pelajar Pujon untuk mempererat organisasi kampus',
        },
      },
      {
        heading: 'Berapa Harga dan Kapasitas Outbound Pelajar Pujon?',
        paragraphs: [
          'Outbound Pelajar Pujon tercantum seharga Rp135.000 per peserta, berdurasi 3 sampai 4 jam, dan menampung 25 sampai 400 peserta menurut halaman paket 2026. Data tersebut diakses pada 16 Desember 2026, sehingga harga final tetap perlu dikonfirmasi sebelum booking.',
          'Untuk rombongan 100 siswa, estimasi biaya dasar adalah Rp13.500.000 sebelum transportasi, konsumsi, dokumentasi, dan kebutuhan lain yang belum tentu termasuk dalam paket. Untuk rombongan 200 siswa, estimasi dasar menjadi Rp27.000.000. Perhitungan ini membantu sekolah menyusun iuran atau proposal dengan lebih transparan.',
          'Kapasitas besar tidak berarti semua peserta harus bermain dalam satu kelompok raksasa. Kegiatan yang efektif biasanya membagi peserta ke dalam kelompok kecil agar setiap siswa mendapat peran. Guru sebaiknya menanyakan jumlah fasilitator, rasio pendamping, dan cara pembagian kelompok untuk jumlah peserta yang direncanakan.',
        ],
      },
      {
        heading: 'Kegiatan Outbound Apa yang Cocok untuk Pelajar?',
        paragraphs: [
          'Kegiatan outbound pelajar yang cocok meliputi ice breaking, permainan strategi, tantangan komunikasi, estafet kelompok, problem solving, dan refleksi nilai yang sesuai usia peserta.',
          'Ice breaking membantu peserta yang belum saling mengenal menjadi lebih cair. Permainan strategi melatih perencanaan dan pembagian peran. Tantangan komunikasi menunjukkan pentingnya instruksi yang jelas dan mendengarkan secara aktif. Estafet kelompok melatih kecepatan, ketelitian, dan sportivitas, sedangkan problem solving memberi ruang bagi peserta untuk mencoba, gagal, mengevaluasi, dan mencoba lagi.',
          'Permainan tidak harus ekstrem untuk terasa berkesan. Untuk siswa yang lebih muda, kegiatan sebaiknya menekankan gerak, warna, kerja sama sederhana, dan apresiasi. Untuk siswa yang lebih besar dan mahasiswa, tantangan dapat dibuat lebih kompleks dengan batas waktu, sumber daya terbatas, dan kebutuhan memilih pemimpin.',
        ],
      },
      {
        heading: 'Apakah Outbound Pelajar Aman untuk Semua Usia?',
        paragraphs: [
          'Outbound pelajar aman untuk berbagai usia apabila permainan disesuaikan dengan kondisi fisik peserta, instruksi jelas, pendamping terlibat, dan kebutuhan khusus disampaikan sejak awal.',
          'Keamanan dimulai sebelum hari acara. Panitia perlu mendata peserta yang memiliki asma, alergi, cedera, kebutuhan mobilitas khusus, atau kondisi lain yang relevan. Informasi tersebut disampaikan kepada penyedia secara terbatas untuk penyesuaian kegiatan, bukan untuk diumumkan kepada seluruh peserta.',
          'Pada hari acara, peserta perlu memakai pakaian yang nyaman, alas kaki tertutup yang tidak licin, dan membawa botol minum serta pakaian ganti. Outbound yang aman bukan berarti tanpa tantangan, melainkan tantangan yang terukur, terawasi, dan dapat dihentikan jika kondisi peserta atau cuaca tidak mendukung.',
        ],
      },
      {
        heading: 'Bagaimana Contoh Rundown Outbound Pelajar 3 sampai 4 Jam?',
        paragraphs: [
          'Rundown outbound pelajar 3 sampai 4 jam umumnya berisi registrasi, ice breaking, pembagian kelompok, permainan inti, istirahat, tantangan akhir, refleksi, dan penutup. Contoh alur kegiatan yang dapat disesuaikan adalah sebagai berikut.',
        ],
        table: {
          headers: ['Waktu', 'Kegiatan', 'Tujuan'],
          rows: [
            ['0-20 menit', 'Registrasi, pengarahan, pemanasan', 'Kesiapan dan keamanan peserta'],
            ['20-45 menit', 'Ice breaking dan pembagian kelompok', 'Mencairkan suasana dan membangun identitas tim'],
            ['45-105 menit', 'Permainan kerja sama dan strategi', 'Komunikasi, kepemimpinan, dan pembagian peran'],
            ['105-120 menit', 'Istirahat dan minum', 'Memulihkan energi peserta'],
            ['120-180 menit', 'Tantangan kelompok dan problem solving', 'Ketekunan, kreativitas, dan sportivitas'],
            ['180-210 menit', 'Refleksi dan apresiasi', 'Menghubungkan permainan dengan nilai pembelajaran'],
            ['210-240 menit', 'Foto bersama dan penutup', 'Dokumentasi dan kesan akhir'],
          ],
        },
        tip: 'Rundown tersebut adalah contoh, bukan jadwal baku. Jika outbound digabung dengan study tour atau kunjungan edukasi lain, jaga agar peserta tidak kelelahan sehingga sesi refleksi tetap bermakna.',
      },
      {
        heading: 'Apa yang Harus Disiapkan Guru dan Panitia Mahasiswa?',
        paragraphs: [
          'Guru dan panitia mahasiswa perlu menyiapkan data peserta, izin institusi, transportasi, pendamping, konsumsi, perlengkapan pribadi, dan komunikasi orang tua sebelum outbound.',
        ],
        bullets: [
          'Persiapan administratif: surat izin, daftar peserta, nomor kontak darurat, pembagian bus/kendaraan, dan jadwal keberangkatan.',
          'Persiapan peserta: pakaian nyaman, alas kaki tertutup tidak licin, topi, botol minum, obat pribadi, dan pakaian ganti.',
          'Persiapan acara: banner, dokumentasi, hadiah sederhana, dan daftar kelompok awal jika ingin mencampur siswa dari kelas berbeda.',
          'Komunikasi orang tua & etika acara: sampaikan jadwal & lokasi kepada wali murid, serta pastikan kegiatan mahasiswa bebas perpeloncoan.',
        ],
      },
      {
        heading: 'Bagaimana Cara Booking Outbound Pelajar Pujon via WhatsApp?',
        paragraphs: [
          'Cara booking outbound pelajar Pujon via WhatsApp adalah mengirim nama institusi, tanggal, jumlah peserta, jenjang pendidikan, tujuan kegiatan, dan kebutuhan khusus rombongan. Contoh pesan yang dapat digunakan adalah sebagai berikut:',
        ],
        waTemplate:
          'Halo admin Outbound Pujon, kami dari [nama sekolah atau organisasi] berencana mengadakan outbound pelajar pada [tanggal] untuk [jumlah] peserta jenjang [SD, SMP, SMA, atau mahasiswa].\nTujuan kegiatan kami adalah [kerja sama, kepemimpinan, makrab, atau tujuan lain]. Mohon info ketersediaan, harga final, fasilitas termasuk, contoh rundown, jumlah fasilitator, dan ketentuan booking. Terima kasih.',
        relatedLink: {
          label: 'Bandingkan semua opsi di panduan utama Paket Outbound Pujon',
          href: '/blog/paket-outbound-pujon',
        },
      },
      {
        heading: 'Kesimpulan Praktis',
        paragraphs: [
          'Paket outbound pelajar Pujon cocok untuk sekolah dan organisasi mahasiswa yang ingin belajar kerja sama melalui pengalaman langsung. Dengan harga tercantum Rp135.000 per peserta, durasi 3-4 jam, dan kapasitas 25-400 peserta, panitia dapat menyusun budget awal dengan jelas. Kunci keberhasilannya adalah tujuan pembelajaran yang spesifik, persiapan pendamping yang matang, dan konfirmasi tertulis melalui WhatsApp sebelum hari acara.',
        ],
      },
    ],
  },
  {
    slug: 'paket-team-building-pujon',
    title: 'Paket Team Building Pujon untuk Perusahaan: Cara Bikin Tim Solid Tanpa Acara yang Membosankan',
    metaTitle: 'Paket Team Building Pujon untuk Perusahaan dan Tim Kerja',
    metaDescription:
      'Paket team building Pujon untuk perusahaan yang ingin tim lebih solid dan kompak. Bandingkan durasi, harga, rundown, dan cara booking gathering via WhatsApp.',
    category: 'Tips Outbound',
    publishedAt: '16 Desember 2026',
    publishedIso: '2026-12-16',
    readTime: '8 menit baca',
    author: 'Tim Outbound Pujon',
    authorRole: 'Ditinjau oleh Tim Outbound Pujon',
    image: '/images/paket/team-building.webp',
    imageAlt: 'Karyawan mengikuti paket team building Pujon dengan tantangan kolaborasi berkelompok',
    excerpt:
      'Paket team building Pujon adalah kegiatan perusahaan 3 sampai 4 jam untuk memperkuat komunikasi, kepercayaan, kepemimpinan, dan kolaborasi tim melalui tantangan kelompok.',
    ringkasanInti: [
      'Team Building Pujon tercantum seharga Rp175.000 per peserta, berdurasi 3-4 jam, dan berkapasitas 20-300 peserta pada 16 Desember 2026.',
      'Gathering Perusahaan tercantum seharga Rp200.000 per peserta, berdurasi 4-6 jam, dan berkapasitas 30-500 peserta untuk outing kantor yang lebih besar.',
      'Team building yang efektif dimulai dari masalah tim yang spesifik, bukan sekadar memilih permainan yang terlihat seru.',
      'Rundown perusahaan perlu memberi ruang untuk sambutan, permainan inti, istirahat, refleksi, makan bersama, dan penutup tanpa membuat peserta kelelahan.',
      'Booking melalui WhatsApp sebaiknya mencantumkan jumlah karyawan, tujuan acara, tanggal, dan kebutuhan khusus perusahaan.',
    ],
    sourceBasis: 'Halaman Paket Outbound Pujon yang diakses 16 Desember 2026.',
    relatedPackageSlug: 'team-building-pujon',
    relatedSlugs: ['paket-outbound-pujon', 'harga-paket-outbound-pujon'],
    sections: [
      {
        paragraphs: [
          'Paket team building Pujon adalah kegiatan perusahaan 3 sampai 4 jam untuk memperkuat komunikasi, kepercayaan, kepemimpinan, dan kolaborasi tim melalui tantangan kelompok.',
        ],
      },
      {
        heading: 'Mengapa Perusahaan Membutuhkan Team Building di Pujon?',
        paragraphs: [
          'Perusahaan membutuhkan team building karena kolaborasi, komunikasi, dan kepercayaan antar karyawan sering lebih mudah dibangun melalui pengalaman bersama di luar rutinitas kantor.',
          'Di kantor, karyawan berinteraksi melalui jabatan, target, rapat, dan tenggat waktu. Pola tersebut dapat membuat komunikasi menjadi kaku, terutama antar divisi yang jarang bekerja bersama. Team building memberi konteks berbeda: peserta harus menyelesaikan tantangan dengan sumber daya terbatas, mendengarkan ide rekan, memilih strategi, dan menerima hasil kelompok.',
          'Pujon menawarkan suasana dataran tinggi Kabupaten Malang yang sejuk dan berbeda dari lingkungan kerja perkotaan. Perubahan suasana membantu peserta melepaskan rutinitas dan lebih terbuka untuk berinteraksi. Team building memang bukan solusi instan untuk masalah insentif atau beban kerja, tetapi kegiatan yang dirancang dengan tujuan jelas menjadi titik awal efektif untuk membangun bahasa bersama tentang kolaborasi.',
        ],
        image: {
          src: '/images/paket/gathering-perusahaan.webp',
          alt: 'Peserta gathering perusahaan di Pujon mengikuti fun games bersama fasilitator outbound',
        },
      },
      {
        heading: 'Apa Beda Team Building dan Gathering Perusahaan di Pujon?',
        paragraphs: [
          'Team Building Pujon berfokus pada kolaborasi tim 3 sampai 4 jam, sedangkan Gathering Perusahaan memberi waktu 4 sampai 6 jam untuk outing kantor berskala lebih besar. Perbandingan kedua paket berdasarkan halaman paket yang diakses 16 Desember 2026 adalah sebagai berikut.',
        ],
        table: {
          headers: ['Aspek', 'Team Building Pujon', 'Gathering Perusahaan'],
          rows: [
            ['Harga tercantum', 'Rp175.000 per peserta', 'Rp200.000 per peserta'],
            ['Durasi', '3-4 jam', '4-6 jam'],
            ['Kapasitas', '20-300 peserta', '30-500 peserta'],
            ['Fokus utama', 'Komunikasi, kepercayaan, kepemimpinan, kolaborasi', 'Kebersamaan, perayaan, hiburan, dan agenda perusahaan'],
            ['Cocok untuk', 'Divisi, departemen, tim proyek, perusahaan menengah', 'Outing kantor besar, anniversary, employee gathering'],
          ],
        },
      },
      {
        paragraphs: [
          'Selisih harga kedua paket adalah Rp25.000 per peserta. Untuk 100 karyawan, selisih estimasi dasar adalah Rp2.500.000. Selisih tersebut layak dibayar jika perusahaan membutuhkan waktu lebih panjang untuk sambutan, makan bersama, pembagian penghargaan, hiburan, dan permainan berskala besar.',
        ],
      },
      {
        heading: 'Masalah Tim Apa yang Bisa Dibantu oleh Team Building?',
        paragraphs: [
          'Team building dapat membantu masalah komunikasi antar divisi, rendahnya kepercayaan, kepemimpinan yang belum merata, dan kurangnya rasa memiliki terhadap tujuan bersama.',
          'Panitia sebaiknya tidak menulis tujuan acara secara terlalu umum. Contoh tujuan yang lebih spesifik adalah melatih karyawan menyampaikan instruksi secara jelas, mendorong anggota tim yang pendiam untuk berkontribusi, memperbaiki koordinasi antar divisi, atau melatih pemimpin kelompok mengambil keputusan dalam waktu terbatas.',
          'Refleksi singkat setelah permainan adalah bagian yang membedakan team building dari sekadar fun games. Fasilitator mengajak peserta menghubungkan pengalaman permainan dengan situasi kerja, misalnya bagaimana kelompok membagi peran, menangani perbedaan pendapat, dan memperbaiki strategi setelah gagal.',
        ],
      },
      {
        heading: 'Bagaimana Contoh Rundown Team Building Perusahaan di Pujon?',
        paragraphs: [
          'Rundown team building perusahaan di Pujon umumnya berisi pembukaan, ice breaking, tantangan kolaborasi, istirahat, permainan strategi, refleksi, dan penutup dalam 3 sampai 4 jam.',
        ],
        table: {
          headers: ['Waktu', 'Kegiatan', 'Tujuan'],
          rows: [
            ['0-20 menit', 'Registrasi, pembukaan, pemanasan', 'Menyiapkan peserta dan menyampaikan tujuan'],
            ['20-45 menit', 'Ice breaking dan pembentukan tim', 'Mencairkan sekat antar divisi'],
            ['45-100 menit', 'Tantangan komunikasi dan kolaborasi', 'Melatih instruksi, mendengarkan, dan pembagian peran'],
            ['100-115 menit', 'Istirahat', 'Memulihkan energi dan hidrasi'],
            ['115-175 menit', 'Tantangan strategi dan kepemimpinan', 'Melatih perencanaan dan keputusan kelompok'],
            ['175-210 menit', 'Refleksi dan apresiasi', 'Menghubungkan pengalaman dengan pekerjaan'],
            ['210-240 menit', 'Foto bersama dan penutup', 'Dokumentasi dan kesan akhir'],
          ],
        },
        tip: 'Untuk Gathering Perusahaan 4–6 jam, rundown dapat ditambah sambutan pimpinan, makan bersama, doorprize, dan hiburan—jaga keseimbangan agar outing tidak terasa seperti rapat di luar ruangan.',
      },
      {
        heading: 'Bagaimana Cara Membuat Karyawan Antusias Mengikuti Outing Kantor?',
        paragraphs: [
          'Karyawan lebih antusias mengikuti outing kantor apabila tujuan acara jelas, permainan inklusif, jadwal tidak melelahkan, konsumsi memadai, dan peserta merasa dihargai.',
          'Permainan harus inklusif dengan menyediakan peran beragam—seperti perencana, pencatat, pengatur waktu, juru bicara, dan pelaksana—agar karyawan dengan kekuatan berbeda tetap berkontribusi. Tambahkan apresiasi sederhana untuk perilaku positif seperti tim paling kompak atau peserta paling suportif tanpa mempermalukan kelompok yang kalah.',
        ],
      },
      {
        heading: 'Apa Saja yang Harus Disiapkan HRD Sebelum Booking?',
        paragraphs: [
          'HRD perlu menyiapkan tujuan acara, jumlah karyawan, tanggal alternatif, budget, kebutuhan konsumsi, transportasi, dokumentasi, dan data kebutuhan khusus peserta sebelum booking.',
          'Budget perusahaan sebaiknya dihitung secara menyeluruh. Untuk 100 peserta, estimasi dasar Team Building adalah Rp17.500.000, sedangkan Gathering Perusahaan adalah Rp20.000.000, berdasarkan harga tercantum pada 16 Desember 2026 (belum termasuk transportasi, konsumsi, dokumentasi, kaos, dan hadiah tambahan bila di luar paket).',
        ],
        relatedLink: {
          label: 'Lihat panduan hitung anggaran di artikel Harga Paket Outbound Pujon',
          href: '/blog/harga-paket-outbound-pujon',
        },
      },
      {
        heading: 'Bagaimana Cara Booking Team Building Pujon via WhatsApp?',
        paragraphs: [
          'Cara booking team building Pujon via WhatsApp adalah mengirim nama perusahaan, tanggal acara, jumlah karyawan, tujuan kegiatan, dan pilihan paket untuk meminta penawaran. Contoh pesan yang dapat digunakan HRD adalah sebagai berikut:',
        ],
        waTemplate:
          'Halo admin Outbound Pujon, kami dari [nama perusahaan] berencana mengadakan team building pada [tanggal] untuk [jumlah] karyawan.\nTujuan acara kami adalah [komunikasi antar divisi, kekompakan tim, gathering tahunan, atau tujuan lain]. Kami tertarik dengan paket [Team Building atau Gathering Perusahaan].\nMohon info ketersediaan, harga final, fasilitas termasuk, contoh rundown, dan ketentuan booking. Terima kasih.',
        relatedLink: {
          label: 'Kembali ke panduan utama Paket Outbound Pujon untuk semua segmen',
          href: '/blog/paket-outbound-pujon',
        },
      },
      {
        heading: 'Kesimpulan Praktis',
        paragraphs: [
          'Paket team building Pujon cocok untuk perusahaan yang ingin memperkuat kolaborasi melalui pengalaman bersama yang terstruktur dan menyenangkan. Team Building berdurasi 3-4 jam tepat untuk fokus kolaborasi, sedangkan Gathering Perusahaan berdurasi 4-6 jam tepat untuk outing kantor yang lebih besar dan meriah. Tentukan tujuan tim, hitung budget secara menyeluruh, lalu minta penawaran tertulis melalui WhatsApp agar acara perusahaan berjalan rapi sejak tahap perencanaan.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
