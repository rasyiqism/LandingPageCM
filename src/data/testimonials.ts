import type { Locale } from "./i18n";

export interface TestimonialItem {
    id: string;
    name: string;
    role: string;
    content: string;
    note?: string;
    isActive: boolean;
    createdAt: string;
}

const TESTIMONIALS_ID: TestimonialItem[] = [
    {
        id: "kbm-imam-junaidi",
        name: "Mohammad Imam Junaidi",
        role: "Owner, KBM",
        content:
            "Seluruh sistem internal dan 3 website untuk 3 anak usaha kami ditangani oleh Crediblemark, sehingga operasional dan pengelolaan platform di tiap unit usaha jadi lebih terpusat dan mudah dipantau.",
        isActive: true,
        createdAt: "2026-12-26",
    },
    {
        id: "jurnalfaktual-ningsih-arini",
        name: "Ningsih Arini",
        role: "JurnalFaktual.id",
        content:
            "Sejak awal berpartner dengan Crediblemark, maintenance cepat tanggap dan dijelaskan tanpa pakai istilah tech yang rumit.",
        isActive: true,
        createdAt: "2026-12-26",
    },
];

const TESTIMONIALS_EN: TestimonialItem[] = [
    {
        id: "kbm-imam-junaidi",
        name: "Mohammad Imam Junaidi",
        role: "Owner, KBM",
        content:
            "All internal systems and 3 websites across our 3 subsidiaries are handled by Crediblemark, keeping operations and platform management across each unit centralized and easy to monitor.",
        note: "Translated from Indonesian",
        isActive: true,
        createdAt: "2026-12-26",
    },
    {
        id: "jurnalfaktual-ningsih-arini",
        name: "Ningsih Arini",
        role: "JurnalFaktual.id",
        content:
            "Since we started partnering with Crediblemark, maintenance has been responsive and always explained without confusing tech jargon.",
        note: "Translated from Indonesian",
        isActive: true,
        createdAt: "2026-12-26",
    },
];

export const TESTIMONIALS: TestimonialItem[] = TESTIMONIALS_ID;

export function getActiveTestimonials(limit = 10, lang: Locale = "en"): TestimonialItem[] {
    const list = lang === "id" ? TESTIMONIALS_ID : TESTIMONIALS_EN;
    return list.filter((t) => t.isActive).slice(0, limit);
}
