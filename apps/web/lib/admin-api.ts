export type AdminUser = { email: string; role: string };

export type ContentKind = "page" | "article";

export type ContentRevision = {
  kind?: ContentKind;
  slug: string;
  locale: "id" | "en";
  title: string;
  summary: string;
  body: Record<string, unknown>;
  seo_title?: string | null;
  seo_description?: string | null;
  category?: string | null;
  attribution?: string | null;
  revision_number?: number;
  published_revision_number?: number | null;
  status?: string;
  review_note?: string | null;
  published_at?: string | null;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  topic: string;
  message: string;
  status: "new" | "handling" | "done";
  note?: string | null;
  created_at: string;
};

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`/api/v1/admin${path}`, {
    credentials: "include",
    cache: "no-store",
    ...init,
    headers: {
      ...(init?.body && !(init.body instanceof FormData) ? { "Content-Type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  if (!response.ok) {
    let message = `Permintaan gagal (${response.status}).`;
    try {
      const detail = await response.json();
      if (typeof detail?.message === "string") message = detail.message;
      else if (typeof detail?.error === "string") message = detail.error;
    } catch { /* Server may return an empty response. */ }
    throw new ApiError(response.status, message);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export function contentPath(kind: ContentKind, slug: string, locale: "id" | "en") {
  return `/content/${kind}/${encodeURIComponent(slug)}?locale=${locale}`;
}
