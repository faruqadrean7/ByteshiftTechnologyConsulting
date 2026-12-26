import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { getPublicSettings, type Locale } from '@/lib/public-cms';

const words = {
  id: { home: 'Beranda', about: 'Tentang', solutions: 'Solusi', contact: 'Kontak', privacy: 'Privasi', discuss: 'Mari berdiskusi', explore: 'Jelajahi', reach: 'Hubungi', email: 'Email resmi', footer: 'Membangun arah teknologi digital secara bertahap dan terbuka.', status: 'Website induk dalam pengembangan', site: 'Website induk' },
  en: { home: 'Home', about: 'About', solutions: 'Solutions', contact: 'Contact', privacy: 'Privacy', discuss: 'Start a conversation', explore: 'Explore', reach: 'Get in touch', email: 'Email', footer: 'Developing a direction for digital technology, one step at a time.', status: 'Company website in development', site: 'Company website' },
};
const url = (locale: Locale, path: string) => `${locale === 'en' ? '/en' : ''}${path}` || '/';

export function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return <Link className={`arrow-link ${light ? 'arrow-link-light' : ''}`} href={href}>{children}<span aria-hidden="true">+</span></Link>;
}
export function SectionHeading({ label, title, description }: { label: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="overline">{label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>;
}
export function PageIntro({ index, eyebrow, title, description, locale = 'id' }: { index: string; eyebrow: string; title: string; description: string; locale?: Locale }) {
  return <section className="page-intro"><div className="container"><div className="page-index"><span>{index} / ByteShift Technology</span><span>{words[locale].site}</span></div><div className="page-intro-grid"><p className="overline">{eyebrow}</p><div><h1>{title}</h1><p className="page-lead">{description}</p></div></div></div><div className="page-intro-glow" aria-hidden="true" /></section>;
}
export async function SiteShell({ children, locale = 'id', path = '/', alternatePath }: { children: ReactNode; locale?: Locale; path?: string; alternatePath?: string }) {
  const settings = await getPublicSettings();
  const w = words[locale]; const alternate = alternatePath || path; const nav = [{ path: '/about', label: w.about }, { path: '/solutions', label: w.solutions }, { path: '/insights', label: 'Insights' }, { path: '/contact', label: w.contact }];
  return <div className="site-root">
    <header className="site-header"><div className="container header-inner">
      <Link href={url(locale, '/')} className="brand" aria-label={`ByteShift Technology, ${w.home}`}><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={190} height={54} /></Link>
      <nav className="desktop-nav" aria-label={locale === 'id' ? 'Navigasi utama' : 'Main navigation'}>{nav.map(item => <Link key={item.path} href={url(locale,item.path)}>{item.label}</Link>)}</nav>
      <div className="header-actions"><div className="language-select" aria-label={locale === 'id' ? 'Pilih bahasa' : 'Choose language'}><Link href={locale === 'id' ? path : alternate} aria-current={locale === 'id' ? 'page' : undefined}>ID</Link><span aria-hidden="true">/</span><Link href={`/en${(locale === 'en' ? path : alternate) === '/' ? '' : (locale === 'en' ? path : alternate)}`} aria-current={locale === 'en' ? 'page' : undefined}>EN</Link></div><Link className="header-cta" href={url(locale,'/contact')}>{w.discuss} <span aria-hidden="true">+</span></Link></div>
      <details className="mobile-nav"><summary aria-label={locale === 'id' ? 'Buka atau tutup menu' : 'Open or close menu'}>{locale === 'id' ? 'Menu' : 'Menu'} <span aria-hidden="true">☰</span></summary><nav aria-label={locale === 'id' ? 'Navigasi mobile' : 'Mobile navigation'}>{nav.map(item => <Link key={item.path} href={url(locale,item.path)}>{item.label}<span aria-hidden="true">+</span></Link>)}<div className="mobile-language"><Link href={locale === 'id' ? path : alternate} aria-current={locale === 'id' ? 'page' : undefined}>ID</Link><Link href={`/en${(locale === 'en' ? path : alternate) === '/' ? '' : (locale === 'en' ? path : alternate)}`} aria-current={locale === 'en' ? 'page' : undefined}>EN</Link></div></nav></details>
    </div></header>
    <main>{children}</main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><div><Link href={url(locale,'/')} className="brand footer-brand" aria-label={`ByteShift Technology, ${w.home}`}><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={195} height={56} /></Link><p>{settings?.site_description || w.footer}</p></div><div className="footer-nav"><div><span>{w.explore}</span><Link href={url(locale,'/about')}>{w.about}</Link><Link href={url(locale,'/solutions')}>{w.solutions}</Link><Link href={url(locale,'/insights')}>Insights</Link></div><div><span>{w.reach}</span><Link href={url(locale,'/contact')}>{w.contact}</Link>{settings?.contact_email && <a href={`mailto:${settings.contact_email}`}>{w.email}</a>}<Link href={url(locale,'/privacy')}>{w.privacy}</Link></div></div></div><div className="footer-bottom"><span>© ByteShift Technology</span><span>{w.status}</span></div></div></footer>
  </div>;
}
