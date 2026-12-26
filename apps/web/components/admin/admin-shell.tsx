"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { adminRequest, type AdminUser } from "@/lib/admin-api";

const links = [
  { href: "/admin", label: "Dasbor", icon: "D" },
  { href: "/admin/pages", label: "Halaman", icon: "H" },
  { href: "/admin/articles", label: "Artikel", icon: "A" },
  { href: "/admin/media", label: "Media", icon: "M" },
  { href: "/admin/inbox", label: "Pesan masuk", icon: "P" },
  { href: "/admin/review", label: "Persetujuan", icon: "T" },
  { href: "/admin/settings", label: "Pengaturan", icon: "S" },
  { href: "/admin/users", label: "Pengguna", icon: "U" },
];

export function AdminShell({ children, title }: { children: ReactNode; title: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    adminRequest<AdminUser>("/me").then((value) => { if (active) setUser(value); }).catch((cause) => {
      if (!active) return;
      if (cause.status === 401) router.replace("/admin/login");
      else setError("Tidak dapat memeriksa sesi admin. Coba muat ulang halaman.");
    });
    return () => { active = false; };
  }, [router]);

  async function logout() {
    try { await adminRequest<void>("/logout", { method: "POST" }); }
    finally { router.replace("/admin/login"); router.refresh(); }
  }

  if (!user) return <div className="admin-auth-state" role="status">{error || "Memeriksa sesi admin…"}</div>;

  return <div className="admin-preview admin-live">
    <aside className="admin-sidebar">
      <div className="admin-sidebar-brand"><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={176} height={50} /><span>CONTENT STUDIO</span></div>
      <div className="admin-workspace"><span className="workspace-symbol">B</span><span><strong>ByteShift Technology</strong><small>Website induk</small></span></div>
      <p className="admin-side-caption">WORKSPACE</p>
      <nav aria-label="Navigasi admin">{links.map((item) => <Link key={item.href} href={item.href} className={pathname === item.href || (item.href !== "/admin" && pathname.startsWith(`${item.href}/`)) ? "active" : ""}><span aria-hidden="true">{item.icon}</span>{item.label}</Link>)}</nav>
      <div className="sidebar-bottom"><Link href="/admin/account"><span className="avatar">{user.email.slice(0, 1).toUpperCase()}</span><span>{user.email}<small>{user.role}</small></span></Link><button type="button" onClick={logout}>Keluar</button></div>
    </aside>
    <div className="admin-main"><header className="admin-topbar"><div className="admin-crumb">ByteShift <span>/</span> {title}</div><div><Link href="/" className="admin-public-link">Lihat situs +</Link></div></header><div className="admin-content">{children}</div></div>
  </div>;
}

export function AdminTitle({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: ReactNode }) {
  return <div className="admin-page-heading"><div><p className="admin-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{action}</div>;
}

export function AdminPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`admin-panel ${className}`}>{children}</section>;
}

export function AdminNotice({ message, tone = "error" }: { message: string; tone?: "error" | "success" }) {
  return <p className={`admin-notice admin-notice-${tone}`} role="status">{message}</p>;
}
