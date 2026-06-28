import { PortfolioItem, Testimonial, FAQItem } from './types';

export const SERVICES = [
  {
    id: 'bangun',
    title: 'Bangun Rumah',
    description: 'Pembangunan rumah impian baru dari nol dengan desain arsitektur modern tropis dan RAB transparan.',
    icon: 'Home',
    imageUrl: '/images/bangun_rumah.jpg',
  },
  {
    id: 'renovasi',
    title: 'Renovasi Rumah',
    description: 'Perbaikan, penambahan lantai, pembongkaran, hingga tata ulang ruangan rumah lama menjadi lebih segar.',
    icon: 'Hammer',
    imageUrl: '/images/renovasi_rumah.jpg',
  },
  {
    id: 'harian',
    title: 'Tukang Harian',
    description: 'Tenaga tukang terampil untuk perbaikan kecil harian dengan sistem kerja yang jujur, cepat, dan rapi.',
    icon: 'Users',
    imageUrl: '/images/renovasi_rumah.jpg', // reusable or general
  },
  {
    id: 'cat',
    title: 'Tukang Cat',
    description: 'Pengecatan dinding eksterior dan interior menggunakan cat premium tahan cuaca dengan hasil presisi.',
    icon: 'Paintbrush',
    imageUrl: '/images/tukang_cat.jpg',
  },
  {
    id: 'atap',
    title: 'Tukang Atap & Kanopi',
    description: 'Pemasangan baja ringan, perbaikan kebocoran genteng, dan pemasangan kanopi besi atau stainless.',
    icon: 'ShieldAlert',
    imageUrl: '/images/hero_banner.jpg',
  },
  {
    id: 'plafon',
    title: 'Tukang Plafon',
    description: 'Pemasangan plafon PVC, Gypsum, atau GRC dengan profil lis yang elegan untuk mempercantik ruangan.',
    icon: 'Maximize',
    imageUrl: '/images/tukang_plafon.jpg',
  },
  {
    id: 'listrik',
    title: 'Tukang Listrik',
    description: 'Instalasi kelistrikan baru, perbaikan korsleting, hingga pemasangan panel saklar dan lampu interior.',
    icon: 'Zap',
    imageUrl: '/images/tukang_listrik.jpg',
  },
  {
    id: 'kitchen',
    title: 'Kitchen Set',
    description: 'Desain dan pembuatan kitchen set minimalis yang fungsional menggunakan bahan anti-rayap berkualitas.',
    icon: 'ChefHat',
    imageUrl: '/images/kitchen_set.jpg',
  },
  {
    id: 'interior',
    title: 'Interior',
    description: 'Penataan interior rumah, partisi ruangan, pemasangan backdrop TV, lantai vinyl, dan wallpaper modern.',
    icon: 'LayoutGrid',
    imageUrl: '/images/kitchen_set.jpg',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'Bangun Rumah Tinggal 2 Lantai',
    category: 'Bangun Rumah',
    imageUrl: '/images/bangun_rumah.jpg',
    description: 'Pembangunan rumah modern minimalis tropis di perumahan Surabaya Timur. Luas bangunan 120m² dengan sistem pengerjaan turnkey.',
  },
  {
    id: 2,
    title: 'Renovasi Fasad & Ruang Keluarga',
    category: 'Renovasi Rumah',
    imageUrl: '/images/renovasi_rumah.jpg',
    description: 'Transformasi total fasad rumah gaya lama menjadi modern tropis dengan sentuhan batu alam di Sidoarjo.',
  },
  {
    id: 3,
    title: 'Pengecatan Eksterior Premium',
    category: 'Cat Rumah',
    imageUrl: '/images/tukang_cat.jpg',
    description: 'Pengecatan ulang dinding luar rumah 2 lantai menggunakan cat weatherproof khusus anti-jamur di Malang.',
  },
  {
    id: 4,
    title: 'Plafon Gypsum & Drop Ceiling Indah',
    category: 'Plafon',
    imageUrl: '/images/tukang_plafon.jpg',
    description: 'Desain dan pemasangan drop ceiling mewah dengan lampu LED warm-white untuk ruang tamu di Gresik.',
  },
  {
    id: 5,
    title: 'Custom Kitchen Set Minimalis',
    category: 'Kitchen Set',
    imageUrl: '/images/kitchen_set.jpg',
    description: 'Pembuatan kitchen set dengan finishing HPL glossy putih, top-table granit hitam, dan laci soft-close.',
  },
  {
    id: 6,
    title: 'Penataan Interior Kamar Utama',
    category: 'Interior',
    imageUrl: '/images/portfolio_collage.jpg',
    description: 'Pekerjaan backdrop tempat tidur, meja rias, wardrobe pakaian built-in, serta pemasangan lantai kayu SPC.',
  },
  {
    id: 7,
    title: 'Instalasi Panel & Lampu Downlight',
    category: 'Listrik',
    imageUrl: '/images/tukang_listrik.jpg',
    description: 'Instalasi jaringan listrik baru serta perapian kabel panel utama di area komersial Ruko Sidoarjo.',
  },
  {
    id: 8,
    title: 'Service AC Berkala & Cuci AC',
    category: 'Service AC',
    imageUrl: '/images/service_ac.jpg',
    description: 'Pembersihan AC split dan pengisian ulang freon hemat energi pada rumah tinggal di Surabaya Barat.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Pemilik Rumah Tinggal',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80', // We can use reliable user avatars or generate them. Wait, user avatar photos from unsplash are fine if they are small fallback, but let's make sure we have nice avatars. Since these are small profile pics, let's use standard placeholders, or safe icons.
    rating: 5,
    comment: 'Paktukang sangat profesional! Renovasi rumah saya selesai tepat waktu. Estimasi biaya RAB-nya sangat transparan dan tidak ada biaya tersembunyi. Pekerjaannya juga rapi.',
    location: 'Surabaya Timur',
  },
  {
    id: 2,
    name: 'Anisa Rahmawati',
    role: 'Ibu Rumah Tangga',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Sangat puas dengan pembuatan kitchen set dari Paktukang. Desainnya fungsional dan materialnya tebal. Tukangnya ramah-ramah dan selalu menjaga kebersihan setelah bekerja.',
    location: 'Sidoarjo',
  },
  {
    id: 3,
    name: 'Hendra Wijaya',
    role: 'Pengusaha',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Awalnya ragu bangun rumah di masa sekarang. Tapi dengan Paktukang, progres dilaporkan harian via WA. Kualitas beton dan finishingnya sesuai standar SNI. Rekomendasi sekali!',
    location: 'Malang Kota',
  },
  {
    id: 4,
    name: 'Dewi Lestari',
    role: 'Pegawai Swasta',
    avatarUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 4,
    comment: 'Tukang catnya ahli sekali. Kombinasi warna fasad rumah saya jadi terlihat mewah. Pengerjaannya cepat hanya 4 hari saja untuk rumah 2 lantai. Terima kasih Paktukang!',
    location: 'Gresik',
  },
  {
    id: 5,
    name: 'Rian Hidayat',
    role: 'Arsitek Mandiri',
    avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Sebagai arsitek, saya butuh mitra kontraktor yang bisa menerjemahkan gambar kerja dengan presisi. Paktukang berhasil merealisasikan desain plafon gypsum rumit saya dengan sempurna.',
    location: 'Surabaya Barat',
  },
  {
    id: 6,
    name: 'Siti Aminah',
    role: 'Pensiunan Guru',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
    rating: 5,
    comment: 'Mengatasi masalah kebocoran atap yang sudah bertahun-tahun selalu gagal diperbaiki tukang lain. Tapi tim Paktukang langsung menemukan titik bocornya dan menggantinya dengan baja ringan bermutu.',
    location: 'Sidoarjo',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'Berapa biaya renovasi di Paktukang?',
    answer: 'Biaya renovasi bervariasi tergantung volume pekerjaan, jenis material, dan tingkat kerumitan. Paktukang menyediakan kalkulator RAB interaktif di website kami untuk menghitung perkiraan biaya, dan kami selalu menyusun Rencana Anggaran Biaya (RAB) tertulis secara mendetail dan transparan sebelum proyek dimulai agar tidak ada biaya membengkak.',
  },
  {
    id: 2,
    question: 'Apakah bisa hanya memesan jasa tukang saja tanpa material?',
    answer: 'Tentu saja bisa! Kami menawarkan opsi "Jasa Saja" (sistem harian atau borongan jasa) di mana Anda yang menyediakan seluruh material bangunan, maupun opsi "Jasa + Material" untuk kenyamanan penuh di mana kami menyediakan material berkualitas bergaransi.',
  },
  {
    id: 3,
    question: 'Apakah saya bisa membeli material bangunan sendiri?',
    answer: 'Bisa. Banyak pelanggan kami yang memilih untuk berbelanja material sendiri agar sesuai dengan selera pribadi, sementara tim tukang profesional kami fokus pada pengerjaan dan teknik pemasangan yang presisi.',
  },
  {
    id: 4,
    question: 'Apakah pekerjaan Paktukang memiliki garansi?',
    answer: 'Ya! Paktukang memberikan jaminan garansi pemeliharaan selama 30 hingga 90 hari setelah pekerjaan selesai (serah terima), tergantung pada skala proyek. Jika ada kebocoran, retak, atau kerusakan pasca-pengerjaan, tim kami akan memperbaikinya tanpa tambahan biaya.',
  },
  {
    id: 5,
    question: 'Apakah layanan survey lokasi dan konsultasi awal gratis?',
    answer: 'Survey lokasi fisik di area Surabaya, Malang, Sidoarjo, dan Gresik serta penyusunan draf RAB awal adalah GRATIS tanpa dipungut biaya apa pun. Anda bebas memutuskan kelanjutan proyek setelah draf RAB disetujui.',
  },
  {
    id: 6,
    question: 'Berapa lama estimasi pengerjaan renovasi rumah?',
    answer: 'Durasi pengerjaan sangat bergantung pada skala proyek. Perbaikan minor seperti kelistrikan atau AC selesai dalam hitungan jam, pengecatan atau plafon memakan waktu 3-7 hari, sementara renovasi besar atau pembangunan baru membutuhkan waktu berkisar antara 1 hingga 4 bulan, yang diatur secara terjadwal di dalam Surat Perjanjian Kerja.',
  },
];
