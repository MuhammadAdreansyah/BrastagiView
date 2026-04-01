import { siteImages } from "@/lib/assets";

export type FeaturedDestination = {
  id: string;
  name: string;
  description: string;
  badge: "Populer" | "Baru" | "Unggulan";
  image: string;
};

export type FeatureItem = {
  id: string;
  title: string;
  description: string;
  icon: "compass" | "flame" | "users" | "map-pin";
};

export type AdventureActivity = {
  id: string;
  title: string;
  description: string;
  icon: "hiking" | "photography" | "culture" | "culinary";
  color: string;
  highlights?: string[];
};

export type TravelGuide = {
  id: string;
  title: string;
  description: string;
  image?: string;
  points?: string[];
  readTime: string;
};

export type BlogPost = {
  id: string;
  category: string;
  title: string;
  author: string;
  readTime: string;
  image: string;
  avatar: string;
};

export type Testimonial = {
  id: string;
  name: string;
  city: string;
  quote: string;
  avatar: string;
};

export const navLinks = [
  { label: "Destinasi", href: "#destinasi" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export const featuredDestinations: FeaturedDestination[] = [
  {
    id: "bukit-gundaling",
    name: "Bukit Gundaling",
    description:
      "Spot ikonik untuk menikmati lanskap Karo dengan udara sejuk dan panorama pegunungan.",
    badge: "Populer",
    image: siteImages.destinations.gundaling,
  },
  {
    id: "strawberry-berastagi",
    name: "Kebun Strawberry Berastagi",
    description:
      "Pengalaman memetik buah segar langsung dari kebun sambil menikmati pemandangan hijau.",
    badge: "Baru",
    image: siteImages.destinations.strawberry,
  },
  {
    id: "sipiso-piso",
    name: "Air Terjun Sipiso-piso",
    description:
      "Air terjun dramatis dengan ketinggian memukau, cocok untuk fotografi alam dan trekking ringan.",
    badge: "Unggulan",
    image: siteImages.destinations.sipisoPiso,
  },
];

export const featureItems: FeatureItem[] = [
  {
    id: "adventure",
    title: "Petualangan Alam Beragam",
    description:
      "Trekking menyenangkan, hiking menantang, hingga climbing ekstrem di pegunungan Karo yang menawan untuk setiap level petualang.",
    icon: "compass",
  },
  {
    id: "volcanic",
    title: "Keajaiban Vulkanik Sinabung & Sibayak",
    description:
      "Jelajahi gunung berapi aktif dengan formasi geologis unik, pemandangan calderas menakjubkan, dan pengalaman alam yang tak terlupakan.",
    icon: "flame",
  },
  {
    id: "culture",
    title: "Budaya Batak Karo yang Autentik",
    description:
      "Ketahanan tradisi lokal, interaksi bermakna dengan komunitas Karo, dan pemahaman mendalam tentang warisan budaya yang kaya.",
    icon: "users",
  },
  {
    id: "access",
    title: "Akses Strategis & Infrastruktur Baik",
    description:
      "Dekat dari Medan (±2 jam), lintasan jalan yang nyaman, dan fasilitas pendukung modern untuk petualangan tanpa hambatan.",
    icon: "map-pin",
  },
];

export const adventureActivities: AdventureActivity[] = [
  {
    id: "hiking-trekking",
    title: "Hiking & Trekking",
    description:
      "Jelajahi trail pegunungan dengan pemandangan spektakuler, dari trek ringan hingga challenging untuk para adventures seekers.",
    icon: "hiking",
    color: "#40916C",
    highlights: ["Trail bervariasi", "All level", "Pemandu lokal"],
  },
  {
    id: "landscape-photography",
    title: "Landscape Photography",
    description:
      "Abadikan momen golden hour, sunrise/sunset, dan keindahan kawasan vulkanik untuk portfolio fotografi profesional Anda.",
    icon: "photography",
    color: "#FF6B6B",
    highlights: ["Golden hour spots", "Composition tips", "RAW editing"],
  },
  {
    id: "cultural-immersion",
    title: "Cultural Immersion",
    description:
      "Berinteraksi dengan komunitas Batak Karo, pelajari tradisi lokal, dan pahami sejarah mendalam destinasi Brastagi.",
    icon: "culture",
    color: "#4ECDC4",
    highlights: ["Local stories", "Traditional crafts", "Family visit"],
  },
  {
    id: "culinary-adventure",
    title: "Culinary Adventure",
    description:
      "Nikmati cita rasa autentik Karo dari makanan tradisional hingga modern fusion di tengah alam yang indah.",
    icon: "culinary",
    color: "#F9A825",
    highlights: ["Local dishes", "Farm to table", "Cooking class"],
  },
];

export const travelGuides: TravelGuide[] = [
  {
    id: "best-time-visit",
    title: "Kapan Waktu Terbaik Berkunjung?",
    description:
      "Pilih musim yang tepat untuk pengalaman optimal. Brastagi menawarkan daya tarik unik di setiap musim dengan berbagai aktivitas.",
    image: siteImages.blog.itinerary,
    points: [
      "Musim kering (Juni-September): Cuaca cerah, ideal untuk hiking dan fotografi",
      "Musim hujan (Oktober-Mei): Landscape lebih hijau, waterfall lebih deras",
      "Hindari musim liburan: Jumlah wisatawan berkurang, pengalaman lebih personal",
      "Suhu malam dingin: Bawa jaket, AC alami di ketinggian 1,500m",
    ],
    readTime: "4 menit baca",
  },
  {
    id: "packing-essentials",
    title: "Apa Harus Dibawa ke Brastagi?",
    description:
      "Packing list lengkap untuk memastikan adventure Anda nyaman dan aman di semua kondisi cuaca di Brastagi.",
    image: siteImages.blog.kuliner,
    points: [
      "Pakaian berlapis: Pagi-malam dingin, siang hangat di dataran tinggi",
      "Alas kaki nyaman: Trekking shoes atau hiking boots yang sudah teruji",
      "Alat fotografi: Kamera DSLR/mirrorless, tripod, filter ND untuk landscape",
      "Peralatan keselamatan: Headlamp, first aid kit, power bank, rain jacket",
    ],
    readTime: "5 menit baca",
  },
  {
    id: "getting-around",
    title: "Cara Mobilitas di Brastagi",
    description:
      "Panduan lengkap untuk navigasi dan transportasi di sekitar Brastagi dengan aman dan efisien.",
    image: siteImages.blog.sinabung,
    points: [
      "Dari Medan Airport: Rental mobil (1.5-2 jam) atau private driver tersedia",
      "Transportasi lokal: Ojek lokal reliable, mobil sewa dengan supir recommended",
      "Kondisi jalan: Aspal baik, beberapa bagian berkelok, hindari perjalanan malam",
      "Komunikasi: Signal cukup baik, offline map sangat berguna di lokasi tertentu",
    ],
    readTime: "4 menit baca",
  },
  {
    id: "sample-itinerary",
    title: "Sample Itinerary 3 Hari 2 Malam",
    description:
      "Itinerary rekomendasi untuk memaksimalkan pengalaman adventure Anda di Brastagi dalam waktu terbatas.",
    image: siteImages.destinations.gundaling,
    points: [
      "Hari 1: Check-in → Bukit Gundaling sunrise experience → Strawberry farm → Local culinary dinner",
      "Hari 2: Gunung Sinabung trek → Wildlife spotting → Cultural village visit → Photography session",
      "Hari 3: Air Terjun Sipiso-piso → Geological exploration → Souvenir shopping → Check-out",
    ],
    readTime: "6 menit baca",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "kuliner-karo",
    category: "Kuliner",
    title: "5 Kuliner Khas Karo yang Wajib Dicoba Saat ke Brastagi",
    author: "Nadia Sembiring",
    readTime: "6 menit baca",
    image: siteImages.blog.kuliner,
    avatar: siteImages.avatars.author1,
  },
  {
    id: "panduan-sinabung",
    category: "Petualangan",
    title: "Panduan Mendaki Gunung Sinabung untuk Pemula",
    author: "Raka Pranata",
    readTime: "8 menit baca",
    image: siteImages.blog.sinabung,
    avatar: siteImages.avatars.author2,
  },
  {
    id: "itinerary-2-hari",
    category: "Tips Perjalanan",
    title: "Itinerary 2 Hari 1 Malam Menjelajahi Brastagi",
    author: "Cindy Tarigan",
    readTime: "5 menit baca",
    image: siteImages.blog.itinerary,
    avatar: siteImages.avatars.author3,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "medan",
    name: "Fahri Ramadhan",
    city: "Medan",
    quote:
      "Sunrise di Bukit Gundaling mengubah perspektif saya tentang petualangan. Pemandangan yang spektakuler dan jiwa yang tenang. Akan kembali lagi!",
    avatar: siteImages.avatars.traveler1,
  },
  {
    id: "jakarta",
    name: "Tiara Wulandari",
    city: "Jakarta",
    quote:
      "Trekking ke Gunung Sinabung adalah puncak hidup saya. Setiap langkah membawa cerita baru dan setiap pemandangan lebih indah dari sebelumnya. Pengalaman yang transformatif!",
    avatar: siteImages.avatars.traveler2,
  },
  {
    id: "surabaya",
    name: "Galang Putra",
    city: "Surabaya",
    quote:
      "Eksplorasi kawasan vulkanik Brastagi memberikan pengalaman geological yang luar biasa. Betapa fascinatingnya menyaksikan langsung formasi alam yang menakjubkan.",
    avatar: siteImages.avatars.traveler3,
  },
];
