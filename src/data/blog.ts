export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Tips Outbound' | 'Wisata Pujon' | 'Panduan Event';
  publishedAt: string;
  publishedIso: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  relatedPackageSlug: string;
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
];

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
