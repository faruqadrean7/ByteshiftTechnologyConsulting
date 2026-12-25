import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { getSector } from "@/lib/sectors";

export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (process.env.ENABLE_SECTORS !== "true") return { title: "Sektor belum tersedia", robots: { index: false } };
  const { slug } = await params;
  const sector = await getSector(slug);
  return { title: sector ? `${sector.name} | ByteShift Technology` : "Sektor tidak ditemukan", description: sector?.summary };
}

export default async function SectorPage({ params }: Props) {
  if (process.env.ENABLE_SECTORS !== "true") notFound();
  await connection();
  const { slug } = await params;
  const sector = await getSector(slug);
  if (!sector) notFound();
  return <main className="shell content-page">
    <Link className="back-link" href="/sectors">← Semua sektor</Link>
    <p className="eyebrow">{sector.development_status.replaceAll("_", " ")}</p>
    <h1>{sector.name}</h1>
    <p>{sector.summary}</p>
    <div className="detail-list">
      <section><h2>Masalah yang dijawab</h2><p>{sector.problem}</p></section>
      <section><h2>Fokus teknologi</h2><p>{sector.technology_focus}</p></section>
      {sector.planned_offering && <section><h2>Rencana layanan</h2><p>{sector.planned_offering}</p></section>}
    </div>
  </main>;
}
