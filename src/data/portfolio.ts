import type { Locale } from "./i18n";

export interface GitHubAccountConfig {
    handle: string;
    label: Record<Locale, string>;
    type: "org" | "user";
    url: string;
    tokenEnv: string;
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
            tokenEnv: "GH_TOKEN_CREDIBLEMARK",
            primary: true,
        },
        {
            handle: "rasyiqism",
            label: { en: "Rasyiqism Org", id: "Org Rasyiqism" },
            type: "org",
            url: "https://github.com/rasyiqism",
            tokenEnv: "GH_TOKEN_RASYIQISM",
        },
        {
            handle: "rasyiqi-code",
            label: { en: "Founder Personal", id: "Akun Pribadi" },
            type: "user",
            url: "https://github.com/rasyiqi-code",
            tokenEnv: "GH_TOKEN_RASYIQI",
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

async function fetchPagedRepos(
    buildUrl: (page: number) => string,
    headers: Record<string, string>,
    maxPages = 5
): Promise<RawGitHubRepo[] | null> {
    const all: RawGitHubRepo[] = [];
    for (let page = 1; page <= maxPages; page += 1) {
        const batch = await fetchJsonWithTimeout<RawGitHubRepo[]>(buildUrl(page), headers);
        if (!batch) return page === 1 ? null : all;
        if (batch.length === 0) break;
        all.push(...batch);
        if (batch.length < 100) break;
    }
    return all;
}

async function fetchPublicForAccount(account: GitHubAccountConfig): Promise<RawGitHubRepo[]> {
    const baseUrl =
        account.type === "org"
            ? `https://api.github.com/orgs/${account.handle}/repos?type=public&sort=pushed&direction=desc&per_page=100`
            : `https://api.github.com/users/${account.handle}/repos?type=owner&sort=pushed&direction=desc&per_page=100`;
    const list = await fetchPagedRepos(
        (page) => `${baseUrl}&page=${page}`,
        { Accept: "application/vnd.github+json" }
    );
    return list || [];
}

async function fetchInstallationRepos(
    headers: Record<string, string>,
    maxPages = 5
): Promise<RawGitHubRepo[] | null> {
    const all: RawGitHubRepo[] = [];
    for (let page = 1; page <= maxPages; page += 1) {
        const res = await fetchJsonWithTimeout<{ repositories?: RawGitHubRepo[] }>(
            `https://api.github.com/installation/repositories?per_page=100&page=${page}`,
            headers
        );
        const batch = res?.repositories;
        if (!batch) return page === 1 ? null : all;
        if (batch.length === 0) break;
        all.push(...batch);
        if (batch.length < 100) break;
    }
    return all;
}

async function fetchWithTokenForAccount(
    account: GitHubAccountConfig,
    token: string
): Promise<RawGitHubRepo[] | null> {
    const headers = {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
    };

    const list = token.startsWith("ghs_")
        ? await fetchInstallationRepos(headers)
        : account.type === "org"
          ? await fetchPagedRepos(
                (page) =>
                    `https://api.github.com/orgs/${account.handle}/repos?type=all&sort=pushed&direction=desc&per_page=100&page=${page}`,
                headers
            )
          : await fetchPagedRepos(
                (page) =>
                    `https://api.github.com/user/repos?visibility=all&affiliation=owner&sort=pushed&direction=desc&per_page=100&page=${page}`,
                headers
            );

    if (!list) return null;
    const ownerKey = account.handle.toLowerCase();
    return list.filter((repo) => (repo.owner?.login || ownerKey).toLowerCase() === ownerKey);
}

/**
 * Fetch repositories grouped by GitHub account at build time only.
 * Supports one fine-grained PAT (Metadata: Read-only) per account:
 * GH_TOKEN_CREDIBLEMARK, GH_TOKEN_RASYIQISM, GH_TOKEN_RASYIQI,
 * or a single classic fallback GH_PORTFOLIO_TOKEN.
 * Tokens never enter client bundles; accounts without a valid token fall back to public repos.
 */
export async function getGitHubRepoGroups(): Promise<GitHubAccountGroup[]> {
    const accounts = getGitHubAccounts();
    const hidden = getHiddenRepoSet();
    const globalToken = (process.env.GH_PORTFOLIO_TOKEN || "").trim();

    const lists = await Promise.all(
        accounts.map(async (acc) => {
            const token = (process.env[acc.tokenEnv] || "").trim() || globalToken;
            if (token) {
                const authed = await fetchWithTokenForAccount(acc, token);
                if (authed && authed.length > 0) return authed;
            }
            return fetchPublicForAccount(acc);
        })
    );

    return accounts.map((acc, idx) => {
        const filtered = lists[idx]
            .filter((repo) => {
                const fullKey = (repo.full_name || "").toLowerCase();
                return !hidden.has(fullKey) && !hidden.has(repo.name.toLowerCase());
            })
            .sort(sortByRecent);
        const nodes = filtered.map(toNode);
        return {
            ...acc,
            repos: nodes,
            publicCount: nodes.filter((r) => !r.isPrivate).length,
            privateCount: nodes.filter((r) => r.isPrivate).length,
        };
    });
}
