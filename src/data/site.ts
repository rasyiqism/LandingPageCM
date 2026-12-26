import type { Locale } from "./i18n";

export interface NavDropdownItem {
    label: string;
    href: string;
    colorClass?: string;
}

export interface NavLink {
    label: string;
    href?: string;
    external?: boolean;
    colorClass?: string;
    children?: NavDropdownItem[];
}

export interface FooterLink {
    label: string;
    href: string;
    external?: boolean;
}

export interface SocialLink {
    label: string;
    href: string;
    platform: "whatsapp" | "email" | "github";
}

export interface SeoDefaults {
    title: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    ogImage: string;
    locale: string;
    alternateLocale: string[];
    themeColor: string;
    favicon: string;
}

export interface SiteConfig {
    name: string;
    companyName: string;
    tagline: string;
    description: string;
    domain: string;
    blogUrl: string;
    logo: string;
    logoMark: string;
    logoDisplayMode: "both" | "logo" | "text";
    whatsappPhone: string;
    whatsappDigits: string;
    defaultWhatsappMessage: string;
    email: string;
    copyrightText: string;
}

const BASE_SITE = {
    name: "Crediblemark",
    companyName: "Crediblemark",
    domain: "https://crediblemark.com",
    blogUrl: "https://blog.crediblemark.com",
    logo: "/logo.webp",
    logoMark: "/logo-mark.webp",
    logoDisplayMode: "both" as const,
    whatsappPhone: "+6285183131249",
    whatsappDigits: "6285183131249",
    email: "support@crediblemark.com",
};

const SITE_BY_LOCALE: Record<Locale, SiteConfig> = {
    en: {
        ...BASE_SITE,
        tagline: "Digital Systems Built for Your Business",
        description:
            "Crediblemark is an independent digital systems consultancy and developer. Helping businesses map operational problems, design clear blueprints, and build websites or custom applications they own outright.",
        defaultWhatsappMessage: "Hi Crediblemark, I would like to discuss digital systems for my business.",
        copyrightText: "All Rights Reserved.",
    },
    id: {
        ...BASE_SITE,
        tagline: "Perancang Sistem Digital Bisnis Anda",
        description:
            "Crediblemark adalah layanan konsultasi dan pengembangan sistem digital independen. Membantu bisnis menganalisis masalah, merancang solusi, dan membangun website atau aplikasi khusus.",
        defaultWhatsappMessage: "Halo Crediblemark, saya ingin berkonsultasi mengenai kebutuhan sistem digital bisnis saya.",
        copyrightText: "Hak Cipta Dilindungi.",
    },
};

export const SITE: SiteConfig = SITE_BY_LOCALE.en;

export function getSiteConfig(lang: Locale = "en"): SiteConfig {
    return SITE_BY_LOCALE[lang];
}

export function getWhatsAppUrl(message?: string, lang: Locale = "en"): string {
    const text = message ?? SITE_BY_LOCALE[lang].defaultWhatsappMessage;
    return `https://wa.me/${BASE_SITE.whatsappDigits}?text=${encodeURIComponent(text)}`;
}

export function getNavLinks(lang: Locale = "en"): NavLink[] {
    if (lang === "id") {
        return [
            {
                label: "Layanan",
                colorClass: "text-brand-yellow hover:text-amber-300",
                children: [
                    { label: "Web Marketing", href: "/website-bisnis", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                    { label: "E-Commerce", href: "/toko-online", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                    { label: "Custom Systems", href: "/custom-systems", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                    { label: "Klinik Digital", href: "/klinik-digital", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                ],
            },
            { label: "Insight", href: BASE_SITE.blogUrl, external: true, colorClass: "text-zinc-300 hover:text-white" },
            { label: "Portfolio", href: "/portfolio", colorClass: "text-zinc-300 hover:text-white" },
        ];
    }

    return [
        {
            label: "Services",
            colorClass: "text-brand-yellow hover:text-amber-300",
            children: [
                { label: "Marketing Websites", href: "/website-bisnis", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                { label: "E-Commerce", href: "/toko-online", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                { label: "Custom Systems", href: "/custom-systems", colorClass: "text-zinc-200 hover:text-brand-yellow" },
                { label: "Digital Clinic", href: "/klinik-digital", colorClass: "text-zinc-200 hover:text-brand-yellow" },
            ],
        },
        { label: "Insights", href: BASE_SITE.blogUrl, external: true, colorClass: "text-zinc-300 hover:text-white" },
        { label: "Portfolio", href: "/portfolio", colorClass: "text-zinc-300 hover:text-white" },
    ];
}

export function getMobileNavLinks(lang: Locale = "en"): NavDropdownItem[] {
    if (lang === "id") {
        return [
            { label: "Web Marketing", href: "/website-bisnis", colorClass: "text-zinc-200 hover:text-brand-yellow" },
            { label: "E-Commerce", href: "/toko-online", colorClass: "text-zinc-200 hover:text-brand-yellow" },
            { label: "Custom Systems", href: "/custom-systems", colorClass: "text-brand-yellow hover:text-amber-300" },
            { label: "Klinik Digital", href: "/klinik-digital", colorClass: "text-zinc-200 hover:text-brand-yellow" },
            { label: "Insight", href: BASE_SITE.blogUrl, colorClass: "text-zinc-300 hover:text-white" },
            { label: "Portfolio", href: "/portfolio", colorClass: "text-zinc-300 hover:text-white" },
        ];
    }

    return [
        { label: "Marketing Websites", href: "/website-bisnis", colorClass: "text-zinc-200 hover:text-brand-yellow" },
        { label: "E-Commerce", href: "/toko-online", colorClass: "text-zinc-200 hover:text-brand-yellow" },
        { label: "Custom Systems", href: "/custom-systems", colorClass: "text-brand-yellow hover:text-amber-300" },
        { label: "Digital Clinic", href: "/klinik-digital", colorClass: "text-zinc-200 hover:text-brand-yellow" },
        { label: "Insights", href: BASE_SITE.blogUrl, colorClass: "text-zinc-300 hover:text-white" },
        { label: "Portfolio", href: "/portfolio", colorClass: "text-zinc-300 hover:text-white" },
    ];
}

export function getFooterLinks(lang: Locale = "en"): FooterLink[] {
    if (lang === "id") {
        return [
            { label: "Insight", href: BASE_SITE.blogUrl, external: true },
            { label: "Kebijakan Privasi", href: "/privacy" },
            { label: "Ketentuan Layanan", href: "/terms" },
            { label: "Ketentuan Garansi", href: "/guarantee" },
            { label: "Kontak", href: "/contact" },
        ];
    }

    return [
        { label: "Insights", href: BASE_SITE.blogUrl, external: true },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Warranty Terms", href: "/guarantee" },
        { label: "Contact", href: "/contact" },
    ];
}

export const SOCIAL_LINKS: SocialLink[] = [
    {
        label: "WhatsApp",
        href: getWhatsAppUrl(),
        platform: "whatsapp",
    },
    {
        label: "Email",
        href: `mailto:${BASE_SITE.email}`,
        platform: "email",
    },
    {
        label: "GitHub Crediblemark",
        href: "https://github.com/crediblemark-official",
        platform: "github",
    },
    {
        label: "GitHub Founder",
        href: "https://github.com/rasyiqi-code",
        platform: "github",
    },
];

const SEO_BY_LOCALE: Record<Locale, SeoDefaults> = {
    en: {
        title: "Crediblemark | Digital Systems Built for Your Business",
        titleTemplate: "%s | Crediblemark",
        description:
            "From process analysis to production software, Crediblemark helps businesses build websites, online stores, and custom systems they own outright, plus rescue fragile vibecoder tools.",
        keywords: [
            "Crediblemark",
            "digital systems consultant",
            "custom business software",
            "marketing website",
            "owned ecommerce store",
            "vibecoder code rescue",
            "web repair and hardening",
            "digital system audit",
        ],
        ogImage: "/og-image.jpg",
        locale: "en_US",
        alternateLocale: ["id_ID"],
        themeColor: "#FFB800",
        favicon: "/logo-mark.webp",
    },
    id: {
        title: "Crediblemark | Perancang Sistem Digital Bisnis Anda",
        titleTemplate: "%s | Crediblemark",
        description:
            "Dari analisis proses hingga sistem siap digunakan, Crediblemark membantu bisnis membangun solusi digital yang relevan, efisien, dan mudah dikembangkan.",
        keywords: [
            "Crediblemark",
            "konsultan sistem digital",
            "website bisnis",
            "toko online sendiri",
            "custom systems",
            "klinik digital",
            "perbaikan prototype vibecoder",
            "jasa pembuatan website",
            "digital system audit",
        ],
        ogImage: "/og-image.jpg",
        locale: "id_ID",
        alternateLocale: ["en_US"],
        themeColor: "#FFB800",
        favicon: "/logo-mark.webp",
    },
};

export const SEO_DEFAULTS: SeoDefaults = SEO_BY_LOCALE.en;

export function getSeoDefaults(lang: Locale = "en"): SeoDefaults {
    return SEO_BY_LOCALE[lang];
}
