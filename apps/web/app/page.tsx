import Link from "next/link";
import { SectorGrid } from "@/components/sector-grid";

export default function Home() {
  return <main>
    <div className="shell">
      <header className="site-header">
        <Link href="/" aria-label="ByteShift Technology, beranda">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/byteshift-logo.svg" alt="ByteShift Technology" width="205" height="55" />
        </Link>
        <span className="header-note">Fondasi website perusahaan</span>
      </header>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">ByteShift Technology</p>
          <h1 id="hero-title">Membangun infrastruktur digital untuk masa depan.</h1>
          <p className="lead">Sebuah ruang untuk memperkenalkan arah, sektor, dan karya ByteShift Technology. Website dan sistem pengelolaan kontennya sedang disiapkan.</p>
          <a className="hero-link" href="#sektor">Lihat arah pengembangan <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-core" /></div>
      </section>
    </div>
    <section className="intro" id="sektor">
      <div className="shell intro-grid">
        <p className="eyebrow dark">Ekosistem ByteShift</p>
        <div>
          <h2>Teknologi untuk dunia yang berubah.</h2>
          <p>Rancangan ekosistem kami mencakup delapan bidang. Informasi dan status setiap sektor akan diterbitkan setelah kontennya diverifikasi.</p>
          <SectorGrid />
          <Link className="sectors-link" href="/sectors">Lihat sektor yang sudah diterbitkan <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
    <footer className="shell footer"><span>© ByteShift Technology</span><span>Website dalam pengembangan</span></footer>
  </main>;
}
