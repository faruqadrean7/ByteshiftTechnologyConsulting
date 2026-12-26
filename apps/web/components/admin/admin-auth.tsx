"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { adminRequest, type AdminUser } from "@/lib/admin-api";
import { AdminNotice, AdminPanel, AdminShell, AdminTitle } from "./admin-shell";

export function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await adminRequest<AdminUser>("/login", { method: "POST", body: JSON.stringify({ email, password }) });
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Email atau kata sandi tidak cocok. Periksa kembali lalu coba lagi.");
    } finally { setBusy(false); }
  }

  return <div className="admin-preview admin-live"><main className="admin-login-screen"><div className="admin-login-card"><Image src="/byteshift-logo.svg" alt="ByteShift Technology" width={185} height={53} /><p className="admin-eyebrow">CONTENT STUDIO</p><h1>Masuk ke CMS.</h1><p>Kelola halaman dan artikel ByteShift Technology melalui akun yang diberi akses.</p><form onSubmit={submit}><label className="admin-field">Email<input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></label><label className="admin-field">Kata sandi<input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>{error && <AdminNotice message={error} />}<button className="admin-button admin-button-primary" disabled={busy} type="submit">{busy ? "Memeriksa akun…" : "Masuk"}</button></form></div></main></div>;
}

export function AdminAccount() {
  const router = useRouter();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function change(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (newPassword !== confirmPassword) { setError("Konfirmasi kata sandi tidak sama."); return; }
    setBusy(true);
    try {
      await adminRequest<void>("/change-password", { method: "POST", body: JSON.stringify({ current_password: currentPassword, new_password: newPassword }) });
      router.replace("/admin/login"); router.refresh();
    } catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }
  return <AdminShell title="Akun saya"><AdminTitle eyebrow="AKUN / KEAMANAN" title="Ganti kata sandi." description="Semua sesi akan berakhir setelah kata sandi diganti. Masuk kembali dengan kata sandi baru." /><AdminPanel><form className="editor-fields" onSubmit={change}><label className="admin-field">Kata sandi saat ini<input type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} required /></label><label className="admin-field">Kata sandi baru<input type="password" autoComplete="new-password" minLength={12} value={newPassword} onChange={(event) => setNewPassword(event.target.value)} required /></label><label className="admin-field">Ulangi kata sandi baru<input type="password" autoComplete="new-password" minLength={12} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required /></label>{error && <AdminNotice message={error} />}<button className="admin-button admin-button-primary" type="submit" disabled={busy}>Simpan kata sandi</button></form></AdminPanel></AdminShell>;
}
