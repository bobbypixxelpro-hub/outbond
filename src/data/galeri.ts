export interface GaleriAlbum {
  slug: string;
  title: string;
  category: 'Team Building' | 'Fun Games' | 'Pelajar' | 'Camping' | 'Family Gathering';
  date: string;
  participants: string;
  location: string;
  coverImage: string;
  coverAlt: string;
  description: string;
  photos: { src: string; alt: string; caption: string }[];
}

export const GALERI_ALBUMS: GaleriAlbum[] = [
  {
    slug: 'team-building-pt-karya-mandiri',
    title: 'Team Building PT Karya Mandiri Sejahtera',
    category: 'Team Building',
    date: '14 November 2026',
    participants: '85 peserta',
    location: 'Zona Hutan Pinus Pujon',
    coverImage: '/images/paket/team-building.webp',
    coverAlt: 'Peserta team building perusahaan berkolaborasi pada tantangan jembatan tali',
    description:
      'Kegiatan penguatan komunikasi dan sinergi antar-divisi PT Karya Mandiri Sejahtera selama satu hari penuh di bawah teduh hutan pinus Pujon.',
    photos: [
      {
        src: '/images/paket/team-building.webp',
        alt: 'Tantangan jembatan tali tim PT Karya Mandiri',
        caption: 'Sesi tantangan keseimbangan dan koordinasi tim di Pos 2.',
      },
      {
        src: '/images/hero/hero-outbound-pujon.webp',
        alt: 'Peserta memecahkan puzzle tali bersama',
        caption: 'Komunikasi cepat antar anggota saat sesi Problem Solving.',
      },
      {
        src: '/images/paket/gathering-perusahaan.webp',
        alt: 'Foto bersama seluruh peserta gathering perusahaan',
        caption: 'Penutupan acara dan foto bersama seluruh divisi.',
      },
    ],
  },
  {
    slug: 'fun-games-komunitas-surabaya',
    title: 'Fun Games & Refreshing Komunitas Surabaya',
    category: 'Fun Games',
    date: '22 November 2026',
    participants: '60 peserta',
    location: 'Lapangan Hijau Pujon Kidul',
    coverImage: '/images/paket/fun-games.webp',
    coverAlt: 'Komunitas bermain bola lingkaran penuh tawa di lapangan Pujon',
    description:
      'Keceriaan setengah hari penuh tawa untuk melepas penat rutinitas kerja dengan rangkaian permainan interaktif di udara sejuk Pujon.',
    photos: [
      {
        src: '/images/paket/fun-games.webp',
        alt: 'Permainan lingkaran estafet bola warna-warni',
        caption: 'Pemanasan estafet bola untuk mencairkan suasana sejak menit pertama.',
      },
      {
        src: '/images/paket/family-gathering.webp',
        alt: 'Kelompok menikmati waktu santai di rumput hijau',
        caption: 'Sesi istirahat sambil menikmati pemandangan perbukitan Pujon.',
      },
    ],
  },
  {
    slug: 'ldks-outbound-sma-negeri-4-malang',
    title: 'LDKS & Outbound Karakter SMAN 4 Malang',
    category: 'Pelajar',
    date: '8 November 2026',
    participants: '140 siswa',
    location: 'Taman Edukasi Alam Pujon',
    coverImage: '/images/paket/outbound-pelajar.webp',
    coverAlt: 'Pelajar SMA mengikuti aktivitas edukasi dan kepemimpinan luar ruang',
    description:
      'Latihan Dasar Kepemimpinan Siswa (LDKS) yang dikemas aktif, aman, dan menyenangkan untuk membangun keberanian serta kerja sama tim OSIS.',
    photos: [
      {
        src: '/images/paket/outbound-pelajar.webp',
        alt: 'Siswa berdiskusi strategi bersama fasilitator',
        caption: 'Briefing misi kepemimpinan bersama fasilitator pendamping.',
      },
      {
        src: '/images/blog/wisata-pujon.webp',
        alt: 'Panorama sawah terasering sekitar lokasi kegiatan pelajar',
        caption: 'Rute jelajah alam pagi di sekitar persawahan Pujon.',
      },
    ],
  },
  {
    slug: 'camping-pinus-studio-digital',
    title: 'Camp & Api Unggun Studio Digital Malang',
    category: 'Camping',
    date: '29 November 2026',
    participants: '38 peserta',
    location: 'Camp Ground Pinus Atas, Pujon',
    coverImage: '/images/paket/camping-pinus.webp',
    coverAlt: 'Tenda dome dan lampu hangat di bawah pohon pinus saat senja',
    description:
      'Retreat 2 hari 1 malam dengan suasana tenda hangat, bakar jagung di api unggun, dan sesi games ringan keesokan paginya.',
    photos: [
      {
        src: '/images/paket/camping-pinus.webp',
        alt: 'Area perkemahan tenda dome menyala di malam hari',
        caption: 'Suasana senja di area camp dengan lampu hangat dan api unggun.',
      },
      {
        src: '/images/hero/hero-outbound-pujon.webp',
        alt: 'Aktivitas outbound pagi setelah bermalam di tenda',
        caption: 'Sesi outbound pagi dengan udara segar pegunungan.',
      },
    ],
  },
  {
    slug: 'family-gathering-nusantara',
    title: 'Family Gathering Akhir Pekan Keluarga Nusantara',
    category: 'Family Gathering',
    date: '1 Desember 2026',
    participants: '52 peserta',
    location: 'Padang Rumput Pinus Bawah',
    coverImage: '/images/paket/family-gathering.webp',
    coverAlt: 'Keluarga dan anak-anak bermain bersama di padang rumput hijau',
    description:
      'Kebersamaan akhir pekan lintas generasi yang penuh keceriaan dengan permainan ringan untuk anak-anak, orang tua, dan kakek-nenek.',
    photos: [
      {
        src: '/images/paket/family-gathering.webp',
        alt: 'Anak-anak dan orang tua tersenyum saat lomba santai',
        caption: 'Permainan kekompakan orang tua dan anak di lapangan rumput.',
      },
      {
        src: '/images/paket/fun-games.webp',
        alt: 'Sesi permainan keluarga bersama pemandu',
        caption: 'Tawa peserta saat babak final games keluarga.',
      },
    ],
  },
  {
    slug: 'annual-gathering-bank-daerah',
    title: 'Annual Gathering & Team Synergy Bank Daerah',
    category: 'Team Building',
    date: '19 Oktober 2026',
    participants: '180 peserta',
    location: 'Main Field & Pendopo Agung Pujon',
    coverImage: '/images/paket/gathering-perusahaan.webp',
    coverAlt: 'Gathering skala besar ratusan karyawan di venue hijau Pujon',
    description:
      'Acara tahunan berskala besar yang memadukan sesi pembukaan manajemen, team building kolosal, makan siang prasmanan, dan pembagian doorprize.',
    photos: [
      {
        src: '/images/paket/gathering-perusahaan.webp',
        alt: 'Ratusan peserta mengikuti ice breaking pagi',
        caption: 'Sesi ice breaking serentak diikuti 180 karyawan.',
      },
      {
        src: '/images/paket/team-building.webp',
        alt: 'Kompetisi pos team building antar unit kerja',
        caption: 'Kolaborasi antar unit kerja pada pos tantangan strategi.',
      },
    ],
  },
];

export function getGaleriBySlug(slug: string): GaleriAlbum | undefined {
  return GALERI_ALBUMS.find((a) => a.slug === slug);
}
