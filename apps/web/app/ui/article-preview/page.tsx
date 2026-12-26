import { SiteShell } from "@/components/site-shell";
import Link from "next/link";
import { notFound } from "next/navigation";

export const metadata = { title: "Contoh tampilan artikel | ByteShift Technology", robots: { index: false, follow: false } };

export default function ArticlePreviewPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <SiteShell><article><section className="article-hero"><div className="container article-hero-inner"><Link className="back-link" href="/insights">&lt; Semua Insights</Link><p className="overline">Contoh tampilan · bukan artikel resmi</p><h1>Melihat bagaimana artikel ByteShift akan ditampilkan.</h1><p>Contoh tata letak untuk meninjau hierarki judul, teks, gambar, dan navigasi artikel sebelum konten resmi diterbitkan.</p><div className="article-byline">ByteShift Technology <span>·</span> Pratinjau UI</div></div></section><section className="light-section article-content"><div className="container"><div className="article-banner" aria-hidden="true"><span>BYTE / SHIFT</span><div className="banner-ring" /></div><div className="reading-column"><p className="preview-note">Ini hanya contoh tata letak. Artikel resmi akan ditulis dan disetujui melalui CMS.</p><h2>Ruang baca yang jernih</h2><p>Bagian isi dirancang agar pembaca dapat mengikuti gagasan dengan nyaman. Lebar kolom, jarak antarbagiannya, dan ukuran huruf menjaga fokus pada konten.</p><h3>Struktur artikel</h3><p>Editor akan dapat menambahkan subjudul, paragraf, daftar, gambar, serta tautan. Setiap elemen memiliki ritme yang konsisten pada desktop dan mobile.</p><ul><li>Judul yang menjelaskan pokok bahasan.</li><li>Ringkasan singkat sebelum isi utama.</li><li>Metadata dan atribusi yang terlihat jelas.</li></ul><div className="article-end"><Link href="/insights">&lt; Kembali ke Insights</Link></div></div></div></section></article></SiteShell>;
}
