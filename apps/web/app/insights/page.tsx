import { ArrowLink, PageIntro, SiteShell } from "@/components/site-shell";
import Link from "next/link";

export const metadata = { title: "Insights | ByteShift Technology", description: "Artikel dan pembaruan resmi ByteShift Technology." };

export default function InsightsPage() {
  const demo = process.env.NODE_ENV === "development";
  return <SiteShell><PageIntro index="03" eyebrow="Insights" title="Gagasan, catatan, dan pembaruan." description="Ruang untuk berbagi perspektif mengenai teknologi dan perkembangan ByteShift Technology." />
    <section className="light-section insights-section"><div className="container"><div className="list-topline"><div><p className="overline dark-overline">Jurnal ByteShift</p><h2>Artikel terbaru</h2></div><span className="list-count">{demo ? "01 pratinjau" : "Belum ada artikel"}</span></div>{demo ? <div className="article-grid"><Link className="article-card" href="/ui/article-preview"><div className="article-art"><span>PRATINJAU TATA LETAK</span><span className="article-art-shape" /></div><div className="article-meta">Contoh tampilan <span>·</span> UI preview</div><h3>Melihat bagaimana artikel ByteShift akan ditampilkan</h3><p>Halaman ini berisi contoh tata letak untuk menilai desain artikel. Tidak memuat artikel resmi.</p><span className="article-read">Lihat contoh <span aria-hidden="true">+</span></span></Link></div> : <div className="empty-public"><span className="empty-icon" aria-hidden="true">*</span><h3>Artikel akan hadir di sini.</h3><p>Belum ada artikel resmi yang diterbitkan. Kunjungi kembali untuk pembaruan berikutnya.</p><ArrowLink href="/">Kembali ke Beranda</ArrowLink></div>}</div></section>
  </SiteShell>;
}
