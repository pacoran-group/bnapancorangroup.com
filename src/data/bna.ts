/**
 * Semua konten utama situs Banyuwangi Nature Adventure ada di file ini.
 * Ubah teks, nomor WhatsApp, jam buka, atau daftar zona di sini —
 * semua halaman otomatis ikut berubah setelah build.
 */

export const site = {
  name: 'Banyuwangi Nature Adventure',
  shortName: 'BNA',
  // Nama lama di Google Maps & pencarian; dipakai di schema agar Google menghubungkan keduanya
  formerName: 'Banyuwangi Night Amazing',
  tagline: 'Main seharian, terpukau saat malam',
  description:
    'Hybrid Eco-Lifestyle Park di Genteng, Banyuwangi: Playland ber-AC, Kawah Ijen Blue Fire Waterpark, taman cahaya malam, kuliner bernuansa Osing, dan venue acara.',
  url: 'https://bnapancorangroup.com',
  location: 'Genteng, Banyuwangi',
  status: 'Grand Opening · 20 Desember 2026',
  parent: { name: 'Pancoran Group', url: 'https://www.pancorangroup.com' },
  email: 'info@pancorangroup.com',
  // Nomor WhatsApp layanan pelanggan (format internasional tanpa +)
  whatsapp: '628133728031',
  whatsappDisplay: '+62 813-3728-031',
  // Ganti dengan link Google Maps resmi BNA bila sudah tersedia
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Banyuwangi Night Amazing, Genteng, Banyuwangi'),
};

export const wa = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const waLinks = {
  info: wa('Halo, saya ingin info tiket & jam buka Banyuwangi Nature Adventure.'),
  venue: wa('Halo, saya ingin menanyakan sewa venue di Banyuwangi Nature Adventure untuk acara saya.'),
  tenant: wa('Halo, saya tertarik menjadi tenant F&B di Banyuwangi Nature Adventure. Mohon info unit yang tersedia.'),
  rombongan: wa('Halo, saya ingin menanyakan paket kunjungan rombongan ke Banyuwangi Nature Adventure.'),
  grandOpening: wa('Halo, saya ingin datang ke Grand Opening Banyuwangi Nature Adventure tanggal 20 Desember 2026. Mohon info tiket & promonya.'),
};

/* ============================================
   GRAND OPENING — halaman /grand-opening
   Isi `rundown`, `promos`, dan `ticketPrice` begitu sudah final.
   Bagian yang masih kosong otomatis tampil "segera diumumkan".
   ============================================ */

export const grandOpening = {
  title: 'Grand Opening Banyuwangi Nature Adventure',
  dateDisplay: 'Minggu, 20 Desember 2026',
  // Waktu WIB (+07:00), dipakai untuk schema Event Google & hitung mundur
  start: '2026-12-20T10:00:00+07:00',
  end: '2026-12-20T22:00:00+07:00',
  timeDisplay: '10.00 – 22.00 WIB',
  // Contoh: { time: '10.00', what: 'Pembukaan & potong pita' }
  rundown: [] as { time: string; what: string }[],
  // Contoh: 'Gratis masuk untuk anak di bawah 3 tahun'
  promos: [] as string[],
  // Harga tiket termurah dalam Rupiah (angka saja, mis. 35000). 0 = belum diumumkan.
  ticketPrice: 0,
};

// Penanda versi yang berganti setiap build, agar browser selalu mengambil gambar terbaru
// setelah deploy (meski nama file gambarnya sama).
const assetVersion = Date.now().toString(36);
export const img = (name: string) => `/images/${name}.webp?v=${assetVersion}`;

export const hours = [
  { label: 'Sesi Siang', value: '10.00 – 16.00' },
  { label: 'Sesi Malam', value: '17.00 – 22.00' },
];

export const facts = [
  { label: 'Lokasi', value: 'Genteng, Banyuwangi' },
  ...hours,
  { label: 'Playland ber-AC', value: '250 anak' },
  { label: 'Unit Kuliner', value: '12 tenant' },
];

export type Zone = { title: string; desc: string; image: string; contain?: boolean };

export const zonesDay: Zone[] = [
  {
    title: 'Area Playland',
    desc: 'Taman bermain indoor ber-AC berkapasitas 250 anak. Aman, bersih, dan nyaman, sementara orang tua bersantai di dekatnya.',
    image: img('playland'),
  },
  {
    title: 'Kawah Ijen Blue Fire Waterpark',
    desc: '"The Mystic Crater Adventure": perosotan air yang melingkari gunung bertema Kawah Ijen, lengkap dengan kolam anak, kolam dewasa, dan kolam arus.',
    image: img('kawah-ijen-waterpark'),
    contain: true,
  },
  {
    title: 'Area Kuliner',
    desc: '12 unit kuliner dari masakan Nusantara, Thai, Western, hingga kopi, tempat makan siang keluarga dan camilan segar.',
    image: img('kuliner-interior'),
  },
];

export const zonesNight: Zone[] = [
  {
    title: 'Taman Pohon & Bunga Menyala',
    desc: 'Jalan setapak di antara pohon, bunga raksasa, dan rumput yang bercahaya. Spot foto terbaik setelah matahari terbenam.',
    image: img('taman-pohon'),
  },
  {
    title: 'Taman Ubur-Ubur Menyala',
    desc: 'Instalasi ubur-ubur cahaya biru yang seolah melayang di atas kolam, terinspirasi api biru Kawah Ijen.',
    image: img('taman-ubur-ubur'),
  },
  {
    title: 'Taman Hewan Menyala',
    desc: 'Gajah, rusa, dan satwa lain dalam patung cahaya. Seru untuk anak, sekaligus mengenalkan ragam satwa.',
    image: img('taman-hewan'),
  },
  {
    title: 'Gajah Oling LED Bridge',
    desc: 'Jembatan berlorong cahaya yang terinspirasi motif batik Gajah Oling khas Banyuwangi.',
    image: img('jembatan-cahaya'),
  },
  {
    title: 'Wave Swinger',
    desc: 'Wahana ayun berputar di tengah taman, dikelilingi taman bunga menyala dan dekat area api unggun.',
    image: img('suasana-malam'),
  },
];

// Keterangan peta 3D (public/images/peta-3d.webp), dikelompokkan sesuai legenda di peta
export const mapLegend = [
  {
    group: 'Area Utama',
    items: ['Entrance', 'Water Park', 'Playground (indoor ber-AC)', 'Wave Swinger', 'Garden Party', 'Food Court'],
  },
  {
    group: 'Kolam & Wahana Air',
    items: ['Kolam Anak', 'Kolam Dewasa', 'Kolam Arus', 'Waterslide'],
  },
  {
    group: 'Taman Cahaya',
    items: ['Taman Bunga', 'Taman Hewan', 'Taman Ubur-Ubur', 'Taman Rumput', 'Taman Pohon', 'Api Unggun'],
  },
  {
    group: 'Fasilitas',
    items: ['Mushola', 'Toilet', 'Parkir (termasuk difabel)', 'Emergency Exit'],
  },
];

export const eventTypes = ['Pernikahan', 'Gathering Kantor', 'Ulang Tahun', 'Kegiatan Sekolah', 'Komunitas'];

export const tenantFormats = [
  {
    name: 'Anchor Tenant',
    desc: 'Unit terluas di titik paling strategis. Untuk restoran atau brand yang menjadi magnet pengunjung.',
  },
  {
    name: 'Standard Kiosk',
    desc: 'Ruang menengah untuk makanan cepat saji, makanan penutup, atau minuman kekinian.',
  },
  {
    name: 'Pop-Up / Island Booth',
    desc: 'Camilan ringan dan minuman. Titik masuk fleksibel dengan komitmen rendah.',
  },
];

export const tenantBenefits = [
  { title: 'Booth siap pakai', desc: 'Fasad arsitektur Osing modern tanpa biaya konstruksi tambahan bagi tenant.' },
  { title: 'Ramai siang & malam', desc: 'Keluarga di siang hari, anak muda dan tamu acara di malam hari.' },
  { title: 'Katering acara', desc: 'Tenant mitra menjadi vendor prioritas untuk acara komersial di BNA.' },
  { title: 'Fasilitas bersama', desc: 'Area makan komunal, keamanan, parkir terintegrasi, dan pengelolaan limbah terpusat.' },
];

export const tenantCriteria = [
  'Legalitas usaha lengkap: NIB, PIRT, dan sertifikasi Halal bila berlaku',
  'Memenuhi standar kebersihan dan keamanan pangan',
  'Bersedia melayani acara komersial di luar jam standar',
  'Menghormati desain fasad Osing dan konsistensi visual kawasan',
];

export const timeline = [
  { when: 'Sekarang', what: 'Pendaftaran, kurasi & fit-out tenant' },
  { when: '20 Des 2026', what: 'Grand opening' },
  { when: 'Desember 2026', what: 'Musim liburan akhir tahun' },
];

export const marketStats = [
  { value: '513 rb+', label: 'Penduduk 5 kecamatan sekitar Genteng', source: 'BPS Banyuwangi 2024' },
  { value: '3,67 jt', label: 'Kunjungan wisatawan Banyuwangi 2025 (+7,25%)', source: 'Disbudpar Banyuwangi' },
  { value: '66,4%', label: 'Penduduk usia produktif', source: 'BPS Banyuwangi' },
  { value: '3,5–5 jam', label: 'Proyeksi lama kunjungan', source: 'Comparative Tourism Study 2024' },
];

/* ============================================
   SERIAL "LUMI" — film pendek 12 episode di YouTube
   Cara mengisi: tempel link YouTube episode ke `youtube`
   (format apa pun: youtu.be/..., youtube.com/watch?v=..., atau /shorts/...).
   Episode dengan `youtube` kosong otomatis tampil "Segera Tayang".
   ============================================ */

export const lumi = {
  name: 'Lumi',
  intro:
    'Lumi adalah maskot Banyuwangi Nature Adventure. Ikuti petualangannya dalam serial film pendek 12 episode yang tayang di YouTube.',
  // Link channel / playlist YouTube resmi (kosongkan bila belum ada)
  channelUrl: 'https://www.youtube.com/@BanyuwangiNatureAdventure',
  playlistUrl: '',
};

export type Episode = { no: number; title: string; synopsis: string; youtube: string };

export const lumiEpisodes: Episode[] = [
  { no: 1, title: 'Episode 1', synopsis: '', youtube: 'https://youtu.be/0mC2qfhavI8' },
  { no: 2, title: 'Episode 2', synopsis: '', youtube: 'https://youtu.be/tqLj_p-LRkQ' },
  { no: 3, title: 'Episode 3', synopsis: '', youtube: 'https://youtu.be/uovBERECp7U' },
  { no: 4, title: 'Episode 4', synopsis: '', youtube: 'https://youtu.be/umJZcKQlXCo' },
  { no: 5, title: 'Episode 5', synopsis: '', youtube: '' },
  { no: 6, title: 'Episode 6', synopsis: '', youtube: '' },
  { no: 7, title: 'Episode 7', synopsis: '', youtube: '' },
  { no: 8, title: 'Episode 8', synopsis: '', youtube: '' },
  { no: 9, title: 'Episode 9', synopsis: '', youtube: '' },
  { no: 10, title: 'Episode 10', synopsis: '', youtube: '' },
  { no: 11, title: 'Episode 11', synopsis: '', youtube: '' },
  { no: 12, title: 'Episode 12', synopsis: '', youtube: '' },
];

/** Ambil ID video dari berbagai format link YouTube. */
export const youtubeId = (url: string): string | null => {
  if (!url) return null;
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : /^[A-Za-z0-9_-]{11}$/.test(url.trim()) ? url.trim() : null;
};

export const releasedEpisodes = () => lumiEpisodes.filter((e) => youtubeId(e.youtube));

export const faqs = [
  {
    q: 'Kapan Banyuwangi Nature Adventure buka?',
    a: 'Grand opening Banyuwangi Nature Adventure diselenggarakan pada Minggu, 20 Desember 2026, di Genteng, Banyuwangi. Info acara dan promo pembukaan ada di halaman Grand Opening dan WhatsApp kami.',
  },
  {
    q: 'Apakah BNA sama dengan Banyuwangi Night Amazing?',
    a: 'Ya. Kawasan yang sebelumnya dikenal sebagai Banyuwangi Night Amazing kini bertransformasi menjadi Banyuwangi Nature Adventure, dengan konsep baru wisata siang dan malam: Playland ber-AC, waterpark, taman cahaya, dan kuliner.',
  },
  {
    q: 'Jam berapa BNA buka?',
    a: 'Sesi siang pukul 10.00–16.00 dan sesi malam pukul 17.00–22.00. Jam operasional dapat menyesuaikan selama masa pembukaan.',
  },
  {
    q: 'Berapa harga tiket masuk?',
    a: 'Harga tiket diumumkan menjelang grand opening 20 Desember 2026. Hubungi kami lewat WhatsApp untuk info terbaru dan harga rombongan.',
  },
  {
    q: 'Apakah cocok untuk anak-anak?',
    a: 'Sangat cocok. Ada Playland indoor ber-AC berkapasitas 250 anak dan kolam anak di area waterpark, serta taman cahaya yang aman dijelajahi bersama keluarga.',
  },
  {
    q: 'Bisakah BNA disewa untuk acara?',
    a: 'Bisa. Area Garden Party dapat digunakan untuk pernikahan, gathering kantor, ulang tahun, maupun kegiatan sekolah. Tenant kuliner BNA dapat menjadi katering acara Anda.',
  },
  {
    q: 'Bagaimana cara menjadi tenant kuliner?',
    a: 'Pilih format unit (Anchor Tenant, Standard Kiosk, atau Pop-Up Booth) lalu hubungi tim kami lewat WhatsApp. Slot tiap zona terbatas.',
  },
];
