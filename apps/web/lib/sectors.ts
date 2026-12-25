export type Sector = {
  slug: string;
  name: string;
  summary: string;
  problem: string;
  technology_focus: string;
  planned_offering: string;
  development_status: "exploring" | "building" | "coming_soon";
  revision_number: number;
};

const apiBase = process.env.API_INTERNAL_URL ?? "http://127.0.0.1:4000";

async function get<T>(path: string): Promise<T | null> {
  const response = await fetch(`${apiBase}${path}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`ByteShift API returned ${response.status}`);
  return response.json() as Promise<T>;
}

export async function getSectors(): Promise<Sector[]> {
  return (await get<Sector[]>("/api/v1/sectors")) ?? [];
}

export async function getSector(slug: string): Promise<Sector | null> {
  return get<Sector>(`/api/v1/sectors/${encodeURIComponent(slug)}`);
}
