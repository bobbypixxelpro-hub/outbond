# PRD — Website Outbound Pujon

> **Product Requirements Document**
> Website company profile + katalog paket outbound di Pujon, Kabupaten Malang, Jawa Timur — dibangun dengan **Astro**.

| Item | Detail |
|---|---|
| **Nama Produk** | Website Outbound Pujon |
| **Tema** | Outbound, Team Building, Gathering & Wisata Edukasi di dataran tinggi Pujon |
| **Framework** | Astro 5 (Static Site, output statis) |
| **Versi PRD** | v1.0 — Draft |
| **Tanggal** | 7 Desember 2026 |
| **Status** | Draft — siap direview sebelum build |
| **Bahasa Konten** | Bahasa Indonesia |
| **Target Deploy** | Vercel / hosting statis (domain disiapkan terpisah) |

---

## 1. Ringkasan Eksekutif

Website ini adalah etalase digital untuk layanan outbound di **Pujon, Kabupaten Malang** — kawasan dataran tinggi yang dikenal dengan hutan pinus, udara sejuk, peternakan sapi perah, dan wisata sawah.

Tujuan utamanya bukan sekadar menampilkan foto, tapi **mengubah pengunjung menjadi chat WhatsApp / permintaan penawaran**. Karena itu setiap halaman harus menjawab 3 pertanyaan pengunjung dalam < 10 detik:

1. **Apa saja paketnya dan berapa harganya?**
2. **Cocok untuk siapa — perusahaan, sekolah, atau keluarga?**
3. **Bagaimana cara booking-nya?**

Referensi gaya dan struktur mengikuti pola yang sudah terbukti di proyek **Cakrawala Batu**: Astro, layout bersama, navbar sticky, footer 4 kolom, dan tombol WhatsApp yang selalu terlihat. Bedanya, konten, foto, dan nuansa visual disesuaikan dengan karakter Pujon — pinus, sawah, dan suasana pedesaan dataran tinggi.

---

## 2. Latar Belakang & Masalah

### 2.1 Masalah yang diselesaikan

| Masalah | Dampak |
|---|---|
| Calon pelanggan hanya bertanya lewat WhatsApp tanpa gambaran paket | Admin menjawab pertanyaan yang sama berulang kali, waktu terbuang |
| Tidak ada katalog paket yang jelas (harga, durasi, kapasitas, fasilitas) | Calon pelanggan ragu, membandingkan dengan kompetitor yang katalognya lebih rapi |
| Foto kegiatan tersebar di media sosial, tidak terkumpul | Bukti sosial lemah, kepercayaan rendah |
| Tidak ada halaman yang bisa ditemukan lewat Google (“outbound Pujon”, “team building Malang”, “gathering Pujon”) | Kehilangan trafik organik dari orang yang memang sedang mencari |

### 2.2 Peluang Pujon

- Lokasi strategis: dekat Kota Batu & Kota Malang, mudah dijangkau rombongan dari Surabaya / Malang.
- Suasana berbeda dari Batu yang sudah ramai: lebih tenang, hijau, cocok untuk gathering dan retreat.
- Segmen yang kuat: perusahaan, instansi pemerintah, sekolah / kampus, komunitas, dan keluarga.

---

## 3. Tujuan & Metrik Keberhasilan

### 3.1 Tujuan produk

1. Menampilkan paket outbound Pujon secara jelas dan meyakinkan.
2. Meningkatkan jumlah chat WhatsApp masuk dari website.
3. Menjadi sumber informasi utama (bukan hanya Instagram) untuk calon pelanggan.
4. Mudah ditemukan di Google untuk kata kunci lokal Pujon / Malang.

### 3.2 Metrik (diukur 30 hari setelah rilis)

| Metrik | Target Awal |
|---|---|
| Klik tombol WhatsApp dari website | ≥ 30 klik / bulan |
| Permintaan penawaran via form / WA | ≥ 10 / bulan |
| Waktu muat halaman (mobile, 4G) | LCP < 2,5 detik |
| Skor Lighthouse (Performance / SEO / A11y) | ≥ 90 |
| Halaman terindeks Google | 5 halaman utama + halaman detail paket |

> Target di atas adalah target awal dan bisa direvisi setelah data bulan pertama masuk.

---

## 4. Target Pengguna

### 4.1 Persona

| Persona | Kebutuhan | Halaman yang paling penting |
|---|---|---|
| **HR / PIC Gathering Perusahaan** (25–45 th) | Paket team building 50–200 orang, rundown, harga per pax, fasilitas, bisa custom | Paket, Detail Paket, Galeri, Kontak |
| **Guru / Panitia Sekolah & Kampus** | Paket pelajar yang aman, edukatif, harga terjangkau, pendamping | Paket, Tentang, FAQ |
| **Keluarga / Komunitas** | Paket fun games akhir pekan, lokasi yang nyaman untuk anak | Beranda, Paket, Galeri |
| **Event Organizer / Travel Agent** | Info kapasitas, venue, dan kerja sama | Tentang, Paket, Kontak |

### 4.2 Perangkat

- Mayoritas pengunjung dari **mobile (HP)** — desain mobile-first, tidak boleh ada geser horizontal.
- Sebagian dari desktop saat HR membandingkan paket di kantor.

---

## 5. Scope

### 5.1 In Scope (v1.0)

- 6 halaman utama: Beranda, Tentang, Paket, Galeri, Blog, Kontak.
- 3 jenis halaman detail: Detail Paket, Detail Artikel Blog, Detail Galeri.
- Katalog paket dengan harga, durasi, kapasitas, dan fasilitas.
- Galeri foto kegiatan dengan lightbox.
- Blog / artikel tips outbound & wisata Pujon.
- Form permintaan penawaran (nama, instansi, jumlah peserta, tanggal, paket) — dikirim ke WhatsApp / email.
- Tombol WhatsApp mengambang + tombol kembali ke atas.
- SEO dasar per halaman, sitemap, dan JSON-LD.
- Responsif penuh (mobile, tablet, desktop).

### 5.2 Out of Scope (ditunda ke v2)

- Pembayaran online / payment gateway.
- Sistem booking dengan kalender ketersediaan real-time.
- Akun member / login pelanggan.
- Multi-bahasa (Inggris).
- Toko merchandise.

---

## 6. Navigasi & Struktur Website

Ini adalah bagian inti PRD ini. Navigasi harus **sama di semua halaman**, mudah ditebak, dan tidak berubah-ubah.

### 6.1 Sitemap — Struktur Utama

```text
Beranda (/)
├── Tentang (/tentang)
├── Paket (/paket)
│   ├── Detail Paket (/paket/[slug])
│   │   ├── /paket/fun-games-pujon
│   │   ├── /paket/team-building-pujon
│   │   ├── /paket/gathering-perusahaan
│   │   ├── /paket/outbound-pelajar
│   │   ├── /paket/family-gathering
│   │   └── /paket/camping-pinus-pujon
│   └── (filter: Semua / Perusahaan / Pelajar / Keluarga)
├── Galeri (/galeri)
│   └── Detail Galeri (/galeri/[slug]) — album per kegiatan
├── Blog (/blog)
│   └── Detail Artikel (/blog/[slug])
└── Kontak (/kontak)
```

> **Catatan penamaan route:** memakai Bahasa Indonesia (`/tentang`, `/paket`) agar konsisten dan ramah SEO lokal. Jika nanti diselaraskan dengan proyek Cakrawala Batu yang memakai `/about`, putuskan satu standar dan pakai di semua halaman — jangan dicampur.

### 6.2 Navbar Utama (Desktop & Mobile)

**Perilaku:**

- **Sticky** — selalu menempel di atas saat halaman di-scroll, `position: sticky; top: 0; z-index: 1030`.
- Latar: krem semi-transparan dengan blur, border bawah tipis, bayangan halus.
- Tinggi dan tampilan tidak berubah saat scroll (tidak mengecil / berubah warna).
- Menu aktif ditandai dengan warna / background pill, agar pengunjung tahu sedang di halaman mana.

**Susunan (kiri ke kanan):**

| Elemen | Isi |
|---|---|
| **Logo (kiri)** | Ikon pinus dalam kotak hijau + nama **“Outbound Pujon”** + sub-teks **“Outbound · Pujon, Malang”** |
| **Menu tengah** | Beranda · Tentang · Paket · Galeri · Blog · Kontak |
| **CTA (kanan)** | Tombol hijau dengan **logo WhatsApp (SVG inline)** + teks **“Chat WhatsApp”** → `https://wa.me/[NOMOR_WA]` |
| **Mobile** | Logo + CTA disederhanakan + tombol hamburger di kanan. Menu terbuka sebagai panel dropdown di bawah navbar. |

**Aturan detail:**

- Logo navbar dan footer **harus sama** di semua halaman — jangan ada halaman yang logonya berbeda.
- Ikon WhatsApp di CTA memakai **SVG inline**, bukan font icon, supaya tetap tampil walau font icon gagal dimuat.
- Semua link antar-halaman memakai **clean route Astro** (`/paket`, `/galeri`), bukan `.html` dan bukan URL domain absolut di dalam navigasi.
- Tidak ada menu dropdown bertingkat di v1 — semua menu langsung ke halaman utama. Detail paket diakses dari kartu paket, bukan dari navbar.

**Struktur komponen (Astro):**

```text
src/components/Navbar.astro   ← dipakai sekali, di semua halaman lewat BaseLayout
```

### 6.3 Breadcrumb

- Tampil di semua halaman kecuali Beranda.
- Format: `Beranda / Paket / Team Building Pujon`
- Setiap item kecuali yang terakhir adalah link.

### 6.4 Footer (4 Kolom)

Footer sama di semua halaman, latar hijau pinus gelap (`#0d2815`), teks terang, copyright rata tengah di bawah.

| Kolom 1 — Brand | Kolom 2 — Navigasi | Kolom 3 — Paket Populer | Kolom 4 — Kontak |
|---|---|---|---|
| Logo (sama seperti navbar) + deskripsi singkat 1–2 kalimat + ikon media sosial (Instagram, TikTok, Facebook, YouTube) | Beranda, Tentang, Paket, Galeri, Blog, Kontak | Hanya **nama paket sebagai link** (tanpa harga): Fun Games, Team Building, Gathering Perusahaan, Outbound Pelajar | Alamat Pujon, nomor WA / telepon, email, jam operasional + tombol “Lihat di Google Maps” |

**Aturan footer:**

- Tetap **4 kolom** di desktop, menumpuk rapi di mobile.
- Harga **hanya** ada di kartu Paket di halaman Paket / Detail Paket, **tidak** di footer.
- Copyright rata tengah: `© 2026 Outbound Pujon. Semua hak dilindungi.`

### 6.5 Elemen Mengambang (Floating)

| Elemen | Posisi | Perilaku |
|---|---|---|
| **Tombol WhatsApp** | Kanan bawah | Selalu terlihat, link ke WA dengan pesan awal, mis. `Halo, saya mau tanya paket outbound Pujon.` |
| **Tombol Kembali ke Atas** | Tepat di **atas** tombol WhatsApp | Muncul setelah scroll > 400px, klik → scroll halus ke atas |

### 6.6 Alur Navigasi Pengguna (User Flow)

**Flow utama — dari Beranda ke booking:**

```text
Beranda → lihat Hero → scroll Paket → klik kartu paket
→ Detail Paket → klik “Tanya via WhatsApp” / “Minta Penawaran”
→ WhatsApp terbuka (pesan sudah terisi nama paket)
→ Admin membalas → deal
```

**Flow alternatif:**

```text
Beranda → Galeri → lihat album kegiatan → klik CTA “Lihat Paket”
→ Paket → Detail Paket → WhatsApp

Blog → baca artikel → CTA di akhir artikel “Lihat Paket Terkait”
→ Paket → WhatsApp

Kontak → isi form penawaran → submit → dialihkan ke WhatsApp
dengan isi form sudah terangkum
```

---

## 7. Spesifikasi Halaman

### 7.1 Beranda (`/`)

Tujuan: meyakinkan dalam 10 detik dan mengarahkan ke Paket / WhatsApp.

| Section | Isi |
|---|---|
| **Hero** | Foto kegiatan outbound Pujon full-width, headline (“Outbound Seru di Dataran Tinggi Pujon”), sub-headline, 2 CTA: “Lihat Paket” + “Chat WhatsApp”, info trust (mis. jumlah peserta, rating, tahun pengalaman — isi setelah data dikonfirmasi) |
| **Tentang singkat** | 1 paragraf + foto, tombol “Selengkapnya” → `/tentang` |
| **Keunggulan** | 4–6 kartu: Lokasi Sejuk & Asri, Fasilitator Berpengalaman, Program Bisa Custom, Harga Transparan, Cocok Semua Usia, dll. |
| **Paket Unggulan** | 3–4 kartu paket populer dengan foto, harga mulai dari, durasi, kapasitas → link Detail Paket |
| **Galeri singkat** | Grid 6–8 foto → link “Lihat Semua Galeri” |
| **Testimoni** | 3 kartu testimoni perusahaan / sekolah (nama + instansi) |
| **FAQ singkat** | 4–5 pertanyaan umum (accordion) |
| **CTA penutup** | Banner hijau: “Siap Outbound di Pujon?” + tombol WhatsApp |

### 7.2 Tentang (`/tentang`)

- Cerita & profil Outbound Pujon, lokasi di Pujon, Malang.
- Visi, misi, nilai (keamanan, kebersamaan, edukasi).
- Tim / fasilitator, legalitas (jika ada).
- Fasilitas venue: lapangan, aula, area camping, toilet, musala, parkir.
- Peta lokasi (Google Maps embed) + cara menuju lokasi.

### 7.3 Paket (`/paket`)

- Filter / tab: Semua, Perusahaan, Pelajar, Keluarga.
- Kartu paket: foto, nama, harga mulai dari, durasi, min.–maks. peserta, 3–4 fasilitas utama, tombol “Lihat Detail”.
- Catatan: harga bisa berubah / custom — cantumkan “Harga dapat menyesuaikan jumlah peserta & request”.

**Daftar paket awal (contoh, perlu dikonfirmasi):**

| Paket | Segmen | Durasi | Contoh Harga* |
|---|---|---|---|
| Fun Games Pujon | Umum / Keluarga | Half day | Mulai Rp150rb / pax |
| Team Building Pujon | Perusahaan / Instansi | 1 hari | Mulai Rp250rb / pax |
| Gathering Perusahaan | Perusahaan | 1–2 hari | Mulai Rp350rb / pax |
| Outbound Pelajar | Sekolah / Kampus | Half–1 hari | Mulai Rp125rb / pax |
| Family Gathering | Keluarga / Komunitas | Half day | Mulai Rp175rb / pax |
| Camping Pinus Pujon | Umum / Komunitas | 2 hari 1 malam | Mulai Rp300rb / pax |

> \* Harga di atas adalah **contoh untuk PRD** — harga final harus diisi dari daftar harga resmi sebelum build / rilis.

### 7.4 Detail Paket (`/paket/[slug]`)

- Galeri foto paket, deskripsi, rundown contoh, fasilitas termasuk / tidak termasuk.
- Tabel harga per jumlah peserta (jika ada).
- Syarat & ketentuan singkat.
- Testimoni khusus paket tersebut (jika ada).
- CTA besar: WhatsApp + form minta penawaran.
- Paket terkait (3 kartu lain).

### 7.5 Galeri (`/galeri`)

- Grid foto / album per kegiatan, filter berdasarkan kategori (Fun Games, Team Building, Camping, dll.).
- Klik foto → lightbox (bisa geser next / prev, tanpa pindah halaman).
- Setiap album punya halaman detail dengan deskripsi kegiatan, tanggal, dan jumlah peserta.

### 7.6 Blog (`/blog`)

- Daftar artikel dengan kartu: gambar, kategori, tanggal, estimasi baca.
- Topik awal: tips team building, rekomendasi wisata Pujon, persiapan outbound, cerita kegiatan.
- Detail artikel: isi artikel, penulis, tanggal, artikel terkait, CTA ke Paket.

### 7.7 Kontak (`/kontak`)

- Form: nama, instansi / perusahaan, nomor WA, jumlah peserta, tanggal rencana, paket yang diminati, pesan.
- Info kontak: alamat, WA, telepon, email, jam operasional.
- Peta Google Maps.
- Setelah submit → ringkasan form diteruskan ke WhatsApp (bukan hanya tersimpan).

### 7.8 Halaman Pendukung

- **404** — halaman tidak ditemukan, dengan tombol kembali ke Beranda.
- **Kebijakan Privasi** — singkat, jika form mengumpulkan data (opsional v1, wajib jika ada iklan).

---

## 8. Desain & Gaya Visual — Astro Style

### 8.1 Prinsip desain

- **Mobile-first, tanpa geser horizontal** di semua ukuran layar.
- Nuansa alam dataran tinggi: hijau pinus dominan, krem hangat, aksen terracotta.
- Tipografi bersih dan mudah dibaca; hierarki jelas (judul tebal, isi ringan).
- Foto asli kegiatan lebih diutamakan daripada ilustrasi stok.

### 8.2 Design Token (diadaptasi dari Cakrawala Batu)

| Token | Nilai | Pakai untuk |
|---|---|---|
| `--pine` | `#1e4d2b` | Tombol utama, navbar CTA, aksen |
| `--pine-dark` | `#12331c` | Judul, teks penting |
| `--pine-deep` | `#0d2815` | Footer, hero overlay |
| `--pine-mid` | `#2e6b3e` | Hover tombol |
| `--pine-soft` | `#e3efe0` | Background lembut |
| `--terra` | `#bc5837` | Aksen, eyebrow, harga / bintang |
| `--terra-dark` | `#9c4526` | Hover aksen |
| `--cream` | `#faf5ea` | Background utama |
| `--cream-dark` | `#f2e9d3` | Border, divider |
| `--card` | `#fffdf7` | Background kartu |
| `--ink` | `#243324` | Teks utama |
| `--muted` | `#55654f` | Teks sekunder |
| `--wa` | `#25d366` | Ikon / tombol WhatsApp |

- **Font:** Plus Jakarta Sans (Google Fonts, dengan fallback `system-ui, sans-serif`).
- **Radius:** kartu `1rem`, tombol pill `999px`.
- **Bayangan:** lembut, hanya untuk kartu dan hero.

### 8.3 Aturan konsistensi (wajib)

1. `index` / Beranda adalah **source of truth gaya** — halaman lain meniru Beranda, bukan sebaliknya.
2. Navbar, footer, tombol, dan warna **dibuat sekali sebagai komponen bersama**, bukan disalin per halaman.
3. Jangan ubah layout / struktur yang sudah disetujui tanpa persetujuan — perubahan hanya pada konten dan optimasi.
4. Foto memakai format modern (WebP / AVIF bila memungkinkan), `alt` terisi, dan `loading="lazy"` kecuali hero.

---

## 9. Arsitektur Teknis — Astro

### 9.1 Stack

| Lapisan | Pilihan |
|---|---|
| Framework | Astro 5 |
| Output | Statis (`output: 'static'`) |
| Styling | CSS global + Bootstrap lokal (bukan CDN, agar tetap tampil saat CDN gagal) |
| Bahasa | TypeScript opsional, konten Markdown / data JSON untuk paket & artikel |
| Gambar | `public/` — foto lokal, dioptimasi sebelum upload |
| Deploy | Vercel / hosting statis |
| Analitik | (Opsional) Google Analytics / Plausible — dipasang setelah rilis |

### 9.2 Struktur Proyek

```text
outbound-pujon-astro/
├── astro.config.mjs          # site: https://[DOMAIN_FINAL]
├── vercel.json               # (jika perlu redirect dari URL lama)
├── package.json
├── README.md
├── public/
│   ├── favicon.svg
│   ├── og-image.jpg
│   ├── robots.txt
│   └── images/
│       ├── hero/
│       ├── paket/
│       ├── galeri/
│       └── blog/
├── src/
│   ├── layouts/
│   │   └── BaseLayout.astro  # <head>, SEO, Navbar, Footer, floating button
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   ├── PaketCard.astro
│   │   ├── GaleriGrid.astro
│   │   └── WhatsAppFloat.astro
│   ├── pages/
│   │   ├── index.astro       # /
│   │   ├── tentang.astro     # /tentang
│   │   ├── paket/
│   │   │   ├── index.astro   # /paket
│   │   │   └── [slug].astro  # /paket/[slug]
│   │   ├── galeri/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   └── kontak.astro      # /kontak
│   ├── content/              # (opsional) koleksi paket & blog
│   │   ├── paket/
│   │   └── blog/
│   ├── data/
│   │   ├── paket.json
│   │   └── jsonld/
│   └── styles/
│       └── global.css        # design token di §8.2
└── dist/                     # hasil build (jangan diedit manual)
```

### 9.3 Aturan teknis

- **Satu layout, satu navbar, satu footer** — semua halaman memakai `BaseLayout.astro`.
- Route bersih tanpa `.html`.
- Setiap halaman punya SEO sendiri: `title`, `description`, `canonical`, `og:title`, `og:image`, dan JSON-LD yang sesuai (lihat §11).
- Build harus lolos: `npm install` → `npm run build` tanpa error, semua halaman menghasilkan HTTP 200 saat preview.
- Tidak ada link mati internal — semua href di navbar, footer, kartu, dan breadcrumb harus mengarah ke route yang ada.

---

## 10. Persyaratan Fungsional

| ID | Fitur | Prioritas | Kriteria |
|---|---|---|---|
| F-01 | Navbar sticky + CTA WhatsApp di semua halaman | Wajib | Navbar tetap di atas saat scroll; CTA selalu bisa diklik |
| F-02 | Katalog paket + filter kategori | Wajib | Filter bekerja tanpa reload; kartu menampilkan harga, durasi, kapasitas |
| F-03 | Detail paket | Wajib | Rundown, fasilitas, harga, CTA WA, paket terkait tampil |
| F-04 | Galeri + lightbox | Wajib | Klik foto membuka lightbox; bisa next / prev; tutup dengan ESC / klik luar |
| F-05 | Blog + detail artikel | Wajib | Artikel bisa dibaca penuh; ada artikel terkait |
| F-06 | Form penawaran → WhatsApp | Wajib | Semua field wajib terisi; submit membuka WA dengan isi form |
| F-07 | Tombol WhatsApp mengambang + kembali ke atas | Wajib | WA selalu terlihat; tombol atas muncul setelah scroll |
| F-08 | FAQ accordion | Wajib | Hanya satu item terbuka dalam satu waktu (opsional) |
| F-09 | Peta lokasi | Wajib | Embed Google Maps di Tentang & Kontak |
| F-10 | Pencarian paket / blog | Nice to have | (v2 — tidak wajib di v1) |

## 11. Persyaratan Non-Fungsional

| Aspek | Persyaratan |
|---|---|
| **Performa** | LCP < 2,5 dtk (mobile), gambar dioptimasi, CSS/JS tidak berlebihan |
| **Responsif** | 360px–1440px tanpa horizontal scroll; navbar jadi hamburger di mobile |
| **SEO** | Title & description unik per halaman; canonical absolut setelah domain final; sitemap.xml; robots.txt; JSON-LD `TouristAttraction` / `Product` / `Article` sesuai halaman |
| **Aksesibilitas** | Kontras teks cukup, semua gambar punya `alt`, tombol bisa dipakai keyboard, `aria-label` di tombol ikon |
| **Keamanan** | Form tidak menyimpan password; link eksternal memakai `rel="noopener"` |
| **Pemeliharaan** | Paket & artikel bisa diubah lewat file data / content, tanpa ubah layout |

### SEO per halaman (contoh)

| Halaman | Title (contoh) | Fokus Kata Kunci |
|---|---|---|
| Beranda | Outbound Pujon — Team Building & Gathering di Malang | outbound Pujon, outbound Malang |
| Tentang | Tentang Kami — Outbound Pujon, Malang | outbound Pujon, wisata Pujon |
| Paket | Paket Outbound Pujon — Harga & Pilihan Program | paket outbound Pujon, harga outbound Malang |
| Galeri | Galeri Kegiatan — Outbound Pujon | galeri outbound Pujon |
| Blog | Blog — Tips Outbound & Wisata Pujon | tips outbound, wisata Pujon |
| Kontak | Kontak & Lokasi — Outbound Pujon | kontak outbound Pujon |

---

## 12. Konten yang Harus Disiapkan (sebelum build)

| Konten | Jumlah / Detail | Status |
|---|---|---|
| Nomor WhatsApp resmi | 1 nomor | ☐ Belum diisi |
| Alamat lengkap + link Google Maps | Pujon, Kab. Malang | ☐ Belum diisi |
| Daftar harga resmi paket | 6 paket (§7.3) | ☐ Belum diisi |
| Foto hero & kegiatan | Min. 20 foto asli, resolusi tinggi | ☐ Belum diisi |
| Logo (SVG / PNG) | Logo pinus Outbound Pujon | ☐ Belum diisi |
| Testimoni | Min. 3 (nama + instansi + foto kegiatan) | ☐ Belum diisi |
| Artikel blog awal | Min. 3 artikel | ☐ Belum diisi |
| Domain final | Mis. `outboundpujon.com` / subdomain Vercel | ☐ Belum diputuskan |
| Email resmi | 1 email | ☐ Belum diisi |

> Tanpa konten di atas, website bisa dibangun dengan placeholder — tapi **jangan rilis** sebelum harga, nomor WA, dan alamat final terisi.

---

## 13. Timeline (Estimasi)

| Fase | Durasi | Output |
|---|---|---|
| 1. Review PRD & isi konten | 2–3 hari | PRD disetujui, konten final terkumpul |
| 2. Setup Astro + BaseLayout + Navbar/Footer | 1–2 hari | Kerangka + navigasi jalan |
| 3. Beranda + Tentang | 2 hari | 2 halaman selesai |
| 4. Paket + Detail Paket | 2–3 hari | Katalog + detail selesai |
| 5. Galeri + Blog | 2 hari | Galeri, lightbox, artikel selesai |
| 6. Kontak + form → WA | 1 hari | Form & peta selesai |
| 7. SEO, performa, QA mobile/desktop | 1–2 hari | Lighthouse ≥ 90, 0 link mati |
| 8. Deploy & verifikasi live | 1 hari | Website live, dicek semua route |

**Total estimasi: ± 2 minggu** (tergantung kecepatan pengumpulan konten).

---

## 14. Kriteria Penerimaan (Definition of Done)

Website dinyatakan selesai jika **semua** poin ini terpenuhi:

- [ ] Semua 6 halaman utama + 3 jenis detail bisa dibuka, HTTP 200.
- [ ] Navbar sama di semua halaman, sticky, CTA WhatsApp berfungsi.
- [ ] Footer 4 kolom sama di semua halaman, copyright rata tengah.
- [ ] Tidak ada geser horizontal di mobile (360px) dan desktop.
- [ ] Semua link internal valid (0 link mati, 0 link `.html`, 0 link domain lama).
- [ ] Tombol WhatsApp mengambang + kembali ke atas berfungsi.
- [ ] Form penawaran membuka WhatsApp dengan isi yang benar.
- [ ] Galeri lightbox berfungsi.
- [ ] Setiap halaman punya title, description, canonical, dan OG yang unik.
- [ ] `npm run build` berhasil tanpa error.
- [ ] Foto memakai foto asli / yang sudah disetujui, bukan placeholder stok tanpa izin.

---

## 15. Risiko & Pertanyaan Terbuka

| Risiko / Pertanyaan | Dampak | Keputusan yang dibutuhkan |
|---|---|---|
| Harga paket belum final | Kartu paket tidak bisa rilis dengan harga asli | Isi daftar harga resmi sebelum Fase 4 |
| Foto kegiatan belum terkumpul | Hero & galeri memakai placeholder | Kumpulkan min. 20 foto sebelum Fase 3 |
| Nama brand & domain belum diputuskan | SEO (canonical, OG, JSON-LD) masih relatif | Putuskan nama & domain sebelum deploy |
| Nomor WA belum dipastikan | Semua CTA WA mengarah ke nomor salah | Konfirmasi 1 nomor WA resmi |
| Route Bahasa Indonesia vs Inggris (`/tentang` vs `/about`) | Konsistensi navigasi & SEO | Pilih satu standar, pakai di semua halaman |
| Apakah perlu halaman Bahasa Inggris? | Scope bertambah | Diputuskan di v2, bukan v1 |

---

## Lampiran — Contoh Pesan WhatsApp

**Dari tombol umum:**

```text
Halo, saya mau tanya paket outbound di Pujon.
```

**Dari Detail Paket (otomatis terisi):**

```text
Halo, saya mau tanya paket Team Building Pujon.
Jumlah peserta: [___] orang
Tanggal rencana: [___]
Mohon info harga & rundown-nya, terima kasih.
```

**Dari Form Penawaran (otomatis terangkum):**

```text
Halo, saya [Nama] dari [Instansi].
Paket: [Paket yang dipilih]
Jumlah peserta: [___] orang
Tanggal: [___]
Pesan: [___]
```

---

*Dokumen ini adalah PRD v1.0. Setiap perubahan scope, harga, atau struktur navigasi setelah PRD disetujui harus dicatat sebagai revisi (v1.1, v1.2, dst.) — jangan diubah diam-diam di tengah build.*
