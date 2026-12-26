
export type Locale = 'id' | 'en';
export type PublishedPage = {
  slug: string; locale: Locale; title: string; summary: string;
  body: Record<string, unknown>; seo_title?: string | null; seo_description?: string | null;
  published_at?: string | null;
};
export type PublishedArticle = {
  slug: string; locale: Locale; title: string; summary: string;
  body: unknown; category?: string | null; author?: string | null; attribution?: string | null;
  published_at?: string | null; seo_title?: string | null; seo_description?: string | null;
};
export type PublicSettings = { contact_email: string; whatsapp_url: string; site_title: string; site_description: string };

const api = (process.env.API_INTERNAL_URL || 'http://localhost:4000').replace(/\/$/, '');

async function published<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${api}/api/v1/${path}`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!response.ok) return null;
    return await response.json() as T;
  } catch {
    return null;
  }
}

export function getPublishedPage(slug: string, locale: Locale) {
  return published<PublishedPage>(`pages/${encodeURIComponent(slug)}?locale=${locale}`);
}
export async function getPublishedArticles(locale: Locale): Promise<PublishedArticle[]> {
  const data = await published<PublishedArticle[] | { articles?: PublishedArticle[]; items?: PublishedArticle[] }>(`articles?locale=${locale}`);
  return Array.isArray(data) ? data : (data?.articles || data?.items || []);
}
export function getPublishedArticle(slug: string, locale: Locale) {
  return published<PublishedArticle>(`articles/${encodeURIComponent(slug)}?locale=${locale}`);
}
export function getPublicSettings() {
  return published<PublicSettings>('settings');
}
export function copy(body: Record<string, unknown> | undefined, key: string, fallback: string) {
  const value = body?.[key];
  return typeof value === 'string' && value.trim() ? value : fallback;
}
export function meta(page: PublishedPage | PublishedArticle | null, title: string, description: string) {
  return { title: page?.seo_title || title, description: page?.seo_description || description };
}
