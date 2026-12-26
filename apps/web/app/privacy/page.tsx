import { PageIntro, SiteShell } from "@/components/site-shell";
import Link from "next/link";

export const metadata = { title: "Privasi | ByteShift Technology", description: "Status penyusunan informasi privasi website ByteShift Technology.", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return <SiteShell><PageIntro index="05" eyebrow="Privasi" title="Informasi privasi sedang disiapkan." description="Halaman ini akan menjelaskan cara data dari formulir dan analitik digunakan setelah kebijakannya disetujui." />
    <section className="light-section privacy-section"><div className="container privacy-layout"><aside><p className="overline dark-overline">Status dokumen</p><div className="privacy-badge">Naskah belum final</div></aside><div className="reading-column"><h2>Sebelum formulir kontak aktif</h2><p>ByteShift Technology akan menjelaskan data yang dikumpulkan, tujuan penggunaannya, penyimpanan, pihak yang terkait, dan cara mengajukan pertanyaan mengenai data pribadi.</p><p>Saat ini formulir pada halaman Kontak masih berupa pratinjau dan tidak mengirimkan data. Anda dapat menghubungi kami melalui <a href="mailto:byteshiftstudio@gmail.com">email resmi</a>.</p><div className="article-end"><Link href="/contact">&lt; Kembali ke Kontak</Link></div></div></div></section>
  </SiteShell>;
}
