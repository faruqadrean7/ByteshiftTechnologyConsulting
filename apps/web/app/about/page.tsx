import { ArrowLink, PageIntro, SiteShell } from "@/components/site-shell";

export const metadata = { title: "Tentang | ByteShift Technology", description: "Kenali identitas dan arah pengembangan ByteShift Technology." };

export default function AboutPage() {
  return <SiteShell><PageIntro index="01" eyebrow="Tentang kami" title="Membentuk teknologi dengan arah yang jelas." description="ByteShift Technology sedang membangun identitas dan pendekatan untuk berkontribusi pada perkembangan teknologi digital." />
    <section className="light-section page-body-section"><div className="container two-column"><p className="overline dark-overline">Siapa kami</p><div><h2>Sebuah fondasi untuk langkah yang lebih besar.</h2><p>ByteShift Technology adalah perusahaan teknologi yang sedang dalam tahap pengembangan. Kami berfokus menyusun arah, pendekatan, dan fondasi kerja sebelum memperkenalkan layanan secara lebih luas.</p><p>Di sini Anda dapat mengikuti informasi resmi seiring berkembangnya perusahaan.</p></div></div></section>
    <section className="dark-section statement-section"><div className="container statement-grid"><p className="overline">Arah kami</p><div><span className="statement-mark" aria-hidden="true">“</span><h2>Membangun fondasi digital yang dipikirkan untuk masa depan.</h2><p>Uraian visi, misi, dan perjalanan perusahaan akan dilengkapi setelah naskah resminya disetujui.</p></div></div></section>
    <section className="light-section values-section"><div className="container"><div className="two-column"><p className="overline dark-overline">Cara kami bekerja</p><div><h2>Jelas dalam tujuan. Bertahap dalam pengembangan.</h2><div className="numbered-list"><div><span>01</span><h3>Mendengarkan kebutuhan</h3><p>Memahami konteks sebelum memilih pendekatan teknologi.</p></div><div><span>02</span><h3>Menyusun arah</h3><p>Menentukan prioritas dan fondasi yang dapat dikembangkan.</p></div><div><span>03</span><h3>Meninjau langkah</h3><p>Mengembangkan gagasan secara bertahap dan bertanggung jawab.</p></div></div></div></div></div></section>
    <section className="cta-section"><div className="container cta-inner"><div><p className="overline">Lanjutkan percakapan</p><h2>Kenali pendekatan kami lebih jauh.</h2></div><ArrowLink href="/solutions">Lihat solusi</ArrowLink></div></section>
  </SiteShell>;
}
