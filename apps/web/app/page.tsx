import Link from "next/link";

const focus = [
  { number: "01", title: "Infrastruktur digital", description: "Menyiapkan fondasi teknologi yang dapat mendukung kebutuhan digital yang berkembang." },
  { number: "02", title: "Perangkat lunak", description: "Merancang pengalaman dan sistem yang membantu pekerjaan menjadi lebih terarah." },
  { number: "03", title: "Solusi bertahap", description: "Menyusun pendekatan berdasarkan kebutuhan nyata sebelum memperluas layanan." },
];

export default function Home() {
  return <main>
    <div className="shell">
      <header className="site-header">
        <Link href="/" aria-label="ByteShift Technology, beranda">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/byteshift-logo.svg" alt="ByteShift Technology" width="205" height="55" />
        </Link>
        <nav className="header-nav" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#arah">Arah Kami</a>
          <a href="#kontak">Kontak</a>
        </nav>
      </header>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">ByteShift Technology</p>
          <h1 id="hero-title">Membangun infrastruktur digital untuk masa depan.</h1>
          <p className="lead">ByteShift Technology sedang membangun fondasi untuk infrastruktur digital, perangkat lunak, dan solusi yang relevan bagi masa depan.</p>
          <a className="hero-link" href="#tentang">Kenali ByteShift <span aria-hidden="true">↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="art-core" /></div>
      </section>
    </div>
    <section className="intro" id="tentang">
      <div className="shell intro-grid">
        <p className="eyebrow dark">Tentang Kami</p>
        <div>
          <h2>Teknologi untuk dunia yang berubah.</h2>
          <p>ByteShift Technology adalah identitas perusahaan teknologi yang sedang dikembangkan. Website induk ini menjadi tempat untuk memperkenalkan arah perusahaan, cara berpikir, dan pembaruan resmi secara bertahap.</p>
        </div>
      </div>
    </section>
    <section className="direction" id="arah">
      <div className="shell">
        <p className="eyebrow">Arah Pengembangan</p>
        <h2>Fondasi yang dirancang untuk terus berkembang.</h2>
        <p className="direction-lead">Saat ini kami menyusun arah perusahaan dan mematangkan pendekatan solusi. Informasi layanan akan ditambahkan setelah siap diumumkan.</p>
        <div className="focus-grid">
          {focus.map((item) => <article className="focus-card" key={item.number}>
            <span>{item.number}</span><h3>{item.title}</h3><p>{item.description}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section className="contact-band" id="kontak">
      <div className="shell contact-inner">
        <div><p className="eyebrow">Mari Berbicara</p><h2>Ingin mengenal ByteShift lebih jauh?</h2></div>
        <a className="contact-link" href="mailto:byteshiftstudio@gmail.com">Kirim email <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <footer className="shell footer"><span>© ByteShift Technology</span><span>Website induk dalam pengembangan</span></footer>
  </main>;
}
