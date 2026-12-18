export const SITE = {
  name: 'Outbound Pujon',
  tagline: 'Outbound · Pujon, Malang',
  description:
    'Layanan outbound, team building, gathering perusahaan, dan wisata edukasi alam di kawasan hutan pinus Pujon, Kabupaten Malang, Jawa Timur.',
  domain: 'https://outboundpujon.com',
  whatsappNumber: '62895637280400',
  phoneDisplay: '0895-6372-80400',
  email: 'halo@outboundpujon.com',
  address:
    'Jl. Brigjen Abd Manan Wijaya No. 88, Pujon Kidul, Kec. Pujon, Kab. Malang, Jawa Timur 65391',
  hours: 'Setiap hari, 07.00 – 17.00 WIB',
  mapsUrl: 'https://maps.google.com/?q=Pujon+Kidul+Kabupaten+Malang+Jawa+Timur',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Pujon+Kidul,+Malang,+Jawa+Timur&output=embed',
  copyright: '© 2026 Outbound Pujon. Semua hak dilindungi.',
};

export function buildWaLink(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_ITEMS = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Paket', href: '/paket' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/kontak' },
];

export const HERO_TRUST = [
  { value: '12.500+', label: 'Peserta Terlayani' },
  { value: '4.9/5', label: 'Rating Kepuasan' },
  { value: '8+ Tahun', label: 'Pengalaman Fasilitator' },
];

export const KEUNGGULAN = [
  {
    icon: 'pine',
    title: 'Lokasi Sejuk & Asri',
    desc: 'Berada di ketinggian ±1.100 mdpl di Pujon dengan udara segar hutan pinus dan panorama perbukitan hijau.',
  },
  {
    icon: 'shield',
    title: 'Fasilitator Tersertifikasi',
    desc: 'Dipandu trainer dan fasilitator berpengalaman dengan standar keselamatan kegiatan luar ruang yang ketat.',
  },
  {
    icon: 'sliders',
    title: 'Program Bisa Custom',
    desc: 'Rundown dan simulasi permainan disesuaikan dengan kebutuhan tim, budaya perusahaan, hingga usia peserta.',
  },
  {
    icon: 'tag',
    title: 'Harga Transparan',
    desc: 'Rincian fasilitas, konsumsi, dan perlengkapan jelas sejak penawaran awal tanpa biaya tersembunyi.',
  },
  {
    icon: 'users',
    title: 'Cocok Semua Segmen',
    desc: 'Tersedia area khusus perusahaan, pelajar & kampus, komunitas, hingga family gathering ramah anak.',
  },
  {
    icon: 'compass',
    title: 'Akses Mudah & Parkir Luas',
    desc: 'Dekat jalur utama Malang–Batu–Kediri dengan area parkir yang memadai untuk bus besar pariwisata.',
  },
];

export const TESTIMONI = [
  {
    quote:
      'Rundown sangat tertata dari pagi sampai sore. Tim kami yang biasanya kaku antar-divisi langsung cair sejak sesi ice breaking di hutan pinus Pujon.',
    author: 'Raka Pratama',
    role: 'HRGA Manager — PT Karya Mandiri Sejahtera',
    packageName: 'Team Building Pujon',
  },
  {
    quote:
      'Suasana sejuk dan tidak seramai pusat kota membuat anak-anak didik kami fokus, aman, dan sangat antusias mengikuti setiap pos tantangan edukatif.',
    author: 'Ibu Siti Aminah, S.Pd',
    role: 'Waka Kesiswaan — SMA Negeri 4 Malang',
    packageName: 'Outbound Pelajar',
  },
  {
    quote:
      'Dari penawaran harga sampai konsumsi prasmanan di lokasi, semuanya rapi dan sesuai ekspektasi. Keluarga besar kami sangat puas dengan pelayanannya.',
    author: 'Budi Santoso',
    role: 'Koordinator — Komunitas Gowes Surabaya',
    packageName: 'Family Gathering',
  },
];

export const FAQS = [
  {
    q: 'Berapa minimal jumlah peserta untuk booking outbound di Pujon?',
    a: 'Minimal peserta mulai dari 15 orang untuk paket Camping Pinus dan 20 orang untuk paket Fun Games atau Family Gathering. Untuk grup di bawah kuota minimal, silakan konsultasi via WhatsApp untuk penyesuaian skema.',
  },
  {
    q: 'Apakah materi dan permainan bisa disesuaikan dengan tujuan perusahaan?',
    a: 'Tentu. Sebelum hari H, tim fasilitator kami akan berdiskusi dengan PIC untuk menyesuaikan tema kegiatan seperti komunikasi lintas tim, kepemimpinan, kolaborasi, atau sekadar penyegaran (refreshing).',
  },
  {
    q: 'Bagaimana jika saat hari kegiatan terjadi hujan di area Pujon?',
    a: 'Kami selalu menyiapkan rencana cadangan (backup plan) berupa aula semi-outdoor atau pendopo luas di venue sehingga sesi team building, indoor games, dan makan bersama tetap berjalan nyaman.',
  },
  {
    q: 'Apakah harga paket sudah termasuk makan dan dokumentasi?',
    a: 'Sebagian besar paket satu hari dan gathering sudah termasuk makan siang prasmanan, snack, air mineral, sound system, serta dokumentasi foto/video dasar. Detail fasilitas tercantum lengkap di setiap halaman detail paket.',
  },
  {
    q: 'Berapa jauh lokasi venue dari Kota Batu dan Kota Malang?',
    a: 'Lokasi venue outbound Pujon berjarak sekitar 25–30 menit dari pusat Kota Batu dan sekitar 50–60 menit dari pusat Kota Malang, dengan akses jalan beraspal yang bisa dilalui bus besar.',
  },
];
