import type { Locale } from "./i18n";

export type ClientCategory = "media" | "publishing" | "platform" | "institution" | "creative";

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
  width: number;
  height: number;
  category: ClientCategory;
  sector: Record<Locale, string>;
  summary: Record<Locale, string>;
  /** Optional matched tile background hex so original logo colors remain untouched on #111114 */
  tileBg?: string;
}

export const CLIENT_CATEGORY_ORDER: readonly ClientCategory[] = [
  "media",
  "publishing",
  "platform",
  "institution",
  "creative",
] as const;

/**
 * Total clients per category as counted by the owner from archives
 * (includes past clients whose logos have not been uploaded yet).
 */
export const CLIENT_CATEGORY_TOTALS: Record<ClientCategory, number> = {
  media: 15,
  publishing: 10,
  platform: 37,
  institution: 10,
  creative: 17,
};

export const CLIENT_CATEGORY_LABELS: Record<ClientCategory, Record<Locale, string>> = {
  media: {
    en: "Digital Publishing & Media",
    id: "Media & Publikasi Digital",
  },
  publishing: {
    en: "Publishing, Literature & Knowledge",
    id: "Penerbitan, Literasi & Pengetahuan",
  },
  platform: {
    en: "Business & Digital Platforms",
    id: "Bisnis & Platform Digital",
  },
  institution: {
    en: "Education & Institutional Partnerships",
    id: "Pendidikan & Kemitraan Lembaga",
  },
  creative: {
    en: "Creative & Special Projects",
    id: "Kreatif & Proyek Khusus",
  },
};

/**
 * Verified past clients and partnerships supplied directly by the owner.
 * Add future batches here and drop matching optimized WebP files in public/clients/.
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  // A. Digital Publishing & Media (9)
  {
    id: "novella",
    name: "Novella",
    logo: "/clients/novella.webp",
    width: 480,
    height: 151,
    category: "media",
    sector: { en: "Digital Publishing", id: "Penerbitan Digital" },
    summary: {
      en: "Ongoing digital publishing platform support adapting to evolving editorial needs.",
      id: "Kolaborasi jangka panjang pengembangan dan penyesuaian platform publikasi digital.",
    },
  },
  {
    id: "namasar",
    name: "Namasar",
    logo: "/clients/namasar.webp",
    width: 480,
    height: 100,
    category: "media",
    sector: { en: "Digital Platform", id: "Platform Digital" },
    summary: {
      en: "Long-term collaboration managing and maintaining digital platform requirements.",
      id: "Kerja sama jangka panjang untuk pengelolaan dan pengembangan kebutuhan platform digital.",
    },
  },
  {
    id: "jatim-update",
    name: "Jatim Update",
    logo: "/clients/jatim-update.webp",
    width: 480,
    height: 84,
    category: "media",
    sector: { en: "Media & News", id: "Media & Berita" },
    summary: {
      en: "Web support for news publishing and ongoing online media operations.",
      id: "Dukungan platform web untuk aktivitas publikasi berita dan media online.",
    },
  },
  {
    id: "madura-channel",
    name: "Madura Channel",
    logo: "/clients/madura-channel.webp",
    width: 480,
    height: 223,
    category: "media",
    sector: { en: "Digital Media", id: "Media Digital" },
    summary: {
      en: "Collaboration supporting online news distribution and media continuity.",
      id: "Kolaborasi teknis mendukung distribusi informasi dan keberlangsungan media online.",
    },
  },
  {
    id: "noleskabar",
    name: "NolesKabar.com",
    logo: "/clients/noleskabar.webp",
    width: 480,
    height: 68,
    category: "media",
    sector: { en: "Online Media", id: "Media Online" },
    summary: {
      en: "Technical collaboration on an online publishing and information platform.",
      id: "Kolaborasi pengembangan dan dukungan platform publikasi informasi online.",
    },
  },
  {
    id: "jurnalfaktual",
    name: "JurnalFaktual.id",
    logo: "/clients/jurnalfaktual.webp",
    width: 228,
    height: 41,
    category: "media",
    sector: { en: "News & Information", id: "Berita & Informasi" },
    summary: {
      en: "Ongoing maintenance and website support for digital news publishing.",
      id: "Dukungan teknis dan pemeliharaan berkelanjutan untuk website publikasi berita.",
    },
    tileBg: "#0B0B0D",
  },
  {
    id: "suararakyat",
    name: "SuaraRakyat.id",
    logo: "/clients/suararakyat.webp",
    width: 480,
    height: 305,
    category: "media",
    sector: { en: "Digital Media", id: "Media Digital" },
    summary: {
      en: "Support for a digital media platform delivering public news online.",
      id: "Dukungan platform media digital untuk penyampaian informasi kepada masyarakat.",
    },
  },
  {
    id: "integrity-news",
    name: "Integrity News",
    logo: "/clients/intregrity-news.webp",
    width: 439,
    height: 62,
    category: "media",
    sector: { en: "News & Media", id: "Berita & Media" },
    summary: {
      en: "Digital media collaboration supporting website setup and online publishing.",
      id: "Kolaborasi pengembangan dan dukungan kehadiran online platform media digital.",
    },
    tileBg: "#071C55",
  },
  {
    id: "jailangkung",
    name: "Jailangkung",
    logo: "/clients/jailangkung.webp",
    width: 404,
    height: 101,
    category: "media",
    sector: { en: "Digital Media & Platform", id: "Media & Platform Digital" },
    summary: {
      en: "Multi-year partnership covering evolving website and digital platform needs.",
      id: "Kemitraan jangka panjang menangani berbagai kebutuhan website dan platform digital.",
    },
    tileBg: "#000000",
  },

  // B. Publishing, Literature & Knowledge (6)
  {
    id: "kbm-indonesia",
    name: "KBM Indonesia",
    logo: "/clients/kbm-indonesia.webp",
    width: 107,
    height: 56,
    category: "publishing",
    sector: { en: "Digital Community Platform", id: "Platform Komunitas Digital" },
    summary: {
      en: "Internal systems and websites across three business units under the KBM group.",
      id: "Sistem internal dan 3 website untuk 3 anak usaha dalam ekosistem KBM.",
    },
    tileBg: "#C6131B",
  },
  {
    id: "sastrabook",
    name: "SastraBook",
    logo: "/clients/sastrabook.webp",
    width: 352,
    height: 232,
    category: "publishing",
    sector: { en: "Literature & Publishing", id: "Literasi & Penerbitan" },
    summary: {
      en: "Technical collaboration supporting online literary and publishing activities.",
      id: "Kolaborasi teknis mendukung platform literasi dan aktivitas penerbitan online.",
    },
  },
  {
    id: "wiki-pustaka",
    name: "Wiki Pustaka",
    logo: "/clients/wiki-pustaka.webp",
    width: 226,
    height: 42,
    category: "publishing",
    sector: { en: "Knowledge & Publishing", id: "Pengetahuan & Penerbitan" },
    summary: {
      en: "Website development support for a knowledge and publishing platform.",
      id: "Dukungan pengembangan website untuk platform informasi dan pengetahuan.",
    },
    tileBg: "#0B0B0D",
  },
  {
    id: "kbm-repository-buku",
    name: "KBM Indonesia Repository Buku",
    logo: "/clients/kbm-repository-buku.webp",
    width: 480,
    height: 270,
    category: "publishing",
    sector: { en: "Digital Book Repository", id: "Repositori Buku Digital" },
    summary: {
      en: "Digital book repository collaboration focused on catalog access and literacy.",
      id: "Kolaborasi repositori buku digital untuk pengelolaan konten dan akses literasi.",
    },
    tileBg: "#C6131B",
  },
  {
    id: "unived-press",
    name: "UNIVED Press",
    logo: "/clients/unived-press.webp",
    width: 447,
    height: 113,
    category: "publishing",
    sector: { en: "Publishing Institution", id: "Lembaga Penerbitan" },
    summary: {
      en: "Digital platform support for institutional publishing and book distribution.",
      id: "Dukungan platform digital untuk publikasi dan aktivitas penerbitan lembaga.",
    },
    tileBg: "#000000",
  },
  {
    id: "penerbit-jagaddhita",
    name: "Penerbit Jagaddhita",
    logo: "/clients/penerbit-jagaddhita.webp",
    width: 480,
    height: 243,
    category: "publishing",
    sector: { en: "Book Publisher", id: "Penerbit Buku" },
    summary: {
      en: "Web presence collaboration complementing book publishing operations.",
      id: "Kolaborasi pengembangan kehadiran online untuk melengkapi aktivitas penerbitan.",
    },
  },

  // C. Business & Digital Platforms (7)
  {
    id: "situsbisnis",
    name: "SitusBisnis",
    logo: "/clients/situsbisnis.webp",
    width: 194,
    height: 47,
    category: "platform",
    sector: { en: "Business & Digital Platform", id: "Platform Bisnis & Digital" },
    summary: {
      en: "Website development and maintenance for a business-focused digital platform.",
      id: "Pengembangan dan pemeliharaan website untuk platform bisnis digital.",
    },
  },
  {
    id: "tertaut",
    name: "Tertaut",
    logo: "/clients/tertaut.webp",
    width: 168,
    height: 40,
    category: "platform",
    sector: { en: "Digital Platform", id: "Platform Digital" },
    summary: {
      en: "Collaboration building and adjusting web presence as product needs grow.",
      id: "Kolaborasi pengembangan kehadiran digital mengikuti perkembangan kebutuhan platform.",
    },
  },
  {
    id: "galaksi",
    name: "Galaksi",
    logo: "/clients/galaksi.webp",
    width: 480,
    height: 182,
    category: "platform",
    sector: { en: "Digital Platform", id: "Platform Digital" },
    summary: {
      en: "Tailored collaboration on digital platform setup and ongoing requirements.",
      id: "Kolaborasi pengembangan kebutuhan platform digital sesuai karakter proyek.",
    },
  },
  {
    id: "ekonom-pedia",
    name: "Ekonom Pedia",
    logo: "/clients/ekonom-pedia.webp",
    width: 480,
    height: 128,
    category: "platform",
    sector: { en: "Economic Education Platform", id: "Platform Edukasi Ekonomi" },
    summary: {
      en: "Web support for an online economics and educational publishing platform.",
      id: "Dukungan website untuk platform edukasi dan publikasi pengetahuan ekonomi.",
    },
  },
  {
    id: "cabarus",
    name: "Cabarus",
    logo: "/clients/cabaruk.webp",
    width: 433,
    height: 94,
    category: "platform",
    sector: { en: "Digital Platform", id: "Platform Digital" },
    summary: {
      en: "Ongoing collaboration adapting digital platform work as needs shift.",
      id: "Kerja sama berkelanjutan dalam menyesuaikan kebutuhan pengembangan digital.",
    },
    tileBg: "#000000",
  },
  {
    id: "advokasi-co",
    name: "Advokasi.co",
    logo: "/clients/advokasi-co.webp",
    width: 480,
    height: 90,
    category: "platform",
    sector: { en: "Information & Advocacy", id: "Informasi & Advokasi" },
    summary: {
      en: "Platform support for an online public information and advocacy site.",
      id: "Dukungan pengembangan platform informasi dan advokasi publik.",
    },
  },
  {
    id: "pandawa-multimedia",
    name: "Pandawa Multimedia",
    logo: "/clients/pandawa-multimedia.webp",
    width: 480,
    height: 120,
    category: "platform",
    sector: { en: "Multimedia & Digital Services", id: "Multimedia & Layanan Digital" },
    summary: {
      en: "Collaboration bridging creative multimedia work and web development.",
      id: "Kolaborasi antara kebutuhan kreatif multimedia dan pengembangan platform digital.",
    },
  },

  // D. Education & Institutional Partnerships (5)
  {
    id: "mi-nasyatul-mutaallimin",
    name: "MI Nasy'atul Muta'allimin",
    logo: "/clients/mi-nasyatul-mutaallimin.webp",
    width: 257,
    height: 78,
    category: "institution",
    sector: { en: "Educational Institution", id: "Lembaga Pendidikan" },
    summary: {
      en: "School website presenting institution profile, activities, and public updates.",
      id: "Website sekolah untuk profil lembaga, kegiatan, dan informasi publik.",
    },
    tileBg: "#126800",
  },
  {
    id: "ma-al-huda",
    name: "MA Al-Huda Sumenep",
    logo: "/clients/ma-al-huda.webp",
    width: 480,
    height: 250,
    category: "institution",
    sector: { en: "Educational Institution", id: "Lembaga Pendidikan" },
    summary: {
      en: "Web presence supporting school information and institutional communication.",
      id: "Pengembangan website untuk informasi dan komunikasi digital lembaga pendidikan.",
    },
  },
  {
    id: "pcnu-sumenep",
    name: "PCNU Sumenep",
    logo: "/clients/pcnu-sumenep.webp",
    width: 272,
    height: 71,
    category: "institution",
    sector: { en: "Organizational Institution", id: "Lembaga Organisasi" },
    summary: {
      en: "Digital platform support for institutional programs and communication.",
      id: "Dukungan pengembangan platform digital untuk kebutuhan kelembagaan.",
    },
  },
  {
    id: "lp-nu",
    name: "LP-NU Lembaga Perekonomian NU",
    logo: "/clients/lp-nu.webp",
    width: 357,
    height: 422,
    category: "institution",
    sector: { en: "Economic & Organizational Body", id: "Lembaga Perekonomian & Organisasi" },
    summary: {
      en: "Digital infrastructure collaboration supporting institutional economic initiatives.",
      id: "Kolaborasi infrastruktur informasi digital untuk mendukung program ekonomi lembaga.",
    },
  },
  {
    id: "lazisnu-sumedang",
    name: "NU Care-LAZISNU Kabupaten Sumedang",
    logo: "/clients/lazisnu-sumedang.webp",
    width: 420,
    height: 258,
    category: "institution",
    sector: { en: "Social & Philanthropic Body", id: "Lembaga Sosial & Filantropi" },
    summary: {
      en: "Digital presence supporting outreach and communication for social programs.",
      id: "Dukungan platform digital untuk memperluas informasi dan komunikasi kegiatan sosial.",
    },
  },

  // E. Creative & Special Projects (2)
  {
    id: "kbm-kreator-yogyakarta",
    name: "KBM Kreator Yogyakarta",
    logo: "/clients/kbm-kreator-yogyakarta.webp",
    width: 278,
    height: 189,
    category: "creative",
    sector: { en: "Creative Community", id: "Komunitas Kreatif" },
    summary: {
      en: "Digital platform support for a local creator community in Yogyakarta.",
      id: "Dukungan platform digital untuk aktivitas komunitas kreator.",
    },
    tileBg: "#1F328B",
  },
  {
    id: "petilasan-syekh-siti-jenar",
    name: "Petilasan Syekh Siti Jenar",
    logo: "/clients/client-mosque-app.webp",
    width: 51,
    height: 53,
    category: "creative",
    sector: { en: "Historical & Cultural Site", id: "Dokumentasi Sejarah & Budaya" },
    summary: {
      en: "Digital platform sharing historical and cultural information with a wider audience.",
      id: "Platform digital untuk memperkenalkan informasi sejarah dan kebudayaan.",
    },
  },
];
