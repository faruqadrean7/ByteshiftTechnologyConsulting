import Link from "next/link";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { getSectors } from "@/lib/sectors";

export const instant = false;

export default async function SectorsPage() {
  if (process.env.ENABLE_SECTORS !== "true") notFound();
  await connection();
  const sectors = await getSectors();
  return <main className="shell content-page">
    <Link className="back-link" href="/">← Beranda</Link>
    <p className="eyebrow">Sektor</p>
    <h1>Ekosistem ByteShift</h1>
    <p>Bidang teknologi yang sedang kami jelajahi dan kembangkan. Informasi di bawah hanya menampilkan konten yang telah diterbitkan.</p>
    {sectors.length === 0 ? <p>Belum ada profil sektor yang diterbitkan.</p> : <div className="public-list">
      {sectors.map((sector) => <article className="public-card" key={sector.slug}>
        <p className="eyebrow">{sector.development_status.replaceAll("_", " ")}</p>
        <h2>{sector.name}</h2><p>{sector.summary}</p>
        <Link href={`/sectors/${sector.slug}`}>Pelajari sektor <span aria-hidden="true">↗</span></Link>
      </article>)}
    </div>}
  </main>;
}
