export type SegmentType = 'Perusahaan' | 'Pelajar' | 'Keluarga';

export interface PaketItem {
  slug: string;
  name: string;
  segment: SegmentType;
  categoryLabel: string;
  duration: string;
  price: string;
  priceNumeric: number;
  minPax: number;
  maxPax: number;
  capacityLabel: string;
  image: string;
  imageAlt: string;
  galleryImages: { src: string; alt: string }[];
  shortDesc: string;
  description: string;
  highlights: string[];
  rundown: { time: string; activity: string }[];
  included: string[];
  excluded: string[];
  pricingTiers: { paxRange: string; pricePerPax: string; note: string }[];
  terms: string[];
  testimonial: { quote: string; author: string; role: string };
  featured: boolean;
}

export const PAKET_LIST: PaketItem[] = [
  {
    slug: 'fun-games-pujon',
    name: 'Fun Games Pujon',
    segment: 'Keluarga',
    categoryLabel: 'Umum / Keluarga',
    duration: 'Half day (3–4 jam)',
    price: 'Rp150.000',
    priceNumeric: 150000,
    minPax: 20,
    maxPax: 150,
    capacityLabel: '20–150 orang',
    image: '/images/paket/fun-games.jpg',
    imageAlt: 'Peserta memainkan fun games ceria di lapangan hijau Pujon',
    galleryImages: [
      { src: '/images/paket/fun-games.jpg', alt: 'Sesi ice breaking fun games di lapangan Pujon' },
      { src: '/images/hero/hero-outbound-pujon.jpg', alt: 'Suasana permainan kelompok di bawah rindang pinus' },
      { src: '/images/paket/family-gathering.jpg', alt: 'Kebersamaan peserta setelah sesi permainan' },
    ],
    shortDesc:
      'Program permainan ringan penuh tawa di udara sejuk Pujon untuk mencairkan suasana komunitas maupun kantor dalam setengah hari.',
    description:
      'Fun Games Pujon dirancang khusus untuk rombongan yang menginginkan kegiatan segar, santai, tanpa beban fisik berat namun tetap membangun keakraban. Sangat ideal dipadukan dengan agenda wisata petik apel atau kuliner khas Pujon.',
    highlights: [
      'Master Game & Fasilitator berpengalaman',
      '5–7 permainan interaktif & ice breaking',
      'Snack pagi & makan siang prasmanan',
      'Sound system lapangan & dokumentasi foto',
    ],
    rundown: [
      { time: '08.00 – 08.30', activity: 'Kedatangan peserta, registrasi, & welcome snack hangat' },
      { time: '08.30 – 09.15', activity: 'Opening, doa bersama, senam ceria & pembagian kelompok' },
      { time: '09.15 – 11.15', activity: 'Sesi utama Fun Games & kompetisi ringan antar-kelompok' },
      { time: '11.15 – 11.45', activity: 'Final game, pembagian hadiah hiburan & sesi foto bersama' },
      { time: '11.45 – 12.45', activity: 'Makan siang prasmanan & acara bebas di area wisata' },
    ],
    included: [
      'Tiket masuk area venue outbound Pujon',
      'Trainer / Master Game & fasilitator (rasio 1:15 peserta)',
      'Peralatan permainan lengkap & standar keamanan',
      '1x makan siang prasmanan + 1x coffee break / snack',
      'Air mineral isi ulang di lapangan',
      'Sound system portable & spanduk kegiatan standar',
      'Dokumentasi foto kegiatan (softcopy)',
    ],
    excluded: [
      'Transportasi menuju dan dari lokasi Pujon',
      'Doorprize atau hadiah khusus dari panitia',
      'Pengeluaran pribadi di luar paket',
    ],
    pricingTiers: [
      { paxRange: '20 – 39 peserta', pricePerPax: 'Rp165.000 / pax', note: 'Paket standar half day' },
      { paxRange: '40 – 99 peserta', pricePerPax: 'Rp150.000 / pax', note: 'Paling populer' },
      { paxRange: '100+ peserta', pricePerPax: 'Rp138.000 / pax', note: 'Harga khusus rombongan besar' },
    ],
    terms: [
      'Booking tanggal dilakukan minimal H-14 dengan DP sebesar 30% dari estimasi biaya.',
      'Konfirmasi jumlah final peserta paling lambat H-3 sebelum pelaksanaan.',
      'Jadwal dapat diundur (reschedule) 1 kali maksimal H-7 apabila ada kondisi darurat.',
    ],
    testimonial: {
      quote:
        'Acaranya singkat tapi sangat berkesan. Semua anggota ikut tertawa dari awal sampai akhir tanpa ada yang merasa kelelahan.',
      author: 'Dewi Lestari',
      role: 'Panitia Arisan Keluarga Besar Malang',
    },
    featured: true,
  },
  {
    slug: 'team-building-pujon',
    name: 'Team Building Pujon',
    segment: 'Perusahaan',
    categoryLabel: 'Perusahaan / Instansi',
    duration: '1 hari (08.00–16.00)',
    price: 'Rp250.000',
    priceNumeric: 250000,
    minPax: 25,
    maxPax: 250,
    capacityLabel: '25–250 orang',
    image: '/images/paket/team-building.jpg',
    imageAlt: 'Tim perusahaan bekerja sama menyelesaikan tantangan tali outbound di Pujon',
    galleryImages: [
      { src: '/images/paket/team-building.jpg', alt: 'Tantangan strategi dan kerja sama tim di hutan pinus' },
      { src: '/images/hero/hero-outbound-pujon.jpg', alt: 'Simulasi komunikasi kelompok di lapangan terbuka' },
      { src: '/images/paket/gathering-perusahaan.png', alt: 'Sesi evaluasi dan penutupan team building' },
    ].map((item) => ({
      src: item.src.replace('.png', '.jpg'),
      alt: item.alt,
    })),
    shortDesc:
      'Program penguatan sinergi, komunikasi, dan problem solving karyawan melalui simulasi terstruktur seharian di hutan pinus Pujon.',
    description:
      'Team Building Pujon adalah program unggulan untuk perusahaan dan instansi pemerintah yang ingin meningkatkan kekompakan lintas divisi. Setiap simulasi permainan diikuti sesi debriefing oleh trainer agar nilai kerja sama mudah diterapkan di lingkungan kerja.',
    highlights: [
      'Modul komunikasi, leadership & sinergi tim',
      'Trainer utama + fasilitator bersertifikat',
      '1x makan siang + 2x snack & coffee break',
      'Banner acara, sound system & foto/video drone opsional',
    ],
    rundown: [
      { time: '08.00 – 08.45', activity: 'Kedatangan, welcome drink hangat khas Pujon & snack pagi' },
      { time: '08.45 – 09.45', activity: 'Ice breaking, komitmen bersama & pembentukan tim' },
      { time: '09.45 – 12.00', activity: 'Simulasi Team Building Pos 1–3 (Trust, Communication, Synergy)' },
      { time: '12.00 – 13.15', activity: 'Ishoma & makan siang prasmanan di pendopo pinus' },
      { time: '13.15 – 15.00', activity: 'Final Project Challenge (kolaborasi seluruh divisi)' },
      { time: '15.00 – 16.00', activity: 'Debriefing insight tim, coffee break sore & penutupan' },
    ],
    included: [
      'Sewa venue eksklusif lapangan hutan pinus & pendopo backup',
      'Lead Trainer & tim fasilitator berpengalaman',
      'Modul permainan team building terstruktur + alat lengkap',
      '1x makan siang prasmanan + 2x coffee break/snack',
      'Air mineral, P3K standar, & asuransi kegiatan dasar',
      'Sound system outdoor + spanduk utama ukuran 3x1 meter',
      'Dokumentasi foto kegiatan',
    ],
    excluded: [
      'Transportasi bus / shuttle peserta',
      'Sewa video drone & aftermovie edit (tersedia sebagai add-on)',
      'Kaos seragam kegiatan & penginapan',
    ],
    pricingTiers: [
      { paxRange: '25 – 49 peserta', pricePerPax: 'Rp275.000 / pax', note: 'Termasuk 1 Lead Trainer' },
      { paxRange: '50 – 120 peserta', pricePerPax: 'Rp250.000 / pax', note: 'Rasio ideal perusahaan' },
      { paxRange: '121+ peserta', pricePerPax: 'Rp230.000 / pax', note: 'Gratis spanduk & MC gathering' },
    ],
    terms: [
      'Minimal pemesanan 25 peserta. Rombongan di bawah 25 tetap dapat dilayani dengan hitungan minimal paket.',
      'Penyesuaian modul (custom objective HR) disampaikan maksimal H-10.',
      'Pembayaran DP 30% saat konfirmasi tanggal, pelunasan H-2 atau saat registrasi di lokasi.',
    ],
    testimonial: {
      quote:
        'Sesi debriefing di akhir acara membuat tim kami sadar titik miskomunikasi selama ini. Dikemas santai tapi pesannya mengena sekali.',
      author: 'Raka Pratama',
      role: 'HRGA Manager — PT Karya Mandiri Sejahtera',
    },
    featured: true,
  },
  {
    slug: 'gathering-perusahaan',
    name: 'Gathering Perusahaan',
    segment: 'Perusahaan',
    categoryLabel: 'Perusahaan / Corporate Retreat',
    duration: '1–2 hari (opsi inap)',
    price: 'Rp350.000',
    priceNumeric: 350000,
    minPax: 40,
    maxPax: 300,
    capacityLabel: '40–300 orang',
    image: '/images/paket/gathering-perusahaan.jpg',
    imageAlt: 'Acara gathering perusahaan skala besar di kawasan asri Pujon Malang',
    galleryImages: [
      { src: '/images/paket/gathering-perusahaan.jpg', alt: 'Pembukaan corporate gathering di lapangan luas' },
      { src: '/images/paket/team-building.jpg', alt: 'Aktivitas team building antar divisi' },
      { src: '/images/paket/camping-pinus.jpg', alt: 'Suasana malam keakraban & api unggun' },
    ],
    shortDesc:
      'Paket lengkap outing & corporate gathering 1–2 hari termasuk MC, malam keakraban, hiburan akustik, dan opsi penginapan.',
    description:
      'Dirancang untuk acara tahunan perusahaan (Employee Gathering, Kick-off Meeting, maupun Apresiasi Karyawan). Kami menangani koordinasi acara secara menyeluruh mulai dari outbound siang hari hingga malam keakraban berkonsep alam di Pujon.',
    highlights: [
      'Konsep acara full-day atau 2 hari 1 malam',
      'Outbound team building + malam keakraban',
      'Sound system panggung & MC profesional',
      'Opsi penginapan villa, resort, atau glamping',
    ],
    rundown: [
      { time: 'Hari 1 · 09.00', activity: 'Check-in area, welcome snack & pembukaan oleh manajemen' },
      { time: 'Hari 1 · 10.00', activity: 'Sesi Outbound Team Building & lomba antar departemen' },
      { time: 'Hari 1 · 12.30', activity: 'Makan siang bersama & check-in penginapan / tenda' },
      { time: 'Hari 1 · 19.00', activity: 'Makan malam BBQ, api unggun, akustik & pembagian doorprize' },
      { time: 'Hari 2 · 07.00', activity: 'Senam pagi udara pinus, sarapan & wisata opsional Pujon Kidul' },
    ],
    included: [
      'Penggunaan venue utama, lapangan besar & aula pertemuan',
      'Program Outbound + MC acara malam keakraban',
      'Konsumsi lengkap sesuai durasi (makan utama & coffee break)',
      'Akomodasi (tenda glamping / villa sharing sesuai pilihan)',
      'Sound system event, lighting malam, & api unggun',
      'Dokumentasi foto + video highlight kegiatan',
    ],
    excluded: [
      'Transportasi PP peserta dari kota asal',
      'Hadiah utama / doorprize internal perusahaan',
      'Konsumsi di luar jadwal menu yang disepakati',
    ],
    pricingTiers: [
      { paxRange: '40 – 79 peserta (1 Hari Full)', pricePerPax: 'Rp350.000 / pax', note: 'Outbound + Gala Lunch + MC' },
      { paxRange: '80 – 149 peserta (2H1M Camp)', pricePerPax: 'Rp520.000 / pax', note: 'Termasuk tenda & BBQ malam' },
      { paxRange: '150+ peserta (2H1M Resort)', pricePerPax: 'Custom Penawaran', note: 'Survey lokasi gratis untuk PIC' },
    ],
    terms: [
      'Panitia perusahaan berhak melakukan survey lokasi gratis didampingi tim kami sebelum booking.',
      'Konfirmasi ketersediaan akomodasi minimal H-30 untuk grup di atas 80 peserta.',
      'Skema pembayaran bertahap: DP 30%, termin kedua H-14 (40%), pelunasan H-3 (30%).',
    ],
    testimonial: {
      quote:
        'Mulai dari rapat koordinasi hingga malam api unggun semuanya tertangani rapi. Manajemen sangat terbantu karena satu pintu dengan tim Outbound Pujon.',
      author: 'Hendra Wijaya',
      role: 'VP People & Culture — Nusantara Logistik',
    },
    featured: true,
  },
  {
    slug: 'outbound-pelajar',
    name: 'Outbound Pelajar',
    segment: 'Pelajar',
    categoryLabel: 'Sekolah / Kampus',
    duration: 'Half day – 1 hari',
    price: 'Rp125.000',
    priceNumeric: 125000,
    minPax: 30,
    maxPax: 300,
    capacityLabel: '30–300 siswa',
    image: '/images/paket/outbound-pelajar.jpg',
    imageAlt: 'Siswa sekolah mengikuti outbound edukatif dan kepemimpinan di Pujon',
    galleryImages: [
      { src: '/images/paket/outbound-pelajar.jpg', alt: 'Pelajar mengikuti simulasi karakter di alam' },
      { src: '/images/blog/wisata-pujon.jpg', alt: 'Edukasi alam dan persawahan dataran tinggi Pujon' },
      { src: '/images/paket/fun-games.jpg', alt: 'Permainan ketangkasan kelompok pelajar' },
    ],
    shortDesc:
      'Program LDKS, karakter, dan wisata edukasi alam yang aman serta terjangkau untuk siswa SD, SMP, SMA hingga mahasiswa.',
    description:
      'Outbound Pelajar menggabungkan permainan ketangkasan kelompok, pembentukan karakter (disiplin, empati, kepemimpinan), dan pengenalan lingkungan dataran tinggi Pujon. Seluruh alat dan rute permainan disesuaikan dengan tingkat usia siswa.',
    highlights: [
      'Materi disesuaikan jenjang SD / SMP / SMA / Mahasiswa',
      'Pendampingan ekstra & pengawasan keamanan ketat',
      'Makan siang box/prasmanan + air mineral',
      'Opsi tambahan edukasi perah susu sapi & pertanian',
    ],
    rundown: [
      { time: '07.30 – 08.15', activity: 'Kedatangan rombongan sekolah, apel pembukaan & pemanasan' },
      { time: '08.15 – 10.00', activity: 'Ice breaking & rotasi pos ketangkasan karakter (3–4 pos)' },
      { time: '10.00 – 10.30', activity: 'Istirahat minum, snack & refleksi nilai kepemimpinan' },
      { time: '10.30 – 12.00', activity: 'Permainan kolaborasi tim besar & edukasi lingkungan' },
      { time: '12.00 – 13.30', activity: 'Ishoma, makan siang bersama & penutupan foto angkatan' },
    ],
    included: [
      'Tiket masuk kawasan outbound & fasilitas lapangan',
      'Trainer edukasi & pendamping kelompok rasio ketat',
      'Peralatan simulasi aman khusus usia pelajar',
      '1x makan siang + 1x snack & air mineral',
      'Free tiket & makan untuk guru pendamping (1 guru per 15 siswa)',
      'Kotak P3K & dokumentasi foto digital',
    ],
    excluded: [
      'Bus sekolah / transportasi pulang-pergi',
      'Tiket masuk objek edukasi tambahan (opsional Rp25.000/siswa)',
    ],
    pricingTiers: [
      { paxRange: '30 – 59 siswa', pricePerPax: 'Rp140.000 / siswa', note: 'Program half day (08.00–13.00)' },
      { paxRange: '60 – 149 siswa', pricePerPax: 'Rp125.000 / siswa', note: 'Gratis 1 spanduk sekolah' },
      { paxRange: '150+ siswa', pricePerPax: 'Rp115.000 / siswa', note: 'Cocok untuk LDKS satu angkatan' },
    ],
    terms: [
      'Sekolah wajib melampirkan daftar peserta & info kondisi kesehatan khusus siswa (jika ada).',
      'Tersedia surat penawaran resmi (invoice/proposal) untuk kebutuhan administrasi sekolah.',
      'Free pendamping guru berlaku kelipatan 15 siswa.',
    ],
    testimonial: {
      quote:
        'Anak-anak sangat senang dan guru pendamping merasa tenang karena tim fasilitatornya cekatan dan sabar mengarahkan siswa.',
      author: 'Ibu Siti Aminah, S.Pd',
      role: 'Waka Kesiswaan — SMA Negeri 4 Malang',
    },
    featured: true,
  },
  {
    slug: 'family-gathering',
    name: 'Family Gathering',
    segment: 'Keluarga',
    categoryLabel: 'Keluarga / Komunitas',
    duration: 'Half day (08.30–13.30)',
    price: 'Rp175.000',
    priceNumeric: 175000,
    minPax: 20,
    maxPax: 150,
    capacityLabel: '20–150 orang',
    image: '/images/paket/family-gathering.jpg',
    imageAlt: 'Keluarga dan anak-anak bersantai bermain bersama di padang rumput Pujon',
    galleryImages: [
      { src: '/images/paket/family-gathering.jpg', alt: 'Permainan santai keluarga dan anak di rumput hijau' },
      { src: '/images/paket/fun-games.jpg', alt: 'Kompetisi ceria lintas generasi' },
      { src: '/images/blog/wisata-pujon.jpg', alt: 'Pemandangan bukit dan sawah di sekitar venue' },
    ],
    shortDesc:
      'Kegiatan akhir pekan ramah anak dan lansia dengan permainan lintas generasi, tikar piknik pinus, dan kuliner hangat desa.',
    description:
      'Family Gathering dirancang agar anak-anak, orang tua, hingga kakek-nenek bisa menikmati momen kebersamaan tanpa ada yang terpinggirkan. Permainan dikemas aman, penuh canda, dengan area teduh dan spot foto keluarga.',
    highlights: [
      'Permainan ramah anak & lintas usia',
      'Area teduh, kursi/tikar santai & pendopo',
      'Menu prasmanan masakan rumahan khas Pujon',
      'Gratis anak usia di bawah 4 tahun',
    ],
    rundown: [
      { time: '08.30 – 09.15', activity: 'Penyambutan keluarga, teh hangat, kopi & kue tradisional' },
      { time: '09.15 – 10.30', activity: 'Senam keluarga & games kekompakan orang tua–anak' },
      { time: '10.30 – 11.45', activity: 'Pos kreativitas anak & games seru untuk dewasa' },
      { time: '11.45 – 13.30', activity: 'Makan siang keluarga, ramah tamah & foto studio alam' },
    ],
    included: [
      'Sewa area taman pinus + pendopo nyaman',
      'MC ceria & fasilitator khusus pendamping anak',
      '1x makan siang menu keluarga + 1x welcome snack tradisional',
      'Peralatan lomba keluarga & hadiah hiburan mini',
      'Sound system & dokumentasi foto keluarga',
    ],
    excluded: [
      'Transportasi menuju Pujon',
      'Biaya wahana wisata di luar area outbound',
    ],
    pricingTiers: [
      { paxRange: '20 – 39 orang', pricePerPax: 'Rp185.000 / pax', note: 'Anak 4–8 tahun diskon 25%' },
      { paxRange: '40 – 99 orang', pricePerPax: 'Rp175.000 / pax', note: 'Gratis spot piknik keluarga' },
      { paxRange: '100+ orang', pricePerPax: 'Rp160.000 / pax', note: 'Ideal untuk arisan & reuni besar' },
    ],
    terms: [
      'Anak di bawah 4 tahun gratis (tanpa jatah makan terpisah).',
      'Menu makanan dapat disesuaikan jika ada peserta lansia atau alergi tertentu.',
      'Pemesanan akhir pekan disarankan minimal 2 minggu sebelumnya.',
    ],
    testimonial: {
      quote:
        'Dari anak kecil sampai orang tua bisa ikut semua. Makanannya enak, suasananya adem, pulang-pulang fotonya bagus semua.',
      author: 'Budi Santoso',
      role: 'Koordinator — Komunitas Gowes Surabaya',
    },
    featured: false,
  },
  {
    slug: 'camping-pinus-pujon',
    name: 'Camping Pinus Pujon',
    segment: 'Keluarga',
    categoryLabel: 'Umum / Komunitas',
    duration: '2 hari 1 malam',
    price: 'Rp300.000',
    priceNumeric: 300000,
    minPax: 15,
    maxPax: 120,
    capacityLabel: '15–120 orang',
    image: '/images/paket/camping-pinus.jpg',
    imageAlt: 'Tenda dome camping menyala hangat di bawah hutan pinus Pujon pada senja hari',
    galleryImages: [
      { src: '/images/paket/camping-pinus.jpg', alt: 'Area perkemahan pinus dengan lampu hangat dan api unggun' },
      { src: '/images/hero/hero-outbound-pujon.jpg', alt: 'Sesi outbound pagi hari di sela pepohonan pinus' },
      { src: '/images/blog/wisata-pujon.jpg', alt: 'Pagi berkabut dan pemandangan bukit Pujon' },
    ],
    shortDesc:
      'Pengalaman berkemah nyaman tanpa ribet di hutan pinus Pujon lengkap dengan tenda dome, matras, api unggun, BBQ, dan fun outbound.',
    description:
      'Tidak perlu membawa peralatan berkemah sendiri. Tenda dome kapasitas 4 orang, matras empuk, sleeping bag bersih, serta penerangan sudah kami siapkan rapi sebelum Anda tiba. Cocok untuk komunitas, tim kecil, maupun keluarga petualang.',
    highlights: [
      'Tenda dome double-layer, matras & sleeping bag',
      'Makan 3x + BBQ jagung & api unggun malam',
      'Sesi fun games pagi di udara segar pinus',
      'Toilet bersih, musala & keamanan area 24 jam',
    ],
    rundown: [
      { time: 'Hari 1 · 14.00', activity: 'Check-in camp, pembagian tenda & seduh kopi/teh hangat' },
      { time: 'Hari 1 · 16.00', activity: 'Warm-up games sore & jalan santai menyusuri jalur pinus' },
      { time: 'Hari 1 · 19.00', activity: 'Makan malam hangat, api unggun & bakar jagung/BBQ' },
      { time: 'Hari 2 · 06.30', activity: 'Sunrise walk, senam pagi & sarapan di tengah hutan' },
      { time: 'Hari 2 · 08.30', activity: 'Fun Outbound pagi, kemas barang & check-out pukul 11.00' },
    ],
    included: [
      'Tenda dome double-layer (1 tenda isi 3–4 orang), matras & sleeping bag bersih',
      'Lampu tenda & instalasi listrik titik pengisian daya (charging station)',
      '3x makan utama (malam, pagi, siang awal/akhir) + BBQ malam',
      'Kayu bakar api unggun & fasilitator pendamping camp',
      'Sesi Fun Outbound pagi + akses toilet bersih & musala 24 jam',
    ],
    excluded: [
      'Jaket tebal, kaus kaki, dan perlengkapan pribadi peserta',
      'Transportasi menuju area camp Pujon',
    ],
    pricingTiers: [
      { paxRange: '15 – 29 peserta', pricePerPax: 'Rp325.000 / pax', note: 'Paket camp lengkap + BBQ' },
      { paxRange: '30 – 69 peserta', pricePerPax: 'Rp300.000 / pax', note: 'Gratis sesi akustik sederhana' },
      { paxRange: '70+ peserta', pricePerPax: 'Rp280.000 / pax', note: 'Blok area camp privat' },
    ],
    terms: [
      'Suhu malam hari di Pujon berkisar 15–18°C; peserta wajib membawa jaket hangat.',
      'Dilarang menyalakan api di luar titik api unggun yang diawasi petugas camp.',
      'Check-in mulai pukul 14.00 WIB dan check-out maksimal pukul 11.30 WIB keesokan harinya.',
    ],
    testimonial: {
      quote:
        'Pertama kali camping bawa rombongan kantor dan semua merasa nyaman. Tenda bersih, kamar mandi terjaga, dan suasana malamnya syahdu sekali.',
      author: 'Dimas Prakoso',
      role: 'Lead Engineer — Studio Digital Malang',
    },
    featured: false,
  },
];

export function getPaketBySlug(slug: string): PaketItem | undefined {
  return PAKET_LIST.find((p) => p.slug === slug);
}
