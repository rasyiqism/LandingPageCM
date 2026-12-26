import type { Locale } from "./i18n";

export interface GitHubAccountConfig {
    handle: string;
    label: Record<Locale, string>;
    type: "org" | "user";
    url: string;
    primary?: boolean;
}

export interface GitHubRepoNode {
    id: string;
    name: string;
    language: string;
    year: string;
    isPrivate: boolean;
    /** Only populated for public repos so private repo URLs are never exposed. */
    url?: string;
}

export interface GitHubAccountGroup extends GitHubAccountConfig {
    repos: GitHubRepoNode[];
    publicCount: number;
    privateCount: number;
}

export interface PortfolioCopy {
    seoTitle: string;
    seoDescription: string;
    title: string;
    description: string;
    showcase: string;
    publicBadge: string;
    privateBadge: string;
    emptyColumn: string;
    showMorePrefix: string;
    showMoreSuffix: string;
    readyToScale: string;
    consultNow: string;
    sampleDesignCta: string;
    sampleDesignMsg: string;
    breadcrumbHome: string;
    treeAria: string;
    profileLinkLabel: string;
    repoLegend: string;
}

const COPY_ID: PortfolioCopy = {
    seoTitle: "Portfolio & Repositori GitHub | Crediblemark",
    seoDescription: "Daftar repositori publik dan metadata read-only proyek privat dari organisasi GitHub Crediblemark dan founder.",
    title: "Arsip Kode & Klien.",
    description: "Repositori GitHub lintas 3 akun dan sebagian klien yang pernah bekerja sama sejak 2015.",
    showcase: "Engineering Index",
    publicBadge: "Public",
    privateBadge: "Private",
    emptyColumn: "Repositori belum termuat saat build.",
    showMorePrefix: "Tampilkan",
    showMoreSuffix: "repo lainnya",
    readyToScale: "Punya Proyek Serupa?",
    consultNow: "Diskusikan Proyek via WhatsApp",
    sampleDesignCta: "Minta Contoh Desain Gratis",
    sampleDesignMsg: "Halo Crediblemark, saya ingin minta contoh desain gratis.",
    breadcrumbHome: "Beranda",
    treeAria: "Daftar repositori GitHub per akun dan organisasi",
    profileLinkLabel: "Buka profil GitHub",
    repoLegend: "Repo privat hanya menampilkan metadata aman (nama, bahasa, tahun) tanpa tautan kode.",
};

const COPY_EN: PortfolioCopy = {
    seoTitle: "Portfolio & GitHub Repositories | Crediblemark",
    seoDescription: "Public repositories and read-only metadata for private work across Crediblemark GitHub organizations and founder account.",
    title: "Code & Client Archive.",
    description: "GitHub repositories across 3 accounts and selected clients worked with since 2015.",
    showcase: "Engineering Index",
    publicBadge: "Public",
    privateBadge: "Private",
    emptyColumn: "No repositories loaded during build.",
    showMorePrefix: "Show",
    showMoreSuffix: "more repos",
    readyToScale: "Have a Similar Project?",
    consultNow: "Discuss via WhatsApp",
    sampleDesignCta: "Request a Free Sample",
    sampleDesignMsg: "Hi Crediblemark, I would like to request a free sample design.",
    breadcrumbHome: "Home",
    treeAria: "GitHub repositories grouped by account and organization",
    profileLinkLabel: "Open GitHub profile",
    repoLegend: "Private entries expose safe metadata only (name, stack, year) with no source link.",
};

export function getPortfolioCopy(lang: Locale = "en"): PortfolioCopy {
    return lang === "id" ? COPY_ID : COPY_EN;
}

export const PORTFOLIO_COPY: PortfolioCopy = COPY_EN;

export function getGitHubAccounts(): GitHubAccountConfig[] {
    return [
        {
            handle: "crediblemark-official",
            label: { en: "Crediblemark Org", id: "Org Crediblemark" },
            type: "org",
            url: "https://github.com/crediblemark-official",
            primary: true,
        },
        {
            handle: "rasyiqism",
            label: { en: "Rasyiqism Org", id: "Org Rasyiqism" },
            type: "org",
            url: "https://github.com/rasyiqism",
        },
        {
            handle: "rasyiqi-code",
            label: { en: "Founder Personal", id: "Akun Pribadi" },
            type: "user",
            url: "https://github.com/rasyiqi-code",
        },
    ];
}

export const GITHUB_PROFILES = [
    {
        label: "Crediblemark Official",
        handle: "crediblemark-official",
        url: "https://github.com/crediblemark-official",
    },
    {
        label: "Rasyiqism",
        handle: "rasyiqism",
        url: "https://github.com/rasyiqism",
    },
    {
        label: "Rasyiqi",
        handle: "rasyiqi-code",
        url: "https://github.com/rasyiqi-code",
    },
] as const;

interface RawGitHubRepo {
    id: number;
    name: string;
    full_name: string;
    owner?: { login?: string };
    language?: string | null;
    html_url: string;
    private?: boolean;
    fork?: boolean;
    pushed_at?: string;
    updated_at?: string;
    created_at?: string;
}

function getHiddenRepoSet(): Set<string> {
    const raw = process.env.GH_HIDDEN_REPOS || "";
    return new Set(
        raw
            .split(",")
            .map((s) => s.trim().toLowerCase())
            .filter(Boolean)
    );
}

function toNode(repo: RawGitHubRepo): GitHubRepoNode {
    const timestamp = repo.pushed_at || repo.updated_at || repo.created_at || "";
    const year = /^\d{4}/.test(timestamp) ? timestamp.slice(0, 4) : "";
    const isPrivate = Boolean(repo.private);
    return {
        id: `gh-${repo.id}`,
        name: repo.name,
        language: repo.language || "Code",
        year,
        isPrivate,
        url: isPrivate ? undefined : repo.html_url,
    };
}

function sortByRecent(a: RawGitHubRepo, b: RawGitHubRepo): number {
    const ta = a.pushed_at || a.updated_at || a.created_at || "";
    const tb = b.pushed_at || b.updated_at || b.created_at || "";
    return tb.localeCompare(ta);
}

async function fetchJsonWithTimeout<T>(url: string, headers: Record<string, string>): Promise<T | null> {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 7000);
        const res = await fetch(url, { headers, signal: controller.signal });
        clearTimeout(timeoutId);
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}

async function fetchAllWithToken(token: string): Promise<RawGitHubRepo[]> {
    const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
    };

    const all: RawGitHubRepo[] = [];
    for (let page = 1; page <= 5; page += 1) {
        const batch = await fetchJsonWithTimeout<RawGitHubRepo[]>(
            `https://api.github.com/user/repos?visibility=all&affiliation=owner,organization_member&sort=pushed&direction=desc&per_page=100&page=${page}`,
            headers
        );
        if (!batch || batch.length === 0) break;
        all.push(...batch);
        if (batch.length < 100) break;
    }
    return all;
}

async function fetchPublicForAccount(account: GitHubAccountConfig): Promise<RawGitHubRepo[]> {
    const endpoint =
        account.type === "org"
            ? `https://api.github.com/orgs/${account.handle}/repos?type=public&sort=pushed&per_page=100`
            : `https://api.github.com/users/${account.handle}/repos?type=owner&sort=pushed&per_page=100`;
    const batch = await fetchJsonWithTimeout<RawGitHubRepo[]>(endpoint, {
        Accept: "application/vnd.github+json",
    });
    return batch || [];
}

/**
 * Fetch repositories grouped by GitHub account at build time only.
 * Private repositories are included only when GH_PORTFOLIO_TOKEN is set in the build environment
 * (e.g. GitHub Actions secret with Metadata: Read-only scope). Tokens never enter client bundles.
 */
export async function getGitHubRepoGroups(): Promise<GitHubAccountGroup[]> {
    const accounts = getGitHubAccounts();
    const hidden = getHiddenRepoSet();
    const token = (process.env.GH_PORTFOLIO_TOKEN || "").trim();

    let byOwner = new Map<string, RawGitHubRepo[]>();
    for (const acc of accounts) {
        byOwner.set(acc.handle.toLowerCase(), []);
    }

    if (token) {
        const all = await fetchAllWithToken(token);
        for (const repo of all) {
            const ownerKey = (repo.owner?.login || "").toLowerCase();
            const fullKey = (repo.full_name || "").toLowerCase();
            if (!byOwner.has(ownerKey)) continue;
            if (hidden.has(fullKey) || hidden.has(repo.name.toLowerCase())) continue;
            byOwner.get(ownerKey)!.push(repo);
        }
    } else {
        const lists = await Promise.all(accounts.map((acc) => fetchPublicForAccount(acc)));
        accounts.forEach((acc, idx) => {
            const filtered = lists[idx].filter((repo) => {
                const fullKey = (repo.full_name || "").toLowerCase();
                return !hidden.has(fullKey) && !hidden.has(repo.name.toLowerCase());
            });
            byOwner.set(acc.handle.toLowerCase(), filtered);
        });
    }

    return accounts.map((acc) => {
        const raw = (byOwner.get(acc.handle.toLowerCase()) || []).sort(sortByRecent);
        const nodes = raw.map(toNode);
        return {
            ...acc,
            repos: nodes,
            publicCount: nodes.filter((r) => !r.isPrivate).length,
            privateCount: nodes.filter((r) => r.isPrivate).length,
        };
    });
}
