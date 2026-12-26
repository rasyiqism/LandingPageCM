import type { Locale } from "./i18n";

export interface ServicePackage {
    id: string;
    label: string;
    name: string;
    description: string;
    priceIdr: number;
    features: string[];
    recommended?: boolean;
}

export interface ServiceAddon {
    id: string;
    name: string;
    description: string;
    priceIdr: number;
    interval: "one_time" | "monthly";
}

export interface ServiceFaqItem {
    question: string;
    answer: string;
}

export interface ServiceBentoItem {
    title: string;
    description: string;
    span: "7" | "5";
    accent: "yellow" | "emerald" | "red" | "blue" | "amber";
}

export interface ServicePageData {
    slug: string;
    seoTitle: string;
    seoDescription: string;
    badge: string;
    heroTitle: string;
    heroHighlight: string;
    heroSuffix?: string;
    heroDescription: string;
    primaryCta: string;
    secondaryCta: string;
    bentoTitle: string;
    bentoSubtitle: string;
    bentoItems: ServiceBentoItem[];
    pricingTitle: string;
    pricingSubtitle: string;
    packages: ServicePackage[];
    addons: ServiceAddon[];
    faqTitle: string;
    faqSubtitle: string;
    faqs: ServiceFaqItem[];
}

export interface GuaranteeSection {
    title: string;
    body: string;
    bullets?: string[];
}

export interface GuaranteePageData {
    seoTitle: string;
    seoDescription: string;
    title: string;
    lastUpdated: string;
    sections: GuaranteeSection[];
}

export function formatIDR(amount: number): string {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(amount);
}

const WORDPRESS_ID: ServicePageData = {
    slug: "/website-bisnis",
    seoTitle: "Website Bisnis: Toko Online, Landing Page & Blog SEO | Crediblemark",
    seoDescription:
        "Bangun website marketing, toko online milik sendiri tanpa potongan marketplace, landing page yang diarahkan ke prospek, dan blog SEO dengan kepemilikan kode penuh setelah pelunasan.",
    badge: "Website Bisnis · Aset Milik Sendiri",
    heroTitle: "Website Bisnis yang ",
    heroHighlight: "Menghasilkan",
    heroSuffix: " Pelanggan",
    heroDescription:
        "Toko online milik sendiri tanpa potongan komisi marketplace, landing page yang mengarahkan pengunjung ke WhatsApp atau formulir, dan company profile SEO-ready menggunakan WordPress kustom atau stack statis ringan.",
    primaryCta: "Lihat Paket & Harga",
    secondaryCta: "Tanya Pengembang",
    bentoTitle: "Mengapa Website Bisnis Ini Berbeda?",
    bentoSubtitle:
        "Tanpa template berat atau plugin berlebihan. Setiap situs dibangun agar ringan, siap SEO, dan mudah dikelola.",
    bentoItems: [
        {
            title: "Desain UI/UX Sesuai Brand",
            description:
                "Setiap halaman dirancang mengikuti identitas brand dan alur penjualan bisnis Anda, bukan sekadar mengganti teks di template pasaran.",
            span: "7",
            accent: "yellow",
        },
        {
            title: "Optimasi Kecepatan & Aset",
            description:
                "Konfigurasi caching, kompresi gambar modern (WebP), dan pengurangan skrip berlebih agar halaman terasa responsif di ponsel maupun desktop.",
            span: "5",
            accent: "emerald",
        },
        {
            title: "Pengerasan Keamanan Dasar",
            description:
                "Pemindahan path login admin default, penonaktifan XML-RPC, pembatasan percobaan login, SSL, serta pengaturan backup berkala sesuai lingkungan hosting.",
            span: "5",
            accent: "red",
        },
        {
            title: "Sistem E-Commerce Kustom",
            description:
                "Opsi toko online ringan tanpa ketergantungan plugin WooCommerce berlebih, terintegrasi dengan gerbang pembayaran lokal (Midtrans) maupun global.",
            span: "7",
            accent: "blue",
        },
    ],
    pricingTitle: "Pilih Konfigurasi Investasi Anda",
    pricingSubtitle:
        "Sesuaikan paket Website Bisnis dan add-on yang dibutuhkan untuk melihat estimasi biaya proyek.",
    packages: [
        {
            id: "custom",
            label: "Builder",
            name: "Custom Builder",
            description:
                "Website dibangun menggunakan page builder standar (Elementor/Divi) dan tema siap pakai untuk kebutuhan situs bisnis dasar.",
            priceIdr: 7500000,
            features: [
                "Integrasi Page Builder",
                "Adaptasi Tema Siap Pakai",
                "Konfigurasi Plugin Standar",
                "Responsif Seluler & Tablet",
                "Pengerasan Keamanan Dasar",
            ],
        },
        {
            id: "eksklusif",
            label: "Bespoke",
            name: "Eksklusif Bespoke",
            description:
                "Tema kustom clean-code yang dirancang dari nol tanpa builder berat, fokus pada kecepatan muat dan kemudahan perawatan.",
            priceIdr: 15000000,
            recommended: true,
            features: [
                "Desain UI/UX Kustom dari Nol",
                "Optimasi Core Web Vitals & Aset WebP",
                "Clean Code (Tanpa builder berat)",
                "Kustomisasi Blok Gutenberg",
                "Pengerasan Keamanan Berlapis",
            ],
        },
        {
            id: "headless",
            label: "Headless",
            name: "Headless Enterprise",
            description:
                "WordPress sebagai Headless API backend yang dipadukan dengan frontend statis/React terpisah untuk fleksibilitas dan kontrol penuh.",
            priceIdr: 27500000,
            features: [
                "Arsitektur Frontend Next.js / React / Astro",
                "Integrasi Headless WordPress API",
                "Generasi Halaman Statis (SSG) untuk Muat Cepat",
                "Database & CMS Terpisah dari Frontend Publik",
                "Setup API GraphQL / REST Terstruktur",
            ],
        },
    ],
    addons: [
        {
            id: "bespoke-ecommerce",
            name: "Sistem Toko Online Kustom",
            description:
                "Sistem transaksi ringan tanpa WooCommerce berlebih, dilengkapi alur checkout jelas dan integrasi payment gateway lokal.",
            priceIdr: 10000000,
            interval: "one_time",
        },
        {
            id: "custom-plugin",
            name: "Pembuatan Plugin Kustom",
            description: "Pengembangan fitur khusus dan integrasi CRM pihak ketiga sesuai kebutuhan operasional bisnis.",
            priceIdr: 6500000,
            interval: "one_time",
        },
        {
            id: "maintenance",
            name: "Pemeliharaan Bulanan Prioritas",
            description: "Pembaruan keamanan bulanan, pembaruan core, cadangan database, dan revisi tampilan minor.",
            priceIdr: 750000,
            interval: "monthly",
        },
    ],
    faqTitle: "Pertanyaan Umum (FAQ)",
    faqSubtitle: "Hal-hal praktis mengenai pembangunan, kepemilikan, dan pengelolaan Website Bisnis.",
    faqs: [
        {
            question: "Apa bedanya Website Bisnis dengan template murah di luar sana?",
            answer: "Banyak paket murah memakai template bajakan (nulled), plugin tidak berlisensi, atau builder berat yang memperlambat halaman dan membuka celah keamanan. Crediblemark membangun struktur kode yang bersih (baik WordPress kustom maupun situs statis ringan) dengan plugin resmi yang memang dibutuhkan, optimasi gambar, dan pengerasan keamanan dasar.",
        },
        {
            question: "Apakah website harus memakai WordPress, atau bisa situs statis?",
            answer: "Tidak harus WordPress. Jika bisnis Anda sering menerbitkan artikel atau butuh editor CMS mandiri, WordPress kustom atau Gutenberg adalah pilihan yang tepat. Jika fokus Anda adalah landing page atau company profile yang sangat ringan dan minim perawatan server, stack statis bisa menjadi opsi yang lebih efisien.",
        },
        {
            question: "Apakah saya mendapatkan akses penuh setelah proyek selesai?",
            answer: "Ya. Setelah pembayaran proyek selesai, akses administrator penuh ke dashboard CMS (jika memakai WordPress), panel hosting, database, dan source code diserahkan sesuai ketentuan kontrak tanpa ikatan kontrak bulanan wajib.",
        },
        {
            question: "Bagaimana proses migrasi jika saya sudah punya website di hosting lama?",
            answer: "Migrasi data, konten, dan database dari hosting lama dapat dibantu sesuai ruang lingkup yang disepakati. Perpindahan DNS dan backup penuh direncanakan terlebih dahulu untuk meminimalkan jeda akses pengunjung.",
        },
        {
            question: "Bagaimana keamanan website dijaga dari serangan umum?",
            answer: "Langkah yang diterapkan meliputi pemindahan path login admin default (untuk WordPress), penonaktifan XML-RPC, pembatasan percobaan login, penggunaan SSL, serta penyiapan backup berkala di luar server utama.",
        },
        {
            question: "Apakah ada garansi dan kemudahan mengelola konten sendiri?",
            answer: "Tersedia garansi perbaikan bug selama 90 hari kalender sesuai ruang lingkup yang disepakati. Struktur HTML, meta deskripsi, dan sitemap disiapkan agar ramah mesin pencari, dan konten dapat dikelola melalui editor Gutenberg (untuk WordPress) atau panduan yang disertakan saat serah terima.",
        },
    ],
};

const WORDPRESS_EN: ServicePageData = {
    slug: "/website-bisnis",
    seoTitle: "Marketing Websites: Landing Pages, Company Sites & SEO Blogs | Crediblemark",
    seoDescription:
        "Build fast marketing websites, lead-focused landing pages, and SEO-ready blogs on custom WordPress or lightweight static stacks with full code ownership.",
    badge: "Marketing Websites · Owned Assets",
    heroTitle: "Marketing Websites That ",
    heroHighlight: "Convert",
    heroSuffix: " Visitors",
    heroDescription:
        "Lead-focused landing pages, company sites, and SEO-ready blogs built on clean custom WordPress or lightweight static stacks, fully owned by your brand.",
    primaryCta: "Configure Scope",
    secondaryCta: "Talk to Founder",
    bentoTitle: "Why These Sites Perform Better",
    bentoSubtitle:
        "No bloated themes or dozens of unnecessary plugins. Every site is built to load fast, rank cleanly, and stay easy to edit.",
    bentoItems: [
        {
            title: "Brand-Matched UI/UX Design",
            description:
                "Every page follows your brand identity and sales flow instead of swapping text inside a recycled template.",
            span: "7",
            accent: "yellow",
        },
        {
            title: "Speed & Asset Optimization",
            description:
                "Caching rules, compressed WebP assets, and minimal JavaScript so pages stay responsive on both phones and desktops.",
            span: "5",
            accent: "emerald",
        },
        {
            title: "Baseline Security Hardening",
            description:
                "Custom admin login paths, disabled XML-RPC, login throttling, SSL, and scheduled backups matched to your hosting setup.",
            span: "5",
            accent: "red",
        },
        {
            title: "Custom Storefront Option",
            description:
                "Lightweight e-commerce option without heavy WooCommerce plugin bloat, connected to your preferred regional or global payment gateway.",
            span: "7",
            accent: "blue",
        },
    ],
    pricingTitle: "Configure Your Project Scope",
    pricingSubtitle:
        "Pick the tier and optional add-ons you need. Pricing is adjusted locally to your region and quoted clearly after our call.",
    packages: [
        {
            id: "custom",
            label: "Builder",
            name: "Custom Builder",
            description:
                "Built with a standard page builder and adapted theme for lean company sites and straightforward landing pages.",
            priceIdr: 7500000,
            features: [
                "Page Builder Setup",
                "Ready Theme Adaptation",
                "Essential Plugin Configuration",
                "Mobile & Tablet Responsive",
                "Baseline Security Hardening",
            ],
        },
        {
            id: "eksklusif",
            label: "Bespoke",
            name: "Exclusive Bespoke",
            description:
                "Clean-code custom theme designed from scratch without heavy builders, built for speed and simple maintenance.",
            priceIdr: 15000000,
            recommended: true,
            features: [
                "Custom UI/UX From Scratch",
                "Core Web Vitals & WebP Tuning",
                "Clean Code (No Heavy Builders)",
                "Custom Gutenberg Blocks",
                "Layered Security Hardening",
            ],
        },
        {
            id: "headless",
            label: "Headless",
            name: "Headless Enterprise",
            description:
                "WordPress as a headless CMS paired with a dedicated static or React/Astro frontend for speed and strict control.",
            priceIdr: 27500000,
            features: [
                "Next.js / React / Astro Frontend",
                "Headless WordPress API Integration",
                "Static Generation (SSG) for Fast Loads",
                "Decoupled CMS & Public Frontend",
                "Structured GraphQL / REST API Setup",
            ],
        },
    ],
    addons: [
        {
            id: "bespoke-ecommerce",
            name: "Custom Online Storefront",
            description:
                "Lean checkout flow without heavy WooCommerce bloat, wired to your preferred local or global payment gateway.",
            priceIdr: 10000000,
            interval: "one_time",
        },
        {
            id: "custom-plugin",
            name: "Custom Plugin or Integration",
            description: "Bespoke features and third-party CRM integrations tailored to your sales workflow.",
            priceIdr: 6500000,
            interval: "one_time",
        },
        {
            id: "maintenance",
            name: "Priority Monthly Maintenance",
            description: "Monthly security patches, core updates, database backups, and minor layout tweaks.",
            priceIdr: 750000,
            interval: "monthly",
        },
    ],
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Practical answers on builds, ownership, migrations, and site management.",
    faqs: [
        {
            question: "How is this different from cheap template sites?",
            answer: "Low-cost packages often rely on nulled themes, unlicensed plugins, or heavy builders that slow pages down and create security holes. Crediblemark ships clean code (custom WordPress or lightweight static stacks) with only essential licensed plugins, optimized assets, and baseline hardening.",
        },
        {
            question: "Does my website have to use WordPress, or can it be static?",
            answer: "It does not have to use WordPress. If your team publishes regularly and needs a self-serve editor, custom WordPress fits well. If you mainly need a fast landing page or company profile with minimal server upkeep, a static stack is often cleaner.",
        },
        {
            question: "Do I get full ownership after launch?",
            answer: "Yes. Once final payment clears, full admin access to the CMS (if used), hosting panel, database, and source code transfer to you per contract with no mandatory monthly lock-in.",
        },
        {
            question: "Can you migrate an existing site from another host?",
            answer: "Yes. Data, content, and database migrations can be included in scope, with DNS and full backups planned first to minimize downtime.",
        },
        {
            question: "How do you protect websites from common attacks?",
            answer: "Standard steps include changing the default admin login path (for WordPress), disabling XML-RPC, login attempt limits, SSL, and off-server backup schedules.",
        },
        {
            question: "Is there a warranty and can we edit content ourselves?",
            answer: "Every build includes a 90-day bug warranty within scope. Clean HTML, metadata, and sitemaps support SEO, and you can edit content via Gutenberg (on WordPress) or the handover guide.",
        },
    ],
};

const WEB_REPAIR_ID: ServicePageData = {
    slug: "/klinik-digital",
    seoTitle: "Klinik Digital: Audit & Perbaikan Proyek Vibecoder / Web | Crediblemark",
    seoDescription:
        "Klinik Digital Crediblemark mengaudit, memperbaiki, dan mengamankan tools/prototype hasil vibecoder internal maupun website lama yang lambat, error, atau stuck.",
    badge: "Klinik Digital · Audit & AI Rescue",
    heroTitle: "Tools AI atau Web Anda",
    heroHighlight: "Stuck, Lambat, atau Error?",
    heroSuffix: "Biar Kami Rawat Sampai Sehat.",
    heroDescription:
        "Sekarang admin atau staf internal bisa membuat prototype cepat memakai AI, namun saat dipakai untuk bisnis nyata kode sering rapuh, lambat, dan rawan bug. Klinik Digital mengaudit, merapikan, dan mengamankan sistem Anda hingga siap dipakai harian.",
    primaryCta: "Tinjau Paket & Harga",
    secondaryCta: "Konsultasikan Masalah",
    bentoTitle: "Yang Ditangani di Klinik Digital",
    bentoSubtitle:
        "Manfaatkan kembali hasil eksperimen internal atau rapikan website lama yang menghambat operasional harian.",
    bentoItems: [
        {
            title: "Refactoring Kode Hasil Vibecoding",
            description:
                "Menyusun ulang kode yang berantakan menjadi modular, terstruktur, dan mudah dibaca agar fitur berikutnya lebih aman ditambahkan tanpa merusak bagian lain.",
            span: "7",
            accent: "amber",
        },
        {
            title: "Optimasi Kecepatan & Aset",
            description:
                "Mengurangi hambatan LCP dan responsivitas input (INP), membersihkan skrip yang tidak terpakai, mengoptimalkan query database yang lambat, dan memperbaiki loop logika boros memori.",
            span: "5",
            accent: "emerald",
        },
        {
            title: "Audit & Pengerasan Keamanan",
            description:
                "Memeriksa otentikasi, menutup celah umum seperti XSS atau SQL injection, memperbarui library yang usang, dan merapikan aturan CORS.",
            span: "5",
            accent: "red",
        },
        {
            title: "Pipeline CI/CD & Validasi Otomatis",
            description:
                "Menyiapkan workflow build otomatis (GitHub Actions) dengan ESLint, TypeScript, dan pengujian dasar agar perubahan kode baru diperiksa sebelum rilis.",
            span: "7",
            accent: "blue",
        },
    ],
    pricingTitle: "Sesuaikan Anggaran Perbaikan Anda",
    pricingSubtitle: "Pilih tingkat penanganan kode dan add-on yang dibutuhkan untuk melihat estimasi biaya.",
    packages: [
        {
            id: "quick-fix",
            label: "Rescue",
            name: "Bug Rescue & Diagnostik",
            description:
                "Diagnosis terfokus dan perbaikan bug spesifik, log crash, atau error konsol pada website aktif Anda.",
            priceIdr: 1500000,
            features: [
                "Audit Kode & Diagnosis Detail",
                "Perbaikan Hingga 3 Bug Spesifik",
                "Resolusi Error Konsol & Server",
                "Pemeriksaan Kecepatan Dasar",
                "Garansi 90 Hari untuk Item Diperbaiki",
            ],
        },
        {
            id: "refactor",
            label: "Clean-up",
            name: "Vibecoding Clean-up & Refactor",
            description:
                "Restrukturisasi kode untuk merapikan kode AI atau spaghetti code: memisahkan file besar, modularisasi komponen, dan memperbaiki alur logika.",
            priceIdr: 7500000,
            recommended: true,
            features: [
                "Refactoring Kode Bersih (DRY)",
                "Pemisahan File & Komponen Besar",
                "Menghilangkan Duplikasi Kode",
                "Optimasi Performa LCP / INP",
                "Garansi Perbaikan Bug 90 Hari Sesuai Ruang Lingkup",
            ],
        },
        {
            id: "enterprise",
            label: "Hardening",
            name: "Hardening & Optimasi Lanjutan",
            description:
                "Optimasi performa dan audit keamanan menyeluruh untuk mengatasi bottleneck query database, menutup celah kritis, dan menyiapkan proteksi bot/DDoS dasar.",
            priceIdr: 15000000,
            features: [
                "Audit Keamanan & Pengerasan Sistem",
                "Perbaikan Celah (XSS, CSRF, Injeksi)",
                "Optimasi Query & Indeks Database",
                "Konfigurasi Proteksi DDoS & Bot Dasar",
                "Dukungan Prioritas Jam Kerja Langsung dengan Founder",
            ],
        },
    ],
    addons: [
        {
            id: "emergency-sla",
            name: "Dukungan Prioritas Jam Kerja",
            description:
                "Prioritas penanganan pada jam kerja (Senin sampai Sabtu, 09:00 hingga 18:00 WIB) untuk kendala kritis website atau server.",
            priceIdr: 1500000,
            interval: "monthly",
        },
        {
            id: "cicd-setup",
            name: "Setup Pipeline CI/CD & Automated Test",
            description:
                "Membangun workflow GitHub Actions otomatis, aturan linting kode, dan pengujian dasar untuk mengurangi risiko bug baru saat rilis.",
            priceIdr: 3000000,
            interval: "one_time",
        },
        {
            id: "cloud-migration",
            name: "Migrasi Server / Cloud Aman",
            description:
                "Memindahkan database dan file website ke hosting yang lebih cepat (Vercel, AWS, atau VPS) dengan perencanaan DNS dan backup penuh untuk meminimalkan jeda akses.",
            priceIdr: 2500000,
            interval: "one_time",
        },
    ],
    faqTitle: "Pertanyaan Umum (FAQ)",
    faqSubtitle: "Hal-hal penting seputar proses audit, kerahasiaan kode (NDA), dan garansi perbaikan.",
    faqs: [
        {
            question: "Website hasil pengerjaan vibecoding saya lambat dan penuh error. Apakah bisa diperbaiki?",
            answer: "Bisa. Prototype yang dibuat cepat memakai AI tanpa struktur arsitektur sering meninggalkan bug tersembunyi dan beban performa. Crediblemark mengaudit kode tersebut, memperbaiki fungsi yang rusak, dan menyusun ulang bagian penting agar lebih stabil dan mudah dirawat.",
        },
        {
            question: "Teknologi atau framework apa saja yang bisa ditangani?",
            answer: "Pekerjaan perbaikan mencakup teknologi web modern seperti Next.js, React, Vue, Astro, Node.js, TypeScript, PHP (Laravel, WordPress), HTML/CSS, serta optimasi query database (PostgreSQL, MySQL, MongoDB). Mitra spesialis dapat dilibatkan bila ada kebutuhan khusus setelah disetujui klien.",
        },
        {
            question: "Apakah saya harus membayar jika bug tidak berhasil diperbaiki?",
            answer: "Tidak untuk bug yang telah disepakati bisa ditangani setelah audit awal. Jika kendala yang sudah disanggupi ternyata tidak teratasi sesuai ruang lingkup yang disepakati, pengembalian dana mengikuti ketentuan garansi.",
        },
        {
            question: "Bagaimana jaminan kerahasiaan data dan source code saya?",
            answer: "Perjanjian Kerahasiaan (NDA) dapat ditandatangani sebelum Anda memberikan akses repositori atau database. Kredensial yang dibagikan hanya digunakan selama pengerjaan dan disarankan untuk dirotasi kembali setelah serah terima.",
        },
        {
            question: "Apakah ada garansi setelah perbaikan website selesai?",
            answer: "Ya. Tersedia garansi perbaikan selama 90 hari kalender setelah serah terima untuk bug yang muncul kembali pada bagian yang telah diperbaiki sesuai ruang lingkup pekerjaan.",
        },
        {
            question: "Berapa lama proses diagnosis dan perbaikan biasanya berlangsung?",
            answer: "Durasi bergantung pada ukuran kodebase, kompleksitas masalah, dan antrean proyek aktif. Audit awal umumnya ditinjau lebih dulu sebelum jadwal pasti perbaikan bug atau refactoring disepakati bersama dalam proposal.",
        },
    ],
};

const WEB_REPAIR_EN: ServicePageData = {
    slug: "/klinik-digital",
    seoTitle: "Digital Clinic: Audit & Vibecoder Rescue | Crediblemark",
    seoDescription:
        "Crediblemark Digital Clinic audits, stabilizes, and secures internal vibecoder prototypes and slow legacy websites until they are ready for daily production use.",
    badge: "Digital Clinic · Audit & Code Rescue",
    heroTitle: "Is Your Vibecoder Tool or Site",
    heroHighlight: "Stuck, Slow, or Broken?",
    heroSuffix: "We Audit, Clean, and Stabilize It.",
    heroDescription:
        "Anyone on your team can ship a quick prototype with AI today, but real business usage exposes brittle code, slow queries, and security gaps. Digital Clinic audits, refactors, and secures your system for daily work.",
    primaryCta: "Configure Repair Scope",
    secondaryCta: "Describe Your Issue",
    bentoTitle: "What We Fix in Digital Clinic",
    bentoSubtitle:
        "Keep the value of your internal prototype or rescue a legacy website that slows down daily operations.",
    bentoItems: [
        {
            title: "Vibecoder Code Refactoring",
            description:
                "Break tangled files into clean, modular components so future features can be shipped safely without breaking existing flows.",
            span: "7",
            accent: "amber",
        },
        {
            title: "Speed & Query Optimization",
            description:
                "Fix LCP and INP bottlenecks, strip dead scripts, tune slow database queries, and patch memory-heavy logic loops.",
            span: "5",
            accent: "emerald",
        },
        {
            title: "Security Audit & Hardening",
            description:
                "Review authentication, close common gaps like XSS or SQL injection, update outdated dependencies, and tighten CORS rules.",
            span: "5",
            accent: "red",
        },
        {
            title: "CI/CD & Automated Checks",
            description:
                "Set up automated GitHub Actions builds with linting, TypeScript checks, and baseline tests so new changes are verified before release.",
            span: "7",
            accent: "blue",
        },
    ],
    pricingTitle: "Select Your Repair Level",
    pricingSubtitle: "Choose the cleanup depth and optional add-ons. Pricing adjusts locally to your region and scope.",
    packages: [
        {
            id: "quick-fix",
            label: "Rescue",
            name: "Bug Rescue & Diagnostics",
            description:
                "Focused diagnosis and targeted fixes for specific bugs, crash logs, or console errors on a live site.",
            priceIdr: 1500000,
            features: [
                "Code Audit & Root-Cause Notes",
                "Up to 3 Specific Bug Fixes",
                "Console & Server Error Resolution",
                "Baseline Speed Check",
                "90-Day Warranty on Fixed Items",
            ],
        },
        {
            id: "refactor",
            label: "Clean-up",
            name: "Vibecoder Clean-up & Refactor",
            description:
                "Restructure fragile AI-generated or spaghetti code by splitting large files, modularizing components, and stabilizing logic.",
            priceIdr: 7500000,
            recommended: true,
            features: [
                "Clean Modular Refactoring",
                "Large File & Component Splits",
                "Duplicate Logic Removal",
                "LCP / INP Performance Tuning",
                "90-Day Bug Warranty Within Scope",
            ],
        },
        {
            id: "enterprise",
            label: "Hardening",
            name: "Hardening & Deep Optimization",
            description:
                "Full performance and security overhaul covering slow database bottlenecks, critical vulnerabilities, and baseline bot/DDoS protection.",
            priceIdr: 15000000,
            features: [
                "Security Audit & System Hardening",
                "Vulnerability Fixes (XSS, CSRF, Injection)",
                "Database Query & Index Tuning",
                "Baseline DDoS & Bot Rules",
                "Priority Business-Hour Founder Support",
            ],
        },
    ],
    addons: [
        {
            id: "emergency-sla",
            name: "Priority Business-Hour Support",
            description:
                "Priority handling during business hours (Mon-Sat, 09:00-18:00 WIB / UTC+7) for urgent site or server issues.",
            priceIdr: 1500000,
            interval: "monthly",
        },
        {
            id: "cicd-setup",
            name: "CI/CD Pipeline & Automated Tests",
            description:
                "Automated GitHub Actions workflow, linting rules, and basic checks to lower regression risk on every deploy.",
            priceIdr: 3000000,
            interval: "one_time",
        },
        {
            id: "cloud-migration",
            name: "Safe Cloud / Server Migration",
            description:
                "Move databases and files to faster hosting (Cloudflare, Vercel, AWS, or VPS) with DNS planning and full backups.",
            priceIdr: 2500000,
            interval: "one_time",
        },
    ],
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Key details on audits, confidentiality (NDA), stacks, and repair warranties.",
    faqs: [
        {
            question: "My vibecoded prototype is slow and full of errors. Can you rescue it?",
            answer: "Yes. Prototypes built quickly with AI often hide fragile state, duplicate logic, and performance drags. Crediblemark audits the codebase, fixes broken flows, and restructures key modules so it runs reliably.",
        },
        {
            question: "Which stacks and frameworks do you handle?",
            answer: "Common stacks include Next.js, React, Vue, Astro, Node.js, TypeScript, PHP (Laravel, WordPress), HTML/CSS, and database tuning (PostgreSQL, MySQL, MongoDB).",
        },
        {
            question: "Do I pay if an agreed bug cannot be fixed?",
            answer: "No for bugs accepted as fixable after the initial audit. If an accepted in-scope issue remains unresolved, refunds follow our written warranty terms.",
        },
        {
            question: "How do you protect my source code and credentials?",
            answer: "We can sign an NDA before receiving repository or database access. Credentials are used strictly during the engagement and should be rotated at handover.",
        },
        {
            question: "Is there a warranty after repairs finish?",
            answer: "Yes. Fixed items carry a 90-day warranty within the agreed repair scope.",
        },
        {
            question: "How long do diagnosis and repairs usually take?",
            answer: "It depends on codebase size, issue complexity, and active queue. We review the codebase first and confirm an exact schedule in the proposal.",
        },
    ],
};

const GUARANTEE_ID: GuaranteePageData = {
    seoTitle: "Ketentuan Garansi | Crediblemark",
    seoDescription:
        "Ketentuan perlindungan fase awal, garansi bug 90 hari, batasan pengecualian, dan prosedur klaim di Crediblemark.",
    title: "Ketentuan Garansi",
    lastUpdated: "2026",
    sections: [
        {
            title: "1. Perlindungan Fase Awal",
            body: "Setelah sesi briefing dan penyusunan blueprint awal diselesaikan, Anda dapat menilai apakah pendekatan dan rencana solusi digital dari Crediblemark sesuai dengan kebutuhan bisnis Anda. Jika Anda merasa pendekatan tersebut tidak sesuai dan pekerjaan pengembangan (development) sistem belum dimulai, Anda dapat mengajukan pembatalan proyek dan deposit Anda akan dikembalikan secara penuh sesuai ketentuan yang disepakati.",
        },
        {
            title: "2. Garansi Bug (90 Hari)",
            body: "Crediblemark memberikan garansi perbaikan bug selama 90 (sembilan puluh) hari kalender terhitung sejak sistem diserahkan dan dinyatakan siap digunakan (handover). Garansi ini mencakup perbaikan atas ketidaksesuaian fungsi sistem dari dokumen ruang lingkup proyek yang telah disepakati sebelumnya.",
        },
        {
            title: "3. Batasan dan Pengecualian",
            body: "Garansi yang diberikan oleh Crediblemark tidak mencakup hal-hal berikut:",
            bullets: [
                "Biaya-biaya pihak ketiga seperti domain, hosting, server, lisensi API, plugin berbayar, atau layanan pihak ketiga lainnya yang telah dibeli atas persetujuan klien.",
                "Kerusakan atau kegagalan sistem yang disebabkan oleh modifikasi kode sumber (source code) yang dilakukan oleh pihak lain di luar Crediblemark.",
                "Gangguan layanan yang disebabkan oleh kelalaian manajemen server pihak klien, downtime penyedia cloud/hosting, atau masalah infrastruktur eksternal lainnya.",
                "Perubahan kebutuhan baru (change request) yang tidak tercantum dalam dokumen ruang lingkup proyek awal.",
            ],
        },
        {
            title: "4. Prosedur Klaim",
            body: "Untuk mengajukan klaim garansi bug atau pembatalan di fase awal, Anda dapat mengirimkan permintaan tertulis secara langsung melalui WhatsApp atau email resmi Crediblemark dengan menyertakan bukti atau detail kendala yang ditemukan. Permintaan akan ditinjau dan ditindaklanjuti sesuai ruang lingkup yang disepakati.",
        },
    ],
};

const GUARANTEE_EN: GuaranteePageData = {
    seoTitle: "Warranty Terms | Crediblemark",
    seoDescription:
        "Early-stage deposit protection, 90-day bug warranty, exclusions, and claim steps at Crediblemark.",
    title: "Warranty Terms",
    lastUpdated: "2026",
    sections: [
        {
            title: "1. Early-Stage Protection",
            body: "Once the briefing and initial blueprint are delivered, you can evaluate whether Crediblemark's approach fits your business. If you decide not to proceed before development begins, you may cancel and receive a full deposit refund per agreed terms.",
        },
        {
            title: "2. 90-Day Bug Warranty",
            body: "Crediblemark provides a 90-calendar-day bug warranty starting from formal handover. It covers functional defects that deviate from the agreed written project scope.",
        },
        {
            title: "3. Limitations and Exclusions",
            body: "This warranty does not cover the following:",
            bullets: [
                "Third-party expenses such as domains, hosting, servers, API licenses, paid plugins, or external services purchased with client approval.",
                "Issues caused by source-code modifications performed by parties outside Crediblemark.",
                "Service interruptions caused by client-side server mismanagement, cloud/hosting outages, or external infrastructure failures.",
                "New feature requests or scope changes not included in the original written scope document.",
            ],
        },
        {
            title: "4. Claim Procedure",
            body: "To request a bug fix under warranty or an early-stage cancellation, send a written message via Crediblemark's official WhatsApp or email with details or evidence of the issue. Claims are reviewed and addressed according to the agreed scope.",
        },
    ],
};

export const WORDPRESS_SERVICE: ServicePageData = WORDPRESS_EN;
export const WEB_REPAIR_SERVICE: ServicePageData = WEB_REPAIR_EN;
export const GUARANTEE_PAGE: GuaranteePageData = GUARANTEE_EN;

export function getWordpressService(lang: Locale = "en"): ServicePageData {
    return lang === "id" ? WORDPRESS_ID : WORDPRESS_EN;
}

export function getWebRepairService(lang: Locale = "en"): ServicePageData {
    return lang === "id" ? WEB_REPAIR_ID : WEB_REPAIR_EN;
}

export function getGuaranteePage(lang: Locale = "en"): GuaranteePageData {
    return lang === "id" ? GUARANTEE_ID : GUARANTEE_EN;
}
