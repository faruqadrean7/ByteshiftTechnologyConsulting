"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { adminRequest, type ContentRevision, type ContactMessage } from "@/lib/admin-api";
import { AdminNotice, AdminPanel, AdminShell, AdminTitle } from "./admin-shell";

type MediaAsset = { id: string; filename: string; mime_type: string; byte_size: number; alt_text: string; license: string; created_at: string };
type ManagedUser = { id: string; email: string; role: string; created_at: string };

export function AdminReview() {
  const [items, setItems] = useState<ContentRevision[]>([]);
  const [note, setNote] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(() => { adminRequest<ContentRevision[]>("/review").then(setItems).catch(() => setError("Antrean persetujuan tidak dapat dimuat. Pastikan akun memiliki peran admin.")); }, []);
  useEffect(() => { load(); }, [load]);
  async function decide(item: ContentRevision, action: "publish" | "return") {
    const key = `${item.kind}/${item.slug}/${item.locale}`;
    setBusy(key); setError(""); setNotice("");
    try {
      await adminRequest(`/content/${item.kind}/${encodeURIComponent(item.slug)}/${action}?locale=${item.locale}`, { method: "POST", body: JSON.stringify(action === "return" ? { note: note[key] || "Perlu perbaikan sebelum terbit." } : {}) });
      setNotice(action === "publish" ? `${item.title} berhasil diterbitkan.` : `${item.title} dikembalikan ke editor.`);
      load();
    } catch (cause) { setError((cause as Error).message); }
    finally { setBusy(""); }
  }
  return <AdminShell title="Persetujuan"><AdminTitle eyebrow="WORKFLOW / PERSETUJUAN" title="Tinjau sebelum terbit." description="Periksa draf yang diajukan, lalu terbitkan atau kembalikan dengan catatan." />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<AdminPanel>{items.length ? items.map((item) => { const key = `${item.kind}/${item.slug}/${item.locale}`; return <div className="admin-review-card" key={key}><div><strong>{item.title}</strong><small>{item.kind === "page" ? "Halaman" : "Artikel"} / {item.slug} / {item.locale.toUpperCase()} / revisi {item.revision_number}</small><Link className="admin-link" href={item.kind === "page" ? `/admin/pages/${item.slug}` : `/admin/articles/${item.slug}`}>Buka konten +</Link></div><div className="admin-review-actions"><input aria-label={`Catatan untuk ${item.title}`} placeholder="Catatan bila dikembalikan" value={note[key] || ""} onChange={(event) => setNote((current) => ({ ...current, [key]: event.target.value }))} /><button type="button" className="admin-button" disabled={!!busy} onClick={() => decide(item, "return")}>Kembalikan</button><button type="button" className="admin-button admin-button-primary" disabled={!!busy} onClick={() => decide(item, "publish")}>Terbitkan</button></div></div>; }) : <div className="admin-empty"><strong>Tidak ada draf menunggu persetujuan.</strong><span>Konten yang diajukan akan muncul di sini.</span></div>}</AdminPanel></AdminShell>;
}

export function AdminInbox() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<ContactMessage["status"]>("new");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => { adminRequest<ContactMessage[]>("/inbox").then(setMessages).catch(() => setError("Pesan masuk tidak dapat dimuat.")); }, []);
  function choose(item: ContactMessage) { setSelected(item); setNote(item.note || ""); setStatus(item.status); setNotice(""); }
  async function save() {
    if (!selected) return;
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await adminRequest<ContactMessage>(`/inbox/${selected.id}`, { method: "PATCH", body: JSON.stringify({ status, note }) });
      setSelected(result);
      setMessages((current) => current.map((item) => item.id === result.id ? result : item));
      setNotice("Tindak lanjut tersimpan.");
    } catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }
  return <AdminShell title="Pesan masuk"><AdminTitle eyebrow="KOMUNIKASI / PESAN" title="Pesan masuk." description="Tinjau pesan pengunjung dan catat tindak lanjutnya." />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<div className="admin-columns inbox-layout"><AdminPanel>{messages.length ? messages.map((item) => <button type="button" key={item.id} onClick={() => choose(item)} className={`admin-inbox-item ${selected?.id === item.id ? "selected" : ""}`}><span><strong>{item.name}</strong><small>{item.topic} · {new Date(item.created_at).toLocaleDateString("id-ID")}</small></span><span className="admin-badge">{item.status}</span></button>) : <div className="admin-empty"><strong>Belum ada pesan masuk.</strong><span>Pesan dari formulir kontak akan muncul di sini.</span></div>}</AdminPanel><AdminPanel>{selected ? <div className="editor-fields"><p className="admin-eyebrow">DETAIL PESAN</p><h2>{selected.topic}</h2><p><strong>{selected.name}</strong><br /><a href={`mailto:${selected.email}`}>{selected.email}</a><br />WhatsApp: {selected.whatsapp}</p><p>{selected.message}</p><label className="admin-field">Status<select value={status} onChange={(event) => setStatus(event.target.value as ContactMessage["status"])}><option value="new">Baru</option><option value="handling">Sedang ditangani</option><option value="done">Selesai</option></select></label><label className="admin-field">Catatan internal<textarea rows={4} value={note} onChange={(event) => setNote(event.target.value)} /></label><div className="admin-form-actions"><button className="admin-button admin-button-primary" type="button" disabled={busy} onClick={save}>Simpan tindak lanjut</button></div></div> : <div className="admin-empty"><strong>Pilih pesan.</strong><span>Detail pesan akan tampil di sini.</span></div>}</AdminPanel></div></AdminShell>;
}

export function AdminMedia() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [alt, setAlt] = useState("");
  const [license, setLicense] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const load = useCallback(() => { adminRequest<MediaAsset[]>("/media").then(setAssets).catch(() => setError("Pustaka media tidak dapat dimuat.")); }, []);
  useEffect(() => { load(); }, [load]);
  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) { setError("Pilih gambar terlebih dahulu."); return; }
    if (file.size > 2 * 1024 * 1024) { setError("Ukuran gambar maksimal 2 MB."); return; }
    const body = new FormData(); body.append("file", file); body.append("alt_text", alt); body.append("license", license);
    setBusy(true); setError(""); setNotice("");
    try { await adminRequest<MediaAsset>("/media", { method: "POST", body }); setNotice("Gambar berhasil diunggah."); setFile(null); setAlt(""); setLicense(""); load(); }
    catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }
  async function remove(id: string) {
    if (!window.confirm("Hapus gambar ini dari pustaka media?")) return;
    setError(""); setNotice("");
    try { await adminRequest<void>(`/media/${id}`, { method: "DELETE" }); setNotice("Gambar dihapus."); load(); }
    catch (cause) { setError((cause as Error).message); }
  }
  return <AdminShell title="Media"><AdminTitle eyebrow="ASET / PUSTAKA" title="Pustaka media." description="Unggah gambar untuk artikel dan halaman. Sertakan alt text serta hak pakainya." />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<div className="admin-columns"><AdminPanel><p className="admin-eyebrow">ASET TERSEDIA</p>{assets.length ? <div className="admin-media-grid">{assets.map((asset) => <article className="admin-media-card" key={asset.id}><Image unoptimized width={300} height={200} src={`/api/v1/media/${asset.id}`} alt={asset.alt_text} /><div><strong>{asset.filename}</strong><small>{asset.alt_text || "Tanpa alt text"} · {(asset.byte_size / 1024).toFixed(0)} KB</small><code>ID: {asset.id}</code><button type="button" onClick={() => remove(asset.id)}>Hapus</button></div></article>)}</div> : <div className="admin-empty"><strong>Belum ada gambar.</strong><span>Gambar baru akan tampil setelah diunggah.</span></div>}</AdminPanel><AdminPanel><p className="admin-eyebrow">UNGGAH GAMBAR</p><h2>Tambah aset</h2><form className="editor-fields" onSubmit={upload}><label className="admin-field">Berkas PNG, JPEG, atau WebP<input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setFile(event.target.files?.[0] || null)} required /></label><label className="admin-field">Alt text<input value={alt} onChange={(event) => setAlt(event.target.value)} required /></label><label className="admin-field">Sumber dan hak pakai<input value={license} onChange={(event) => setLicense(event.target.value)} required /></label><p>Ukuran maksimal 2 MB. Salin ID aset untuk menghubungkannya ke konten.</p><button type="submit" className="admin-button admin-button-primary" disabled={busy}>{busy ? "Mengunggah…" : "Unggah gambar"}</button></form></AdminPanel></div></AdminShell>;
}

export function AdminSettings() {
  const [settings, setSettings] = useState({ contact_email: "", whatsapp_url: "", site_title: "ByteShift Technology", site_description: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { adminRequest<typeof settings>("/settings").then(setSettings).catch(() => setError("Pengaturan tidak dapat dimuat.")); }, []);
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try { setSettings(await adminRequest<typeof settings>("/settings", { method: "PUT", body: JSON.stringify(settings) })); setNotice("Pengaturan situs tersimpan."); }
    catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }
  function update(key: keyof typeof settings, value: string) { setSettings((current) => ({ ...current, [key]: value })); }
  return <AdminShell title="Pengaturan"><AdminTitle eyebrow="SITUS / PENGATURAN" title="Pengaturan situs." description="Kelola identitas situs dan kanal kontak resmi." />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<div className="admin-columns"><AdminPanel><p className="admin-eyebrow">IDENTITAS & KONTAK</p><form className="editor-fields" onSubmit={save}><label className="admin-field">Nama situs<input value={settings.site_title} onChange={(event) => update("site_title", event.target.value)} required /></label><label className="admin-field">Deskripsi situs<textarea rows={3} value={settings.site_description} onChange={(event) => update("site_description", event.target.value)} /></label><label className="admin-field">Email kontak resmi<input type="email" value={settings.contact_email} onChange={(event) => update("contact_email", event.target.value)} /></label><label className="admin-field">Tautan WhatsApp resmi<input type="url" placeholder="https://wa.me/62..." value={settings.whatsapp_url} onChange={(event) => update("whatsapp_url", event.target.value)} /></label><button className="admin-button admin-button-primary" type="submit" disabled={busy}>Simpan pengaturan</button></form></AdminPanel><AdminPanel><p className="admin-eyebrow">KONTEN GLOBAL</p><h2>Halaman utama</h2><p>Menu utama memakai enam halaman tetap. Teks pada halaman dapat diubah melalui editor dan diterbitkan setelah disetujui.</p><Link className="admin-link" href="/admin/pages/home">Edit Beranda +</Link></AdminPanel></div></AdminShell>;
}

export function AdminUsers() {
  const [users, setUsers] = useState<ManagedUser[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("editor");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(() => { adminRequest<ManagedUser[]>("/users").then(setUsers).catch(() => setError("Daftar pengguna hanya dapat dibuka oleh admin.")); }, []);
  useEffect(() => { load(); }, [load]);
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try { await adminRequest<ManagedUser>("/users", { method: "POST", body: JSON.stringify({ email, password, role }) }); setNotice("Pengguna dibuat. Kirim kredensial melalui kanal yang aman."); setEmail(""); setPassword(""); load(); }
    catch (cause) { setError((cause as Error).message); }
    finally { setBusy(false); }
  }
  async function changeRole(user: ManagedUser, nextRole: string) {
    setError(""); setNotice("");
    try {
      const result = await adminRequest<ManagedUser>(`/users/${user.id}`, { method: "PATCH", body: JSON.stringify({ role: nextRole }) });
      setUsers((current) => current.map((item) => item.id === result.id ? result : item));
      setNotice(`Peran ${user.email} diperbarui.`);
    } catch (cause) { setError((cause as Error).message); }
  }
  return <AdminShell title="Pengguna"><AdminTitle eyebrow="AKSES / PENGGUNA" title="Pengguna & peran." description="Berikan akses editor atau admin hanya kepada anggota tim yang berwenang." />{error && <AdminNotice message={error} />}{notice && <AdminNotice message={notice} tone="success" />}<div className="admin-columns"><AdminPanel><p className="admin-eyebrow">AKUN TERDAFTAR</p>{users.length ? users.map((user) => <div className="admin-review-card" key={user.id}><div><strong>{user.email}</strong><small>Dibuat {new Date(user.created_at).toLocaleDateString("id-ID")}</small></div><label className="admin-field">Peran<select aria-label={`Peran ${user.email}`} value={user.role} onChange={(event) => void changeRole(user, event.target.value)}><option value="editor">Editor</option><option value="admin">Admin</option></select></label></div>) : <div className="admin-empty"><strong>Belum ada daftar pengguna.</strong></div>}</AdminPanel><AdminPanel><p className="admin-eyebrow">TAMBAH PENGGUNA</p><h2>Buat akun</h2><form className="editor-fields" onSubmit={create}><label className="admin-field">Email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label><label className="admin-field">Kata sandi awal<input type="password" minLength={12} value={password} onChange={(event) => setPassword(event.target.value)} required /></label><label className="admin-field">Peran<select value={role} onChange={(event) => setRole(event.target.value)}><option value="editor">Editor</option><option value="admin">Admin</option></select></label><button className="admin-button admin-button-primary" type="submit" disabled={busy}>Buat akun</button></form></AdminPanel></div></AdminShell>;
}
