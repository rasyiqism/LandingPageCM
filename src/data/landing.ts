import type { Locale } from "./i18n";

export interface HeroContent {
    statusBadge: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaHint: string;
    poweredBy: string;
    tagline1: string;
    tagline2: string;
}

export interface StatItem {
    id: string;
    title: string;
    desc: string;
}

export interface AboutContent {
    role: string;
    badge: string;
    quote: string;
    description: string;
    cta: string;
    hintPrefix: string;
    layers: [
        { title: string; subtitle: string },
        { title: string; subtitle: string },
        { title: string; subtitle: string },
        { title: string; subtitle: string },
    ];
}

export interface FinancialContent {
    badge: string;
    title: string;
    subtitle: string;
    problemsTitle: string;
    resultsTitle: string;
    cta: string;
    problems: string[];
    results: string[];
}

export interface AuditContent {
    badge: string;
    title: string;
    subtitle: string;
    desc: string;
    note: string;
    blueprintTitle: string;
    blueprintItems: string[];
    cta: string;
}

export interface BenefitItem {
    title: string;
    desc: string;
}

export interface ComparisonContent {
    title: string;
    subtitle: string;
    benefits: BenefitItem[];
}

export interface WorkflowStep {
    step: number;
    title: string;
    desc: string;
}

export interface WorkflowContent {
    badge: string;
    title: string;
    subtitle: string;
    steps: WorkflowStep[];
}

export interface GuaranteeSummaryContent {
    badge: string;
    title: string;
    desc: string;
    note: string;
    cta: string;
    row1Label: string;
    row1Value: string;
    row2Label: string;
    row2Value: string;
    row3Label: string;
    row3Value: string;
}

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface FaqSectionContent {
    title: string;
    subtitle: string;
    items: FaqItem[];
    ctaCardTitle: string;
    ctaCardDesc: string;
    ctaCardButton: string;
    ctaCardNote: string;
}

export interface DontCloneContent {
    eyebrow: string;
    title: string;
    quoteExample: string;
    lead: string;
    wrongTitle: string;
    wrongPoints: string[];
    rightTitle: string;
    rightPoints: string[];
    closing: string;
    ctaLabel: string;
    waMessage: string;
}

export interface LandingData {
    hero: HeroContent;
    stats: StatItem[];
    statsMeta: {
        ariaLabel: string;
        warrantyEyebrow: string;
        warrantyNumber: string;
        warrantySubtitle: string;
    };
    solutionsHeading: {
        title: string;
        subtitle: string;
        tabAriaLabel: string;
    };
    dontClone: DontCloneContent;
    about: AboutContent;
    clientsHeading: string;
    casesHeading: {
        heading: string;
        subheading: string;
        testimonialsBadge: string;
        ctaLabel: string;
    };
    financial: FinancialContent;
    audit: AuditContent;
    comparison: ComparisonContent;
    workflow: WorkflowContent;
    guarantee: GuaranteeSummaryContent;
    faq: FaqSectionContent;
    stickyBar: {
        title: string;
        subtitle: string;
        cta: string;
        waMessage: string;
    };
}

const LANDING_ID: LandingData = {
    hero: {
        statusBadge: "WEBSITE BISNIS · CUSTOM SYSTEMS · KLINIK DIGITAL",
        title: "Alur Anda,\nAturan Anda.",
        description:
            "Bangun toko online dan website yang Anda miliki penuh, ganti software langganan yang kaku dengan sistem custom, atau rapikan tools hasil vibecoder yang mulai bikin repot.",
        ctaPrimary: "Konsultasi Gratis 30 Menit",
        ctaSecondary: "Lihat Portofolio",
        ctaHint: "Ceritakan masalahnya dulu. Estimasi awal diberikan sebelum Anda memutuskan lanjut.",
        poweredBy: "Developer sejak 2015 · Analisis, Rancang, Bangun, Rawat",
        tagline1: "PAHAMI MASALAHNYA.",
        tagline2: "RAPIKAN SISTEMNYA.",
    },
    stats: [
        {
            id: "founder",
            title: "Analisis Sebelum Pengembangan",
            desc: "Kebutuhan dan proses dipahami sebelum solusi ditentukan.",
        },
        {
            id: "scope",
            title: "Ruang Lingkup Transparan",
            desc: "Fitur, biaya, dan durasi disepakati sejak awal.",
        },
        {
            id: "ownership",
            title: "Kepemilikan Sistem Jelas",
            desc: "Kode, data, dan akses diserahkan sesuai ketentuan proyek.",
        },
        {
            id: "warranty",
            title: "Garansi Bug 90 Hari",
            desc: "Bug sesuai ruang lingkup diperbaiki setelah sistem diluncurkan.",
        },
    ],
    statsMeta: {
        ariaLabel: "Jaminan dan Standar Kerja",
        warrantyEyebrow: "Jaminan Utama",
        warrantyNumber: "90 Hari",
        warrantySubtitle: "Garansi Bug Setelah Rilis",
    },
    solutionsHeading: {
        title: "Layanan yang Kami Kerjakan",
        subtitle:
            "Empat jalur kerja yang jelas. Pilih tab sesuai kebutuhan bisnis Anda untuk melihat detail dan kisaran biayanya.",
        tabAriaLabel: "Kategori Layanan Crediblemark",
    },
    dontClone: {
        eyebrow: "PRINSIP PERANCANGAN",
        title: "Berhenti Meniru\nAplikasi Jadi.",
        quoteExample: "Setiap bisnis punya cara kerja berbeda.",
        lead: "Struktur tim, koordinasi, dan pengambilan keputusan selalu unik. Satu template aplikasi jarang pas untuk semua.",
        wrongTitle: "Jika Hanya Meniru",
        wrongPoints: [
            "Mengikuti pola vendor luar, bukan tim Anda.",
            "Penuh form dan tahapan yang tidak terpakai.",
            "Beban admin naik akibat kerja ganda harian.",
            "Tim balik ke chat dan catatan manual.",
        ],
        rightTitle: "Jika Dirancang dari Alur Anda",
        rightPoints: [
            "Dirancang dari rutinitas dan peran tim Anda.",
            "Hanya memuat alur yang dibutuhkan.",
            "Ringan dipakai tanpa adaptasi berat.",
            "Bebas biaya sewa per akun bulanan.",
        ],
        closing: "Software yang tepat meringankan kerja, bukan menambah beban.",
        ctaLabel: "Diskusikan Alur Kerja Anda",
        waMessage: "Halo Crediblemark, saya ingin mendiskusikan alur kerja tim sebelum membangun sistem custom.",
    },
    about: {
        role: "PENDEKATAN CREDIBLEMARK · SEJAK 2015",
        badge: "Analisis Sebelum Kode",
        quote: "Mulai dari Masalah Bisnis.",
        description:
            "Sistem yang baik tidak dimulai dari daftar fitur. Proses kerja, kebutuhan pengguna, hambatan, dan tujuan bisnis perlu dipahami terlebih dahulu.\n\nSetelah masalahnya jelas, barulah ditentukan apakah solusinya berupa perbaikan proses, website, aplikasi khusus, integrasi, automasi, atau penggunaan tools yang sudah tersedia.",
        cta: "Pelajari Custom Systems",
        hintPrefix: "Klik atau arahkan kursor untuk memisahkan 4 layer",
        layers: [
            { title: "Audit & Blueprint", subtitle: "Alur Kerja & Ruang Lingkup" },
            { title: "Database & Data", subtitle: "Sumber Data Tunggal" },
            { title: "API & Automasi", subtitle: "Integrasi & Notifikasi" },
            { title: "Sistem Siap Pakai", subtitle: "Web, Portal & Dashboard" },
        ],
    },
    clientsHeading: "Pernah Bekerja Sama dengan Brand, Media, dan Lembaga",
    casesHeading: {
        heading: "Contoh Proyek yang Dikerjakan",
        subheading: "Beberapa sistem yang pernah dirancang, lengkap dengan masalah awal dan solusinya.",
        testimonialsBadge: "Catatan Klien",
        ctaLabel: "Lihat Semua Proyek",
    },
    financial: {
        badge: "KENALI MASALAHNYA",
        title: "Apakah Proses Bisnis Anda Masih Seperti Ini?",
        subtitle: "Banyak masalah operasional tidak disebabkan oleh tim, tetapi oleh sistem kerja yang belum terhubung.",
        problemsTitle: "Kondisi yang Sering Terjadi",
        resultsTitle: "Perubahan yang Ingin Dicapai",
        cta: "Diskusikan Masalah Bisnis Anda",
        problems: [
            "Data tersebar di file, chat, dan aplikasi terpisah.",
            "Tim memasukkan data yang sama berulang kali.",
            "Penyusunan laporan membutuhkan waktu lama.",
            "Stok, transaksi, dan progres sulit dipantau.",
            "Website belum menghasilkan calon pelanggan.",
            "Sistem tidak sesuai dengan alur kerja bisnis.",
        ],
        results: [
            "Data terpusat dan dapat diakses dari satu sistem.",
            "Input berulang dikurangi melalui automasi alur kerja.",
            "Laporan tersusun lebih cepat dari sumber data yang sama.",
            "Stok, transaksi, dan progres terlihat lebih jelas.",
            "Website diarahkan untuk mendukung perolehan prospek.",
            "Sistem dan proses kerja diselaraskan sesuai kebutuhan.",
        ],
    },
    audit: {
        badge: "DIGITAL SYSTEM AUDIT",
        title: "Mulai dari Mana?",
        subtitle: "Mulai dengan Digital System Audit.",
        desc: "Crediblemark memeriksa proses kerja, kebutuhan pengguna, sistem yang sudah digunakan, dan masalah utama bisnis. Hasilnya berupa Digital System Blueprint sebagai dasar pengambilan keputusan dan pengembangan.",
        note: "Jika proyek dilanjutkan bersama Crediblemark, biaya audit dapat diperhitungkan sebagai bagian dari biaya pengembangan sesuai kesepakatan.",
        blueprintTitle: "Blueprint Memuat:",
        blueprintItems: [
            "Ringkasan masalah dan tujuan bisnis.",
            "Peta proses kerja saat ini.",
            "Masalah dan risiko yang ditemukan.",
            "Rekomendasi solusi digital.",
            "Diagram alur sistem.",
            "Prioritas fitur.",
            "Estimasi waktu dan investasi.",
            "Tahapan implementasi.",
        ],
        cta: "Mulai Digital System Audit",
    },
    comparison: {
        title: "Apa yang Anda Dapatkan dari Crediblemark?",
        subtitle: "Layanan yang personal, proses yang transparan, dan sistem yang dibangun berdasarkan kebutuhan nyata.",
        benefits: [
            {
                title: "Analisis Sebelum Pengembangan",
                desc: "Masalah, pengguna, dan alur kerja dipahami sebelum solusi dan fitur ditentukan.",
            },
            {
                title: "Keputusan Dibahas Bersama",
                desc: "Prioritas, pilihan solusi, dan konsekuensinya dibahas agar keputusan tidak dibuat berdasarkan asumsi.",
            },
            {
                title: "Ruang Lingkup Transparan",
                desc: "Fitur, biaya, waktu, hasil kerja, dan batas perubahan disepakati sebelum pengembangan dimulai.",
            },
            {
                title: "Progres Dapat Dipantau",
                desc: "Tahapan pekerjaan, perkembangan, dan hasil pengujian dapat ditinjau selama proyek berjalan.",
            },
            {
                title: "Kepemilikan Sistem Jelas",
                desc: "Kode, database, akun, dan dokumentasi diserahkan sesuai ketentuan proyek.",
            },
            {
                title: "Dukungan Setelah Peluncuran",
                desc: "Dokumentasi, pelatihan, dan garansi bug diberikan sesuai ruang lingkup yang disepakati.",
            },
        ],
    },
    workflow: {
        badge: "PROSES TERSTRUKTUR",
        title: "Dari Masalah Bisnis Menjadi Sistem yang Siap Digunakan",
        subtitle: "Setiap proyek mengikuti proses yang jelas, transparan, dan dapat dipantau.",
        steps: [
            { step: 1, title: "Konsultasi Awal", desc: "Membahas masalah, proses kerja, pengguna, dan tujuan bisnis." },
            { step: 2, title: "Audit dan Blueprint", desc: "Memetakan kebutuhan, solusi, prioritas fitur, biaya, dan waktu pengerjaan." },
            { step: 3, title: "Desain dan Pengembangan", desc: "Merancang tampilan, database, fitur, dan integrasi sesuai blueprint." },
            { step: 4, title: "Pengujian dan Pelatihan", desc: "Menguji fungsi bersama pengguna dan memberikan panduan penggunaan." },
            { step: 5, title: "Peluncuran dan Dukungan", desc: "Meluncurkan sistem serta memberikan garansi bug dan dukungan sesuai paket." },
        ],
    },
    guarantee: {
        badge: "PERLINDUNGAN FASE AWAL",
        title: "Mulai Tanpa Risiko",
        desc: "Setelah sesi briefing dan penyusunan blueprint awal, Anda dapat menilai apakah pendekatan Crediblemark sesuai dengan kebutuhan bisnis. Jika tidak sesuai dan pekerjaan pengembangan belum dimulai, deposit dikembalikan sesuai ketentuan.",
        note: "Garansi tidak mencakup biaya domain, hosting, server, API, lisensi, atau layanan pihak ketiga yang sudah dibeli atas persetujuan klien.",
        cta: "Lihat Ketentuan Garansi",
        row1Label: "Deposit Fase Awal",
        row1Value: "Refundable",
        row2Label: "Blueprint & Ruang Lingkup",
        row2Value: "Tertulis",
        row3Label: "Garansi Perbaikan Bug",
        row3Value: "90 Hari",
    },
    faq: {
        title: "Pertanyaan Sebelum Memulai Proyek",
        subtitle: "Jawaban singkat mengenai konsultasi, biaya, pengerjaan, kepemilikan, dan dukungan.",
        items: [
            {
                id: "q1",
                question: "Apakah saya harus sudah memiliki daftar fitur?",
                answer: "Tidak. Anda cukup menjelaskan masalah, proses kerja, pengguna, dan tujuan bisnis. Crediblemark akan membantu menyusun kebutuhan serta prioritas fitur.",
            },
            {
                id: "q2",
                question: "Apakah seluruh proyek ditangani langsung oleh founder?",
                answer: "Ya. Konsultasi, analisis, perancangan, dan pengembangan utama ditangani langsung oleh founder Crediblemark yang telah membangun website dan sistem sejak 2015.",
            },
            {
                id: "q3",
                question: "Apakah Crediblemark memiliki tim?",
                answer: "Crediblemark saat ini beroperasi sebagai layanan konsultasi dan pengembangan independen. Mitra spesialis dapat dilibatkan untuk kebutuhan tertentu setelah dikomunikasikan kepada klien.",
            },
            {
                id: "q4",
                question: "Berapa biaya pembuatan website atau aplikasi?",
                answer: "Biaya ditentukan berdasarkan ruang lingkup, kompleksitas, integrasi, waktu pengerjaan, dan dukungan yang dibutuhkan. Estimasi awal diberikan setelah konsultasi.",
            },
            {
                id: "q5",
                question: "Berapa lama proses pengerjaannya?",
                answer: "Durasi bergantung pada ruang lingkup proyek. Jadwal dan tahapan pengerjaan akan dijelaskan dalam proposal sebelum proyek dimulai.",
            },
            {
                id: "q6",
                question: "Siapa yang memiliki source code dan database?",
                answer: "Source code, database, dan akses sistem diserahkan kepada klien sesuai ketentuan kontrak setelah kewajiban pembayaran selesai.",
            },
            {
                id: "q7",
                question: "Bagaimana jika kebutuhan berubah selama proyek?",
                answer: "Perubahan akan diperiksa dampaknya terhadap biaya dan waktu. Pengerjaan dilakukan setelah perubahan ruang lingkup disetujui.",
            },
            {
                id: "q8",
                question: "Apakah tersedia dukungan setelah peluncuran?",
                answer: "Ya. Tersedia garansi bug sesuai ruang lingkup serta opsi maintenance dan pengembangan lanjutan.",
            },
        ],
        ctaCardTitle: "MASALAHNYA TERASA.\nSOLUSINYA BELUM JELAS?",
        ctaCardDesc:
            "Ceritakan proses yang ingin diperbaiki. Crediblemark akan membantu memetakan masalah, menentukan prioritas, dan menilai solusi digital yang paling relevan.",
        ctaCardButton: "Jadwalkan Diskusi Awal",
        ctaCardNote: "30 menit • Online • Tanpa kewajiban memulai proyek",
    },
    stickyBar: {
        title: "Diskusi awal gratis",
        subtitle: "Tanya via WhatsApp",
        cta: "Konsultasi WA",
        waMessage: "Halo Crediblemark, saya ingin konsultasi gratis mengenai sistem bisnis saya.",
    },
};

const LANDING_EN: LandingData = {
    hero: {
        statusBadge: "MARKETING WEBSITES · CUSTOM SYSTEMS · DIGITAL CLINIC",
        title: "Own Your Stack.\nRun It Your Way.",
        description:
            "Own your online store and marketing website outright, replace rigid subscription software with custom systems, or turn fragile vibecoder tools into reliable software.",
        ctaPrimary: "Book a Free 30-Min Call",
        ctaSecondary: "View Portfolio",
        ctaHint: "Start by explaining the bottleneck. You get an initial scope and regional quote before deciding.",
        poweredBy: "Building software since 2015 · Analyze, Design, Build, Maintain",
        tagline1: "MAP THE PROBLEM.",
        tagline2: "FIX THE SYSTEM.",
    },
    stats: [
        {
            id: "founder",
            title: "Analysis Before Code",
            desc: "Your workflow and constraints are mapped before choosing tools or writing code.",
        },
        {
            id: "scope",
            title: "Clear Scope & Local Pricing",
            desc: "Features, timeline, and regional-adjusted pricing are agreed upfront before build starts.",
        },
        {
            id: "ownership",
            title: "Full System Ownership",
            desc: "Source code, database, and accounts are handed over upon project completion.",
        },
        {
            id: "warranty",
            title: "90-Day Bug Warranty",
            desc: "Any in-scope bugs found after launch are fixed at no extra charge.",
        },
    ],
    statsMeta: {
        ariaLabel: "Working Standards and Guarantees",
        warrantyEyebrow: "Core Guarantee",
        warrantyNumber: "90 Days",
        warrantySubtitle: "Post-Launch Bug Warranty",
    },
    solutionsHeading: {
        title: "Services We Handle",
        subtitle:
            "Four clear tracks. Pick the tab that matches what your business needs right now to view scope details.",
        tabAriaLabel: "Crediblemark Service Categories",
    },
    dontClone: {
        eyebrow: "DESIGN PRINCIPLE",
        title: "Stop Rebuilding\nOff-the-Shelf Apps.",
        quoteExample: "Every business runs differently.",
        lead: "Team structure, handoffs, and decisions differ everywhere. One app template rarely fits all.",
        wrongTitle: "When You Just Copy",
        wrongPoints: [
            "Follows a vendor's habits, not your team.",
            "Cluttered with fields nobody needs.",
            "Double entry piles up every week.",
            "Staff drift back to chats and sheets.",
        ],
        rightTitle: "When Built Around You",
        rightPoints: [
            "Built around your roles and routines.",
            "Only the stages that move work forward.",
            "Easy to adopt from day one.",
            "Zero monthly seat fees.",
        ],
        closing: "Good software removes work. It never adds a second job.",
        ctaLabel: "Review Your Workflow",
        waMessage: "Hi Crediblemark, I would like to review our team workflow before building a custom system.",
    },
    about: {
        role: "CREDIBLEMARK APPROACH · SINCE 2015",
        badge: "Analysis Before Code",
        quote: "Start From the Business Problem.",
        description:
            "Good systems do not start from a wish list of features. Your team's workflow, real users, bottlenecks, and goals need to be understood first.\n\nOnce the problem is clear, we decide whether the right fix is a process adjustment, a website, a custom application, an integration, automation, or an existing tool configured properly.",
        cta: "Explore Custom Systems",
        hintPrefix: "Click or hover to separate the 4 layers",
        layers: [
            { title: "Audit & Blueprint", subtitle: "Workflow & Scope" },
            { title: "Database & Data", subtitle: "Single Source of Truth" },
            { title: "API & Automation", subtitle: "Integrations & Alerts" },
            { title: "Production App", subtitle: "Web, Portal & Dashboard" },
        ],
    },
    clientsHeading: "Worked With Brands, Media Outlets, and Organizations",
    casesHeading: {
        heading: "Selected Work & Case Patterns",
        subheading: "Systems designed and delivered, with the original bottleneck and final solution.",
        testimonialsBadge: "Client Notes",
        ctaLabel: "View All Projects",
    },
    financial: {
        badge: "SPOT THE BOTTLENECK",
        title: "Does Your Operation Still Run Like This?",
        subtitle: "Most operational friction is not caused by your team. It comes from disconnected tools.",
        problemsTitle: "Common Bottlenecks",
        resultsTitle: "What We Aim to Change",
        cta: "Discuss Your Workflow",
        problems: [
            "Data scattered across spreadsheets, chats, and separate apps.",
            "Team members re-entering the exact same data by hand.",
            "Weekly or monthly reports taking hours to assemble.",
            "Stock, orders, and project status hard to track in real time.",
            "Website traffic that never turns into qualified leads.",
            "Software that forces your team to bend around its limits.",
        ],
        results: [
            "Centralized data accessible from one reliable system.",
            "Less manual re-entry through connected workflow automation.",
            "Reports generated quickly from one source of truth.",
            "Inventory, transactions, and progress visible at a glance.",
            "A website structured to drive direct inquiries and sales.",
            "Software aligned cleanly with how your business actually runs.",
        ],
    },
    audit: {
        badge: "DIGITAL SYSTEM AUDIT",
        title: "Not Sure Where to Start?",
        subtitle: "Start with a Digital System Audit.",
        desc: "Crediblemark reviews your current workflow, user needs, existing software, and core bottlenecks. You leave with a written Digital System Blueprint to guide smart decisions and development.",
        note: "If you move forward with Crediblemark to build the system, the audit fee can be credited toward the development quote by agreement.",
        blueprintTitle: "The Blueprint Includes:",
        blueprintItems: [
            "Summary of problems and business goals.",
            "Current workflow and handoff map.",
            "Identified bottlenecks and security risks.",
            "Recommended digital solution options.",
            "System architecture and flow diagram.",
            "Feature priority roadmap.",
            "Estimated timeline and regional quote.",
            "Phased rollout plan.",
        ],
        cta: "Start a Digital System Audit",
    },
    comparison: {
        title: "What You Get Working With Crediblemark",
        subtitle: "Direct founder-level execution, transparent scoping, and software built around real business needs.",
        benefits: [
            {
                title: "Analysis Before Development",
                desc: "Problems, users, and workflows are understood before any features or code are proposed.",
            },
            {
                title: "Decisions Made Together",
                desc: "Priorities, options, and tradeoffs are discussed openly so nothing is built on guesswork.",
            },
            {
                title: "Transparent Scope & Local Rates",
                desc: "Features, deliverables, timeline, and regional-adjusted pricing are agreed upfront.",
            },
            {
                title: "Trackable Progress",
                desc: "Milestones, staging builds, and test results stay visible throughout development.",
            },
            {
                title: "Clear System Ownership",
                desc: "Source code, database, accounts, and handover docs belong to you per contract.",
            },
            {
                title: "Post-Launch Support",
                desc: "Documentation, onboarding guidance, and a 90-day bug warranty are included in scope.",
            },
        ],
    },
    workflow: {
        badge: "STRUCTURED PROCESS",
        title: "From Business Problem to Production System",
        subtitle: "Every engagement follows five clear, trackable steps.",
        steps: [
            { step: 1, title: "Initial Call", desc: "Walk through your bottleneck, team workflow, users, and goals." },
            { step: 2, title: "Audit & Blueprint", desc: "Map requirements, solution options, priorities, timeline, and regional quote." },
            { step: 3, title: "Design & Build", desc: "Build the UI, database, core features, and integrations per blueprint." },
            { step: 4, title: "Testing & Handover", desc: "Test with real users and prepare clear documentation for your team." },
            { step: 5, title: "Launch & Support", desc: "Deploy to production with a 90-day bug warranty and ongoing options." },
        ],
    },
    guarantee: {
        badge: "EARLY-STAGE PROTECTION",
        title: "Start Without Risk",
        desc: "After our briefing and initial blueprint, you decide whether Crediblemark fits your goals. If it is not a fit and development has not started, your deposit is refunded according to our terms.",
        note: "Third-party costs such as domains, hosting, servers, APIs, or licenses purchased with client approval are excluded.",
        cta: "Read Warranty Terms",
        row1Label: "Initial Phase Deposit",
        row1Value: "Refundable",
        row2Label: "Blueprint & Scope",
        row2Value: "Written",
        row3Label: "Bug Fix Warranty",
        row3Value: "90 Days",
    },
    faq: {
        title: "Questions Before Starting a Project",
        subtitle: "Short answers on discovery, regional pricing, timelines, ownership, and support.",
        items: [
            {
                id: "q1",
                question: "Do I already need a feature list?",
                answer: "No. Just explain the problem, current workflow, users, and business goal. Crediblemark helps turn that into a prioritized feature scope.",
            },
            {
                id: "q2",
                question: "Is every project handled directly by the founder?",
                answer: "Yes. Discovery, system analysis, architecture, and core development are handled directly by the founder of Crediblemark, building websites and software since 2015.",
            },
            {
                id: "q3",
                question: "Does Crediblemark have a team?",
                answer: "Crediblemark operates as an independent consultancy and build practice. Specialist partners can be brought in when needed, always with prior client approval.",
            },
            {
                id: "q4",
                question: "How is pricing calculated for international clients?",
                answer: "Pricing adjusts based on project scope, complexity, integrations, timeline, and regional purchasing context. You receive a clear local quote after our discovery call.",
            },
            {
                id: "q5",
                question: "How long does a project usually take?",
                answer: "Duration depends on scope. The exact timeline and delivery milestones are written into the proposal before development starts.",
            },
            {
                id: "q6",
                question: "Who owns the source code and database?",
                answer: "Source code, database, and system access transfer to the client per contract once payment obligations are complete.",
            },
            {
                id: "q7",
                question: "What if requirements change mid-project?",
                answer: "Every change request is reviewed for cost and schedule impact first. Work only begins once the updated scope is approved.",
            },
            {
                id: "q8",
                question: "Do you offer support after launch?",
                answer: "Yes. Every project includes a 90-day bug warranty within scope, plus optional maintenance and future feature work.",
            },
        ],
        ctaCardTitle: "THE PROBLEM IS CLEAR.\nTHE FIX ISN'T YET?",
        ctaCardDesc:
            "Tell us what process feels messy or fragile. Crediblemark helps map the real bottleneck, prioritize what matters, and pick the cleanest path forward.",
        ctaCardButton: "Book an Initial Call",
        ctaCardNote: "30 minutes • Online • No obligation to start",
    },
    stickyBar: {
        title: "Free initial call",
        subtitle: "Chat on WhatsApp",
        cta: "WhatsApp",
        waMessage: "Hi Crediblemark, I would like a free consultation about my business systems.",
    },
};

export function getLandingContent(lang: Locale = "en"): LandingData {
    return lang === "id" ? LANDING_ID : LANDING_EN;
}
