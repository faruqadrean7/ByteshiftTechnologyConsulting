import { ArrowLink, PageIntro, SiteShell } from "@/components/site-shell";

export const metadata = { title: "Solusi | ByteShift Technology", description: "Pendekatan ByteShift Technology terhadap kebutuhan dan fondasi teknologi digital." };

const steps = [
  { number: "01", title: "Pahami kebutuhan", description: "Mulai dari konteks, tujuan, dan kendala yang perlu dijawab." },
  { number: "02", title: "Rancang pendekatan", description: "Susun kemungkinan solusi dan prioritas yang paling relevan." },
  { number: "03", title: "Bangun bertahap", description: "Uji dan kembangkan fondasi sesuai kesiapan dan kebutuhan." },
];

export default function SolutionsPage() {
  return <SiteShell><PageIntro index="02" eyebrow="Solusi" title="Pendekatan yang dimulai dari persoalan nyata." description="Kami melihat teknologi sebagai alat untuk memahami kebutuhan, menyusun fondasi, dan membuka ruang bagi pengembangan berikutnya." />
    <section className="light-section page-body-section"><div className="container two-column"><p className="overline dark-overline">Cara pandang</p><div><h2>Solusi yang baik membutuhkan konteks yang tepat.</h2><p>Setiap kebutuhan digital memiliki tantangan yang berbeda. Karena itu, percakapan awal berfokus pada tujuan dan situasi Anda sebelum membahas bentuk teknologinya.</p><p>Rincian layanan ByteShift Technology akan diterbitkan setelah ruang lingkup dan ketersediaannya disetujui.</p></div></div></section>
    <section className="dark-section process-section"><div className="container"><p className="overline">Proses pendekatan</p><h2>Dari percakapan menuju arah yang lebih jelas.</h2><div className="process-grid">{steps.map(item => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>
    <section className="light-section question-section"><div className="container two-column"><p className="overline dark-overline">Pertanyaan awal</p><div><h2>Punya kebutuhan yang ingin dibahas?</h2><p>Ceritakan konteksnya melalui halaman kontak. Kami dapat memulai dari diskusi untuk memahami arah yang Anda pertimbangkan.</p><ArrowLink href="/contact">Mulai percakapan</ArrowLink></div></div></section>
  </SiteShell>;
}
