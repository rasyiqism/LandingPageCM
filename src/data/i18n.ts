export type Locale = 'en' | 'id';

export const DEFAULT_LOCALE: Locale = 'en';
export const LOCALES: readonly Locale[] = ['en', 'id'] as const;

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'EN',
  id: 'ID',
};

export const OG_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  id: 'id_ID',
};

export const HREFLANG_MAP: Record<Locale, string> = {
  en: 'en',
  id: 'id',
};

export function normalizeBase(baseUrl: string = import.meta.env.BASE_URL): string {
  return baseUrl.replace(/\/$/, '');
}

/**
 * Strip optional base path and leading /id locale prefix, returning a canonical route like "/" or "/custom-systems".
 */
export function stripLocale(pathname: string, baseUrl: string = import.meta.env.BASE_URL): string {
  const base = normalizeBase(baseUrl);
  let p = pathname || '/';
  if (base && p.startsWith(base)) {
    p = p.slice(base.length) || '/';
  }
  if (!p.startsWith('/')) p = `/${p}`;
  if (p === '/id' || p === '/id/') return '/';
  if (p.startsWith('/id/')) p = p.slice(3);
  return p.replace(/\/+$/, '') || '/';
}

/**
 * Build a base-aware path for a given locale.
 * English (default locale) lives at root ("/", "/custom-systems").
 * Indonesian lives under "/id" ("/id", "/id/custom-systems").
 */
export function localizedPath(path: string, lang: Locale, baseUrl: string = import.meta.env.BASE_URL): string {
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  const base = normalizeBase(baseUrl);
  const canonical = stripLocale(path, '');
  const prefix = lang === 'en' ? '' : `/${lang}`;
  if (canonical === '/') {
    return `${base}${prefix}` || '/';
  }
  return `${base}${prefix}${canonical}` || '/';
}

export function alternateLocale(lang: Locale): Locale {
  return lang === 'en' ? 'id' : 'en';
}
