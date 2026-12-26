import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

const nav = [
  { href: "/about", label: "Tentang" },
  { href: "/solutions", label: "Solusi" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Kontak" },
];

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <Link className={`arrow-link ${light ? "arrow-link-light" : ""}`} href={href}>{children}<span aria-hidden="true">+</span></Link>;
}

export function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="overline">{label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}

export function PageIntro({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description: string }) {
  return <section className="page-intro"><div className="container"><div className="page-index"><span>{index} / ByteShift Technology</span><span>Website induk</span></div><div className="page-intro-grid"><p className="overline">{eyebrow}</p><div><h1>{title}</h1><p className="page-lead">{description}</p></div></div></div><div className="page-intro-glow" aria-hidden="true" /></section>;
}

export function SiteShell({ children }: { children: ReactNode }) {
  return <div className="site-root">
    <header className="site-header"><div className="container header-inner">
      <Link href="/" className="brand" aria-label="ByteShift Technology, Beranda"><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={190} height={54} /></Link>
      <nav className="desktop-nav" aria-label="Navigasi utama">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
      <div className="header-actions"><span className="language-select" aria-label="Bahasa Indonesia aktif, bahasa Inggris dalam persiapan"><strong>ID</strong><span>EN</span></span><Link className="header-cta" href="/contact">Mari berdiskusi <span aria-hidden="true">+</span></Link></div>
      <details className="mobile-nav"><summary aria-label="Buka atau tutup menu">Menu <span aria-hidden="true">☰</span></summary><nav aria-label="Navigasi mobile">{nav.map(item => <Link key={item.href} href={item.href}>{item.label}<span aria-hidden="true">+</span></Link>)}</nav></details>
    </div></header>
    <main>{children}</main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><div><Link href="/" className="brand footer-brand" aria-label="ByteShift Technology, Beranda"><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={195} height={56} /></Link><p>Membangun arah teknologi digital secara bertahap dan terbuka.</p></div><div className="footer-nav"><div><span>Jelajahi</span><Link href="/about">Tentang</Link><Link href="/solutions">Solusi</Link><Link href="/insights">Insights</Link></div><div><span>Hubungi</span><Link href="/contact">Kontak</Link><a href="mailto:byteshiftstudio@gmail.com">Email resmi</a><Link href="/privacy">Privasi</Link></div></div></div><div className="footer-bottom"><span>© ByteShift Technology</span><span>Website induk dalam pengembangan</span></div></div></footer>
  </div>;
}
